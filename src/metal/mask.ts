import type { Finish } from './finishes';

export type PlateKind = 'plate' | 'bar' | 'placard' | 'control' | 'frame' | 'card';

// A project card's shape. Everything on it is worked out from the card's width alone, so the page can leave the same
// room. One design unit is a CSS pixel on a card CARD.width wide.
// aspect: the picture's width over its height. stripH: the band's height in CSS pixels as the page laid it out, when
// its words needed more room than the design gives. edge: a thin bead, or a wide rim that turns in to a lower face.
// plain: a plate of the cards' family that holds no picture, as Contact's does: the edge and the dark face alone,
// with no window and no band.
// near: at rest the part of its edge that is nearer the lamp is a little brighter (his number 55: a project page's
// frame). It is light only: nothing of the shape is made from it.
// beside: the band as the page laid it out on a card whose picture stands beside its words and not over them, as a
// phone held sideways has it: how far from the card's left it ends, how far from the card's top it begins, and its
// height, in CSS pixels. The window stands on it in the card's corner, as wide as it is, and aspect is not asked.
export type CardEdge = 'thin' | 'deep';
export type CardBeside = readonly [end: number, top: number, height: number];
export interface CardShape { aspect: number; stripH?: number; edge?: CardEdge; plain?: boolean; near?: boolean; beside?: CardBeside }

export const CARD = {
  width: 460,
  radius: 18,
  // The picture fills the top of the card to its edge. winRb: the window's bottom corners. bezel: the metal frame
  // round the window, which under the picture is a rail. strip: the height of the band of dark bronze under the
  // picture, which carries the card's facts.
  winRb: 0.01,
  bezel: 3.4,
  strip: 36,
  // rim: how wide the edge is. pad: from the card's edge to the picture. depth: how far the picture sits below the face.
  edges: {
    thin: { rim: 2.6, pad: 3.8, depth: 5 },
    deep: { rim: 6.4, pad: 7.4, depth: 9 },
  },
} as const;

// How far inside its own box a plate's metal begins, in its design units (a card's are CARD.width across): what
// stands against a plate's edge from outside it reads the number here.
export const PLATE_INSET = 1.5;

// Design units from the top of a card to the foot of its picture's rail, where the band begins.
export function cardPicture(shape: CardShape): number {
  const pad = CARD.edges[shape.edge ?? 'thin'].pad;
  return pad + (CARD.width - 2 * pad) / shape.aspect + CARD.bezel;
}

// The window of a card whose picture stands beside its words, on a card this wide: its left, top, width and height
// in CSS pixels. It ends where the band ends, and the rail lies between its foot and the band, as on any card.
export function besideWindow(beside: CardBeside, width: number, edge: CardEdge = 'thin'): [number, number, number, number] {
  const k = width / CARD.width, pad = CARD.edges[edge].pad * k;
  return [pad, pad, beside[0] - pad, beside[1] - pad - CARD.bezel * k];
}

export interface PlateSpec {
  finish: Finish;
  kind: PlateKind;
  label?: string;
  // A button whose link leaves this site: the arrow is cut in after its words.
  out?: boolean;
  big?: string;
  facts?: string;
  window?: boolean;
  card?: CardShape;
}

export interface Mask {
  w: number;
  h: number;
  S: number; // device px per design unit
  glyphs: Uint8ClampedArray; // coverage 0 to 255: words and lines
  panel: Uint8ClampedArray; // coverage 0 to 255: the sunk panel
  win: [number, number, number, number] | null; // center x, y, half w, half h in device px
  winR: number;
  winRb: number; // the window's lower corners. The same as winR on everything but a card
  winRs: number; // its upper right corner. The same as winR on everything but a card whose picture is beside its words
  winDepth: number; // design units. 0 for the plates' own depth
  strip: [number, number, number, number] | null; // a card's band of bronze: center x, y, half w, half h in device px
  bead: number; // a card's edge and the frame round its window, device px. 0 on everything else
  bezel: number;
  deep: boolean; // a card's edge is the wide rim, not the thin bead
  screws: [number, number, number, number][];
  radius: number;
}

