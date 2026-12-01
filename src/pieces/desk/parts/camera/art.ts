import * as THREE from 'three';

// What is engraved on the camera and its lenses, drawn once on a canvas in the places of one atlas. It is a mask, not
// a picture: red is where paint fills an engraving, green where that paint is copper. The camera's one surface shader
// reads it (materials.ts), so engraving costs no program of its own. Every mark is a made up code: no maker, no model.

export const SANS = '"Sora Variable", "Sora", system-ui, sans-serif';
export const MONO = '"JetBrains Mono Variable", "JetBrains Mono", ui-monospace, Menlo, monospace';

const SIZE = 2048;
const FILL = '#f00';
const ACCENT = '#ff0';

// Places in the atlas, in pixels: x, y, w, h.
export const REG = {
  bezelA: [0, 0, 1024, 1024],
  bezelB: [1024, 0, 1024, 1024],
  apert: [0, 1024, 2048, 128],
  dist: [0, 1152, 2048, 128],
  zoom: [0, 1280, 2048, 128],
  iso: [0, 1408, 512, 512],
  mode: [512, 1408, 512, 512],
  cap: [1024, 1408, 512, 512],
  code: [1536, 1408, 512, 128],
} as const;
export type Region = keyof typeof REG;

type Ctx = CanvasRenderingContext2D & { letterSpacing: string };

function font(g: Ctx, px: number, weight = 500, f = SANS) { g.font = `${weight} ${px}px ${f}`; g.textAlign = 'center'; g.textBaseline = 'middle'; }

// The mono face's delta is drawn as a shape and never as a letter. The face keeps it in a file of its own, which is
// not there when this sheet is lettered, and a canvas draws at once with what it has: as a letter it came out in the
// machine's own face at the first making and in the site's at a making again, and the page then fetched that file too
// late to use it. These are the outlines that file holds for it at weights 400 and 500, in thousandths of the
// letter's size, x from the left of the letter's place and y up from the line the letters stand on: the two legs
// with the opening between them (13 points), then the bar across the foot (4).
const DELTA = [
  [50, 0, 240, 730, 361, 730, 550, 0, 459, 0, 336, 495, 323, 547, 305, 638, 300, 660, 296, 638, 277, 548, 264, 496, 142, 0, 109, 0, 109, 80, 499, 80, 499, 0],
  [42.5, 0, 229.2, 730, 370.9, 730, 557.5, 0, 447.6, 0, 332.1, 484.8, 320.9, 530.2, 304.4, 616.4, 299.4, 639, 295.4, 616.4, 278.2, 530.9, 267, 485.8, 152.5, 0, 124.3, 0, 124.3, 95, 484.3, 95, 484.3, 0],
];

// Drawn about x = 0 in a letter's place, standing where this engine stands the letters beside it.
function delta(g: Ctx, px: number, weight: number) {
  const k = Math.min(1, Math.max(0, (weight - 400) / 100)), s = px / 1000;
  // How far under the line it is given an engine sets a letter's foot: each has its own rule for "middle".
  const line = g.textBaseline;
  g.textBaseline = 'alphabetic';
  const up = g.measureText('A').fontBoundingBoxAscent;
  g.textBaseline = line;
  const under = up - g.measureText('A').fontBoundingBoxAscent, foot = Number.isFinite(under) ? under : px * 0.273;
  const p = (i: number) => DELTA[0][i] + (DELTA[1][i] - DELTA[0][i]) * k;
  const x = (i: number) => (p(i * 2) - 300) * s, y = (i: number) => foot - p(i * 2 + 1) * s;
  g.beginPath();
  g.moveTo(x(0), y(0));
  for (let i = 1; i < 6; i++) g.lineTo(x(i), y(i));
  for (const i of [6, 9]) {   // each side of the opening's top is a curve past two points
    g.quadraticCurveTo(x(i), y(i), (x(i) + x(i + 1)) / 2, (y(i) + y(i + 1)) / 2);
    g.quadraticCurveTo(x(i + 1), y(i + 1), x(i + 2), y(i + 2));
  }
  g.lineTo(x(12), y(12));
  g.closePath();
  g.moveTo(x(13), y(13));
  for (let i = 14; i < 17; i++) g.lineTo(x(i), y(i));
  g.closePath();
  g.fill();
}

