// The place Skills' desk stands in (src/config/room.ts, src/components/Room.tsx), held to how its sheets go by,
// to where they rest, to when it is there, to what it may cost and to what lights it. Until Dec 8 the desk stood
// on a pool of light in the page's flat dark. Since then one picture of a place lies behind it, cut into sheets by
// depth: the fall under the ledge, the far wall, and the floor with its kerb and the wall at its left. Nothing in
// the page turns red when a sheet comes to go by at a pace of its own making, when a sheet's edge comes into the
// window, when its pictures are sent with the first screen or when the room is left lit. This turns red then:
//
//   a sheet goes by at a pace that is not one of the hung pieces' (src/config/hung.ts), the furthest is not the
//   slowest, or what stands with the page is moved;
//   the pass is not the hung pieces' own: another reach, another sum, or a box other than the picture's own, so
//   that a sheet would not stand where the picture has it when the picture's middle is in the window's middle;
//   the fall is not whole behind the sheets before it on one of his screens: its top or its foot would come into
//   the block while the block is in the window;
//   the room reaches down to the rows, or its four ends do not lie over all of it;
//   an end of it is a picture, is moved, is another colour than the page's ground, is short, is not whole where
//   the room's block ends, or begins inside what a window 3840 px wide shows of its sides;
//   a picture of it is missing, is not the size the plan gives, or the pictures a window is sent weigh more than
//   280,000 bytes in all;
//   a picture of it is changed and the address it is asked for by is not: the name in the addresses is not the
//   one the eight files' own bytes make;
//   its stone is not the site's copper brown: where the room rests, by how light the stone is, its colour is
//   stronger or weaker than that brown, or leans to red or to yellow, or the light in the fall is stronger or
//   redder than a warm light is;
//   anything of it is in the page, or asked for, before the visitor has scrolled an uncovered page and Skills is
//   near, in a window under 1100 px wide, on a handheld, with no 3D, where the desk is a picture, or at ?place=0;
//   one of the desk's two kept pictures, which stand in for the live desk on a narrow screen, is taken with the
//   place behind it and not on the desk's plain floor;
//   a page links its sheet, a file takes its sheet as it is read, a room is built before its rules are there, or
//   the block is not laid by what is written on it until they are;
//   anything of it is shown before every sheet is read into memory, or it comes in other than as one;
//   anything of it is seen before the desk has drawn its first frame, or after the desk is taken down;
//   more than the two sheets that slide are moved, a sheet is moved or kept before it is marked as near, or
//   anything is laid over it or worked out for it as it moves;
//   how much of it is seen is said by anything but the stage's one line, the place is as light before the lamp is
//   lit as after, or it is seen before the stream is near the desk;
//   the stone the stream comes down onto is lit by anything but the stream's end being there: its lit sheet is
//   seen by anything but the stage's one mark, the mark is on before the stream's end is near the slab, or the
//   sheet is not the stone's own, cut from it where the stream meets the slab;
//   the stone's grain is a file, is drawn on a screen that does not draw the picture large, takes more than a
//   little of the stone's light, adds light, or is not cut to the stone that stands with the page;
//   reduced motion leaves anything of it moving, watched for or eased;
//   the desk draws a floor of its own where the room is, or the room where the desk is seen by itself;
//   anything of the stream's names it.
//
// It opens no browser: how the place looks, what a frame costs with it and how many pictures the browser keeps
// are measured on a built site. The pictures' pixels are read with sharp, which comes with Next (package.json
// does not name it; scripts/check-walls.mjs reads its pictures the same way).
//
//   node scripts/check-room.mjs
//
// Prints PASS or FAIL for each rule and exits with 1 on any failure.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

// room.ts and the plans it is held against are TypeScript, and not every Node the site builds on runs TypeScript
// as it stands. So the repository's own TypeScript first writes them out as plain scripts, into a folder of the
// machine's own that is taken away again, and the check reads those (as scripts/check-walls.mjs does).
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const plain = mkdtempSync(path.join(tmpdir(), 'check-room-'));
let R, hung, plan, stills;
try {
  const tsc = path.join(root, 'node_modules/typescript/lib/tsc.js');
  const sources = ['src/config/room.ts', 'src/config/hung.ts', 'src/skills/plan.ts', 'src/config/stills.ts'].map((file) => path.join(root, file));
  execFileSync(process.execPath, [tsc, '--ignoreConfig', '--module', 'commonjs', '--target', 'es2022', '--skipLibCheck', '--outDir', plain, ...sources], { stdio: 'inherit' });
  writeFileSync(path.join(plain, 'package.json'), '{ "type": "commonjs" }\n');
  const need = createRequire(path.join(plain, 'check.cjs'));
  R = need('./config/room.js');
  hung = need('./config/hung.js');
  plan = need('./skills/plan.js');
  stills = need('./config/stills.js');
} finally {
  rmSync(plain, { recursive: true, force: true });
}
const { PICTURE, SHEETS, FILES, DIR, VERSION, ENDS, MOVED, REACH, FOOT, WIDE, AHEAD, REST, ARRIVE, LAND, GRAIN } = R;