export const MASK_FONTS = ['500 32px "Sora Variable"', '600 32px "Sora Variable"', '700 14px "JetBrains Mono Variable"'];
const SORA = '"Sora Variable", Sora, sans-serif';
const MONO = '"JetBrains Mono Variable", "JetBrains Mono", monospace';

// Design sizes, in design units. A plate's design unit is its CSS width over the design width.
const DESIGN = {
  plate: { width: 640, pad: 40, label: 12.5, big: 34, bigWin: 30, facts: 11.5, radius: 16, maxLines: 4 },
  placard: { width: 320, pad: 24, label: 12, big: 17, facts: 11.5, radius: 12, maxLines: 6 },
  bar: { height: 56, label: 15, radius: 10 },
  control: { height: 48, label: 14, radius: 10 },
} as const;

function spaced(c: CanvasRenderingContext2D, text: string, x: number, y: number, spacing: number, align: 'left' | 'center' = 'left'): void {
  if (!spacing) { c.textAlign = align; c.fillText(text, x, y); c.textAlign = 'left'; return; }
  const chars = [...text];
  const widths = chars.map((ch) => c.measureText(ch).width);
  const total = widths.reduce((a, b) => a + b, 0) + spacing * (chars.length - 1);
  let cx = align === 'center' ? x - total / 2 : x;
  c.textAlign = 'left';
  chars.forEach((ch, i) => { c.fillText(ch, cx, y); cx += widths[i] + spacing; });
}

function spacedWidth(c: CanvasRenderingContext2D, text: string, spacing: number): number {
  const chars = [...text];
  return chars.reduce((a, ch) => a + c.measureText(ch).width, 0) + spacing * (chars.length - 1);
}

// The arrow that says a link leaves this site, in shares of the size of the words it follows: the space before it,
// its side, how far its foot stands over their baseline, its stroke, and where its head's two arms begin.
const OUT = { gap: 0.4, side: 0.64, rise: 0.045, stroke: 0.125, arm: 0.38 } as const;

// Up and to the right, as on a card's links. Drawn, not set in type: none of the site's fonts carries the arrow, so
// in type its shape would be whatever the visitor's own machine has.
function outArrow(c: CanvasRenderingContext2D, x: number, foot: number, size: number): void {
  const a = OUT.side * size, t = OUT.stroke * size, i = t / 2;
  c.lineWidth = t;
  c.lineCap = 'butt';
  c.lineJoin = 'miter';
  c.beginPath();
  c.moveTo(x + i, foot - i);
  c.lineTo(x + a - i, foot - a + i);
  c.moveTo(x + a * OUT.arm, foot - a + i);
  c.lineTo(x + a - i, foot - a + i);
  c.lineTo(x + a - i, foot - a * OUT.arm);
  c.stroke();
}

// The play mark a card with a loop carries: a triangle that points right, cut into the rim over the middle of its
// picture, half way between the card's outer edge and the picture. In shares of the metal's width there: how tall
// it stands, and how far its point reaches for its height. Drawn, not set in type, as the arrow is.
const FILM = { tall: 0.76, reach: 0.866 } as const;

function wrap(c: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const out: string[] = [];
  let line = '';
  for (const word of text.split(' ')) {
    const t = line ? `${line} ${word}` : word;
    if (c.measureText(t).width > maxW && line) { out.push(line); line = word; } else line = t;
  }
  if (line) out.push(line);
  return out;
}

// The narrowest width that keeps the same number of lines: lines come out even, and no line is a lone word.
function balanced(c: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const n = wrap(c, text, maxW).length;
  if (n < 2) return wrap(c, text, maxW);
  let lo = maxW * 0.4;
  let hi = maxW;
  for (let i = 0; i < 14; i++) { const mid = (lo + hi) / 2; if (wrap(c, text, mid).length <= n) hi = mid; else lo = mid; }
  return wrap(c, text, hi);
}