// Characters set round a circle. Along the top the tops of the letters face out, along the bottom they face in, so
// both read left to right.
function arc(g: Ctx, s: string, cx: number, cy: number, r: number, mid: number, px: number, o: { inward?: boolean; weight?: number; f?: string; space?: number } = {}) {
  font(g, px, o.weight ?? 500, o.f ?? SANS);
  const sp = (o.space ?? 0.12) * px;
  // The delta takes a letter's place, and is never measured or drawn as a letter.
  const ws = [...s].map((c) => g.measureText(c === 'Δ' ? 'A' : c).width + sp);
  const total = ws.reduce((a, b) => a + b, 0);
  const dir = o.inward ? -1 : 1;
  let a = mid - dir * (total / r) / 2;
  for (const [i, c] of [...s].entries()) {
    const da = ws[i] / r;
    const at = a + dir * da / 2;
    g.save();
    g.translate(cx + Math.cos(at) * r, cy + Math.sin(at) * r);
    g.rotate(at + (o.inward ? -Math.PI / 2 : Math.PI / 2));
    if (c === 'Δ') delta(g, px, o.weight ?? 500); else g.fillText(c, 0, 0);
    g.restore();
    a += dir * da;
  }
}

function tick(g: Ctx, cx: number, cy: number, r0: number, r1: number, a: number, w: number) {
  g.lineWidth = w;
  g.beginPath();
  g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
  g.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
  g.stroke();
}

// A lens's front bezel: its focal length and speed along the top, a made up serial along the bottom, a fine ring.
function bezel(g: Ctx, x: number, y: number, w: number, top: string, bottom: string, rMid: number, fill: string, accent: string) {
  const cx = x + w / 2, cy = y + w / 2;
  g.fillStyle = fill;
  arc(g, top, cx, cy, rMid, -Math.PI / 2, w * 0.052, { weight: 500, space: 0.1 });
  arc(g, bottom, cx, cy, rMid, Math.PI / 2, w * 0.04, { inward: true, weight: 400, f: MONO, space: 0.16 });
  g.strokeStyle = accent;
  g.lineWidth = w * 0.004;
  g.beginPath(); g.arc(cx, cy, rMid + w * 0.045, 0, Math.PI * 2); g.stroke();
}

// A band round a barrel: the atlas's row is the barrel's whole turn, so its middle is where the text is centred.
function band(g: Ctx, y: number, h: number, marks: { u: number; s: string; c?: string; px?: number; tick?: boolean }[]) {
  for (const m of marks) {
    g.fillStyle = m.c ?? FILL;
    g.strokeStyle = m.c ?? FILL;
    if (m.tick) { g.lineWidth = 3; g.beginPath(); g.moveTo(m.u * SIZE, y + h * 0.12); g.lineTo(m.u * SIZE, y + h * 0.42); g.stroke(); }
    if (m.s) { font(g, m.px ?? h * 0.36, 500); g.fillText(m.s, m.u * SIZE, y + h * (m.tick ? 0.7 : 0.5)); }
  }
}

function dialTop(g: Ctx, x: number, y: number, w: number, labels: string[], pick: string, fill: string, accent: string) {
  const cx = x + w / 2, cy = y + w / 2;
  const n = labels.length;
  for (const [i, s] of labels.entries()) {
    const a = -Math.PI / 2 + (i / n) * Math.PI * 2;
    g.fillStyle = s === pick ? accent : fill;
    g.save();
    g.translate(cx + Math.cos(a) * w * 0.33, cy + Math.sin(a) * w * 0.33);
    g.rotate(a + Math.PI / 2);
    font(g, w * (s.length > 3 ? 0.06 : 0.085), 600);
    g.fillText(s, 0, 0);
    g.restore();
    g.strokeStyle = fill;
    tick(g, cx, cy, w * 0.41, w * 0.45, a + Math.PI / n, w * 0.006);
  }
  g.strokeStyle = fill;
  g.lineWidth = w * 0.006;
  g.beginPath(); g.arc(cx, cy, w * 0.2, 0, Math.PI * 2); g.stroke();
}

export interface CameraArt { ink: THREE.CanvasTexture }

// u of a band, where the text's middle is: the band's u runs with the angle round the barrel.
export const BAND_MID = 0.5;