let failed = 0;
const check = (name, ok, found) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `: ${found}`}`);
  if (!ok) failed += 1;
};
const read = (file) => readFileSync(path.join(root, file), 'utf8');
const under = (dir) => readdirSync(path.join(root, dir)).flatMap((name) => {
  const file = `${dir}/${name}`;
  return statSync(path.join(root, file)).isDirectory() ? under(file) : /\.(ts|tsx|css)$/.test(name) ? [file] : [];
});
const count = (text, what) => text.split(what).length - 1;
const SHEET = 'src/components/Room.module.css', PART = 'src/components/Room.tsx';
// The stylesheet and the component with what they say in words taken out, so a word in a comment is not read as
// a rule.
const rules = read(SHEET).replace(/\/\*[\s\S]*?\*\//g, '');
const part = read(PART).replace(/^\s*\/\/.*$/gm, '').replace(/\{\/\*[\s\S]*?\*\/\}/g, '');
const stage = read('src/skills/stage.ts').replace(/^\s*\/\/.*$/gm, '');
const desk = read('src/pieces/desk/index.ts').replace(/^\s*\/\/.*$/gm, '');
const lab = read('src/components/lab/SkillsLab.tsx');
// One rule's own lines, by its selector as written.
const rule = (selector) => { const at = rules.indexOf(`\n${selector} {`); return at < 0 ? '' : rules.slice(at, rules.indexOf('}', at)); };
const names = Object.keys(SHEETS);

// ---- how they go by
const paces = MOVED.map((name) => SHEETS[name].pace);
check(`the sheets that slide go by at the hung pieces' own paces, the furthest the slowest: the fall at ${hung.LAYERS.deep.pace} of the page's pace and the far wall at ${hung.LAYERS.far.pace}; the floor, the kerb and the left wall go with the page`,
  MOVED.join() === 'abyss,far' && SHEETS.abyss.pace === hung.LAYERS.deep.pace && SHEETS.far.pace === hung.LAYERS.far.pace && paces.every((p, i) => p < 1 && (i === 0 || p > paces[i - 1]))
    && SHEETS.near.pace === 1 && SHEETS.land.pace === 1 && /abyss: \{[^}]*pace: LAYERS\.deep\.pace \}/.test(read('src/config/room.ts')) && /far: \{[^}]*pace: LAYERS\.far\.pace \}/.test(read('src/config/room.ts')),
  `the fall ${SHEETS.abyss.pace} against ${hung.LAYERS.deep.pace}, the far wall ${SHEETS.far.pace} against ${hung.LAYERS.far.pace}, the floor ${SHEETS.near.pace}, or they are not read from src/config/hung.ts`);
const pct = Math.round(REACH * 100), half = Math.round((0.5 + REACH) * 100);
check(`their pass is the hung pieces' own: view(block -${pct}%), half the picture's height and ${half}vh either way, each by its own lag, and the listener's way has the same sum`,
  REACH === hung.REACH && /'--lag': Math\.round\(\(SHEETS\[name\]\.pace - 1\) \* 1000\) \/ 1000/.test(part) && rules.includes(`animation-timeline: view(block -${pct}%)`) && rules.includes('animation-range: cover 0% cover 100%')
    && rules.includes(`translate: 0 calc(var(--lag) * (50% + ${half}vh))`) && rules.includes(`translate: 0 calc(var(--lag) * (-50% - ${half}vh))`) && /follow\(el, \{ reach: REACH, mark: true \}\)/.test(part) && count(part, 'follow(') === 1
    && /'--gain', `\$\{Math\.round\(\(1 \+ rest\.offsetHeight \/ \(2 \* \(0\.5 \+ REACH\) \* innerHeight\)\) \* 1000\) \/ 1000\}`/.test(part) && rules.includes('translate: 0 calc(var(--pass, 0px) * var(--gain, 1))'),
  `REACH ${REACH} against ${hung.REACH}, or the sheet has another sum`);