// Largest size from the design size down at which the text fits the box in at most maxLines lines.
function fit(c: CanvasRenderingContext2D, text: string, weight: number, size: number, maxW: number, maxH: number, maxLines: number, lead: number) {
  for (let s = size; s > size * 0.55; s *= 0.95) {
    c.font = `${weight} ${s}px ${SORA}`;
    const lines = balanced(c, text, maxW);
    if (lines.length <= maxLines && lines.length * s * lead <= maxH && lines.every((l) => c.measureText(l).width <= maxW)) return { size: s, lines };
  }
  const s = size * 0.55;
  c.font = `${weight} ${s}px ${SORA}`;
  return { size: s, lines: wrap(c, text, maxW) };
}

const WINDOW_DESIGN_WIDTH = 960;

// A mono line with letter spacing that always fits its column: the spacing gives way first, then the size.
function monoLine(c: CanvasRenderingContext2D, text: string, x: number, y: number, size: number, maxW: number, track: number): void {
  let s = size;
  let sp = track * s;
  const width = () => { c.font = `700 ${s}px ${MONO}`; return c.measureText(text).width + sp * Math.max(0, [...text].length - 1); };
  while (width() > maxW && sp > track * s * 0.35) sp *= 0.9;
  while (width() > maxW && s > size * 0.6) { s *= 0.95; sp = track * 0.35 * s; }
  c.font = `700 ${s}px ${MONO}`;
  spaced(c, text, x, y, sp);
}

function canvas(w: number, h: number): CanvasRenderingContext2D {
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const c = cv.getContext('2d', { willReadFrequently: true });
  if (!c) throw new Error('mask: no 2D canvas');
  return c;
}

const alpha = (c: CanvasRenderingContext2D, w: number, h: number) => {
  const data = c.getImageData(0, 0, w, h).data;
  const out = new Uint8ClampedArray(w * h);
  for (let i = 0; i < w * h; i++) out[i] = data[i * 4 + 3];
  return out;
};

