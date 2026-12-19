// Contact's night ridge, held to what it was let in on. On Dec 11 Brandon chose a picture for the place behind
// the launch pad on his home page: a shelf of cracked rock the pad stands on, a far range of bare hills with a
// small lit city on its skyline, and a sky of fine stars over both (src/config/ridge.ts, src/components/Ridge.tsx).
// It took the place of the far side and of the sky that were there before, and their files went with them. It is
// two pictures and a field of stars dealt by code, laid under Contact in three sheets, two of which go by at a pace
// of their own. He asked four things of it: that it is found, and not there before the stream is; that it is dark,
// as the room behind Skills is; that it has depth without the page sliding hard; and that the pad, the stream's way
// and the launch are as they were. Nothing in the page turns red when one of these gives way. This turns red then:
//
//   a sheet's pace is not taken from the scale the hung pieces keep, the shelf is given a pace, the sheets are laid
//   in another order, or a sheet is moved by more than the stylesheet or one listener that writes one number;
//   the slide begins more than 2 screens before the foot of the page, ends anywhere but at the foot of the page, or
//   the far sheet does not reach far enough under the block to stay whole on its way;
//   the pad's host, its view, the stone, the board, the pad's old box or its kept picture are other than they were,
//   or the pad's place where the ridge stands is other than the one he was shown;
//   the ridge is built anywhere but on the home page's wide board for a computer with a fine pointer, by more than
//   one place, after the board, or with a level of its own; the pad draws its floor or what broke away where the
//   shelf is; the stream's landing is placed by anything but the pad's own box there; or the block is marked for
//   the fire by a second hand;
//   the block is seen before the stream is near: it is clear by anything but the one number the stage writes, that
//   number is worked out from anything but where the stream lands, or it is whole before the stone is lit;
//   anything of it is in the page's first HTML, a picture of it is asked for before Contact is near or fetched
//   ahead, or it is shown before the stars are dealt and both pictures are read;
//   the block begins anywhere but at the top of Contact's section, on the first whole pixel at or under it, or does
//   not cut what is in it to itself;
//   reduced motion lets a sheet slide, the rock light, or the block come up slowly;
//   the fire's light is other than the launch's, outlasts it, or makes the rock lighter than its picture;
//   a picture is missing, has other pixels than the config says, is not of the set the config names, a file that is
//   no picture of it lies in the folder, or a window is sent more of them than it was when he was shown it;
//   a picture is not copper and bronze (a blue, a green, a white or a yellow in it), is lighter than pale gold, is
//   lighter at rest than it was when he was shown it, or ends in a straight line that no sheet takes into the dark;
//   a star is of a colour that is not the site's own, is drawn by lot or by the clock, or is dealt in the way of
//   the page;
//   anything of the far side or of the old sky is left in the repository;
//   one of these files reads anything from the stream, or is written against the house rules (a long dash, the
//   stream called by another name).
//
// It opens no browser. Where each sheet stands on a real screen on the way in and at the foot of the page, how
// clear the block is at each step of the scroll, and what the browser keeps as pictures of its own, are measured
// on a built site.
//
//   node scripts/check-ridge.mjs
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

// The layouts and the ridge's numbers are TypeScript, and not every Node the site builds on runs TypeScript as it
// stands. So the repository's own TypeScript first writes them out as plain scripts, into a folder of the
// machine's own that is taken away again, and the check reads those (as scripts/check-walls.mjs does).
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const plain = mkdtempSync(path.join(tmpdir(), 'check-ridge-'));
let pad, board, ridge, hung, room, colours;
try {
  const tsc = path.join(root, 'node_modules/typescript/lib/tsc.js');
  const sources = ['src/contact/board.ts', 'src/config/ridge.ts', 'src/config/palette.ts'].map((file) => path.join(root, file));
  execFileSync(process.execPath, [tsc, '--ignoreConfig', '--module', 'commonjs', '--target', 'es2022', '--skipLibCheck', '--rootDir', path.join(root, 'src'), '--outDir', plain, ...sources], { stdio: 'inherit' });
  writeFileSync(path.join(plain, 'package.json'), '{ "type": "commonjs" }\n');
  const need = createRequire(path.join(plain, 'check.cjs'));
  pad = need('./pieces/pad/layout.js');
  board = need('./contact/board.js');
  ridge = need('./config/ridge.js');
  hung = need('./config/hung.js');
  room = need('./config/room.js');
  colours = need('./config/palette.js');
} finally {
  rmSync(plain, { recursive: true, force: true });
}
const { HOST, VIEW, STONE, LAUNCH } = pad, { BOARD, CONTACT, PAD, FAR, PAD_FAR } = board, { LAYERS } = hung, { palette } = colours;
const { DIR, VERSION, SIZES, PACE, REACH, AHEAD, RIDGES, HAZE, SHELF, SHELF_AT, LIGHT, FIRE, FOUND, EDGE, DUST, STARS, STAR_HUES, dealt } = ridge;

let failed = 0;
const check = (name, ok, found) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `: ${found}`}`);
  if (!ok) failed += 1;
};
const read = (file) => readFileSync(path.join(root, file), 'utf8');
const under = (dir, kinds = /\.(ts|tsx|css)$/) => readdirSync(path.join(root, dir)).flatMap((name) => {
  const file = `${dir}/${name}`;
  return statSync(path.join(root, file)).isDirectory() ? under(file, kinds) : kinds.test(name) ? [file] : [];
});
const count = (text, what) => text.split(what).length - 1;
// A file with what it says in words taken out, so a word in a comment is not read as a rule.
const bare = (file) => read(file).replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '').replace(/([;{}),])\s*\/\/ .*$/gm, '$1');
const PART = 'src/components/Ridge.tsx', SHEET = 'src/components/Ridge.module.css', NUMBERS = 'src/config/ridge.ts', LAB = 'src/components/lab/ContactLab.tsx';
const LABSHEET = 'src/components/lab/ContactLab.module.css', STAGE = 'src/contact/stage.ts', PADS = 'src/pieces/pad/index.ts', PACKER = 'scripts/ridge-pictures.mjs';
const part = bare(PART).replace(/\{\/\*[\s\S]*?\*\/\}/g, ''), lab = bare(LAB).replace(/\{\/\*[\s\S]*?\*\/\}/g, ''), rules = `\n${bare(SHEET)}`, numbers = bare(NUMBERS);
// What a block of the sheet holds, from the brace after `head` to the one that closes it.
const block = (text, head) => {
  const at = text.indexOf(head);
  if (at < 0) return '';
  let i = text.indexOf('{', at), deep = 0;
  const from = i + 1;
  for (; i < text.length; i++) {
    if (text[i] === '{') deep += 1;
    else if (text[i] === '}' && --deep === 0) return text.slice(from, i);
  }
  return '';
};
// A rule of its own: the block after `head` where `head` is not the last name in a list of names.
const own = (text, head) => {
  for (let at = text.indexOf(head); at >= 0; at = text.indexOf(head, at + 1)) if (text[at - 1] !== ',') return block(text.slice(at), head);
  return '';
};
const n1 = (v) => v.toFixed(1);

// ---- the three sheets and their paces
const lag = (pace) => Math.round((pace - 1) * 1000) / 1000;
check('the sky and the far ridges each go by at a pace of their own, taken from the scale the hung pieces keep: the sky the deepest, the ridges far, and neither faster than the page',
  PACE.sky === LAYERS.deep.pace && PACE.far === LAYERS.far.pace && PACE.sky < PACE.far && PACE.far < 1 && PACE.sky > 0
    && numbers.includes('export const PACE = { sky: LAYERS.deep.pace, far: LAYERS.far.pace } as const;') && numbers.includes("import { LAYERS } from './hung';")
    && part.includes("const pace = (of: number) => ({ '--lag': Math.round((of - 1) * 1000) / 1000 }) as CSSProperties;") && count(part, 'pace(PACE.') === 2,
  `PACE is ${JSON.stringify(PACE)} for the scale's ${LAYERS.deep.pace} and ${LAYERS.far.pace}, or Ridge.tsx hands a pace on by other words`);