// A sheet's pass is measured by the box that carries its lag, and its slide is nothing when that box's middle is
// in the middle of the window. So that box is the picture's own, for both, and a sheet's picture is laid in it
// from the picture's own corner.
check("where the room rests every sheet stands where the picture has it: each pass is measured by the picture's own box, and each sheet is laid from the picture's own corner by its plan",
  /const whole = \{ width: u\(PICTURE\.w \* PICTURE\.unit\), height: u\(PICTURE\.h \* PICTURE\.unit\) \} as CSSProperties;/.test(part) && /className=\{styles\.rest\} data-pass="" data-sheet=\{name\} style=\{\{ \.\.\.whole, /.test(part)
    && /\n\.rest \{\s*position: absolute;\s*left: 0;\s*top: 0;\s*\}/.test(rules) && /\n\.moved \{\s*position: absolute;\s*inset: 0;/.test(rules)
    && /return \{ left: u\(s\.x \* k\), top: u\(s\.y \* k\), width: u\(s\.w \* k\), height: u\(s\.h \* k\) \};/.test(part) && count(part, 'style={box(') === 3 && count(part, 'data-pass') === 2,
  "a pass is measured by another box than the picture's, or a sheet is laid another way");

// ---- what a window can come to see
// The board's unit in a window, as SkillsLab.module.css has it, and where a thing is in CSS pixels from the top of
// Skills. A sheet's slide at a scroll, by the sheet's own sum: nothing when the picture's middle is in the middle
// of the window, and its lag times how far the window's middle is from there, held at the pass's two ends.
const HIS = [[1728, 1117], [2560, 1440], [3840, 2160], [1100, 700]];
const top = PICTURE.y + SHEETS.near.y * PICTURE.unit;
const short = [];
for (const [wide, tall] of HIS) {
  const unit = Math.min(wide, plan.BOARD.most, Math.max(plan.BOARD.least, 2.05 * tall)) / plan.BOARD.w;
  const px = (y) => (PICTURE.y + y * PICTURE.unit) * unit, high = PICTURE.h * PICTURE.unit * unit, mid = px(PICTURE.h / 2);
  const head = top * unit, foot = FOOT * unit;
  for (const name of MOVED) {
    const s = SHEETS[name], lag = s.pace - 1, most = Math.abs(lag) * (high / 2 + (0.5 + REACH) * tall);
    // Every scroll at which anything of the block is in the window, a pixel at a time.
    for (let y = Math.floor(head - tall); y <= Math.ceil(foot); y += 1) {
      const slid = Math.max(-most, Math.min(most, lag * (mid - y - tall / 2)));
      const over = px(s.y) + slid - Math.max(head, y), below = Math.min(foot, y + tall) - (px(s.y + s.h) + slid);
      if (name === 'abyss' && (over > 0 || below > 0)) { short.push(`${wide} by ${tall}: the fall's ${over > 0 ? 'top' : 'foot'} is ${Math.ceil(Math.max(over, below))} px in the block at scroll ${y - Math.round(head)}`); break; }
      if (name === 'far' && over > 0) { short.push(`${wide} by ${tall}: the far wall's top is ${Math.ceil(over)} px in the block at scroll ${y - Math.round(head)}`); break; }
    }
  }
}
check(`on each of his screens (${HIS.map((s) => s.join(' by ')).join(', ')}) the fall is whole behind the sheets before it at every scroll that shows the room, and the far wall's top never comes into it`, !short.length, short.join('; '));
const ends = ENDS.y * PICTURE.unit + PICTURE.y, veilFoot = ends + ENDS.h * PICTURE.unit, right = Math.max(...names.map((n) => SHEETS[n].x + SHEETS[n].w));
check(`the room ends above the rows, and its four ends lie over all of it: the room's foot is at ${FOOT} units and the rows begin at ${plan.SKILLS.rows.t}`,
  FOOT < plan.SKILLS.rows.t && FOOT > plan.SKILLS.rows.t - 12 && Math.abs(ends - top) < 0.01 && veilFoot >= FOOT && ENDS.x <= Math.min(...names.map((n) => SHEETS[n].x)) && ENDS.x + ENDS.w >= right
    && /const block = \{ position: 'absolute', left: 'calc\(50% - 50vw\)', width: '100vw', top: u\(TOP\), height: u\(FOOT - TOP\), /.test(part) && /\n\.room \{[^}]*overflow: clip;/.test(rules),
  `the foot is at ${FOOT}, the ends reach from ${ends.toFixed(1)} to ${veilFoot.toFixed(1)} units, or the block is not cut to itself`);
// The four ends. Each is the page's ground, whole where the room's block ends and clear over the room, drawn by the
// browser from the plan's numbers: no picture, and not in a sheet that moves. In the picture's pixels: the block's
// foot, and what a window 3840 px wide shows of the room's sides.
const footPx = (FOOT - PICTURE.y) / PICTURE.unit, wideUnit = Math.min(3840, plan.BOARD.most) / plan.BOARD.w, perPx = wideUnit * PICTURE.unit;
const seenLeft = -((3840 - wideUnit * plan.BOARD.w) / 2 + PICTURE.x * wideUnit) / perPx, seenRight = seenLeft + 3840 / perPx;
const long = (e) => Math.abs(e.clear - e.ground), steps = ENDS.ease;
check(`the room goes into the page's ground at each of its four ends, evenly and over a long way: the top over ${long(ENDS.top)} px of the picture, the foot over ${long(ENDS.foot)}, the foot under the fall's light over ${long(ENDS.fall)}; each is whole where the block ends, the two sides begin past what a window 3840 px wide shows, and they are the ground's own colour, drawn from numbers and not moved`,
  ENDS.y === SHEETS.near.y && ENDS.h === SHEETS.near.h && ENDS.top.ground === ENDS.y && long(ENDS.top) >= 360 && ENDS.top.clear > 0 && ENDS.top.clear <= 200
    && ENDS.foot.ground <= footPx - 8 && ENDS.fall.ground <= footPx - 8 && long(ENDS.foot) >= 200 && long(ENDS.fall) >= long(ENDS.foot) + 100 && ENDS.fall.from > 2300 && ENDS.fall.from < PICTURE.w
    && ENDS.left.ground === ENDS.x && ENDS.left.clear <= Math.ceil(seenLeft) && ENDS.right.ground === ENDS.x + ENDS.w && ENDS.right.clear >= Math.floor(seenRight)
    && steps.length >= 7 && steps[0] === 1 && steps[steps.length - 1] === 0 && steps.every((a, i) => i === 0 || a < steps[i - 1])
    && part.includes("const ground = (much: number) => (much >= 1 ? 'var(--bg)' : much <= 0 ? 'transparent' : `color-mix(in srgb, var(--bg) ${Number((much * 100).toFixed(1))}%, transparent)`);")
    && part.includes("background: [end('bottom', ENDS.top), end('top', ENDS.foot), `${end('top', ENDS.fall)} right / ${share((ENDS.x + ENDS.w - ENDS.fall.from) / ENDS.w)} 100% no-repeat`, end('right', ENDS.left), end('left', ENDS.right)].join(', '),")
    && /<span className=\{styles\.sheet\} data-ends="" style=\{ENDED\} \/>\n\s*<\/div>\n\s*\)\}/.test(part) && count(part, 'ENDED') === 2 && count(part, 'data-ends') === 1 && !/url\(|#[0-9a-f]{3,8}\b|rgb\(/i.test(part),
  `the top's end is ${long(ENDS.top)} px, the foot's ${long(ENDS.foot)} and whole at ${ENDS.foot.ground} where the block ends at ${footPx.toFixed(1)}, the sides clear at ${ENDS.left.clear} and ${ENDS.right.clear} where the window shows ${seenLeft.toFixed(1)} to ${seenRight.toFixed(1)}, or they are drawn another way`);

// ---- the pictures
// How big a picture is, from its own first bytes: a WebP's first chunk and an AVIF's box of sizes.
const sizeOf = (file) => {
  const b = readFileSync(file);
  if (b.toString('latin1', 0, 4) === 'RIFF') {
    const kind = b.toString('latin1', 12, 16);
    if (kind === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
    if (kind === 'VP8L') { const n = b.readUInt32LE(21); return [1 + (n & 0x3fff), 1 + ((n >> 14) & 0x3fff)]; }
    return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  }
  const at = b.indexOf('ispe', 0, 'latin1');
  return at < 0 ? [0, 0] : [b.readUInt32BE(at + 8), b.readUInt32BE(at + 12)];
};
const KINDS = ['avif', 'webp'], CAP = 280000;
const file = (name, kind) => path.join(root, 'public', DIR, `${name}.${kind}`);
const wrong = names.flatMap((name) => KINDS.flatMap((kind) => {
  if (!existsSync(file(name, kind))) return [`${name}.${kind} is missing`];
  const [w, h] = sizeOf(file(name, kind));
  return w === FILES[name].w && h === FILES[name].h ? [] : [`${name}.${kind} is ${w} by ${h}`];
}));
const shape = names.filter((name) => Math.abs((FILES[name].w / FILES[name].h) / (SHEETS[name].w / SHEETS[name].h) - 1) > 0.01 || FILES[name].w !== SHEETS[name].w || FILES[name].h !== SHEETS[name].h);
check('each sheet has its two pictures, an AVIF and a WebP, of the size the plan gives, which is the size of the box it is laid in, and the room has no other file', !wrong.length && !shape.length && readdirSync(path.join(root, 'public', DIR)).length === names.length * KINDS.length,
  [...wrong, ...shape.map((name) => `${name} is laid in another shape`)].join(', ') || `public${DIR} holds other files`);
const weight = Object.fromEntries(KINDS.map((kind) => [kind, wrong.length ? Infinity : names.reduce((n, name) => n + statSync(file(name, kind)).size, 0)]));
check(`a window is sent no more than ${CAP.toLocaleString('en-US')} bytes for the room, whichever kind it takes (${KINDS.map((kind) => `${kind} ${weight[kind].toLocaleString('en-US')}`).join(', ')})`, KINDS.every((kind) => weight[kind] <= CAP), KINDS.map((kind) => `${kind} ${weight[kind]}`).join(', '));
// The set's name: the eight files' own bytes, the sheets by name and each as an AVIF and then as a WebP, as one
// sum, and the first ten marks of it. It is the name every picture is asked for by, so that a browser which has
// kept a set never draws a sheet of it beside a sheet of another.
const set = wrong.length ? '' : [...names].sort().flatMap((name) => KINDS.map((kind) => readFileSync(file(name, kind)))).reduce((sum, bytes) => sum.update(bytes), createHash('sha256')).digest('hex').slice(0, 10);
check(`each picture is asked for by an address that names the set the eight files are (${set}), so a picture that is changed is asked for anew and never drawn beside one a browser has kept`,
  set !== '' && VERSION === set && count(part, '?v=${VERSION}') === 2 && count(part, 'VERSION') === 3 && !/\.(avif|webp)(?!\?v=\$\{VERSION\})/.test(part),
  set === '' ? 'a picture is missing' : VERSION === set ? 'a picture is asked for by an address without the name' : `the files make ${set} and the plan (VERSION in src/config/room.ts) says ${VERSION}`);

// ---- its colour
// The place is the site's copper brown, and dark. Its lights are warm: the torches' stone is not orange and the
// light in the fall is not red. That is a matter of numbers, and these hold it, in both kinds of picture. The
// three sheets of the place are laid as they rest, each where the picture has it, and every second pixel of the
// picture's own frame each way is read as a colour in CIE Lab (D65): how light it is (L, 0 to 100), how strong
// its colour is (chroma: how far a and b lie from grey) and which way it leans (hue: the angle of a and b, where
// 0 is red and 90 is yellow). The stone is taken by how light it is, in three bands. What is darker than the
// first says little of colour, and what is lighter than the last is flame, or stone a flame lights from near by.
//   stone  all of the frame. In each band the mean chroma lies between two numbers: under the first the stone is
//          grey, over the second it is orange. The hue of each band's mean colour lies between two angles: under
//          the first it leans to red, over the second to yellow. A band with next to no stone in it would hold
//          nothing, so each must have a thousandth of what is read in it.
//   fall   the light that comes up out of the fall, at the frame's lower right (in the picture's pixels). In each
//          band its chroma is no more than a number, and its hue no less than one: under it the light reads as
//          red and hot, which it is not.
const COLOUR = {
  bands: [[14, 22], [22, 32], [32, 45]],
  stone: { least: [17, 22, 32], most: [24, 32, 45], hue: [48.5, 57] },
  fall: { box: [2490, 845, 2738, 1505], most: [31, 42, 58], hue: 46.5 },
};
const LINEAR = Float64Array.from({ length: 256 }, (_, v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
const cube = (t) => (t > 216 / 24389 ? Math.cbrt(t) : ((24389 / 27) * t + 16) / 116);
const tone = (r, g, b) => {
  const R = LINEAR[r], G = LINEAR[g], B = LINEAR[b];
  const x = cube((0.4124564 * R + 0.3575761 * G + 0.1804375 * B) / 0.95047), y = cube(0.2126729 * R + 0.7151522 * G + 0.072175 * B), z = cube((0.0193339 * R + 0.119192 * G + 0.9503041 * B) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
};
const pixels = async (name, kind) => { const { data, info } = await sharp(file(name, kind)).ensureAlpha().raw().toBuffer({ resolveWithObject: true }); return { data, w: info.width, h: info.height }; };
// One kind's colours: for the stone and for the fall, each band's count, mean chroma and the hue of its mean.
const colours = async (kind) => {
  const laid = [];
  for (const name of ['abyss', 'far', 'near']) laid.push({ ...(await pixels(name, kind)), x: SHEETS[name].x, y: SHEETS[name].y });
  const sums = { stone: COLOUR.bands.map(() => [0, 0, 0, 0]), fall: COLOUR.bands.map(() => [0, 0, 0, 0]) };
  const [fx0, fy0, fx1, fy1] = COLOUR.fall.box;
  for (let y = 0; y < PICTURE.h; y += 2) for (let x = 0; x < PICTURE.w; x += 2) {
    let r = 0, g = 0, b = 0, covered = 0;
    for (const s of laid) {
      const sx = x - s.x, sy = y - s.y;
      if (sx < 0 || sy < 0 || sx >= s.w || sy >= s.h) continue;
      const i = (sy * s.w + sx) * 4, a = s.data[i + 3] / 255;
      r += (s.data[i] - r) * a; g += (s.data[i + 1] - g) * a; b += (s.data[i + 2] - b) * a; covered += (1 - covered) * a;
    }
    if (covered < 0.999) continue;
    const [L, A, B] = tone(Math.round(r), Math.round(g), Math.round(b));
    const band = COLOUR.bands.findIndex(([from, to]) => L >= from && L < to);
    if (band < 0) continue;
    for (const where of x >= fx0 && x < fx1 && y >= fy0 && y < fy1 ? ['stone', 'fall'] : ['stone']) { const q = sums[where][band]; q[0] += 1; q[1] += Math.hypot(A, B); q[2] += A; q[3] += B; }
  }
  const mean = (q) => ({ n: q[0], chroma: q[0] ? q[1] / q[0] : NaN, hue: q[0] ? (Math.atan2(q[3], q[2]) * 180) / Math.PI : NaN });
  return { stone: sums.stone.map(mean), fall: sums.fall.map(mean) };
};
const off = [], seen = [];
for (const kind of wrong.length ? [] : KINDS) {
  const c = await colours(kind);
  seen.push(`${kind}: the stone ${c.stone.map((q) => `${q.chroma.toFixed(1)} at ${q.hue.toFixed(1)}`).join(', ')}; the fall ${c.fall.map((q) => `${q.chroma.toFixed(1)} at ${q.hue.toFixed(1)}`).join(', ')}`);
  COLOUR.bands.forEach(([from, to], i) => {
    const s = c.stone[i], f = c.fall[i], band = `L ${from} to ${to}`;
    if (s.n < (PICTURE.w * PICTURE.h) / 4000) off.push(`${kind}: the stone has ${s.n} px at ${band}`);
    else {
      if (!(s.chroma >= COLOUR.stone.least[i] && s.chroma <= COLOUR.stone.most[i])) off.push(`${kind}: the stone's chroma at ${band} is ${s.chroma.toFixed(1)}, not ${COLOUR.stone.least[i]} to ${COLOUR.stone.most[i]}`);
      if (!(s.hue >= COLOUR.stone.hue[0] && s.hue <= COLOUR.stone.hue[1])) off.push(`${kind}: the stone's hue at ${band} is ${s.hue.toFixed(1)}, not ${COLOUR.stone.hue[0]} to ${COLOUR.stone.hue[1]}`);
    }
    if (f.n >= 100) {
      if (!(f.chroma <= COLOUR.fall.most[i])) off.push(`${kind}: the fall's chroma at ${band} is ${f.chroma.toFixed(1)}, over ${COLOUR.fall.most[i]}`);
      if (!(f.hue >= COLOUR.fall.hue)) off.push(`${kind}: the fall's hue at ${band} is ${f.hue.toFixed(1)}, under ${COLOUR.fall.hue}`);
    }
  });
}
check(`the stone is the site's copper brown in both kinds of picture, where the room rests: by how light it is (L ${COLOUR.bands.map((b) => b.join(' to ')).join(', ')}) its chroma is ${COLOUR.stone.least.map((n, i) => `${n} to ${COLOUR.stone.most[i]}`).join(', ')} and its hue ${COLOUR.stone.hue.join(' to ')} degrees; the light in the fall is no stronger than ${COLOUR.fall.most.join(', ')} and no redder than ${COLOUR.fall.hue} degrees`,
  !wrong.length && !off.length, wrong.length ? 'a picture is missing' : `${off.join('; ')} (${seen.join(' | ')})`);
check('a browser takes each as an AVIF if it can and as a WebP if not, from markup the page is given: no picture is one React makes, and none is asked for ahead',
  part.includes('`<picture><source type="image/avif" srcset="${DIR}/${name}.avif?v=${VERSION}"><img src="${DIR}/${name}.webp?v=${VERSION}" alt="" width="${FILES[name].w}" height="${FILES[name].h}" decoding="async"></picture>`')
    && !/<img\b[^`]*\/>|<picture>\s*\{|preload|fetchPriority|new Image\(/.test(part.replace(/`[^`]*`/g, '')) && count(part, 'dangerouslySetInnerHTML') === 3,
  'a picture is built another way');

// ---- when it is there
check(`nothing of it is in the page, or asked for, until the visitor has scrolled an uncovered page and Skills is within ${AHEAD} screens`,
  /const want = asked && live && shown && wide && near;/.test(part) && /const up = want && styles !== NONE;/.test(part) && count(part, 'const up = ') === 1 && /\{up && \(\s*<div className=\{styles\.corner\}/.test(part) && count(part, '{up && (') === 1
    && /let scrolled = scrollY > 0;\s*const look = \(\) => \{ if \(scrolled && !loading\.covered\(\)\) setShown\(true\); \};/.test(part) && /const heard = loading\.subscribe\(look\);/.test(part)
    && /new IntersectionObserver\(\(all\) => \{ if \(all\.some\(\(e\) => e\.isIntersecting\)\) setNear\(true\); \}, \{ rootMargin: `\$\{AHEAD \* 100\}% 0px` \}\)/.test(part) && AHEAD >= 1 && AHEAD <= 3,
  'the room is built before the first scroll, on a covered page, or before Skills is near');
check(`a window under ${plan.BOARD.least} px wide has none, nor has a handheld, a browser with no 3D, a desk that is a picture or ?place=0`,
  WIDE === `(min-width: ${plan.BOARD.least}px)` && /const board = matchMedia\(WIDE\)/.test(part) && /setAsked\(place !== '0' && webgl\(\) && !handheld\(\)\);/.test(part)
    && /\n\.room \{[^}]*display: none;/.test(rules) && new RegExp(`@media \\(min-width: ${plan.BOARD.least}px\\) \\{\\s*\\.room \\{\\s*display: block;\\s*\\}\\s*\\}`).test(rules) && /\n:global\(html\[data-plain\]\) \.room \{\s*display: none;\s*\}/.test(rules)
    && /<Room live=\{!deskPictured\} \/>/.test(lab) && count(lab, '<Room ') === 1,
  'the room can be built where there is no live desk');
// The desk's two kept pictures stand in for the live desk where there is no room: on a narrow screen. So they are
// taken on the desk's plain floor, which is what ?place=0 gives on any screen.
const taken = ['desk', 'deskDark'].filter((name) => new URLSearchParams(stills.STILLS[name]?.route.split('?')[1] ?? '').get('place') !== '0');
check("the desk's two kept pictures are taken on its plain floor, without the place: each one's page is opened with place=0", !taken.length, `${taken.join(', ')} in src/config/stills.ts`);
check(`nothing of it is shown until every sheet is read into memory, and then it comes in as one, once, eased from clear over ${ARRIVE} ms on the site's own curve`,
  /\n\.room:not\(\[data-arrived\]\) \.corner \{\s*opacity: 0;\s*visibility: hidden;\s*\}/.test(rules) && /\n\.corner \{\s*opacity: var\(--desk, 0\);\s*transition: opacity var\(--arrive\) var\(--ease-settle\);\s*\}/.test(rules) && ARRIVE >= 240 && ARRIVE <= 400 && /'--arrive': `\$\{ARRIVE\}ms`/.test(part)
    && /const read = \(img: HTMLImageElement\): Promise<void> => \{\s*const ask = \(more: number\): Promise<void> => img\.decode\(\)\.catch\(\(why: unknown\) => \{ if \(more < 1\) throw why; return ask\(more - 1\); \}\);\s*return ask\(2\);\s*\};/.test(part) && count(part, '.decode()') === 1
    && /void Promise\.all\(\[\.\.\.el\.querySelectorAll<HTMLImageElement>\('img'\)\]\.map\(read\)\)\.then\(\(\) => \{\s*if \(!here\) return;\s*if \(el\.firstElementChild\) void getComputedStyle\(el\.firstElementChild\)\.opacity;\s*setArrived\(true\);\s*\}, \(\) => undefined\);\s*return \(\) => \{ here = false; setArrived\(false\); \};\s*\}, \[up\]\);/.test(part)
    && [...part.matchAll(/setArrived\(([^)]*)\)/g)].map((m) => m[1]).join() === 'true,false' && /data-arrived=\{arrived \? '' : undefined\}/.test(part),
  'a sheet can be seen before the others are read, or the room comes in another way');
// The room's own picture has made-up stone where the desk stands before it, which is true only behind the desk. So
// the room is never seen without the desk: the page hands the desk to the stage only when its making is done,
// which ends with its first frame, and the stage marks the room's block from that alone.
const view = read('src/components/PieceView.tsx').replace(/^\s*\/\/.*$/gm, '');
check('the room is never seen before the desk: every sheet is clear until the desk has drawn its first frame and whenever the desk is taken down, by the one mark the stage writes as it turns, and the change is eased as the arrival is',
  /if \(room\) set\('room:d', room, '--desk', bench \? '1' : '0'\);/.test(stage) && count(stage, "'room:d'") === 1 && count(stage, '--desk') === 1 && !/--desk/.test(part)
    && /if \(P\.desk !== bench\) \{ bench = P\.desk;/.test(stage) && count(stage, 'bench = ') === 1
    && /const holdDesk = \(p: Piece \| null\) => \{ pieces\.current\.desk = p as DeskPiece \| null; \};/.test(lab) && /<PieceView name="desk"[^>]*onPiece=\{holdDesk\}/.test(lab)
    && /await p\.mount\(h, \{[^}]*onReady: ready[^}]*\}\);/.test(view) && count(view, 'onPiece?.(p)') === 1 && view.indexOf('await p.mount(h') > 0 && view.indexOf('await p.mount(h') < view.indexOf('onPiece?.(p)') && /onPiece\?\.\(null\);/.test(view)
    && /await stage\.warm\(slice\);[\s\S]*?\n\s*frame\(\);\s*opts\.onReady\?\.\(\);\s*\},/.test(desk)
    && count(rules, '--desk') === 1 && !/--desk/.test(read('src/config/room.ts')),
  'the mark is not the desk the page hands over, the desk is handed over before it is drawn, or a sheet is seen without the mark');

const cover = read('src/skills/deskCover.ts');
check('a late desk can show its picture only after its cue, while in sight, and only on the wide desktop page',
  stage.includes('host ? deskCover(parts.skills, desk) : undefined') && stage.includes('coverDesk?.show(near > 0 && !bench)')
    && cover.includes('if (handheld() ||') && cover.includes('!entries[entries.length - 1].isIntersecting')
    && cover.includes('window.setTimeout(') && cover.includes('image.src = STILLS.desk.file')
    && read('src/components/lab/SkillsLab.module.css').includes('.still[data-cover] img'),
  'a picture may be asked for before the desk or on a screen with pictures of its own');
check('the late picture leaves as the live desk comes in, at once for reduced motion, and nothing waits after leaving',
  cover.includes('prefers-reduced-motion: reduce') && cover.includes('duration: PIECE_MOUNT.fade')
    && /dispose\(\)[^}]+watch\.disconnect\(\);[^}]+clearTimeout\(timer\);[^}]+clear\(\);/.test(cover)
    && stage.includes('coverDesk?.dispose()'), 'a picture or a request can survive the page');

// ---- what it costs. A sheet that moves is a picture the browser keeps by itself: there are two, and the floor,
// the kerb and the left wall with the room's four ends are what the block itself is painted with.
check('two sheets are moved and no more, and neither is shown, moved or kept until it is marked as near',
  /\n\.moved \{[^}]*visibility: hidden;/.test(rules) && /\n\.rest\[data-near\] > \.moved \{\s*visibility: inherit;\s*\}/.test(rules) && /\.rest\[data-near\] > \.moved \{\s*animation: room-pass linear both;/.test(rules) && count(rules, 'animation: room-pass') === 1
    && /\n\.room\[data-passing\] \.moved \{\s*animation: none;/.test(rules) && /\n\.room\[data-passing\] \.rest\[data-near\] > \.moved \{[^}]*will-change: translate;[^}]*\}/.test(rules) && count(rules, 'will-change') === 1
    && count(rules, 'translate:') === 3 && !/transform|rotate|scale/.test(rules) && !/translate|transform|willChange/.test(part),
  'a sheet is moved or kept without the mark, or something else is moved');
// The grain's picture is written in the sheet as numbers (below): what is in it is no rule of the page's.
const plainRules = rules.replace(/url\("data:[^"]*"\)/g, 'url()');
check('nothing is laid over the room or worked out for it as it moves, and no rule asks the page what it holds: no filter, no shadow, no blend, no mask, no :has()', !/filter|box-shadow|mix-blend|mask|:has\(/.test(plainRules), 'the sheet has a filter, a shadow, a blend, a mask or :has()');
check('nothing here runs each frame or follows the scroll: the one scroll listener is the gate that waits for the first scroll, and it is let go',
  count(part, "addEventListener('scroll'") === 1 && /addEventListener\('scroll', moved, \{ passive: true \}\);\s*return \(\) => \{ heard\(\); removeEventListener\('scroll', moved\); \};/.test(part) && !/requestAnimationFrame|setInterval|setTimeout/.test(part),
  'Room.tsx listens to the scroll for more than its gate, or runs a frame');
check('the room takes no pointer and follows none, reads nothing of the stream, and a browser keeps the page to none of it when the layout changes',
  /\n\.room \{[^}]*pointer-events: none;/.test(rules) && /\n\.room \{[^}]*overflow-anchor: none;/.test(rules) && !/pointer|mouse|touch|hover/i.test(part) && !/:hover|cursor/.test(rules) && !/from '[^']*stream/.test(part) && /aria-hidden="true"/.test(part) && /alt=""/.test(part),
  'the room takes or follows the pointer, reads the stream, or can be what the page is held to');

// ---- what lights it. One number, which is how clear the block is over the page's ground: the stage's.
const dial = /if \(room\) set\('room:o', room, 'opacity', \(ramp\(near, SHOW\.room\) \* \(REST \+ \(1 - REST\) \* ramp\(lit, \[0, SHOW\.pc\[1\]\]\)\)\)\.toFixed\(3\)\);/;
check(`how much of it is seen is the stage's to say, in one line: none before the stream is near the desk, ${REST} of it while the desk is dark, and all of it when the last of the desk's lights is on`,
  dial.test(stage) && count(stage, "'room:o'") === 1 && /const desk = q\('desk'\), room = root\.querySelector<HTMLElement>\('\[data-part="room"\]'\);/.test(stage) && /import \{ LAND, REST \} from '\.\.\/config\/room';/.test(stage)
    && REST >= 0.4 && REST <= 0.8 && /\n\.room \{[^}]*opacity: 0;/.test(rules) && [...rules.matchAll(/opacity: ([^;]+);/g)].map((m) => m[1]).join() === '0,var(--land, 0),var(--desk, 0),0' && !/opacity/.test(part.replace(/getComputedStyle\(el\.firstElementChild\)\.opacity/, ''))
    && /data-part="room"/.test(part),
  `REST is ${REST}, or something else says how clear the room is`);

// ---- the stream's light on the slab. The stone where the stream comes off the wall is in the room twice: as it
// is, in the sheet that stands with the page, and lit, in a small sheet over it. The stage marks the block while
// the stream's end is at the slab, and the lit sheet is as clear as the mark says.
const lit = SHEETS.land, stone = SHEETS.near, meets = (LAND.y - PICTURE.y) / PICTURE.unit, line = (plan.SKILLS.spine - PICTURE.x) / PICTURE.unit;
check(`the stone the stream comes down onto is lit by the stream alone: only while the stream's end is within ${LAND.ahead} units of the slab or past it, by the stage's one mark, and the light comes and goes over ${LAND.ease} ms`,
  /\n\.land \{\s*opacity: var\(--land, 0\);\s*transition: opacity var\(--land-ease\) var\(--ease-settle\);\s*\}/.test(rules) && /'--land-ease': `\$\{LAND\.ease\}ms`/.test(part) && !/--land\b(?!-ease)/.test(part)
    && /if \(!whole && landing\.s < 0\) landing\.s = stream\.nearest\(landing\.x, landing\.y, stream\.reached\('lamp'\)\);\s*set\('room:l', room, '--land', whole \|\| stream\.head\(\) >= landing\.s - landing\.ahead \? '1' : '0'\);/.test(stage) && count(stage, "'room:l'") === 1 && count(stage, '--land') === 1
    && /landing = \{ \.\.\.on\(SKILLS\.spine, LAND\.y, S0\), s: -1, ahead: LAND\.ahead \* k \};/.test(stage) && LAND.ahead >= 40 && LAND.ahead <= 200 && LAND.ease >= 200 && LAND.ease <= 800,
  'the lit stone is seen by something else, or the mark is not the stream\'s end at the slab');
check("the lit stone is the stone's own, where the stream meets the slab: its sheet lies inside the sheet that stands with the page, over it and under the room's four ends, and the meeting place is well inside it",
  lit.x >= stone.x && lit.y >= stone.y && lit.x + lit.w <= stone.x + stone.w && lit.y + lit.h <= stone.y + stone.h && meets > lit.y + 60 && meets < lit.y + lit.h - 60 && line > lit.x + 60 && line < lit.x + lit.w - 60
    && /data-sheet="near"[^\n]*\n\s*<span className=\{`\$\{styles\.sheet\} \$\{styles\.land\}`\} data-sheet="land" style=\{box\('land'\)\} dangerouslySetInnerHTML=\{PICTURES\.land\} \/>\n\s*<span className=\{`\$\{styles\.sheet\} \$\{styles\.grain\}`\} style=\{GRAINED\} \/>\n\s*<span className=\{styles\.sheet\} data-ends=""/.test(part),
  `the meeting place is at the picture's ${line.toFixed(0)}, ${meets.toFixed(0)} and the lit sheet is ${lit.w} by ${lit.h} at ${lit.x}, ${lit.y}, or it is laid elsewhere`);

// ---- the stone's grain. Where the picture is drawn large its stone loses its grain, and a fine one is laid over
// the stone that stands with the page. It is made of numbers in the sheet: noise, of which each pixel's alpha is
// k times the noise less c, and its colour black. So it can only take light, and at most k + c of it.
const noise = /@media \(min-width: 1900px\) and \(min-resolution: 2dppx\), \(min-width: 1900px\) and \(-webkit-min-device-pixel-ratio: 2\) \{\s*\.grain \{\s*display: block;\s*background-image: url\("(data:image\/svg\+xml,[^"]*)"\);\s*background-size: 240px 240px;\s*\}\s*\}/.exec(rules)?.[1] ?? '';
const made = /%3CfeTurbulence type='fractalNoise' baseFrequency='([\d.]+)' numOctaves='\d' seed='\d+' stitchTiles='stitch'\/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 ([\d.]+) 0 0 0 (-[\d.]+)'\/%3E/.exec(noise);
const most = made ? Number(made[2]) + Number(made[3]) : Infinity;
check(`the stone's grain is no file and no box at all but on a screen 1900 px wide and wider with two device pixels and more to a pixel; there it is dark specks from numbers in the sheet, which add no light and take at most ${Number.isFinite(most) ? Math.round(most * 100) : '?'} % of the stone's`,
  /\n\.grain \{\s*display: none;\s*\}/.test(rules) && Boolean(made) && most > 0.1 && most <= 0.35 && Number(made?.[1]) >= 0.5 && /width='240' height='240'/.test(noise) && count(rules, 'url("') === 1 && count(rules, '.grain') === 2
    && !/https?:|\.(png|jpe?g|webp|avif|svg)\b|%3Cimage|href/.test(noise.replace("xmlns='http://www.w3.org/2000/svg'", '')) && count(rules, 'background') === 2,
  'the grain is drawn elsewhere, from a file, or takes or adds more');
const edge = GRAIN.outline, box0 = SHEETS.near;
// Whether two parts of the outline cross: then the grain's cut would be turned inside out there.
const turn = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]));
const crosses = (a, b, c, d) => turn(a, b, c) !== turn(a, b, d) && turn(c, d, a) !== turn(c, d, b);
const tangled = edge.some((p, i) => i > 0 && edge.some((q, j) => j > i + 1 && crosses(edge[i - 1], p, edge[j - 1], q)));
check(`the grain is cut to the stone that stands with the page: its outline runs from the sheet's top to its foot within the sheet and never crosses itself, ${edge.length} points, and it lies over the lit stone and under the room's four ends`,
  edge.length >= 8 && edge[0][1] === box0.y && edge[edge.length - 1][1] >= box0.y + box0.h - 2 && edge.every(([x, y]) => x > box0.x && x < box0.x + box0.w && y >= box0.y && y <= box0.y + box0.h) && !tangled
    && edge.every(([x]) => x >= SHEETS.abyss.x - 20 && x <= PICTURE.w)
    && part.includes("clipPath: `polygon(0 0, ${GRAIN.outline.map(([x, y]) => `${share((x - SHEETS.near.x) / SHEETS.near.w)} ${share((y - SHEETS.near.y) / SHEETS.near.h)}`).join(', ')}, 0 100%)`") && /const GRAINED = \{\s*\.\.\.box\('near'\),/.test(part)
    && count(part, 'styles.grain') === 1 && count(part, 'GRAINED') === 2,
  'the outline leaves the sheet, does not run from its top to its foot, crosses itself, or the grain is laid another way');

// ---- reduced motion
check('with reduced motion nothing slides, nothing is watched for and nothing is eased: every sheet stands where the picture has it',
  /@media \(prefers-reduced-motion: reduce\) \{\s*\.room \.rest > \.moved \{\s*animation: none;\s*visibility: inherit;\s*\}\s*\.corner,\s*\.land \{\s*transition: none;\s*\}\s*\}/.test(rules)
    && /const CALM = '\(prefers-reduced-motion: reduce\)';/.test(part) && /less = matchMedia\(CALM\)/.test(part) && /setCalm\(less\.matches\)/.test(part) && /less\.addEventListener\('change', is\)/.test(part) && /if \(!up \|\| calm \|\| !el\) return;/.test(part),
  'reduced motion is not held');

// ---- how it is joined to the page
check("it is built once, in Skills' own section, before the desk's block; the desk draws no floor of its own where the room is, and keeps its plain floor where it is seen by itself",
  /<h2 id=\{`\$\{id\}-skills`\}[^\n]*\n(\s*\{\/\*[^\n]*\*\/\}\n)?\s*<Room live=\{!deskPictured\} \/>/.test(lab) && lab.indexOf('<Room ') < lab.indexOf('data-part="desk"')
    && /const roomed = wide && way !== '0' && !!h\.closest\('\[data-part="desk"\]'\)\?\.parentElement\?\.querySelector\('\[data-part="room"\]'\);/.test(desk) && /if \(!only && !roomed\) \{\s*const floor = /.test(desk),
  'SkillsLab.tsx builds it elsewhere, or the desk no longer leaves its floor out where the room is');
// The room's rules are no page's: a page that has no room is not to pay for them. A sheet a file takes as it is
// read (import ... from, import '...') is written into a sheet the pages link, and one named in
// src/styles/every-page.ts is every page's. So no file takes it so and the list does not name it: the room's own
// part fetches it, once, the first time a room is to be built, and builds none without it. Until then the block
// wears no class: where it lies is written on it, it is no box where there can be no room, and it is not seen.
const words = (text) => text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|\n)[ \t]*\/\/[^\n]*/g, '$1');
const takers = under('src').filter((name) => /(?:^|\n)[ \t]*(?:import|export)\s[^\n(]*['"][^'"\n]*Room\.module\.css['"]/.test(words(read(name))));
check('no page links its sheet: its rules are fetched with the room, once, the first time one is to be built, no room is built without them, and until then the block is laid by what is written on it',
  !takers.length && !/Room\.module\.css/.test(words(read('src/styles/every-page.ts')))
    && /let fetched: Promise<Rules> \| undefined;\s*const rules = \(\) => \(fetched \?\?= import\('\.\/Room\.module\.css'\)\.then\(\(sheet\) => sheet\.default\)\);/.test(part) && count(part, 'Room.module.css') === 1 && count(part, 'rules()') === 1
    && /const \[styles, setStyles\] = useState<Rules>\(NONE\);/.test(part) && /if \(!want \|\| styles !== NONE\) return;\s*let here = true;\s*void rules\(\)\.then\(\(got\) => \{ if \(here\) setStyles\(got\); \}, \(\) => undefined\);/.test(part) && count(part, 'setStyles(') === 1
    && /const there = asked && live && wide;/.test(part) && /height: u\(FOOT - TOP\), display: there \? undefined : 'none', visibility: up \? undefined : 'hidden', /.test(part)
    && !/\n\.room \{[^}]*(position|left|width|top|height):/.test(rules),
  takers.length ? `${takers.join(', ')} takes the sheet as it is read` : 'the list names the sheet, the room is built without its rules, or the block is laid another way');

// ---- what knows of it
const knows = under('src/stream').filter((name) => /config\/room|components\/Room|data-part="room"|\broom:[old]\b|--land\b|--desk\b/.test(read(name)));
check("nothing of the stream's names it", !knows.length, knows.join(', '));

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