export async function cameraArt(maxAniso: number): Promise<CameraArt> {
  await Promise.all([`400 20px ${SANS}`, `500 20px ${SANS}`, `600 20px ${SANS}`, `400 20px ${MONO}`].map((f) => document.fonts.load(f).catch(() => null)));
  const c = document.createElement('canvas');
  c.width = c.height = SIZE;
  const g = c.getContext('2d') as Ctx;
  g.fillStyle = '#000'; g.fillRect(0, 0, SIZE, SIZE);
  g.fillStyle = FILL; g.strokeStyle = FILL;
  const [ax, ay, aw] = REG.bezelA;
  // Mapped so the bezel's outer edge is the region's edge: radius 39.6 mm over half the region.
  bezel(g, ax, ay, aw, '1:1.2   f = 50 mm   ø 72', 'No 2604115  ·  Δ  ·  MC', aw / 2 * (36.6 / 39.6), FILL, ACCENT);
  const [bx, by, bw] = REG.bezelB;
  bezel(g, bx, by, bw, '1:2.8   24-70 mm   ø 82', 'No 1817036  ·  Δ  ·  IF', bw / 2 * (40.8 / 43.5), FILL, ACCENT);
  const stops = ['16', '11', '8', '5.6', '4', '2.8', '2', '1.4', '1.2'];
  const a = REG.apert;
  band(g, a[1], a[3], stops.map((s, i) => ({ u: BAND_MID + (i - 4) * 0.032, s, c: s === '1.2' ? ACCENT : FILL, tick: true })));
  const d = REG.dist;
  const dist = ['∞', '5', '3', '2', '1.5', '1', '.8', '.6', '.45'];
  band(g, d[1], d[3], [
    ...dist.map((s, i) => ({ u: BAND_MID + (i - 4) * 0.03, s, c: FILL, px: d[3] * 0.32 })),
    { u: BAND_MID + 0.152, s: 'm', c: FILL, px: d[3] * 0.28 },
    { u: BAND_MID - 0.16, s: 'ft', c: FILL, px: d[3] * 0.28 },
  ]);
  const z = REG.zoom;
  band(g, z[1], z[3], ['24', '28', '35', '50', '70'].map((s, i) => ({ u: BAND_MID + (i - 2) * 0.05, s, c: FILL, tick: true })));
  // The index the rings are read against.
  g.fillStyle = ACCENT;
  g.fillRect(BAND_MID * SIZE - 2, d[1] + d[3] * 0.06, 4, d[3] * 0.22);
  const [ix, iy, iw] = REG.iso;
  dialTop(g, ix, iy, iw, ['100', '200', '400', '800', '1600', '3200', '6400', 'A'], 'A', FILL, ACCENT);
  const [mx, my, mw] = REG.mode;
  dialTop(g, mx, my, mw, ['M', 'A', 'S', 'P', '1', '2', '3', 'B'], 'M', FILL, ACCENT);
  // The size and a mark moulded round the cap's raised middle, and the model code on the body.
  const [cx, cy, cw] = REG.cap;
  g.fillStyle = FILL;
  arc(g, 'ø72 · Δ', cx + cw / 2, cy + cw / 2, cw * 0.3, -Math.PI / 2, cw * 0.06, { weight: 500, f: MONO, space: 0.2 });
  const [qx, qy, qw, qh] = REG.code;
  font(g, qh * 0.55, 500, MONO);
  g.letterSpacing = `${qh * 0.08}px`;
  // Four letters' places, set where the engine set the four letters: the delta's shape in the first, an empty one,
  // then the two figures as letters. The places are measured with figures, which the face has from the start.
  const four = g.measureText('0 07').width, pitch = g.measureText('00').width - g.measureText('0').width;
  const left = qx + qw / 2 - four / 2;
  g.textAlign = 'left';
  g.fillText('07', left + pitch * 2, qy + qh * 0.52);
  g.letterSpacing = '0px';
  g.save();
  g.translate(left + g.measureText('0').width / 2, qy + qh * 0.52);
  delta(g, qh * 0.55, 500);
  g.restore();
  g.textAlign = 'center';

  const ink = new THREE.CanvasTexture(c);
  ink.wrapS = THREE.RepeatWrapping;
  ink.anisotropy = maxAniso;
  ink.generateMipmaps = true;
  ink.minFilter = THREE.LinearMipmapLinearFilter;
  return { ink };
}

export const ATLAS = SIZE;