const SKY = '<div className={styles.sky} data-layer="sky" data-pass={pass} style={pace(PACE.sky)}>', RANGE = '<div className={styles.far} data-layer="far" data-pass={pass} style={pace(PACE.far)}>';
const ROCK = '<span className={styles.rock} data-layer="shelf" data-plate={SHELF.name} dangerouslySetInnerHTML={PICTURE.shelf} />';
const order = [SKY, RANGE, ROCK, '<span className={styles.foot} />', '<span className={styles.top} />'].map((tag) => part.indexOf(tag));
check('there are three sheets, laid in the order of their depth: the sky, the far ridges, the shelf; the shelf goes with the page (the pad stands on it), and the two sheets that take the block\'s foot and top into the dark lie over all three',
  order.every((at, i) => at > 0 && (!i || at > order[i - 1])) && count(part, 'data-layer=') === 3 && count(part, 'data-pass=') === 2 && !/data-pass/.test(ROCK),
  `in Ridge.tsx the sheets stand at ${order.join(', ')}`);

// ---- the pad as it was, and where it stands with the ridge
const still = createHash('sha256').update(readFileSync(path.join(root, 'public/media/pad-still.webp'))).digest('hex');
check('the pad is drawn as it was: its host, its view, the stone, the board, its box without the ridge and its kept picture',
  HOST.wide === 800 && HOST.up === 132 && VIEW.az === 0 && VIEW.el === 10 && VIEW.back === 3000 && STONE.r === 320 && STONE.edge === 13 && BOARD.w === 1460 && BOARD.least === 1100
    && CONTACT.in === 692 && CONTACT.pad.x === 450 && CONTACT.pad.y === 734 && CONTACT.title.l === 800 && CONTACT.title.t === 131 && CONTACT.title.size === 80
    && CONTACT.plate.l === 800 && CONTACT.plate.t === 230 && CONTACT.plate.w === 520 && CONTACT.plate.h === 514 && CONTACT.h === 803
    && PAD.l === 50 && PAD.w === 800 && PAD.b === 866 && still === '17276b272ace6ff7d09ef5c9c55b3394f8f6ff53175f2fe703c865675ad6e306',
  `HOST ${JSON.stringify(HOST)}, VIEW ${JSON.stringify(VIEW)}, the stone ${STONE.r} and ${STONE.edge}, BOARD ${JSON.stringify(BOARD)}, PAD ${JSON.stringify(PAD)}, CONTACT.h ${CONTACT.h}, the picture ${still.slice(0, 12)}`);
const labRules = `\n${bare(LABSHEET)}`, host = block(labRules, '\n.pad {');
check('where the ridge stands the pad is three quarters its size with its stone 106 units higher, and its box is laid for that: narrower by the same share, its foot higher, and shorter by as much, so its top is where it was',
  FAR.scale === 0.75 && FAR.y === 628 && CONTACT.pad.y - FAR.y === 106 && PAD_FAR.l === 150 && PAD_FAR.w === 600 && PAD_FAR.b === 727 && PAD_FAR.trim === 139 && PAD_FAR.trim === PAD.b - PAD_FAR.b
    && PAD_FAR.l + PAD_FAR.w / 2 === CONTACT.pad.x && PAD_FAR.b - HOST.up * FAR.scale === FAR.y
    && host.includes('bottom: calc(100% - var(--u) * var(--foot));') && host.includes('height: calc((var(--page-max) - var(--u) * 13) * 1.06 + 0.36 * var(--page-max) - var(--u) * var(--trim, 0));')
    && ['100vh', '100lvh'].every((height) => bare('src/styles/global.css').includes('--page-max: ' + height + ';'))
    && count(labRules, '--trim') === 1 && lab.includes("const host = (at: { l: number; w: number; b: number; trim?: number }) => ({ left: u(at.l), width: u(at.w), '--foot': at.b, '--trim': at.trim }) as CSSProperties;"),
  `FAR ${JSON.stringify(FAR)}, PAD_FAR ${JSON.stringify(PAD_FAR)}`);
// The shelf's picture is laid by the stone: the pixel of it the stone's middle stands on is where the board seats
// the stone, and a sharp picture's pixel is no larger than a pixel of his MacBook's screen (1728 px wide at 2).
const dense = (2 * 1728) / BOARD.w;
check('the shelf is laid by the stone: the pixel of its picture that the stone\'s middle stands on is where the board seats the stone, to a hundredth of a unit, and a pixel of its sharp picture is no larger than a pixel of a screen 1728 px wide at a scale of 2',
  Math.abs(SHELF_AT.x + SHELF.stone[0] * SHELF.unit - CONTACT.pad.x) <= 0.01 && Math.abs(SHELF_AT.y + SHELF.stone[1] * SHELF.unit - FAR.y) <= 0.01 && Math.abs(SHELF_AT.w - SHELF.px[0] * SHELF.unit) <= 0.01
    && Math.abs(SHELF_AT.h - SHELF.px[1] * SHELF.unit) <= 0.01 && SHELF.unit * dense <= 1 && SHELF.unit * dense > 0.6 && numbers.includes('x: Math.round((CONTACT.pad.x - SHELF.stone[0] * SHELF.unit) * 100) / 100,')
    && numbers.includes('y: Math.round((FAR.y - SHELF.stone[1] * SHELF.unit) * 100) / 100,'),
  `SHELF ${JSON.stringify(SHELF)} is laid at ${JSON.stringify(SHELF_AT)}; one of its pixels is ${(SHELF.unit * dense).toFixed(3)} of that screen's`);
