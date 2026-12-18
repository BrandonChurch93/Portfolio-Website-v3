// The Crucible at Work's foot (src/config/crucible.ts, src/components/Crucible.tsx), held to what it is cut
// from, to what it may cost, to how dark it is at rest, to what lights it and to how the stream is told of it.
// Since Dec 10 two stone channels lie under the line the stream runs down at Work's foot, each on a block and two
// piers, and a bronze bowl hangs between their inner ends, under the button. While that stone stands the stream
// draws no bronze rail there. Nothing in the page turns red when a picture of it is changed and its address is
// not, when a lit copy turns yellow, when the stone is left lit, or when the stream is told to draw no rail where
// no stone stands. This turns red then:
//
//   a place the plan names does not lie in the piece it is a place of, or a picture is not the size the plan
//   gives;
//   a picture of it is missing, another file lies with them, or the pictures a window is sent weigh more than
//   300,000 bytes in the full cut or 200,000 in the slim one;
//   a picture of it is changed and the address it is asked for by is not: the name in the addresses is not the
//   one the 28 files' own bytes make;
//   a window takes another cut than it takes of the quarry;
//   a level of any picture of it, as it is read back from its file, is over 200 of 255, which is the quarry's
//   line: the stream is the brightest thing on the screen;
//   its stone is not warm, or the stream's light on it is yellow and not gold;
//   the stone is light at rest: lighter than the room behind Skills keeps its night;
//   anything of the bowl's picture lies over its rim between the chains, where the stream is seen to fall into
//   it, or the bowl's picture is not whole on its axis from its surface to its foot, where it hides the stream;
//   the stone lies anywhere but where the hung pieces lie, under the stream's drawing, or the bowl's front
//   anywhere but over that drawing, from the bowl's surface down;
//   a piece is moved as the page scrolls, or is held to the window;
//   its piers end on a line, by other steps than the quarry and the room end by, or a colour is laid on them;
//   anything of it is in the page, or asked for, before the visitor has scrolled an uncovered page and Work is
//   near, with no WebGL or while the stream is off; or a tablet is wrongly excluded;
//   the mark by which the stream draws no rail is written before the stone is whole, is left on after the stone
//   is taken down, or is read by the stream more than once; or anything else of the stream's names the Crucible;
//   anything of it is lit at rest, or its light goes with anything but the stream's leading end;
//   reduced motion leaves anything of it eased or moving by itself, or lit where the stream's still has not come;
//   the page has two of it, or it is not laid where it lies: after the page's sections and before the nearer
//   half of the hung pieces;
//   its sheet is not every page's (src/styles/every-page.ts);
//   a word that ships has an em dash in it.
//
// It opens no browser: how the stone looks under the stream, where the stream runs and what a frame costs are
// measured on a built site. The pictures' pixels are read with sharp, which comes with Next (package.json does
// not name it; scripts/check-walls.mjs reads its pictures the same way).
//
//   node scripts/check-crucible.mjs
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