// film: a card whose picture has a loop, where loops play. It carries the play mark.
export function paintMask(spec: PlateSpec, cssW: number, cssH: number, dpr: number, film = false): Mask {
  const w = Math.max(2, Math.round(cssW * dpr));
  const h = Math.max(2, Math.round(cssH * dpr));
  const g = canvas(w, h);
  const pn = canvas(w, h);
  g.fillStyle = 'rgb(255, 255, 255)';
  g.strokeStyle = 'rgb(255, 255, 255)';
  g.textBaseline = 'alphabetic';
  pn.fillStyle = 'rgb(255, 255, 255)';
  const f = spec.finish;
  let S: number;
  let radius: number;
  let win: Mask['win'] = null;
  let screws: Mask['screws'] = [];
  let winR = 0;
  let winRb = 0;
  let winRs = 0;
  let winDepth = 0;
  let bead = 0;
  let bezel = 0;
  let strip: Mask['strip'] = null;
  let deep = false;

  const border = (inset: number, rad: number, lw: number) => {
    g.lineWidth = lw * S;
    g.beginPath();
    g.roundRect(inset * S, inset * S, w - inset * 2 * S, h - inset * 2 * S, rad * S);
    g.stroke();
  };

  if (spec.kind === 'card') {
    // A card carries no words in its metal: they are in the page, over it. Its face, bead, rail and band are worked
    // out in the shader from these numbers.
    const shape = spec.card ?? { aspect: 2 };
    const E = CARD.edges[shape.edge ?? 'thin'];
    deep = shape.edge === 'deep';
    S = (cssW / CARD.width) * dpr;
    radius = CARD.radius * S;
    const ww = CARD.width - 2 * E.pad;
    const wh = ww / shape.aspect;
    bead = E.rim * S;
    bezel = CARD.bezel * S;
    if (shape.beside) {
      // Only the corner the window shares with the card is round.
      const [l, t, bw, bh] = besideWindow(shape.beside, cssW, shape.edge).map((v) => v * dpr);
      win = [l + bw / 2, t + bh / 2, bw / 2, bh / 2];
      winR = (CARD.radius - E.pad) * S;
      winRb = winRs = CARD.winRb * S;
      // A narrower picture is sunk less, by its share of the card: the shadow its wall throws keeps its share of it.
      winDepth = (E.depth * bw) / (ww * S);
      strip = [l + bw / 2, (shape.beside[1] + shape.beside[2] / 2) * dpr, bw / 2, (shape.beside[2] / 2) * dpr];
    } else if (!shape.plain) {
      win = [w / 2, (E.pad + wh / 2) * S, (ww / 2) * S, (wh / 2) * S];
      winR = (CARD.radius - E.pad) * S;
      winRb = CARD.winRb * S;
      winDepth = E.depth;
      const sh = Math.max(CARD.strip * S, (shape.stripH ?? 0) * dpr);
      strip = [w / 2, cardPicture(shape) * S + sh / 2, (ww / 2) * S, sh / 2];
    }
    // Placed from the picture's window, not from the card: it stands over the picture wherever the picture is. A
    // thin bead has no room for it. 1.5: where the metal begins, in from the card's edge, as the shaders have it.
    if (film && win && deep) {
      const top = 1.5 * S, foot = win[1] - win[3], tall = FILM.tall * (foot - top), reach = FILM.reach * tall;
      const x = win[0] - reach / 3, y = (top + foot) / 2;
      g.beginPath();
      g.moveTo(x, y - tall / 2);
      g.lineTo(x + reach, y);
      g.lineTo(x, y + tall / 2);
      g.closePath();
      g.fill();
    }
  } else if (spec.kind === 'bar' || spec.kind === 'control') {
    const D = DESIGN[spec.kind];
    S = (cssH / D.height) * dpr;
    radius = D.radius * S;
    const size = D.label * S, track = (spec.kind === 'bar' ? 0.34 : 0.08) * D.label * S, base = h / 2 + size * 0.36;
    g.font = `600 ${size}px ${SORA}`;
    if (spec.out) {
      const words = spacedWidth(g, spec.label ?? '', track), left = w / 2 - (words + (OUT.gap + OUT.side) * size) / 2;
      spaced(g, spec.label ?? '', left, base, track);
      outArrow(g, left + words + OUT.gap * size, base - OUT.rise * size, size);
    } else spaced(g, spec.label ?? '', w / 2, base, track, 'center');
    if (spec.kind === 'bar') {
      screws = [[22 * S, h / 2, 6 * S, 0.6], [w - 22 * S, h / 2, 6 * S, 2.2]];
      if (f === 'aged') { border(7, 6, 1.2); }
    } else {
      border(5, 7, 1);
    }
  } else if (spec.kind === 'frame') {
    // A picture frame: the window fills the plate, with an engraved nameplate band below it.
    const D = DESIGN.plate;
    // Sized by the shorter side, so a wide frame keeps a portrait frame's border and nameplate.
    S = (Math.min(cssW, cssH * 0.8) / D.width) * dpr;
    radius = D.radius * S;
    const m = 46 * S, band = 84 * S;
    win = [w / 2, (m + h - band) / 2, w / 2 - m, (h - band - m) / 2];
    border(15, 9, 3); border(21, 5, 1);
    // Never smaller than a readable size, however small the frame.
    const lab = Math.max(15 * S, 11 * dpr);
    g.font = `500 ${lab}px ${SORA}`;
    spaced(g, spec.label ?? '', w / 2, h - band / 2 + lab * 0.36, 0.3 * lab, 'center');
    const r = 24 * S, rr = 5.2 * S;
    screws = [[r, r, rr, -9], [w - r, r, rr, -9], [r, h - r, rr, -9], [w - r, h - r, rr, -9]];
  } else {
    const D = DESIGN[spec.kind];
    const small = spec.kind === 'placard';
    const stacked = !!spec.window && cssH > cssW * 0.9;
    // A plate with a window beside its words is designed 960 wide; its words keep the size they have on a 640 plate.
    S = (cssW / (spec.window && !stacked && !small ? WINDOW_DESIGN_WIDTH : D.width)) * dpr;
    radius = D.radius * S;
    const pad = D.pad * S;
    let tx0 = pad;
    let tx1 = w - pad;
    let ty0 = pad;
    const ty1 = h - pad;
    if (spec.window) {
      const m = (small ? 20 : 50) * S;
      const [x0, y0, x1, y1] = stacked ? [m, m, w - m, h * 0.52] : [w * 0.47, m, w - m, h - m];
      win = [(x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / 2, (y1 - y0) / 2];
      if (stacked) ty0 = y1 + 40 * S;
      else tx1 = x0 - 30 * S;
    }
    // The panel finish sinks a bronze panel inside a brushed brass frame.
    if (f === 'panel') {
      const inset = (small ? 12 : 18) * S;
      pn.beginPath();
      pn.roundRect(inset, inset, (win ? tx1 + 14 * S : w - inset) - inset, h - inset * 2, (small ? 7 : 10) * S);
      pn.fill();
    }
    if (f === 'aged') { if (small) border(7, 6, 1.8); else { border(15, 9, 3); border(21, 5, 1); } }
    if (f === 'polished') border(small ? 7 : 30, small ? 6 : 7, small ? 1.1 : 1.4);
    if (f === 'bronze') border(small ? 9 : 16, small ? 6 : 9, small ? 1.2 : 1.6);

    const lab = D.label * S;
    const colW = tx1 - tx0;
    if (spec.label) monoLine(g, spec.label, tx0, ty0 + lab, lab, colW, 0.13);
    if (spec.facts) monoLine(g, spec.facts, tx0, ty1, D.facts * S, colW, 0.12);
    if (spec.big) {
      const weight = f === 'panel' || f === 'bronze' ? 600 : 500;
      // A plain plate (no window) sets its reason larger, so the words fill the plate.
      const size = (spec.kind === 'plate' && spec.window ? DESIGN.plate.bigWin : spec.kind === 'plate' ? D.big * 1.3 : D.big) * S;
      const top = ty0 + lab * (small ? 2.9 : 2.4);
      // A placard keeps room for a facts line even without one, so long words never crowd its border.
      const bottom = ty1 - (spec.facts || small ? D.facts * S * 2.6 : 0);
      const lead = 1.14;
      const { size: fs, lines } = fit(g, spec.big, weight, size, tx1 - tx0 - (small ? 0 : 12 * S), bottom - top, D.maxLines, lead);
      g.font = `${weight} ${fs}px ${SORA}`;
      const block = lines.length * fs * lead;
      const y0 = small ? top + fs * 0.95 : top + (bottom - top - block) / 2 + fs * 0.92;
      lines.forEach((ln, i) => spaced(g, ln, tx0, y0 + i * fs * lead, -0.012 * fs));
    }
    const o = (small ? 16 : 24) * S;
    if (f === 'polished') screws = small ? [[14 * S, 14 * S, 4.2 * S, 0.9], [w - 14 * S, 14 * S, 4.2 * S, 0.5], [14 * S, h - 14 * S, 4.2 * S, 1.6], [w - 14 * S, h - 14 * S, 4.2 * S, 2.2]] : [[16 * S, 16 * S, 7 * S, 0.6], [w - 16 * S, 16 * S, 7 * S, 2.1], [16 * S, h - 16 * S, 7 * S, 1.3], [w - 16 * S, h - 16 * S, 7 * S, 2.8]];
    if (f === 'aged') { const r = small ? 14 * S : o * 1.2; const rr = (small ? 3.6 : 5.2) * S; screws = [[r, r, rr, -9], [w - r, r, rr, -9], [r, h - r, rr, -9], [w - r, h - r, rr, -9]]; }
  }
  winR = winR || 10 * S;
  return { w, h, S, glyphs: alpha(g, w, h), panel: alpha(pn, w, h), win, winR, winRb: winRb || winR, winRs: winRs || winR, winDepth, strip, bead, bezel, deep, screws, radius };
}