check('the far ridges lie across the whole board, whole from their skyline down, and the ground under them begins under the lowest of the skyline and over where the picture begins to go out: no star is seen under the skyline, however the two sheets stand to each other',
  RIDGES.at < RIDGES.sky[0] && RIDGES.sky[0] < RIDGES.sky[1] && RIDGES.sky[1] <= RIDGES.ground && RIDGES.ground <= RIDGES.whole && RIDGES.whole < RIDGES.at + (BOARD.w * RIDGES.px[1]) / RIDGES.px[0]
    && RIDGES.px[0] >= 2 * 1728 * 0.75 && block(rules, '\n.ground {').includes('background: var(--bg);') && block(rules, '\n.ground {').includes('bottom: 0;')
    && part.indexOf('<span className={styles.ground} />') > order[1] && part.indexOf('<span className={styles.ground} />') < part.indexOf('<div className={styles.land}>') && part.indexOf('<div className={styles.land}>') < order[2],
  `RIDGES is ${JSON.stringify(RIDGES)}`);

// ---- where it is built, and by whom
const stage = bare(STAGE), pads = bare(PADS);
check('the ridge is built only on the home page\'s wide board, for a computer with a fine pointer that draws the live pad: never on Contact\'s own page, on a handheld, or in a window under the board\'s least width',
  lab.includes("setFar(!alone && !handheld() && matchMedia('(pointer: fine)').matches && webgl());") && count(lab, 'setFar(') === 1 && lab.includes('const [far, setFar] = useState(false);')
    && lab.includes("data-far={far && wide !== null ? (wide ? 'on' : 'off') : undefined} style={host(far && wide ? PAD_FAR : PAD)}") && count(lab, 'PAD_FAR') === 2
    && lab.includes('{far && wide && live && <Ridge root={ridge} contact={section} />}') && count(lab, '<Ridge') === 1
    && lab.includes('const fits = matchMedia(`(min-width: ${BOARD.least}px)`), read = () => setWide(fits.matches);'),
  'ContactLab.tsx builds it, or marks the pad\'s box, by other words');