// crucible.ts and the plans it is held against are TypeScript, and not every Node the site builds on runs
// TypeScript as it stands. So the repository's own TypeScript first writes them out as plain scripts, into a
// folder of the machine's own that is taken away again, and the check reads those (as scripts/check-walls.mjs
// does).
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const plain = mkdtempSync(path.join(tmpdir(), 'check-crucible-'));
let C, W, R, G;
try {
  const tsc = path.join(root, 'node_modules/typescript/lib/tsc.js');
  const sources = ['src/config/crucible.ts', 'src/config/walls.ts', 'src/config/room.ts'].map((file) => path.join(root, file));
  execFileSync(process.execPath, [tsc, '--ignoreConfig', '--module', 'commonjs', '--target', 'es2022', '--skipLibCheck', '--outDir', plain, ...sources], { stdio: 'inherit' });
  writeFileSync(path.join(plain, 'package.json'), '{ "type": "commonjs" }\n');
  const need = createRequire(path.join(plain, 'check.cjs'));
  C = need('./crucible.js');
  W = need('./walls.js');
  R = need('./room.js');
  G = need('./gates.js');
} finally {
  rmSync(plain, { recursive: true, force: true });
}
const { PIECES, FILES, DIR, CUTS, VERSION, CHANNEL, BLOCK, PIER, BOWL, FOOT, LIGHT, BOARD, AHEAD, ARRIVE, MARK, OPEN, POOL } = C;
// The stream's own steps are TypeScript too, and are written out the same way: the rules of how the bowl fills and
// how long the stream waits in it run them (as scripts/check-strikes.mjs runs them for the strikes).
const steps = mkdtempSync(path.join(tmpdir(), 'check-crucible-steps-'));
let SIM, ROUTES, CONFIG, routeThroughSkills, join, desk;
try {
  const tsc = path.join(root, 'node_modules/typescript/lib/tsc.js');
  const sources = ['stream/sim', 'stream/route-skills', 'stream/join', 'skills/plan'].map((name) => path.join(root, 'src', name + '.ts'));
  execFileSync(process.execPath, [tsc, '--ignoreConfig', '--module', 'commonjs', '--target', 'es2022', '--skipLibCheck', '--outDir', steps, ...sources], { stdio: 'inherit' });
  writeFileSync(path.join(steps, 'package.json'), '{ "type": "commonjs" }\n');
  const need = createRequire(path.join(steps, 'check.cjs'));
  SIM = need('./stream/sim.js');
  ROUTES = need('./stream/route.js');
  CONFIG = need('./stream/config.js');
  ({ routeThroughSkills } = need('./stream/route-skills.js'));
  ({ join } = need('./stream/join.js'));
  desk = need('./skills/plan.js');
} finally {
  rmSync(steps, { recursive: true, force: true });
}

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
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const PLAN = 'src/config/crucible.ts', SHEET = 'src/components/Crucible.module.css', PART = 'src/components/Crucible.tsx', STREAM = 'src/stream/stream.ts';
// The stylesheet, the component and the stream's file with what they say in words taken out, so a word in a
// comment is not read as a rule.
const rules = read(SHEET).replace(/\/\*[\s\S]*?\*\//g, '');
const part = read(PART).replace(/^\s*\/\/.*$/gm, '').replace(/\{\/\*[\s\S]*?\*\/\}/g, '');
const stream = read(STREAM).replace(/^\s*\/\/.*$/gm, '');
const lab = read('src/components/lab/WholeLab.tsx');

// ---- the plan
// Every place the plan names is a place in the plate, and lies in the piece it is a place of.
const within = (b, x, y) => x >= b.x && x <= b.x + b.w && (y === undefined || (y >= b.y && y <= b.y + b.h));
check('every place the plan names lies in the piece it is a place of: the channel\'s run, where the stream lands in it and where it ends; the block\'s foot; the pier\'s seat; the bowl\'s rim, surface and foot on its axis, which is its box\'s middle line, and its chains inside its box',
  within(PIECES.channel, CHANNEL.run.x, CHANNEL.run.y) && within(PIECES.channel, CHANNEL.land) && within(PIECES.channel, CHANNEL.stop) && CHANNEL.land < CHANNEL.end && CHANNEL.end <= CHANNEL.stop && CHANNEL.run.slope > 0 && CHANNEL.past >= 0
    && within(PIECES.block, BLOCK.on, BLOCK.foot) && within(PIECES.channel, BLOCK.on) && within(PIECES.pier, PIER.at, PIER.seat) && within(PIECES.channel, PIER.at) && PIER.outer < 0 && PIER.tuck >= 0 && PIER.under >= 0
    && [BOWL.rim, BOWL.melt, BOWL.foot].every((y) => within(PIECES.bowl, BOWL.axis, y)) && BOWL.rim < BOWL.melt && BOWL.melt < BOWL.foot && PIECES.bowl.x + PIECES.bowl.w / 2 === BOWL.axis
    && BOWL.chain > 0 && BOWL.axis - BOWL.chain >= PIECES.bowl.x && BOWL.tuck > 0 && BOWL.edge > 0,
  'a place lies outside its piece, or the places of a piece are out of order');
// How many dots a piece has: the larger plate's, two for each of the plan's, and the bowl's 0.65 of them, which is
// what a screen of two dots to the pixel draws it at. A lit copy lies on its stone dot for dot.
const DOTS = 2, BOWL_AT = 0.65, STONES = ['channel', 'block', 'pier', 'bowl'], LIT = ['channel-lit', 'pier-lit', 'bowl-lit'];
const names = Object.keys(FILES);
const sized = (name) => { const at = name === 'bowl' ? DOTS * BOWL_AT : DOTS; return FILES[name].w === Math.round(PIECES[name].w * at) && FILES[name].h === Math.round(PIECES[name].h * at); };
check(`the plan has ${STONES.length} pieces and ${LIT.length} lit copies: a piece's full cut has ${DOTS} dots for each of the plate's, the bowl's ${BOWL_AT} of that, and a lit copy is the size of its stone`,
  same([...names].sort(), [...STONES, ...LIT].sort()) && same(Object.keys(PIECES).sort(), [...STONES].sort()) && STONES.every(sized) && LIT.every((name) => same(FILES[name], FILES[name.replace('-lit', '')])),
  names.map((name) => `${name} ${FILES[name].w} by ${FILES[name].h}`).join(', '));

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
const KINDS = ['avif', 'webp'], NAMES = CUTS.map((c) => c.name);
const file = (name, cut, kind) => path.join(root, 'public', DIR, `${name}-${cut}.${kind}`);
const wanted = names.flatMap((name) => NAMES.flatMap((cut) => KINDS.map((kind) => `${name}-${cut}.${kind}`)));
const there = existsSync(path.join(root, 'public', DIR)) ? readdirSync(path.join(root, 'public', DIR)) : [];
const all = wanted.every((name) => there.includes(name));
check(`every cut of every picture is in public as an AVIF with a WebP beside it, and nothing else is there: ${names.length} pictures in ${NAMES.length} cuts`,
  all && there.length === wanted.length && NAMES.join() === 'full,slim' && DIR === '/media/crucible',
  wanted.filter((name) => !there.includes(name)).map((name) => `${name} is missing`).join(', ') || `public${DIR} holds other files: ${there.filter((name) => !wanted.includes(name)).join(', ')}`);
// The full cut has the plan's dots and the slim one half of them, to the dot.
const wrong = !all ? ['a picture is missing'] : names.flatMap((name) => NAMES.flatMap((cut) => KINDS.flatMap((kind) => {
  const [w, h] = sizeOf(file(name, cut, kind)), at = cut === 'full' ? 1 : 0.5;
  return Math.abs(w - FILES[name].w * at) < 1 && Math.abs(h - FILES[name].h * at) < 1 ? [] : [`${name}-${cut}.${kind} is ${w} by ${h}`];
})));
check('each picture is the size the plan gives: the full cut the plan\'s own dots and the slim cut half of them', !wrong.length, wrong.join(', '));
// What a window is sent: one cut, as one kind, and all seven pictures of it (the right side is the left turned
// over, and takes no file of its own). Both only after the first scroll.
const CAPS = { slim: 200000, full: 300000 };
const weight = (cut, kind) => names.reduce((sum, name) => sum + statSync(file(name, cut, kind)).size, 0);
const sets = !all ? [] : NAMES.flatMap((cut) => KINDS.map((kind) => ({ cut, kind, bytes: weight(cut, kind) })));
check(`a window is sent no more than ${CAPS.slim.toLocaleString('en-US')} bytes for the slim cut and no more than ${CAPS.full.toLocaleString('en-US')} for the full one, as either kind: all ${names.length} pictures, both sides (${sets.map((s) => `${s.cut} ${s.kind} ${s.bytes.toLocaleString('en-US')}`).join(', ')})`,
  sets.length === NAMES.length * KINDS.length && sets.every((s) => s.bytes <= CAPS[s.cut]), sets.filter((s) => s.bytes > CAPS[s.cut]).map((s) => `${s.cut} ${s.kind} ${s.bytes}`).join(', ') || 'a picture is missing');
// The set's name: the 28 files' own bytes, the pictures by name, each in its full cut and then its slim one, each
// as an AVIF and then as a WebP, as one sum, and the first ten marks of it. It is the name every picture is asked
// for by, so that a browser which has kept a set never draws a picture of it beside a picture of another.
const set = !all ? '' : [...names].sort().flatMap((name) => NAMES.flatMap((cut) => KINDS.map((kind) => readFileSync(file(name, cut, kind))))).reduce((sum, bytes) => sum.update(bytes), createHash('sha256')).digest('hex').slice(0, 10);
check(`each picture is asked for by an address that names the set the ${wanted.length} files are (${set}), so a picture that is changed is asked for anew and never drawn beside one a browser has kept`,
  set !== '' && VERSION === set && count(part, '?v=${VERSION}') === 2 && count(part, 'VERSION') === 3 && !/\.(avif|webp)(?!\?v=\$\{VERSION\})/.test(part)
    && part.includes('srcset="${DIR}/${name}-${c.name}.${kind}?v=${VERSION}"') && part.includes('<img src="${DIR}/${name}-${last}.webp?v=${VERSION}"'),
  set === '' ? 'a picture is missing' : VERSION === set ? 'a picture is asked for by an address without the name' : `the files make ${set} and the plan (VERSION in ${PLAN}) says ${VERSION}`);
// Which cut a window takes: the first whose rule holds, as the browser reads the <source> lines, and in each cut
// the AVIF before the WebP. The rule is the quarry's own (src/config/walls.ts), so one window never draws the
// quarry in one cut and the Crucible in the other.
check('a window takes the cut of the Crucible it takes of the quarry, the first whose rule holds, as an AVIF if it can and as a WebP if not; a browser that reads no <source> takes the slim WebP',
  same(CUTS, W.CUTS) && part.includes("const sources = CUTS.flatMap((c) => ['avif', 'webp'].map((kind) => `<source${c.when ? ` media=\"${c.when}\"` : ''} type=\"image/${kind}\"")
    && part.includes('const last = CUTS[CUTS.length - 1].name;') && /alt="" width="\$\{FILES\[name\]\.w\}" height="\$\{FILES\[name\]\.h\}" decoding="async"/.test(part) && count(part, '<picture>') === 1,
  'the cuts are not the quarry\'s, or the pictures are written another way');

// The pictures' pixels, as they are read back from the files.
const pics = {}, unread = [];
if (all) for (const name of wanted) {
  try {
    const { data, info } = await sharp(path.join(root, 'public', DIR, name)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    pics[name] = { data, w: info.width, h: info.height, pic: name.replace(/-(full|slim)\.(avif|webp)$/, '') };
  } catch {
    unread.push(name);
  }
}
// The rules below hold the pictures by their pixels: all of them, or the rules are red.
const seen = all && !unread.length;
const of = (which) => (!seen ? [] : wanted.filter((name) => which.includes(pics[name].pic)));
check(`every picture can be read: ${wanted.length} files`, seen && Object.keys(pics).length === wanted.length, unread.join(', ') || 'a picture is missing');
// THE LEVEL. The stream is the brightest thing on the screen, and nothing of the Crucible may come near it: not
// the full bowl, not the run in a channel. What a pixel lays on the page is its lightest colour times how solid
// it is, and that is held at 200 of 255 or under in every picture, as it is read back from its file: the
// quarry's line (scripts/check-walls.mjs). The lit copies lie on their stone at LIGHT.hold, never over it.
const LEVEL = 200;
const top = (name) => { const { data } = pics[name]; let most = 0; for (let i = 0; i < data.length; i += 4) most = Math.max(most, (Math.max(data[i], data[i + 1], data[i + 2]) * data[i + 3]) / 255); return most; };
const tops = !seen ? [] : wanted.map((name) => ({ name, most: top(name) }));
const brightest = tops.reduce((a, b) => (b.most > a.most ? b : a), { most: 0, name: 'no picture' });
check(`no level of any picture of the Crucible is over ${LEVEL} of 255, as it is read back from its file: the full bowl and the runs in the channels are dimmer than the stream (the highest: ${brightest.most.toFixed(1)}, in ${brightest.name})`,
  tops.length === wanted.length && tops.every((t) => t.most <= LEVEL) && LIGHT.hold > 0 && LIGHT.hold <= 1,
  tops.filter((t) => t.most > LEVEL).map((t) => `${t.name} ${t.most.toFixed(1)}`).join(', ') || 'a picture is missing, or the light is laid on at more than its own level');
// The stone is one warm: copper and bronze, never green, never blue, never grey or white. A cold picture is held
// as the quarry's are: over every block of 16 by 16 pixels that are all solid and together as light as the page's
// ground, or lighter, green and blue are each under WARM.most of red.
const GROUND = 7, BLOCK_OF = 16;
const WARM = { solid: 250, most: 0.9 };
// A picture by its blocks. solid: only blocks whose pixels are all solid are counted, by their own colours.
// Otherwise every block is, by what it lays on the page: a colour times how solid its pixel is.
const blocks = (name, solid) => {
  const { data, w, h } = pics[name], n = BLOCK_OF, out = [];
  for (let j = 0; j + n <= h; j += n) for (let i = 0; i + n <= w; i += n) {
    let r = 0, g = 0, b = 0, most = 0, whole = true;
    for (let y = j; y < j + n; y++) for (let x = i; x < i + n; x++) {
      const at = (y * w + x) * 4, a = solid ? 1 : data[at + 3] / 255;
      if (data[at + 3] < WARM.solid) whole = false;
      r += data[at] * a; g += data[at + 1] * a; b += data[at + 2] * a;
      most += (Math.max(data[at], data[at + 1], data[at + 2]) * data[at + 3]) / 255;
    }
    if (!solid || whole) out.push({ r: r / (n * n), g: g / (n * n), b: b / (n * n), most: most / (n * n) });
  }
  return out;
};
const hues = of(STONES).map((name) => { const lit = blocks(name, true).filter((k) => k.r >= GROUND); return { name, blocks: lit.length, green: Math.max(0, ...lit.map((k) => k.g / k.r)), blue: Math.max(0, ...lit.map((k) => k.b / k.r)) }; });
const warm = (f) => f.blocks > 0 && f.green < WARM.most && f.blue < WARM.most;
const greenest = hues.reduce((a, b) => (b.green > a.green ? b : a), { green: 0, name: 'no picture' }), bluest = hues.reduce((a, b) => (b.blue > a.blue ? b : a), { blue: 0, name: 'no picture' });
check(`every stone of the Crucible is warm: in every cut, as AVIF and as WebP, every block of ${BLOCK_OF} by ${BLOCK_OF} solid pixels that is as light as the page's ground or lighter has less green and less blue than ${WARM.most} of its red (the most green: ${greenest.green.toFixed(2)} of the red, in ${greenest.name}; the most blue: ${bluest.blue.toFixed(2)}, in ${bluest.name})`,
  hues.length === STONES.length * NAMES.length * KINDS.length && hues.every(warm),
  hues.filter((f) => !warm(f)).map((f) => `${f.name}: green ${f.green.toFixed(2)}, blue ${f.blue.toFixed(2)} over ${f.blocks} blocks`).join(', ') || 'a picture is missing');
// The stream's light on it is gold, never yellow, and never white. A lit copy is the light alone, clear where the
// stream lights nothing, so it is held by what it lays on the page: every block of 16 by 16 pixels that lays
// GOLD.from of 255 or more of red has less green than GOLD.green of its red and less blue than GOLD.blue of it.
const GOLD = { from: 40, green: 0.72, blue: 0.5 };
const lights = of(LIT).map((name) => { const lit = blocks(name, false).filter((k) => k.r >= GOLD.from); return { name, blocks: lit.length, green: Math.max(0, ...lit.map((k) => k.g / k.r)), blue: Math.max(0, ...lit.map((k) => k.b / k.r)) }; });
const gold = (f) => f.blocks > 0 && f.green < GOLD.green && f.blue < GOLD.blue;
const yellowest = lights.reduce((a, b) => (b.green > a.green ? b : a), { green: 0, name: 'no picture' });
check(`the stream's light on it is gold and never yellow: in every cut, as AVIF and as WebP, every block of ${BLOCK_OF} by ${BLOCK_OF} pixels of a lit copy that lays ${GOLD.from} of 255 or more of red on the page has less green than ${GOLD.green} of its red and less blue than ${GOLD.blue} of it (the most green: ${yellowest.green.toFixed(3)}, in ${yellowest.name})`,
  lights.length === LIT.length * NAMES.length * KINDS.length && lights.every(gold),
  lights.filter((f) => !gold(f)).map((f) => `${f.name}: green ${f.green.toFixed(3)}, blue ${f.blue.toFixed(3)} over ${f.blocks} blocks`).join(', ') || 'a picture is missing');
// At rest it is cold and dark: the night the room behind Skills keeps. Over a cold picture's solid pixels the
// mean of how light they are is under REST.mean of 255, and no block of 16 by 16 pixels lays more than
// REST.block on the page.
const REST = { mean: 30, block: 100 };
const light = (name) => { const { data } = pics[name]; let sum = 0, n = 0; for (let i = 0; i < data.length; i += 4) if (data[i + 3] >= WARM.solid) { sum += 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]; n += 1; } return n ? sum / n : Infinity; };
const rests = of(STONES).map((name) => ({ name, mean: light(name), block: Math.max(0, ...blocks(name, false).map((k) => k.most)) }));
const dark = (f) => f.mean < REST.mean && f.block <= REST.block;
const lightest = rests.reduce((a, b) => (b.mean > a.mean ? b : a), { mean: 0, block: 0, name: 'no picture' });
check(`at rest the stone is dark: in every cut, as AVIF and as WebP, the solid pixels of a cold picture are under ${REST.mean} of 255 in the mean and no block of ${BLOCK_OF} by ${BLOCK_OF} pixels lays more than ${REST.block} on the page (the lightest: ${lightest.mean.toFixed(1)} in the mean, in ${lightest.name}; the lightest block: ${Math.max(0, ...rests.map((f) => f.block)).toFixed(1)})`,
  rests.length === STONES.length * NAMES.length * KINDS.length && rests.every(dark),
  rests.filter((f) => !dark(f)).map((f) => `${f.name}: ${f.mean.toFixed(1)} in the mean, a block of ${f.block.toFixed(1)}`).join(', ') || 'a picture is missing');
// The bowl. Over its rim, between its chains, nothing of its picture is left: there the stream is seen to fall
// into it. (The plate has the channels' inner ends there, and they are cut out of the bowl.) And on its axis its
// cold picture is whole from its surface to its foot: there its front hides the stream. CLEAR: how far from the
// axis the rim is held clear, and how far over the rim's top, in the plate's dots. WHOLE: how far each side of the
// axis the bronze is held whole, and how far short of the foot's end.
const CLEAR = { reach: 170, over: 4, most: 8 }, WHOLE = { reach: 6, short: 6, least: 250 };
const alpha = (p, x, y) => p.data[(y * p.w + x) * 4 + 3];
const bowls = of(['bowl', 'bowl-lit']).map((name) => {
  const p = pics[name], s = p.w / PIECES.bowl.w, mid = BOWL.axis - PIECES.bowl.x;
  let most = 0, least = 255;
  for (let y = 0; y < Math.floor((BOWL.rim - PIECES.bowl.y - CLEAR.over) * s); y++) for (let x = Math.ceil((mid - CLEAR.reach) * s); x <= Math.floor((mid + CLEAR.reach) * s); x++) most = Math.max(most, alpha(p, x, y));
  for (let y = Math.ceil((BOWL.melt - PIECES.bowl.y + BOWL.edge) * s); y <= Math.floor((BOWL.foot - PIECES.bowl.y - WHOLE.short) * s); y++) for (let x = Math.floor((mid - WHOLE.reach) * s); x <= Math.ceil((mid + WHOLE.reach) * s); x++) least = Math.min(least, alpha(p, x, y));
  return { name, most, least, cold: p.pic === 'bowl' };
});
const poured = (f) => f.most < CLEAR.most && (!f.cold || f.least >= WHOLE.least);
check(`the stream is seen to fall into the bowl and is not seen through it: over the rim, ${CLEAR.reach} dots of the plate each side of the axis, no pixel of the bowl's pictures is more solid than ${CLEAR.most} of 255, and on the axis the cold bowl is whole from its surface to its foot`,
  bowls.length === 2 * NAMES.length * KINDS.length && bowls.every(poured),
  bowls.filter((f) => !poured(f)).map((f) => `${f.name}: ${f.most} over the rim${f.cold ? `, ${f.least} on the axis` : ''}`).join(', ') || 'a picture is missing');

// ---- where it lies
// The stone lies where the hung pieces and the quarry lie, over the page and under the stream's drawing, and the
// bowl's front over that drawing: the stream's canvas is at 3 (src/stream/stream.ts).
check('the stone lies where the hung pieces lie, over the page and under the stream\'s drawing, and the bowl\'s front over it: the block has no level and no height of its own, its pieces are at 2, the stream\'s canvas at 3 and the front at 4',
  /\n\.crucible \{\s*position: absolute;\s*inset: 0 0 auto;\s*height: 0;\s*display: none;\s*pointer-events: none;/.test(rules) && /\n\.bowl,\s*\.side,\s*\.front \{\s*position: absolute;\s*z-index: 2;/.test(rules)
    && /\n\.front \{\s*z-index: 4;/.test(rules) && count(rules, 'z-index') === 2 && /canvas\.style\.cssText = `[^`]*;z-index:3`;/.test(stream),
  'the block has a height or a level, a piece has another level, or the stream\'s canvas is not at 3');
// The front is the bowl's own picture again, in the bowl's own box, seen from the bowl's surface down.
check('the bowl\'s front is the bowl\'s own picture in the bowl\'s own box, seen from the row of the bowl\'s surface down, eased in there, and nowhere in the bowl\'s opening: above it the stream is seen, in the opening what stands in the bowl, and from there to the foot the stream is behind the bronze',
  /\n\.front \{\s*z-index: 4;\s*mask-image: linear-gradient\(to bottom, transparent calc\(var\(--from\) - var\(--edge\)\), #000 calc\(var\(--from\) \+ var\(--edge\)\)\), radial-gradient\(ellipse var\(--hole\), transparent calc\(100% - 1\.5px\), #000 100%\);\s*mask-composite: intersect;\s*\}/.test(rules)
    && part.includes("<span className={styles.front} data-piece=\"front\" style={{ ...at(plan.bowl), ...hole, '--from': `${plan.melt}px`, '--edge': `${plan.edge}px` } as CSSProperties}>")
    && part.includes('melt: two(rim + (BOWL.melt - BOWL.rim) * size - bowl.top), edge: two(BOWL.edge * size),') && count(part, 'dangerouslySetInnerHTML={PICTURES.bowl}') === 2 && count(part, 'dangerouslySetInnerHTML={PICTURES.bowlLit}') === 2,
  'the front is cut another way, or is another picture than the bowl\'s');
// What stands in the bowl is drawn by the stream, live, in the bowl's opening. So the bowl's lit copy, which has it
// painted, is open there, as the front is: the opening is one ellipse of the plan, written once on both.
check(`what stands in the bowl is the stream's own drawing and no picture: the bowl's lit copy and its front are open over the bowl's opening, one ellipse of the plan (${OPEN.rx} by ${OPEN.ry} dots about ${OPEN.x}, ${OPEN.y}), which lies in the bowl's piece under its rim`,
  /\n\.bowl > \.lit \{\s*mask-image: radial-gradient\(ellipse var\(--hole\), transparent calc\(100% - 1\.5px\), #000 100%\);\s*\}/.test(rules) && count(rules, 'var(--hole)') === 2 && count(rules, 'mask-composite') === 1
    && part.includes("const hole = plan && up ? ({ '--hole': `${plan.hung.open[2]}px ${plan.hung.open[3]}px at ${Math.round((plan.hung.open[0] - plan.bowl.left) * 100) / 100}px ${Math.round((plan.hung.open[1] - plan.bowl.top) * 100) / 100}px` } as CSSProperties) : undefined;")
    && part.includes('<span className={styles.bowl} data-piece="bowl" style={{ ...at(plan.bowl), ...hole }}>') && count(part, '...hole') === 2
    && within(PIECES.bowl, OPEN.x - OPEN.rx, OPEN.y - OPEN.ry) && within(PIECES.bowl, OPEN.x + OPEN.rx, OPEN.y + OPEN.ry) && OPEN.y - OPEN.ry >= BOWL.rim && Math.abs(OPEN.x - BOWL.axis) < 1,
  'the opening is cut another way, or lies outside the bowl');
// The stream falls down one line of the page, and the bowl is hung on it by the middle of its foot's end: so the
// stream comes out of the bowl where the bowl's foot is. What stands in the bowl is under the opening's middle,
// higher when the bowl is full than when it is empty, and the place the leading end waits at is under both and
// over the foot, behind the bronze.
check(`the bowl is hung by the middle of its foot's end (column ${BOWL.spout}) on the line the stream falls down, and what stands in it lies in order: full ${POOL.top} dots under the opening's middle, empty ${POOL.deep}, the leading end's waiting place at row ${POOL.hide}, the foot at ${BOWL.foot}`,
  part.includes('const bowl: Box = { left: snap(mid - (BOWL.spout - V.x) * size), top: snap(rim - (BOWL.rim - V.y) * size), wide: snap(V.w * size), tall: snap(V.h * size) };')
    && part.includes('const hung: Bowl = { x: two(mid), open: [two(bowl.left + (OPEN.x - V.x) * sx), row(OPEN.y), two(OPEN.rx * sx), two(OPEN.ry * sy)], top: two(POOL.top * sy), deep: two(POOL.deep * sy), shrink: POOL.shrink, hide: row(POOL.hide), foot: row(BOWL.foot) };')
    && within(PIECES.bowl, BOWL.spout, BOWL.foot) && Math.abs(BOWL.spout - BOWL.axis) < 2 && BOWL.lean === undefined
    && POOL.top > 0 && POOL.top < POOL.deep && OPEN.y + POOL.deep < POOL.hide && POOL.hide < BOWL.foot && POOL.shrink > 0 && POOL.shrink < 1 && BOWL.melt > OPEN.y && BOWL.melt < OPEN.y + OPEN.ry,
  'the bowl is hung another way, or what stands in it is out of order');
// Every piece goes with the page. Nothing is moved as the page scrolls: the one scroll the component hears is the
// visitor's first, by which it may be built.
// scrollY is read in two places and no more: at the visitor's first scroll, and where the place is measured, for
// how far down the document the page's box begins (the still of reduced motion is lit by it).
check('it goes with the page: no piece is held to the window, moved as the page scrolls or moved by the stylesheet, and the one scroll that is heard is the visitor\'s first',
  !/position: (fixed|sticky)|animation|@keyframes|translate:|rotate:|scale:/.test(rules) && count(part, 'scrollY') === 2 && part.includes('let scrolled = scrollY > 0;') && part.includes('top: two(box.top + scrollY)') && count(part, "addEventListener('scroll'") === 1
    && !/setInterval|scrollTo|onscroll|pageYOffset/.test(part) && count(part, 'transform:') === 2 && part.includes("style={side === 'right' ? { transform: `translateX(${2 * plan.mid}px) scaleX(-1)` } : undefined}")
    && part.includes('transform: `matrix(1, ${plan.shear}, 0, 1, 0, 0)`'),
  'a piece is held to the window or moved');
// Its foot. The piers thin to nothing short of the room behind Skills, by the steps the quarry and the room end
// by, and no colour is laid on them. The bowl hangs clear of the room, or there is no Crucible.
check(`it ends before the room behind Skills begins, on no line: its piers thin to nothing over ${FOOT.ease} units, ${FOOT.short} units short of the room's top, by the ${FOOT.steps.length} steps the quarry and the room end by, with no colour laid on them; the bowl's foot hangs ${FOOT.clear} units clear of the room, and where it cannot at ${FOOT.least} of its size there is no Crucible`,
  same(FOOT.steps, W.ENDS.ease) && same(FOOT.steps, R.ENDS.ease) && FOOT.short > 0 && FOOT.ease > 0 && FOOT.clear > 0 && FOOT.least > 0 && FOOT.least <= 1
    && part.includes('const ground = (there(room) ? room : skills).getBoundingClientRect().top - box.top;') && part.includes('const end = ground - FOOT.short * u, over = FOOT.ease * u;')
    && part.includes('const thin = (from: number, over: number) => `linear-gradient(to bottom, ${FOOT.steps.map(') && /\n\.pier \{\s*overflow: clip;\s*mask-image: var\(--thin\);\s*\}/.test(rules)
    && part.includes('const size = Math.min(reach, (ground - FOOT.clear * u - rim) / deep);') && part.includes('if (!(size >= FOOT.least * reach)) { keep(null); return; }')
    && !/background|box-shadow|filter|mix-blend|backdrop|border/.test(rules),
  'the steps are not the quarry\'s and the room\'s, the piers end another way, or a colour is laid');
// On a sideways tablet the room leaves 372 and 402 px, but the scaled picture ends at 302.
// The fade must end on that picture even when the lamp needs more headroom below it.
{
  const sizes = [[372, 302], [402, 302], [238, 302], [301.5, 302], [-1, 302], [390, 390]];
  const over = FOOT.ease * CONFIG.unitFor(1133, 16);
  const good = sizes.every(([space, rows]) => {
    const p = C.pierCut?.(space, rows, over);
    return p && p.rows === rows && p.tall === Math.max(0, Math.min(space, rows)) && Math.abs(p.from + over - p.tall) < 1e-6;
  });
  check('the last transparent row of a pier is never below the last row of its picture',
    good && part.includes('...pierCut(snap(end - top), snap(P.h * k), over)') && part.includes('thin(p.from, plan.over)'),
    'the pillar ends abruptly before the mask runs out');
}

// ---- when it is there
// The gates meet the wide layout. Either may be a tablet, depending on its orientation.
check('both layouts allow the bowl on touch as well as desktop, only with WebGL and the stream on, after the first scroll of an uncovered page and once Work is near',
  BOARD === `(min-width: 1100px), ${G.GATES}` && BOARD === `${W.BOARD}, ${G.GATES}` && W.BOARD === '(min-width: 1100px)' && AHEAD === W.AHEAD && /@media \(min-width: 1100px\) \{\s*\.crucible \{\s*display: block;\s*\}\s*\}/.test(rules)
    && rules.includes(`@media ${G.GATES} {\n  .crucible {\n    display: block;\n  }\n}`) && count(rules, '@media') === 3
    && /:global\(html\[data-plain\]\) \.crucible \{\s*display: none;\s*\}/.test(rules) && part.includes('const board = matchMedia(BOARD), less = matchMedia(CALM);')
    && part.includes('if (shown || !webgl()) return;') && !/handheld\(|gated\(/.test(part) && part.includes('const look = () => { if (scrolled && !loading.covered()) setShown(true); };')
    && part.includes("const is = () => setRuns(host.dataset.stream === 'on');") && part.includes('rootMargin: `${AHEAD * 100}% 0px`')
    && part.includes('const up = plan !== null && shown && wide && near && runs;') && count(part, '{plan && up && (') === 1,
  'a screen is excluded, or it is built on a plain page, before the first scroll, far from Work or with the stream off');
// It stands only where the stream lays its two rails (`two` in routeThroughWork, src/stream/route.ts), and by
// the stream's own numbers: the rail's, the meeting's and the stream's unit. No number of the route is written
// here a second time.
check('it stands only where the stream lays its two rails, both stones, the rail and the button shown and four cards, and by the stream\'s own numbers for them',
  part.includes('if (!rail || !button || !room || !skills || !there(rail) || !there(button) || stones !== 2 || cards < 4) { keep(null); return; }')
    && part.includes("import { STREAM, unitFor } from '../stream/config';") && part.includes('const R = STREAM.work.rail,') && part.includes('lift = (R.half + STREAM.route.above) * u;')
    && part.includes('meet = low[1] + Math.abs(mid - low[0]) * STREAM.work.meet.slope;') && count(part, 'STREAM.') === 4 && part.includes('line = clock.view.y - plan.top + STREAM.anchor * clock.view.h;') && part.includes('const u = unitFor(innerWidth,'),
  'it is placed by other numbers than the stream\'s, or where the stream has no rail');
// How it arrives: as the quarry does. Nothing is shown before every picture is read into memory.
check(`nothing of it is shown before every picture of it is read into memory, and then all of it comes in as one, over ${ARRIVE} ms, as the quarry does`,
  ARRIVE === W.ARRIVE && /\n\.crucible:not\(\[data-arrived\]\) > \* \{\s*opacity: 0;\s*\}/.test(rules) && /transition: opacity var\(--arrive\) var\(--ease-settle\);/.test(rules)
    && part.includes("const FIRST = 'picture > img';") && part.includes('void Promise.all([...el.querySelectorAll<HTMLImageElement>(FIRST)].map(read)).then(() => {') && count(part, 'setArrived(true)') === 1
    && part.includes('return () => { live = false; setArrived(false); };'),
  'a piece is shown before the pictures are read, or the arrival is not the quarry\'s');

// ---- how the stream is told
// The stream draws no rail, no finial and no bracket while the page carries the mark, and draws them as it always
// did while it does not. So the mark is on only while the stone stands whole under the rail's line: it is written
// after the stone has come in, and taken off in the very step in which the stone is taken down.
check(`the stream is told by one mark on the page (${MARK}): it is written only once the stone has come in, ${ARRIVE} ms and a frame after every picture is read, or at once with reduced motion, and is taken off in the step in which the stone is taken down, before the browser draws again`,
  MARK === 'data-crucible' && count(part, 'MARK') === 3 && count(part, 'useLayoutEffect(') === 2 && /useLayoutEffect\(\(\) => \{\s*const host = page\(\);\s*if \(!host \|\| !up \|\| !arrived\) return;/.test(part)
    && part.includes("const mark = () => host.setAttribute(MARK, '');") && part.includes('const timer = calm ? 0 : window.setTimeout(() => { frame = requestAnimationFrame(mark); }, ARRIVE);') && part.includes('if (calm) mark();')
    && part.includes('return () => { clearTimeout(timer); cancelAnimationFrame(frame); host.removeAttribute(MARK); };') && part.includes('}, [page, up, arrived, calm]);'),
  'the mark is written before the stone is whole, or is not taken off with the stone');
check('the stream reads the mark once, where it places its rails, and with no mark places them as it always did: they stay solids, so its route is the one it had',
  count(stream, 'crucible') === 1 && !/Crucible/.test(stream) && stream.includes("const under = planned?.rails?.(sinceOf) ?? [], stone = host.hasAttribute('data-crucible');")
    && stream.includes('base.posts, stone ? under : under.length ? [...base.rails, ...under] : base.rails, stood,') && count(stream, 'stone ?') === 1,
  'the stream reads the mark elsewhere, more than once, or places its rails another way without it');
const KNOWS = /config\/crucible|\/Crucible['.]|data-crucible|media\/crucible/;
const knows = under('src/stream').filter((name) => name !== STREAM && KNOWS.test(read(name)));
check('nothing else of the stream\'s names it', !knows.length, knows.join(', '));
const HUB = 'src/whole/hub.ts';
const HOME = [PLAN, PART, SHEET, STREAM, HUB, 'src/components/lab/WholeLab.tsx', 'src/styles/every-page.ts', 'src/components/Hung.module.css'];
const others = under('src').filter((name) => !HOME.includes(name) && KNOWS.test(read(name)));
check('nothing else of the site names it: its plan, its pictures and its mark are named by the Crucible, the page it is laid in, the page\'s hub, the list of every page\'s sheets, the stream\'s one line and the one rule that hides the four hung pieces it stands in for (scripts/check-hung.mjs holds that rule)', !others.length, others.join(', '));
// The stream is told of the bowl by the page's hub, which the Crucible tells where the bowl hangs. The hub hands
// the bowl on only while the page carries the mark, so the stream pours into nothing that is not whole; and the
// stream asks each frame, and plans no route again for it.
const hub = read(HUB).replace(/^\s*\/\/.*$/gm, '');
check('the stream is told of the bowl by the page\'s hub and only while the mark stands: the Crucible tells the hub where the bowl hangs when it is whole and takes its word back when it is taken down, the hub hands it on under the mark on a wide page and on a screen of the gates alike, and the stream asks once a frame and plans nothing again for it',
  part.includes('hub.hang(plan.hung);') && part.includes('return () => hub.hang(null);') && part.includes('}, [hub, up, arrived, plan]);') && count(part, 'hub.hang(') === 2 && /useLayoutEffect\(\(\) => \{\s*if \(!up \|\| !arrived \|\| !plan\) return;\s*hub\.hang\(plan\.hung\);/.test(part)
    && hub.includes("import { MARK } from '../config/crucible';") && hub.includes('const bowl = () => (hung && host.hasAttribute(MARK) ? hung : null);') && count(hub, 'bowl,') === 1 && hub.includes('through, bowl });') && count(hub, 'MARK') === 2 && hub.includes('hang: (bowl) => { hung = bowl; },') && count(hub, 'hung') === 4
    && stream.includes('const hangs = opts.bowl ? opts.bowl() : null;') && stream.includes('if (hangs !== bowl) { bowl = hangs; gate = hangs ? gateOf(route, hangs, unit, clock.view.h) : null; sim.hang(gate, inView); }') && count(stream, 'opts.bowl') === 6 && count(stream, 'gateOf(') === 2,
  'the bowl is handed to the stream another way, or without the mark');

// ---- the light
// At rest nothing of it glows: a lit copy is clear, and a channel's is in a box that is not seen. They are seen by
// two marks of the block, which the component sets, and by what it writes on them on the way.
check('at rest nothing of it glows: a lit copy is clear and a channel\'s lit run is not seen, and they are seen only by the block\'s two marks or by what is written on them as the stream\'s end goes by',
  /\n\.lit \{\s*overflow: clip;\s*opacity: 0;\s*\}/.test(rules) && /\n\.wipe \{[^}]*visibility: hidden;\s*\}/.test(rules) && /\n\.crucible\[data-light='on'\] \.lit \{\s*opacity: var\(--hold\);\s*\}/.test(rules)
    && /\n\.crucible\[data-run='on'\] \.wipe \{\s*visibility: visible;\s*\}/.test(rules) && /\n\.wipe\[data-open\] \{\s*visibility: visible;/.test(rules) && count(rules, 'visibility: visible') === 2
    && count(rules, 'opacity: var(--hold)') === 2 && /\n\.run \{[^}]*opacity: var\(--hold\);\s*\}/.test(rules) && count(part, 'data-lit=""') === 3 && count(part, 'data-wipe=""') === 1,
  'a lit copy is seen at rest, or by something else than the two marks');
// The light goes with the stream's leading end, which the page is told of (src/whole/hub.ts): once a frame on the
// site's own clock, after the stream's own listener, and only while a piece is in the window.
check(`its light goes with the stream's leading end and with nothing else: asked of the page's own word of the stream once a frame, on the site's clock and after the stream's listener, only while a piece is in the window; a channel's run is uncovered by two transforms and the bowl's light comes up in ${LIGHT.steps} even steps as the bowl fills, by the stream's own word of how full it is`,
  part.includes('const told = hub.told();') && part.includes('const head = stale ? 0 : calm ? byScroll() : told.head();') && count(part, 'told.nearest(') === 4 && count(part, 'told.level()') === 1 && count(part, 'told.') === 6 && count(part, 'clock.onFrame(look, true)') === 1
    && count(part, 'requestAnimationFrame(') === 1 && part.includes("for (const piece of el.querySelectorAll('[data-piece]')) seen.observe(piece);") && part.includes('else if (!inside.size && off) { off(); off = null; keep(false); }')
    && part.includes('const to = stale ? 0 : Math.max(0, Math.min(whole, Math.round(plan.lands + (head - land) * plan.along + plan.ahead)));')
    && part.includes('const full = stale ? 0 : Math.round(LIGHT.steps * told.level());')
    && part.includes('b.style.transform = part ? `translateX(${to - whole}px)` : \'\';') && part.includes('copies[i].style.transform = part ? `translateX(${whole - to}px)` : \'\';')
    && /\n\.wipe\[data-open\] \{\s*visibility: visible;\s*mask-image: linear-gradient\(to right, #000 calc\(100% - var\(--soft\)\), transparent\);\s*will-change: transform;\s*\}/.test(rules)
    && count(rules, 'will-change') === 2 && LIGHT.steps === 100 && LIGHT.rest > 0 && LIGHT.ahead >= 0 && LIGHT.soft > 0,
  'the light is asked for another way, by another clock, or while nothing of it is in the window');

// A check of Work alone cannot catch the turn towards the lamp starting inside the bronze. Run both
// routes, joined where the page joins them. Coordinates measured with the tablet on its side, in CSS
// pixels. The height added under Work must move Skills and its lamp together, not the bowl or its spout.
{
  const css = read('src/components/lab/SkillsLab.module.css');
  const pad = css.match(/\.page\[data-embed\] \.board\s*\{\s*padding: max\(var\(--u\) \* (\d+), ([\d.]+)rem \+ var\(--u\) \* (\d+)\) 0 0;/);
  const space = (u, rem) => pad ? Math.max(u * +pad[1], rem * +pad[2] + u * +pad[3]) : 420 * u;
  const width = 1133, view = 744, unit = CONFIG.unitFor(width, 16), board = width / desk.BOARD.w;
  const top = 3507.88 + 32 + space(board, 16), leaves = top - desk.SKILLS.lead * board;
  const seam = Number(hub.match(/const SEAM = \{ skills: (\d+),/)?.[1]);
  const work = ROUTES.routeThroughWork({
    title: { l: 390, t: 1973, r: 743, b: 2046 }, bar: { l: 274, t: 2120, r: 859, b: 2227 },
    cards: [2318, 2874].flatMap(t => [199, 582].map(l => ({ l, t, r: l + 352, b: t + 488 }))),
    posts: [{ x: 82, y: 2794, r: 34 }, { x: 1051, y: 2794, r: 34 }],
    rail: { l: 107.75, t: 3460.3, r: 1025.23, b: 3507.88 }, button: { l: 473.21, t: 3400.5, r: 659.76, b: 3456.09 },
    width, unit, bottom: leaves - seam * board, plumb: true,
  });
  const last = work.branches[0], from = { x: last.x[last.n - 1], y: last.y[last.n - 1] };
  const lamp = { x: 268, y: top + 160.65, face: -2.2 };
  const skills = routeThroughSkills({
    width, unit, view, board, from, leaves, x: width / 2, title: top + desk.SKILLS.cue * board, lamp, spine: 96, bottom: top + 2400,
    rows: [780, 932, 1084].map(y => ({ x: 138, y: top + y })), rules: [],
    reflector: { x: 96, y: top + 1240, face: -0.6 }, light: { strike: { x: 1014, y: top + 1320 }, face: 2.4, lens: { x: 970, y: top + 1370 } },
    enter: { x: 760, y: top + 1460 }, shows: { x: 690, y: top + 1690 }, out: { x: 665, y: top + 1820 },
  });
  const path = join(work, skills), br = path.branches[0], land = path.landings.find(p => p.name === 'lamp');
  const bowl = { x: 566.49, open: [566.49, 3564.07, 91.21, 19.1], top: 1.65, deep: 30.73, shrink: POOL.shrink, hide: 3614.19, foot: 3732.43 };
  const gate = SIM.gateOf(path, bowl, unit, view), offset = gate ? Math.abs(br.x[Math.ceil(gate.to / br.step)] - bowl.x) : Infinity;
  check('a sideways tablet fills, holds and pours on the joined route, centred through the spout before turning for the lamp',
    !!pad && !!gate && offset < 2 && gate.enter < gate.at && gate.at < gate.to && gate.to < land?.s && land.x === lamp.x && land.y === lamp.y,
    'no passage through the bowl or offset at its foot: ' + offset + ' px');

  // Width, height, root type and distance from the end of Work to the bottom of the full-size bowl.
  // The desk on a computer has a room that reaches higher than the desk picture on the tablet.
  const screens = [[1100, 680, 16, 192.03], [1133, 744, 16, 192.54], [1280, 900, 16, 194.82],
    [1728, 1117, 17.44, 215.56], [1900, 450, 18.3, 226.64], [2560, 744, 21.6, 266.98],
    [2560, 1440, 21.6, 266.98], [3840, 2160, 28, 346.08]];
  const tight = screens.filter(([w, h, rem, foot]) => {
    const k = Math.min(w, desk.BOARD.most, Math.max(desk.BOARD.least, 2.05 * h)) / desk.BOARD.w;
    const clear = space(k, rem) - foot, room = -(R.PICTURE.y + R.SHEETS.near.y * R.PICTURE.unit);
    return clear < Math.max(room * k + FOOT.clear * CONFIG.unitFor(w, rem), (desk.SKILLS.lead + CONFIG.STREAM.skills.lamp.leave) * k);
  });
  check('wide and short windows leave space for the whole bowl before the room and the first bend', !tight.length, JSON.stringify(tight));
}

// ---- the fill and the wait
// The stream pours into the bowl, the bowl fills as the page is scrolled, and the stream's leading end waits out of
// sight behind the bronze until the bowl is full and the page has been scrolled a little more: only then does it
// leave by the bowl's foot. These rules run the stream's own steps (src/stream/sim.ts) down Work's route as a
// window 1728 px wide has it, with a bowl hung under the meeting as the Crucible hangs it.
{
  const S = CONFIG.STREAM, STEP = CONFIG.STREAM_STEP, P = S.work.pool, unit = CONFIG.unitFor(1728, 16), TALL = 1117;
  const WORK = {
    title: { l: 760, t: 3001, r: 968, b: 3080 }, bar: { l: 430, t: 3197.4, r: 1298, b: 3260 },
    cards: [{ l: 340.8, t: 3373.5, r: 842.2, b: 3925.3 }, { l: 885.8, t: 3373.5, r: 1387.2, b: 3925.3 }, { l: 340.8, t: 3961.7, r: 842.2, b: 4513.5 }, { l: 885.8, t: 3961.7, r: 1387.2, b: 4513.5 }],
    posts: [{ x: 202.3, y: 3890, r: 22 }, { x: 1525.7, y: 3890, r: 22 }], rail: { l: 560, t: 4600, r: 1168, b: 4680 }, button: { l: 790, t: 4690, r: 938, b: 4740 }, width: 1728, bottom: 5200, unit,
  };
  const BUDGET = { ...CONFIG.STREAM_BUDGET.high, loose: 4000, sparks: 20000 };
  const swayed = ROUTES.routeThroughWork(WORK), route = ROUTES.routeThroughWork({ ...WORK, plumb: true });
  const first = route.branches[0], was = swayed.branches[0], meet = route.landings.find((L) => L.kind === 'meet'), mid = (WORK.button.l + WORK.button.r) / 2;
  // The two sides come in to the meeting from the left and the right, and are one from there: that is where the
  // fall under them begins.
  const from = Number.isFinite(route.join[0]) ? Math.ceil(route.join[0] / first.step) + 1 : first.n;
  let off = 0, sway = 0, above = 0;
  for (let i = from; i < first.n; i++) off = Math.max(off, Math.abs(first.x[i] - mid));
  for (let i = from; i < was.n; i++) sway = Math.max(sway, Math.abs(was.x[i] - mid));
  for (let i = 0; i < Math.min(from - 2, was.n); i++) above = Math.max(above, Math.abs(first.x[i] - was.x[i]), Math.abs(first.y[i] - was.y[i]));
  check(`under a bowl the stream falls plumb from where its two sides have met: no step of it is more than 0.01 px off the middle line (the most: ${off.toFixed(4)} px), where with no bowl it sways (by ${sway.toFixed(1)} px), and above the meeting its route is the one it had`,
    !!meet && first.n - from > 20 && off < 0.01 && sway > 1 && above === 0 && read('src/stream/route.ts').includes('P.plumb ? 0 : Infinity') && stream.includes('plumb: !!opts.bowl };'),
    `${off.toFixed(4)} px off the line under a bowl, ${sway.toFixed(2)} px of sway without, ${above} px of change above the meeting`);

  // The bowl, hung as the Crucible hangs it: its opening a little under the meeting, the stream's line through it.
  const top = meet ? meet.y + 40 : 0, sy = 0.6;
  const B = { x: mid, open: [mid, top + (OPEN.y - BOWL.rim) * sy, OPEN.rx * sy, OPEN.ry * sy], top: POOL.top * sy, deep: POOL.deep * sy, shrink: POOL.shrink, hide: top + (POOL.hide - BOWL.rim) * sy, foot: top + (BOWL.foot - BOWL.rim) * sy };
  const G = SIM.gateOf(route, B, unit, TALL), aside = SIM.gateOf(route, { ...B, x: mid + (P.near + 4) * unit }, unit, TALL);
  const wait = Math.min(P.wait * unit, P.most * TALL);
  check(`the stream is told where the bowl is along its own route: where it meets what stands in a full bowl, where its leading end waits and where the foot is, in that order; the bowl fills between two lines of the page and is let go ${P.wait} units of scroll after the second, and never more than ${P.most} of the window's height; and a bowl that does not hang on the stream's line is none`,
    !!G && G.enter > (meet?.s ?? 0) && G.enter < G.at && G.at < G.to && G.to < first.len && G.from < G.brim && Math.abs(G.line - G.brim - wait) < 1e-6 && wait > 0 && Math.abs(G.pace - (G.to - G.at) / P.pace) < 1e-6 && G.rise === P.rise && G.on === P.on && aside === null,
    G ? `enter ${G.enter.toFixed(1)}, waits ${G.at.toFixed(1)}, foot ${G.to.toFixed(1)}, lines ${G.from.toFixed(1)}, ${G.brim.toFixed(1)}, ${G.line.toFixed(1)}` : 'no bowl was found on the route');

  if (G) {
    // Scrolled down at a walking pace: the bowl is seen to fill, the end waits, and then it goes.
    const walk = (sim, line, to, pace, seen) => { const dir = to > line ? 1 : -1; while ((to - line) * dir > 0) { line += dir * pace * STEP; sim.step(line, dir * pace); seen(line); } return line; };
    const sim = new SIM.StreamSim(route, BUDGET, S.seed, S.sizes.facets);
    sim.hang(G);
    let line = G.from - 300;
    sim.settle(line, 10);
    const empty = sim.level === 0 && sim.feed === 0 && !sim.tapped;
    let early = 0, fell = 0, wet = 0, last = 0, goneAt = -1, fullAt = -1, stepsOut = -1, since = 0, most = 0;
    line = walk(sim, line, first.y[first.n - 1] + 500, 300, (l) => {
      if (sim.level < last - 1e-9) fell++;
      last = sim.level;
      if (sim.level > 0 && sim.head[0] < G.enter - 1e-6) wet++;
      if (fullAt < 0 && sim.level >= 1) fullAt = l;
      if (!sim.tapped) { most = Math.max(most, sim.head[0]); if (sim.head[0] > G.at + 1e-6) early++; }
      else if (goneAt < 0) { goneAt = l; if (sim.level < 1 || l < G.line) early++; }
      if (goneAt >= 0 && stepsOut < 0) { since++; if (sim.head[0] >= G.to) stepsOut = since; }
    });
    const end = ROUTES.reachFor(first, line);
    check(`scrolled down, the bowl is empty until the stream reaches it, fills with the scroll and never goes down, and the stream's leading end waits behind the bronze until the bowl is full and the page is ${P.wait} units further on: it is let go at that line and not before, and then makes up the hidden run to the foot in under ${(P.pace + 0.5).toFixed(1)} s`,
      empty && !early && !fell && !wet && fullAt >= G.from && fullAt <= G.line && goneAt >= G.line && goneAt <= G.line + 300 * STEP * 2 && Math.abs(most - G.at) < 0.5 && stepsOut > 0 && stepsOut * STEP < P.pace + 0.5 && Math.abs(sim.head[0] - end) < 2 && sim.level === 1,
      `left early in ${early} steps, went down in ${fell}, full at line ${fullAt.toFixed(1)}, let go at ${goneAt.toFixed(1)} (asked: ${G.line.toFixed(1)}), waited at ${most.toFixed(1)} (asked: ${G.at.toFixed(1)}), ${stepsOut} steps to the foot, ended ${Math.abs(sim.head[0] - end).toFixed(2)} px from where the scroll puts it`);

    // Drawn back above the bowl and brought down again: it is empty again, fills again and the end waits again.
    let high = 0;
    line = walk(sim, line, G.from - 300, 600, () => { high = Math.max(high, sim.level); });
    for (let k = 0; k < 2 / STEP; k++) sim.step(line, 0);
    const back = sim.level === 0 && sim.feed === 0 && !sim.tapped && sim.head[0] < G.enter;
    let again = 0, mid2 = -1;
    line = walk(sim, line, G.brim + wait / 2, 300, () => { if (sim.head[0] > G.at + 1e-6) again++; });
    for (let k = 0; k < 2 / STEP; k++) { sim.step(line, 0); if (sim.head[0] > G.at + 1e-6) again++; }
    mid2 = sim.head[0];
    check('drawn back above the bowl the stream leaves it empty, and brought down again it fills again and waits again: stopped between the line the bowl is full at and the line it is let go at, the bowl stands full and the leading end stays where it waits, however long the page is left there',
      back && !again && Math.abs(mid2 - G.at) < 0.5 && sim.level === 1 && !sim.tapped,
      `empty when drawn back: ${back}; left early in ${again} steps; stands at ${mid2.toFixed(1)} (asked: ${G.at.toFixed(1)}), level ${sim.level}`);

    // A page opened part way down, and the still the stream is with reduced motion, are as the scroll leaves them.
    const lines = [G.from - 50, G.from + (G.brim - G.from) * 0.4, G.brim + wait / 2, G.line + 30];
    const stood = (how) => lines.map((l) => { const a = new SIM.StreamSim(route, BUDGET, S.seed, S.sizes.facets); a.hang(G); if (how === 'settle') a.settle(l, 10); else a.rest(l); return { level: a.level, head: a.head[0], tapped: a.tapped }; });
    const right = (got) => got[0].level === 0 && Math.abs(got[0].head - ROUTES.reachFor(first, lines[0])) < 1e-6
      && Math.abs(got[1].level - 0.4) < 1e-6 && got[1].head <= G.at + 1e-6 && !got[1].tapped
      && got[2].level === 1 && Math.abs(got[2].head - G.at) < 1e-6 && !got[2].tapped
      && got[3].level === 1 && got[3].tapped && Math.abs(got[3].head - ROUTES.reachFor(first, lines[3])) < 1e-6;
    const opened = stood('settle'), still = stood('rest');
    check('a page opened part way down, and the still the stream is with reduced motion, show the bowl as the scroll leaves it, at once: empty above it, as full as the page is scrolled while it fills, full with the leading end waiting until the line it is let go at, and past that line the stream is where the scroll puts it',
      right(opened) && right(still),
      `opened: ${JSON.stringify(opened)}; still: ${JSON.stringify(still)}`);

    // A fast scroll outruns the plate. In sight it must not start full. Even a string of pauses
    // between frames must show the rise, not spend it warming up the simulation out of sight.
    const late = new SIM.StreamSim(route, BUDGET, S.seed, S.sizes.facets);
    late.settle(lines[3], 20);
    const past = late.head[0];
    late.hang(G, true);
    const caught = past > G.to && late.head[0] === G.at && late.level === 0 && !late.tapped;
    const slow = (s, target) => {
      const t = s.time + 0.48;
      s.afterGap(target, t, true);
      for (let k = 0; k < 12 && s.time + STEP <= t + 1e-9; k++) s.step(target, 0);
    };
    const levels = [];
    let skipped = false;
    for (let i = 0; i < 22; i++) {
      slow(late, lines[3]);
      if (late.level < 1 && (late.tapped || late.head[0] > G.at)) skipped = true;
      levels.push(late.level);
    }
    check('a late visible bowl fills before it pours even through missed frames',
      caught && !skipped && levels.filter((n) => n > 0 && n < 1).length >= 5 && late.tapped && late.head[0] > G.to && stream.includes('sim.afterGap(line, t, inView)'),
      `caught: ${caught}, skipped: ${skipped}, levels: ${levels.join(', ')}`);
    const deepVisit = new SIM.StreamSim(route, BUDGET, S.seed, S.sizes.facets);
    deepVisit.settle(lines[3], 20);
    deepVisit.hang(G, false);
    const kept = deepVisit.tapped && deepVisit.level === 1 && deepVisit.head[0] === past;
    deepVisit.settle(lines[0], 21);
    slow(deepVisit, lines[2]);
    const began = deepVisit.level > 0 && deepVisit.level < 1 && !deepVisit.tapped;
    deepVisit.afterGap(lines[3], 24, false);
    check('a deep arrival stays past the spout, while a first jump into view starts the rise',
      kept && began && deepVisit.tapped && deepVisit.level === 1 && deepVisit.head[0] === past,
      `kept: ${kept}, began: ${began}, let go: ${deepVisit.tapped}, level: ${deepVisit.level}`);

    // With no bowl the stream's leading end goes exactly as it did: to the bit, in every step.
    const plain = new SIM.StreamSim(swayed, BUDGET, S.seed, S.sizes.facets), hungOnce = new SIM.StreamSim(swayed, BUDGET, S.seed, S.sizes.facets);
    hungOnce.hang(SIM.gateOf(swayed, B, unit, TALL) ?? G);
    hungOnce.hang(null);
    let differs = 0, l0 = G.from - 400;
    plain.settle(l0, 10); hungOnce.settle(l0, 10);
    for (let k = 0; k < 6 / STEP; k++) {
      l0 += 250 * STEP;
      plain.step(l0, 250); hungOnce.step(l0, 250);
      if (plain.head[0] !== hungOnce.head[0] || plain.head[1] !== hungOnce.head[1] || hungOnce.level !== 0 || hungOnce.feed !== 0) differs++;
    }
    const sim0 = read('src/stream/sim.ts');
    check('with no bowl on its way the stream runs as it always did: its leading ends are where they were in every step, to the bit, and the one place they are asked to be is the scroll\'s own unless a bowl hangs',
      !differs && sim0.includes('const want = reachFor(this.route.branches[b], line), G = this.gate;\n    if (!G) return want;') && count(sim0, 'reachFor(') === 1 && count(sim0, 'this.reach(') === 3,
      `${differs} steps differ, reachFor is named ${count(sim0, 'reachFor(')} times and reach() used ${count(sim0, 'this.reach(')} times`);
  }
}

// ---- reduced motion
check('with reduced motion nothing of it is eased or moves by itself: it comes in at once, the stream is told at once, and its light goes by where the scroll puts the stream\'s leading end, as the stream\'s own still does, written at once',
  /@media \(prefers-reduced-motion: reduce\) \{\s*\.bowl,\s*\.side,\s*\.front \{\s*transition: none;\s*\}\s*\}/.test(rules) && count(rules, 'transition') === 2 && part.includes("const CALM = '(prefers-reduced-motion: reduce)';")
    && !part.includes("el.dataset.light = 'on'; el.dataset.run = 'on';") && count(part, "el.dataset.light = 'on'") === 1 && count(part, "el.dataset.run = 'on'") === 1
    && part.includes('const A = plan.asks, line = clock.view.y - plan.top + STREAM.anchor * clock.view.h;') && part.includes('top: two(box.top + scrollY),') && count(part, 'scrollY') === 2
    && part.includes('if (line < A.land[1]) return land - (A.land[1] - line);') && part.includes('return span(A.melt[1], A.foot[1], melt, foot);')
    && part.indexOf('const byScroll = () => {') > 0 && part.indexOf('const byScroll = () => {') < part.indexOf('const look = () => {\n      if (stale) ask();') && count(part, 'byScroll()') === 1 && part.includes('if (calm) mark();'),
  'something of it is eased, lit all at once or left dark with reduced motion');

// ---- how it is joined to the page
check('the page has one Crucible, laid after its sections and before the nearer half of the hung pieces, made anew when a screen is turned into the gates or out of them, marked as a hung block and hidden from a reader: its pictures have no words',
  /<ContactLab hub=\{hub\} \/>\n(\s*\{\/\*[^\n]*\*\/\}\n)?\s*<Crucible key=\{gates \? 'gates' : 'wide'\} page=\{at\} hub=\{hub\} \/>\n\s*<Hung page=\{at\} part="front" \/>/.test(lab) && count(lab, '<Crucible ') === 1 && lab.includes("import { Crucible } from '../Crucible';")
    && part.includes("<div ref={root} className={styles.crucible} data-hung=\"crucible\" data-arrived={arrived ? '' : undefined} aria-hidden=\"true\" style={all}>") && count(part, 'alt=""') === 1,
  'the Crucible is laid elsewhere, twice, or without its marks');
const every = read('src/styles/every-page.ts');
check('every page has its sheet: its line stands straight after the quarry\'s in src/styles/every-page.ts', every.includes("import '../components/Walls.module.css';\nimport '../components/Crucible.module.css';\n"), 'the line is missing or stands elsewhere');
// No em dash in a word that ships, nor in this check.
const DASH = '\u2014';
const dashed = [PLAN, PART, SHEET, 'scripts/check-crucible.mjs'].filter((name) => read(name).includes(DASH));
check('no word of it has an em dash', !dashed.length, dashed.join(', '));

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