const builders = under('src').filter((f) => f !== PART && /<Ridge\s+[\w-]+=|<Ridge\s*\/>|import\('[^']*\/Ridge'\)|from '[^']*\/Ridge'/.test(bare(f)));
check('one place builds it, Contact\'s board, and lays it before the board with no level of its own: everything of Contact is drawn over it',
  builders.join(' ') === LAB && lab.indexOf('<Ridge ') > 0 && lab.indexOf('<Ridge ') < lab.indexOf('<div ref={board}') && !/z-index|isolation|will-change: (?!translate)/.test(rules),
  `built in ${builders.join(', ') || 'no file'}, or after the board, or the sheet gives it a level`);
check('where the ridge stands the pad draws no floor of its own, and is told so by the mark on its box alone',
  pads.includes("const ground = () => { floor.visible = !asked && box?.dataset.far !== 'on'; stale = true; };") && pads.includes("const box = h.closest<HTMLElement>('[data-far]'), asked = q.get('far') === '1';")
    && pads.includes("marked.observe(box, { attributes: true, attributeFilter: ['data-far'] });") && count(pads, 'floor.visible') === 1 && /marked\?\.disconnect\(\)|marked\.disconnect\(\)/.test(pads),
  'src/pieces/pad/index.ts shows or hides its floor by other words');
check('where the ridge stands the pad neither makes nor draws what broke away from its stone, told by the same mark on its box; pulled narrower, where it stands on its own floor again, it is given it; and unseen it asks for no frame',
  pads.includes('let shelved = (): boolean => false;') && pads.includes("shelved = () => asked || box?.dataset.far === 'on';") && count(pads, 'shelved = ') === 3
    && pads.includes("const names = only ? [only] : PARTS.filter((name) => name !== 'debris' || !shelved());") && pads.includes('if (there) { there.part.group.visible = !shelved(); stale = true; return; }')
    && pads.includes('if (only || shelved() || making) return;') && count(pads, 'part.group.visible = !shelved();') === 2 && count(pads, 'loaders.debris()') === 1
    && pads.includes('marked = new MutationObserver(() => { ground(); strew(); frame(); });') && count(pads, 'strew();') === 2 && pads.includes("if (name === 'debris' && !part.group.visible) continue;")
    && pads.indexOf("if (name === 'debris' && !part.group.visible) continue;") < pads.indexOf("if (name === 'rocket') {"),
  'src/pieces/pad/index.ts makes or draws its debris by other words');
check('the stage places the stream\'s landing, the seat and the engine\'s light by the pad\'s own box where the ridge stands, as it does in one column',
  stage.includes("const own = narrow || host.dataset.far === 'on';") && stage.includes('kp = own ? (H.r - H.l) / HOST.wide : k;') && stage.includes('mid = own ? { x: (H.l + H.r) / 2, y: H.b - HOST.up * kp } : { x: B.l + CONTACT.pad.x * k, y: top + CONTACT.pad.y * k };')
    && count(stage, 'dataset.far') === 1,
  'src/contact/stage.ts places the pad by other words');
const sources = under('src');
const fire = sources.filter((f) => /data-fire|dataset\.fire/.test(bare(f)) && !f.endsWith('.css'));
const shelfMark = sources.filter((f) => /data-shelf|dataset\.shelf|--shelf\b(?!-)/.test(bare(f)));
check('one hand marks the block while the fire lights it (Contact\'s board); the foot of the page is marked for the stone only where the ridge does not stand, and nothing marks or cuts the foot for the shelf: the rule over the foot is whole there',
  fire.join(' ') === LAB && count(lab, 'data-fire') === 1 && !shelfMark.length && lab.includes('if (!live || alone || (far && wide)) return;') && count(lab, 'foot.dataset.stone') === 2,
  `the block is marked in ${fire.join(', ') || 'no file'}; the foot is still marked or cut for a shelf in ${shelfMark.join(', ') || 'no file'}`);
check('nothing of it follows the pointer: no listener for one, and nothing in the sheet answers one',
  !/pointer(move|down|up|enter|leave|over)|mouse|hover|touch|onPointer|onMouse|lamp|cursor/i.test(part) && !/:hover|:active|cursor|pointer-events: (?!none)/.test(rules) && block(rules, '\n.ridge {').includes('pointer-events: none;'),
  'Ridge.tsx or its sheet answers the pointer');

// ---- it is found by the stream
// The stage alone says how clear the block is, with one number, from where the stream's leading end is on its way
// to the stone: nothing while the page has more than `near` heights of the window to go before the stream lands,
// `rest` of itself as it lands, whole as the stone fills. So the block is never seen before the stream is near.
const clears = sources.filter((f) => f !== STAGE && /\[data-part="ridge"\]|data-part=\\?"ridge\\?"[^>]*opacity/.test(bare(f)) && /opacity/.test(bare(f)));
check('the place is found by the stream: unseen at rest, and the stage alone says how clear its block is, with one number written once a frame only when it changes',
  block(rules, '\n.ridge {').includes('opacity: 0;') && count(stage, 'place.style.opacity') === 1 && stage.includes('if (place !== found.el || clear !== found.clear) { found = { el: place, clear }; place.style.opacity = clear; }')
    && stage.includes('const place = parts.ridge?.() ?? null;') && stage.includes("let found: { el: HTMLElement | null; clear: string } = { el: null, clear: '' };") && !/style\.opacity|opacity:|\.animate\(/.test(part)
    && !clears.length && lab.includes('ridge: () => ridge.current }') && count(lab, 'ridge.current') === 2,
  `the stage writes it by other words, or it is also made clear in ${clears.join(', ') || 'Ridge.tsx'}`);
check(`it comes up over the last ${FOUND.near} heights of the window that the page has to go before the stream lands, read from where the stream's own way ends and not from the stone's place, stands at ${FOUND.rest} of itself as the stream lands (the share the room behind Skills stands at), and is whole only when the stone is lit`,
  FOUND.near >= 0.4 && FOUND.near <= 1 && FOUND.rest === room.REST && FOUND.rest > 0.2 && FOUND.rest < 0.6 && numbers.includes("import { ENDS, REST } from './room';") && /export const FOUND = \{ near: [\d.]+, rest: REST \} as const;/.test(numbers)
    && stage.includes('let lands = 0;') && stage.includes('lands = fall.floor[fall.n - 1];') && count(stage, 'lands') === 3
    && stage.includes('const down = lands + origin.y - clock.view.y - STREAM.anchor * clock.view.h;')
    && stage.includes('const near = on ? 1 : 1 - clamp(down / (FOUND.near * clock.view.h));')
    && stage.includes('const clear = (whole ? 1 : ramp(near, [0, 1]) * (FOUND.rest + (1 - FOUND.rest) * ramp(fill, [0, 1]))).toFixed(3);')
    && stage.includes("import { FOUND } from '../config/ridge';") && count(stage, 'FOUND.') === 3,
  `FOUND is ${JSON.stringify(FOUND)} for the room's ${room.REST}, or the stage works it out by other words`);

// ---- nothing of it in the first HTML, and no picture before Contact is near
check('nothing of it is in the page\'s first HTML, and no star is dealt and no picture of it is in the page or asked for until Contact is within a screen of the window: built after the live pad, placed only once near, and its sheets made only once placed and dealt',
  part.includes('const [calm, setCalm] = useState(true), [near, setNear] = useState(false), [placed, setPlaced] = useState(false);') && part.includes('if (!el || !here || !near) return;')
    && part.includes('const built = placed && field !== null;') && part.includes('{built && (') && count(part, '{built && (') === 1 && part.includes('rootMargin: `${AHEAD * 100}% 0px`') && count(part, 'setNear(') === 1
    && part.includes('if (is) setNear(true);') && AHEAD > 0 && AHEAD <= 1 && lab.includes('const [live, setLive] = useState(false);') && part.startsWith("'use client';"),
  `AHEAD is ${AHEAD}, or Ridge.tsx builds its sheets by other words`);
check('no picture of it is fetched ahead or read in the way of the page: no preload, no priority, and each is read off the main work',
  !/preload|fetchpriority|fetchPriority|loading=\\?"eager|new Image\(/.test(part) && count(part, 'decoding=\\"async\\"') + count(part, 'decoding="async"') === 1 && !/media\/ridge|Ridge/.test(read('src/app/layout.tsx')),
  'Ridge.tsx or the layout asks for a picture early');
check('it is not shown until the stars are dealt and both pictures are read into memory, and a picture that will not come leaves it unseen',
  part.includes("void Promise.all([...el.querySelectorAll('img')].map(read)).then(() => { if (live) el.dataset.read = ''; }, () => undefined);") && count(part, 'dataset.read') === 2
    && block(rules, '\n.all {').includes('visibility: hidden;') && block(rules, '\n.all {').includes('opacity: 0;') && block(rules, '\n.ridge[data-read] > .all {').includes('visibility: visible;')
    && block(rules, '\n.ridge[data-read] > .all {').includes('opacity: 1;') && count(rules, 'visibility:') === 2 && part.includes('const ask = (more: number): Promise<void> => img.decode().catch((why: unknown) => { if (more < 1) throw why; return ask(more - 1); });'),
  'Ridge.tsx or its sheet shows it by other words');
check('a picture is asked for by the name of its set, the sharp one by a screen of 1.5 pixels to a point or more or a window wide enough for the board at its widest, each as an AVIF with the WebP beside it',
  SIZES.map((s) => `${s.name} ${s.by}`).join(', ') === 'sharp 1, plain 2' && SIZES[0].when === '(min-resolution: 1.5dppx), (min-width: 2200px)' && SIZES[1].when === '' && DIR === '/media/ridge'
    && part.includes('const file = (size: string, kind: string) => `${DIR}/${plate.name}-${size}.${kind}?v=${VERSION}`;') && part.includes("SIZES.flatMap((s) => ['avif', 'webp'].map((kind) =>")
    && part.includes('const PICTURE = { ridges: picture(RIDGES), shelf: picture(SHELF) };') && count(part, 'picture(') === 2,
  `SIZES is ${JSON.stringify(SIZES)}, or Ridge.tsx asks for a picture by other words`);

// ---- the block begins at Contact's top
const body = block(rules, '\n.ridge {');
check('nothing of the ridge is drawn over the top of Contact\'s section: its block begins there, on the first whole pixel at or under it, ends at the foot of Contact\'s block, and cuts what is in it to itself',
  body.includes('top: var(--top, 0px);') && body.includes('right: 0;') && body.includes('bottom: 0;') && body.includes('left: 0;') && body.includes('overflow: clip;') && body.includes('position: absolute;')
    && !/overflow: (visible|hidden|auto|scroll)|overflow-clip-margin|inset:|margin|translate|transform|height:/.test(body) && count(rules, '--top') === 1
    && part.includes('const top = Math.max(0, Math.ceil((at.top + scrollY) * dense - 0.001) / dense - (shell.top + scrollY));') && part.includes("el.style.setProperty('--top', `${top}px`);") && count(part, "'--top'") === 1
    && part.includes('const el = root.current, here = contact.current;') && part.includes('}, [root, contact, near]);') && part.includes("put('--oy', at.top - shell.top - top);"),
  'Ridge.tsx or its sheet lays the block by other words');

// ---- reduced motion
const moving = block(rules, '@media (prefers-reduced-motion: no-preference)'), calm = block(rules, '@media (prefers-reduced-motion: reduce)');
const outside = rules.replace(moving, '').replace(calm, '');
check('with reduced motion nothing slides, nothing lights and nothing comes up slowly: every rule that moves a sheet or lights the rock is inside the block for a visitor who asked for no less motion, the one thing outside it is the block\'s arrival once it is read, and the block for a visitor who asked for less takes that away, holds both sheets where they rest and shows the place whole',
  moving.length > 0 && calm.length > 0 && !/animation|\btranslate:|will-change|@keyframes|data-fire/.test(outside) && count(outside, 'transition') === 1
    && block(outside, '\n.ridge[data-read] > .all {').includes('transition: opacity var(--arrive) var(--ease-settle);')
    && /\.ridge \[data-pass\] \{\s*animation: none;\s*translate: none;\s*\}/.test(calm) && /\.ridge\[data-read\] > \.all,\s*\.rock \{\s*transition: none;\s*\}/.test(calm) && /\.ridge \{\s*opacity: 1 !important;\s*\}/.test(calm)
    && count(rules, '!important') === 1,
  'a rule that moves, lights or eases stands outside the block, or the block for less motion does not take it away');
check('with reduced motion no sheet is told to pass, the listener that moves them is never made, and Contact\'s board marks nothing that the sheet would answer',
  part.includes("const pass = calm ? undefined : '';") && part.includes('if (!el || !built || calm || tied()) return;') && part.includes("const CALM = '(prefers-reduced-motion: reduce)';")
    && part.includes('const less = matchMedia(CALM), is = () => setCalm(less.matches);') && count(rules, '[data-pass]') === 4 && count(moving, '[data-pass]') === 3 && count(moving, '[data-fire]') === 1 && count(rules, '[data-fire]') === 1,
  'Ridge.tsx tells a sheet to pass, or makes its listener, by other words');

// ---- the fire
const marks = lab.slice(lab.indexOf('const watched = '), lab.indexOf('const made = '));
check(`only the launch's fire lights the rock: from the moment the engine lights (${FIRE.from}) until the rocket is well away (${FIRE.to}), never while the launch runs backward, and it is dark again by the launch's end (${LAUNCH.end})`,
  FIRE.from === 0 && FIRE.to === 3.3 && FIRE.in === 1000 && FIRE.out === 1500 && FIRE.to > LAUNCH.lift && FIRE.to + FIRE.out / 1000 <= LAUNCH.end
    && marks.includes('if (age !== was) up = age > was;') && marks.includes('const el = ridge.current, burns = up && age > FIRE.from && age < FIRE.to;')
    && marks.includes("if (burns !== on || el !== at) { on = burns; at = el; el?.toggleAttribute('data-fire', burns); }") && lab.includes('} else pad.current = own && watched(own);')
    && !/getBoundingClientRect|offset(Top|Left|Width|Height)|getComputedStyle|requestAnimationFrame/.test(marks) && lab.includes("import { FIRE } from '../../config/ridge';"),
  `FIRE is ${JSON.stringify(FIRE)}, or the board marks the block by other words`);
const filters = rules.match(/filter: [^;]+;/g) ?? [];
check(`at rest the rock is drawn at ${LIGHT.dim} of its picture's light, by one filter on the shelf alone; the fire shows it at ${FIRE.lit} of that light and never over it, so nothing of the rock is ever lighter than its picture; the ridges and the sky take none of the fire`,
  LIGHT.dim >= 0.4 && LIGHT.dim <= 0.7 && FIRE.lit > LIGHT.dim && FIRE.lit <= 1 && block(rules, '\n.rock {').includes('filter: brightness(var(--dim));')
    && /\.ridge\[data-fire\] \.rock \{\s*filter: brightness\(var\(--lit\)\);\s*transition: filter var\(--in\) ease-out;\s*\}/.test(moving) && /\.rock \{\s*transition: filter var\(--out\) ease-in-out;\s*\}/.test(moving)
    && filters.length === 2 && filters.every((f) => /^filter: brightness\(var\(--(dim|lit)\)\);$/.test(f)) && part.includes("'--in': `${FIRE.in}ms`, '--out': `${FIRE.out}ms`, '--dim': LIGHT.dim, '--lit': FIRE.lit,"),
  `LIGHT is ${JSON.stringify(LIGHT)}, FIRE.lit is ${FIRE.lit}, the sheet's filters are ${filters.join(' ') || 'none'}`);

// ---- how it moves, and what that costs
const asks = part.slice(part.indexOf('const move = () => {'), part.indexOf('const ask = () =>'));
check('nothing is worked out by the frame: the stylesheet ties each sheet to the scroll, and where it cannot one listener asks for one frame at a time, only while Contact is near, and writes one number on each sheet; nothing reads the layout as the page moves',
  count(part, 'requestAnimationFrame(') === 1 && part.includes("const ask = () => { if (!frame && el.hasAttribute('data-near')) frame = requestAnimationFrame(move); };") && count(asks, 'setProperty(') === 1
    && asks.includes("for (const sheet of sheets) sheet.style.setProperty('--ridge-gone', `${gone}px`);") && !/getBoundingClientRect|getComputedStyle|scrollHeight|offset(Top|Height)/.test(asks) && asks.includes('if (gone === was) return;')
    && part.includes("addEventListener('scroll', ask, { passive: true });") && count(part, 'getBoundingClientRect(') === 2 && !/setInterval|new Float32Array|bufferData|bufferSubData|getContext/.test(part)
    && part.includes("const sheets = [...el.querySelectorAll<HTMLElement>('[data-pass]')];") && part.includes("import { tied } from './passing';"),
  'Ridge.tsx moves a sheet by other words');
check(`the slide begins no more than 2 screens before the foot of the page and ends at the foot of the page, where each sheet is where it rests: a sheet goes on sliding gently for as long as the page can be scrolled, and is held nowhere on the way (nothing is written for a place to hold it at)`,
  REACH > 0 && REACH <= 2 && /animation: ridge-pass linear both;\s*animation-timeline: scroll\(root block\);\s*animation-range: calc\(100% - var\(--reach\) \* 100vh\) 100%;/.test(moving)
    && /from \{\s*translate: 0 calc\(var\(--lag\) \* var\(--reach\) \* 100vh\);\s*\}\s*to \{\s*translate: 0 0;\s*\}/.test(moving) && /translate: 0 calc\(var\(--ridge-gone\) \* var\(--lag\)\);/.test(moving)
    && part.includes('const long = () => { most = document.documentElement.scrollHeight - innerHeight; far = innerHeight * REACH; ask(); };')
    && part.includes('const gone = Math.round(Math.min(far, Math.max(0, most - scrollY)) * 10) / 10;') && part.includes("'--reach': REACH,")
    && ![part, rules, numbers, stage, lab].some((text) => /--foot\b(?!-)/.test(text.replace(/'--foot': at\.b/g, '').replace(/var\(--foot\)\);/g, ''))) && !/hold|--rest\b/.test(rules),
  `REACH is ${REACH}, or a sheet is moved, or held, by other words`);
// The far sheet is laid past the block's foot, so that its ground still fills the block while the sheet stands
// higher on its way in: by more than the furthest the sheet is ever moved.
const reach = /\n\.far \{[^}]*bottom: -(\d+)vh;/.exec(rules);
check('the far sheet reaches further under the block than it is ever moved up, so its ground fills the block to the foot all the way in',
  Boolean(reach) && Number(reach[1]) > -lag(PACE.far) * REACH * 100 && Number(reach[1]) <= 60,
  `the far sheet reaches ${reach ? reach[1] : '?'} hundredths of a window under the block and is moved up ${n1(-lag(PACE.far) * REACH * 100)} at the most`);
check('a sheet is a picture the browser keeps by itself only while Contact is near and only if it has a pace of its own',
  /\.ridge\[data-near\] \[data-pass\] \{\s*animation: ridge-pass/.test(moving) && /\.ridge\[data-passing\]\[data-near\] \[data-pass\] \{\s*translate: [^;]+;\s*will-change: translate;\s*\}/.test(moving)
    && /\.ridge\[data-passing\] \[data-pass\] \{\s*animation: none;\s*\}/.test(moving) && count(rules, 'will-change') === 1 && count(rules, 'animation:') === 3 && part.includes("el.toggleAttribute('data-near', is);")
    && /@property --ridge-gone \{\s*syntax: '<length>';\s*inherits: false;\s*initial-value: 0px;\s*\}/.test(rules),
  'Ridge.module.css keeps a sheet by other words');
const tones = [HAZE.band.tone, HAZE.city.tone, DUST.tone];
check('the sheet blends, blurs and raises nothing; its one filter is the rock\'s light; the only colours it lays are the page\'s own ground, where the block goes into the dark at its top, its foot and its sides, and three dark warm tones for the haze behind the range and the dust in the sky',
  !/mix-blend-mode|backdrop-filter|blur\(|drop-shadow|url\(|box-shadow|text-shadow|z-index|isolation|contain:|perspective/.test(rules) && !/#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/i.test(rules)
    && !/#[0-9a-f]{3,8}\b|hsla?\(/i.test(part) && count(part, 'rgba(') === 2 && part.includes('return `rgba(0, 0, 0, ${n(1 - much, 3)})') && part.includes("`rgba(${tone.join(', ')}, ${n(much * share, 3)})")
    && tones.every(([r, g, b]) => r > g && g > b && r <= 80 && r >= 1.5 * b) && HAZE.band.much <= 1 && HAZE.city.much <= 1 && DUST.much <= 0.5
    && count(rules, 'mask-image') === 2 && /\.ridge\[data-spare\] \.land \{\s*mask-image: linear-gradient\(to right, var\(--from-left\), var\(--to-right\)\);\s*\}/.test(rules)
    && /\.ridge\[data-spare\] \.rock \{\s*mask-image: linear-gradient\(to right, var\(--from-left\)\);\s*\}/.test(rules),
  `Ridge.module.css or Ridge.tsx lays a colour by other words; the tones are ${JSON.stringify(tones)}`);

// ---- the stars
const stars1 = typeof dealt === 'function' ? dealt() : { dots: [], cores: [] };
const DOT = /M(-?\d+(?:\.\d)?) ?(-?\d+(?:\.\d)?)h\.01/g;
const dots = stars1.dots.flatMap((piece) => [...piece.d.matchAll(DOT)].map((m) => ({ x: Number(m[1]), y: Number(m[2]), look: piece.look, hue: piece.hue })));
const cores = stars1.cores, lastLook = STARS.looks.length - 1;
const between = (star) => star.x > STARS.words[0] && star.x < STARS.words[1];
const hex = (name) => [1, 3, 5].map((at) => parseInt(String(palette[name]).slice(at, at + 2), 16));
check('every star is one of the site\'s own colours, bronze, copper or the lighter copper, and none of them white; between the title\'s and the form\'s sides none is of the lightest and none has a core',
  STAR_HUES.join(' ') === 'bronze copper copper-light' && STAR_HUES.every((name) => /^#[0-9a-f]{6}$/.test(String(palette[name])) && hex(name)[0] > hex(name)[1] && hex(name)[1] > hex(name)[2] && hex(name)[2] < 0.6 * hex(name)[0])
    && STARS.looks.every((look) => STAR_HUES.includes(look.hue)) && dots.length > 0 && dots.every((dot) => STAR_HUES.includes(dot.hue)) && cores.every((core) => STAR_HUES.includes(core.hue))
    && !dots.some((dot) => between(dot) && dot.hue === 'copper-light') && !cores.some(between) && STARS.words[0] <= CONTACT.title.l - 10 && STARS.words[1] >= CONTACT.plate.l + CONTACT.plate.w + 10
    && part.includes('<g stroke="${palette[dot.hue]}" stroke-width="${look.w}" stroke-opacity="${look.much}" stroke-linecap="${look.w < CORE.square ? \'square\' : \'round\'}">')
    && part.includes('<stop offset="${at}" stop-color="${palette[hue]}" stop-opacity="${much}"/>') && count(part, 'palette[') === 2,
  `the colours are ${STAR_HUES.map((name) => `${name} ${palette[name]}`).join(', ')}; ${dots.filter((dot) => between(dot) && dot.hue === 'copper-light').length} of the lightest dots and ${cores.filter(between).length} cores stand between the title's and the form's sides`);
check('the stars are the same every time: dealt by numbers from where each cell lies, with nothing drawn by lot or by the clock, and each is dealt all of its numbers whatever becomes of it, so one that is left out moves none of the others',
  typeof dealt === 'function' && JSON.stringify(stars1) === JSON.stringify(dealt()) && !/Math\.random|Date\.now|crypto\./.test(numbers + part) && count(part, 'performance.now()') === 2 && count(numbers, 'dealer(') === 1
    && numbers.includes('const x = (i + deal()) * cell, y = (j + deal()) * cell, raw = Math.max(1e-6, deal()) ** (-1 / slope), kept = deal(), tint = deal();')
    && numbers.indexOf('kept = deal(), tint = deal();') < numbers.indexOf('if (x < from[0] || x > to[0] || y < from[1] || y > to[1]) continue;'),
  'two deals differ, or something in ridge.ts or Ridge.tsx is drawn by lot or by the clock');
const byLook = STARS.looks.map((_, n) => dots.filter((dot) => dot.look === n).length);
check(`the field is of many fine stars of uneven size and light: ${STARS.looks.length} looks from the faintest, each larger and lit more than the one before and each rarer; no dot is wider than 1.8 units; and the few of the last look have a soft core, no more than 40 in all and 3.2 units or less from middle to rim`,
  STARS.looks.length >= 6 && STARS.looks[0].from === 1 && STARS.looks.every((look, n) => look.w >= 0.4 && look.w <= 1.8 && look.much > 0 && look.much <= 1 && (!n || (look.w > STARS.looks[n - 1].w && look.much >= STARS.looks[n - 1].much && look.from > STARS.looks[n - 1].from)))
    && byLook.every((n, at) => (at === lastLook ? n === 0 : n > 0 && (!at || n < byLook[at - 1]))) && dots.length === stars1.dots.reduce((sum, piece) => sum + piece.count, 0) && dots.length >= 4000
    && cores.length >= 3 && cores.length <= 40 && STARS.core[0] >= STARS.looks[lastLook].w && STARS.core[0] < STARS.core[1] && STARS.core[1] <= 3.2 && cores.every((core) => core.r >= STARS.core[0] - 1e-9 && core.r <= STARS.core[1] + 1e-9),
  `${dots.length} dots, by look ${byLook.join(', ')}; ${cores.length} cores`);
const dealMs = /const DEAL_MS = (\d+);/.exec(part);
check('a star is a dot of its colour and a core is a round of its colour, whole at the middle and gone at the rim: no ray, no picture, no blur, and nothing drawn by the frame; and the stars are dealt a cell at a time and never in the way of the page, once for the page, and only once Contact is near',
  !/glint|spark|\bray|<pattern|<use\b|<polygon|<polyline|<line\b|<rect|<image|<filter|feGaussianBlur|blur\(|drop-shadow|<animate|<canvas/i.test(part)
    && stars1.dots.every((piece) => /^(?:M-?\d+(?:\.\d)? ?-?\d+(?:\.\d)?h\.01)+$/.test(piece.d) && [...piece.d.matchAll(DOT)].length === piece.count) && stars1.dots.length <= 160
    && count(part, '<radialGradient') === 1 && count(part, '<circle') === 1 && count(part, '<path') === 1 && count(part, 'dangerouslySetInnerHTML={field}') === 1
    && Boolean(dealMs) && Number(dealMs[1]) > 0 && Number(dealMs[1]) <= 8 && part.includes('const until = performance.now() + DEAL_MS;') && part.includes('if (performance.now() >= until) break;') && part.includes('setTimeout(some, 0);')
    && count(part, 'setTimeout(') === 1 && part.includes('const starred = (): Promise<{ __html: string }> => (made ??= new Promise((done) => {') && count(part, 'starred()') === 1 && count(part, 'stars()') === 1
    && part.indexOf('if (!near) return;') > 0 && part.indexOf('if (!near) return;') < part.indexOf('void starred()') && numbers.includes('export function* stars(): Generator<undefined, Dealt, undefined> {') && count(numbers, 'yield') === 1 && STARS.cell <= 256,
  `Ridge.tsx draws or deals a star by other words; it deals for ${dealMs ? dealMs[1] : '?'} ms at a go, in ${stars1.dots.length} pieces`);

// ---- the pictures
const dir = path.join(root, 'public', DIR), kinds = ['avif', 'webp'], plates = [RIDGES, SHELF];
const wanted = plates.flatMap((p) => SIZES.flatMap((s) => kinds.map((k) => `${p.name}-${s.name}.${k}`))).sort();
const there = existsSync(dir) ? readdirSync(dir).sort() : [];
check('the ridges and the shelf each have their pictures, at both sizes, each as an AVIF with the WebP beside it: eight files, and nothing else lies in the folder',
  there.join(' ') === wanted.join(' ') && wanted.length === 8 && RIDGES.name === 'ridges' && SHELF.name === 'shelf', `the folder has ${there.join(', ') || 'nothing'}`);
const set = there.reduce((sum, file) => sum.update(readFileSync(path.join(dir, file))), createHash('sha256')).digest('hex').slice(0, 10);
check('the pictures are the set the config names: the first ten characters of the SHA-256 of all the files, one after another in the order of their names (scripts/ridge-pictures.mjs says it when it makes them)',
  set === VERSION && /^[0-9a-f]{10}$/.test(VERSION) && bare(PACKER).includes(".digest('hex').slice(0, 10);") && bare(PACKER).includes("const OUT = 'public/media/ridge';"),
  `the files are ${set} and src/config/ridge.ts says ${VERSION}`);
const pixels = async (file) => { const { data, info } = await sharp(path.join(dir, file)).ensureAlpha().raw().toBuffer({ resolveWithObject: true }); return { data, w: info.width, h: info.height }; };
const pictures = {}, wrong = [];
for (const p of plates) for (const s of SIZES) for (const k of kinds) {
  const file = `${p.name}-${s.name}.${k}`;
  if (!there.includes(file)) continue;
  const im = await pixels(file);
  pictures[file] = im;
  if (im.w !== p.px[0] / s.by || im.h !== p.px[1] / s.by) wrong.push(`${file} is ${im.w} by ${im.h} for ${p.px[0] / s.by} by ${p.px[1] / s.by}`);
}
const all = Object.keys(pictures).length === wanted.length;
check('each picture has the pixels the config says: a sharp one as it was cut, a plain one half that each way', !wrong.length && all && plates.every((p) => p.px[0] % 2 === 0 && p.px[1] % 2 === 0), wrong.join('; ') || 'a picture is missing');
// What a window is sent: the AVIFs of one size, both pictures together. On Dec 11 that was 133,923 bytes sharp and
// 50,204 plain, where the far side and the sky it took the place of sent 204,953 and 111,996.
const sent = SIZES.map((s) => [s.name, plates.reduce((sum, p) => { const f = path.join(dir, `${p.name}-${s.name}.avif`); return sum + (existsSync(f) ? statSync(f).size : Infinity); }, 0)]);
const LIMIT = { sharp: 140000, plain: 54000 }, BEFORE = { sharp: 204953, plain: 111996 };
check(`a window is sent no more than ${LIMIT.sharp.toLocaleString('en-US')} bytes of it on a dense or a very wide screen and ${LIMIT.plain.toLocaleString('en-US')} on a plain one (the AVIFs of one size, both pictures together): less than the far side and the sky it took the place of sent`,
  sent.every(([name, bytes]) => bytes <= LIMIT[name] && LIMIT[name] < BEFORE[name]), sent.map(([name, bytes]) => `${name} ${bytes}`).join(', '));

// What a picture is, read from its pixels. Only what shows counts: a pixel more than half there, and for colour
// one that is lit at all.
const pale = hex('pale'), luma = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b, TOP = luma(...pale);
// How much of each edge of a picture's box may show, in 255, where no sheet takes that edge into the dark. The
// ridges' sides and the shelf's left end are whole in the picture: the board's sides cut them, or in a wider
// window the sheet eases them out (the rule above). The shelf's foot is whole too: it lies under the block's foot.
const ENDS = { ridges: { top: 3, foot: 3 }, shelf: { top: 6, right: 6 } };
// How light a picture may be at rest, in 255: on the whole, and at its lightest but for one pixel in a thousand.
// The shelf is seen at LIGHT.dim of itself. These are what he was shown on Dec 11, with a little to spare.
const REST = { ridges: { mean: 42, peak: 136 }, shelf: { mean: 36, peak: 146 } };
const looks = [], ends = [], rests = [], hot = [];
for (const [file, im] of Object.entries(pictures)) {
  const name = file.split('-')[0], { data, w, h } = im, sharpAvif = file.endsWith('-sharp.avif');
  let lit = 0, cold = 0, yellow = 0, white = 0, shown = 0, sum = 0, over = 0;
  const light = new Uint32Array(256);
  for (let i = 0; i < w * h; i++) {
    const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2], a = data[i * 4 + 3];
    if (a <= 127) continue;
    const v = Math.max(r, g, b);
    shown += 1; sum += v; light[v] += 1;
    if (luma(r, g, b) > TOP + 6) over += 1;
    if (v <= 48) continue;
    lit += 1;
    if (b > g + 6 || g > r + 6) cold += 1;
    if (g > 0.9 * r && b < 0.7 * g) yellow += 1;
    if (b > 0.85 * r && v > 150) white += 1;
  }
  let top = 255;
  for (let k = shown / 1000; top > 0; top--) { k -= light[top]; if (k < 0) break; }
  if (shown < (w * h) / 4) looks.push(`${file}: nearly nothing in it`);
  // The pictures are stored with loss, and a coder tilts a lit pixel here and there where light meets dark. The
  // sharp AVIFs, which are what his three screens are sent, have none; in the others it is fewer than one lit
  // pixel in two thousand, and that is as far as this lets it go. More is a colour.
  if (cold > (sharpAvif ? 0 : lit / 2000)) looks.push(`${file}: ${cold} px of ${lit} lit lean blue or green`);
  if (yellow > Math.max(2, lit / 1000)) looks.push(`${file}: ${yellow} px yellow`);
  if (white > Math.max(2, lit / 1000)) looks.push(`${file}: ${white} px white`);
  if (over > shown / 100000) hot.push(`${file}: ${over} px lighter than pale gold`);
  const dim = name === 'shelf' ? LIGHT.dim : 1, mean = shown ? (sum / shown) * dim : 0, peak = top * dim;
  if (mean > REST[name].mean || peak > REST[name].peak) rests.push(`${file}: at rest ${n1(mean)} of 255 on the whole and ${n1(peak)} at its lightest`);
  const row = (j) => { let m = 0; for (let i = 0; i < w; i++) m = Math.max(m, data[(j * w + i) * 4 + 3]); return m; };
  const column = (i) => { let m = 0; for (let j = 0; j < h; j++) m = Math.max(m, data[(j * w + i) * 4 + 3]); return m; };
  const found = { left: column(0), top: row(0), right: column(w - 1), foot: row(h - 1) };
  const past = Object.keys(ENDS[name]).filter((side) => found[side] > ENDS[name][side]);
  if (past.length) ends.push(`${file}: ${past.map((side) => `${side} ${found[side]} of 255`).join(', ')}`);
}
check('every picture is copper and bronze: no blue, no green, no white and no yellow in it', all && !looks.length, looks.join('; ') || 'a picture is missing');
check(`nothing in a picture is lighter than pale gold, the hottest colour of the site (${palette.pale}), but for a pixel in a hundred thousand that the coder lifted: a lit window of the far city or a glint on the rock is never nearer white than that`,
  all && !hot.length && bare(PACKER).includes('if (light(pixels[i], pixels[i + 1], pixels[i + 2]) <= TOP) continue;') && bare(PACKER).includes('[pixels[i], pixels[i + 1], pixels[i + 2]] = PALE;'), hot.join('; ') || 'a picture is missing, or the packer warms a pixel by other words');
check(`at rest it is dark and warm, no lighter than he was shown it: the ridges no lighter than ${REST.ridges.mean} of 255 on the whole nor than ${REST.ridges.peak} anywhere but in one pixel of a thousand, the shelf under its own dimming than ${REST.shelf.mean} and ${REST.shelf.peak}`,
  all && !rests.length, rests.join('; ') || 'a picture is missing');
// Where a picture ends in a straight line a sheet takes it into the dark. The ridges' sides and the shelf's left
// end stand at the board's sides, which are the window's in a window no wider than the board at its widest; in a
// wider one both are eased out by the masks. The shelf's foot lies under the foot of the block, which cuts it.
check('no picture ends in a straight line that is seen: the ridges have gone out at their top and their foot, the shelf at its top and its right; the ridges\' sides and the shelf\'s left end stand at the board\'s sides, where a wider window eases them out; and the shelf\'s foot lies under the block\'s foot, inside the sheet that takes the rock\'s face into the dark',
  all && !ends.length && SHELF_AT.x >= -1 && SHELF_AT.x <= 1 && SHELF_AT.y + SHELF_AT.h >= CONTACT.h && SHELF_AT.y + SHELF_AT.h <= CONTACT.h + 12 && SHELF_AT.x + SHELF_AT.w < BOARD.w
    && EDGE.foot >= 60 && EDGE.top >= 100 && EDGE.side >= 60 && EDGE.rate > 1 && order[3] > order[2] && order[4] > order[2]
    && block(rules, '\n.foot {').includes('background: linear-gradient(to top, var(--shade));') && own(rules, '\n.top {').includes('background: linear-gradient(to bottom, var(--shade));')
    && part.includes("el.toggleAttribute('data-spare', at.left - shell.left > 0.5);") && body.includes('--side: clamp(0px, var(--ox) * var(--edge-rate), var(--unit) * var(--edge-side));')
    && EDGE.ease[0] === 1 && EDGE.ease[EDGE.ease.length - 1] === 0 && EDGE.ease.every((much, i) => !i || much < EDGE.ease[i - 1]),
  ends.join('; ') || `the shelf is laid at ${JSON.stringify(SHELF_AT)} in a section ${CONTACT.h} tall, EDGE is ${JSON.stringify(EDGE)}, or the sheet takes an end into the dark by other words`);

// ---- what it took the place of is gone
const OLD = ['src/components/Cliff.tsx', 'src/components/Cliff.module.css', 'src/config/cliff.ts', 'src/components/FarSky.tsx', 'src/components/FarSky.module.css', 'src/config/farsky.ts',
  'scripts/check-far.mjs', 'scripts/check-sky.mjs', 'public/media/cliff', 'public/media/sky'];
const left = OLD.filter((file) => existsSync(path.join(root, file)));
const named = [...sources, 'package.json', ...under('scripts', /\.mjs$/).filter((f) => f !== 'scripts/check-ridge.mjs')].filter((f) => /\bCliff\b|\bFarSky\b|config\/cliff|config\/farsky|media\/cliff|media\/sky(?![\w-])|check-far\.mjs|check-sky\.mjs/.test(read(f)));
check('the far side and the sky that stood here before are gone, with their pictures and their checks, and nothing of the site still names them',
  !left.length && !named.length && read('package.json').includes('node scripts/check-ridge.mjs'), `left: ${left.join(', ') || 'none'}; named in ${named.join(', ') || 'no file'}`);

// ---- the house's rules
const OWN = [PART, SHEET, NUMBERS, PACKER, 'scripts/check-ridge.mjs'];
const reads = OWN.filter((f) => /from '[^']*\/stream(\/|')|import\('[^']*\/stream/.test(read(f)));
check('nothing of the ridge reads anything from the stream', !reads.length && !/stream\//.test(part + numbers), reads.join(', '));
const dash = String.fromCharCode(0x2014), short2 = String.fromCharCode(0x2013);
const other = new RegExp(`\\b${['wa', 'ter'].join('')}`, 'i');
const worded = OWN.filter((f) => { const t = read(f); return t.includes(dash) || t.includes(short2) || other.test(t); });
check('these files are written as the house writes: no long dash, and the stream by its own name', !worded.length, worded.join(', '));

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
