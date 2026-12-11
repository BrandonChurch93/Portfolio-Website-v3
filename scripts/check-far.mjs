// The far side of Contact, held to what it was bound to. On Dec 8 the pad was given rock to stand on, from the
// picture he chose for this room: a shelf that falls away under it, a wall going up behind the shelf at the left and
// a band of dust far behind the rocket (src/config/cliff.ts, src/components/Cliff.tsx). They are pictures laid
// under the pad's drawing, cut so that two of them go by at a pace of their own as the page comes down to Contact.
// It was let in on these terms: the stream's way, its landing and the launch stay as they are; no rock stands
// behind the tower, the rocket or the way the stream comes in; nothing follows the pointer; it is seen at rest,
// dark and warm, and only the launch's fire lights it; it costs the page the pictures the browser keeps by itself
// near Contact (one for each cut with a pace of its own and, since the night is a filter on the block, one for the
// block) and nothing by the frame; and it is there only on the home page's wide board, for a computer with a fine
// pointer. On Dec 10 two more were set: nothing floats beside the pad (a fourth cut hung loose rocks at its right
// until then, and the pad hung its own round it), and nothing of the far side is drawn over the top of Contact's
// section. Nothing in the page turns red when one of these gives way. This turns red then:
//
//   the cuts are other than the shelf, the dust and the wall in that order, a pace is not taken from the scale the
//   hung pieces keep, the shelf is given a pace, a cut stands outside the room, the room reaches past where the
//   title and the form begin by more than a hair, or rock shows there beside them;
//   a cut or a picture of loose rocks is back, or the pad makes or draws what broke away from its stone where the
//   far side stands;
//   the block begins anywhere but at the top of Contact's section, on the first whole pixel at or under it, ends
//   anywhere but at the room's foot, does not cut what is in it to itself, or a cut is laid from anything but the
//   block's foot (so that it would move with the block's top);
//   the wall reaches right of the line the far side keeps left of the tower, or the shelf's picture rises over the
//   stone's far rim right of the wall;
//   the pad's host, its view, the stone, the board, the pad's old box or its kept picture are other than they were,
//   or the pad's place where the far side stands is other than the one he was shown;
//   the far side is built anywhere but on the home page's wide board for a computer with a fine pointer, the pad's
//   floor is drawn where the shelf is, the stream's landing is placed by anything but the pad's own box there, or
//   the block or the foot is marked by a second hand;
//   anything of it is in the page's first HTML, a picture of it is asked for before Contact is near or fetched
//   ahead, or it is shown before every picture is read;
//   reduced motion lets a cut slide or the night clear;
//   the fire's light is other than the launch's, or outlasts it, or the night is laid by anything but the one
//   filter on the block, or leaves a colour more than two levels from what a sheet of the ground left of it;
//   a cut is moved by more than the stylesheet or one listener that writes one number, a picture is kept by itself
//   away from Contact, or the sheet blends, blurs or raises anything, or filters anything but the night;
//   a picture is missing, has other pixels than its cut says, a picture that is no cut's lies in the folder, or a
//   window is sent more than 110,000 bytes of them;
//   a picture is not copper and bronze (a blue, a green, a white or a yellow in it), is lighter at rest than the
//   night leaves rock, or ends in a straight line at an edge of its box;
//   the foot's rule is cut by other words than the ones written, or past the room;
//   one of these files reads anything from the stream, or is written against the house rules (a long dash, the
//   stream called by another name).
//
// It opens no browser. Where each cut stands on a real screen at the foot of the page and on the way in, what the
// browser keeps as pictures of its own, and how long the launch runs with the pad where it is, are measured on a
// built site.
//
//   node scripts/check-far.mjs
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

// The layouts and the far side's numbers are TypeScript, and not every Node the site builds on runs TypeScript as
// it stands. So the repository's own TypeScript first writes them out as plain scripts, into a folder of the
// machine's own that is taken away again, and the check reads those (as scripts/check-walls.mjs does).
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const plain = mkdtempSync(path.join(tmpdir(), 'check-far-'));
let pad, board, cliff, hung;
try {
  const tsc = path.join(root, 'node_modules/typescript/lib/tsc.js');
  const sources = ['src/contact/board.ts', 'src/config/cliff.ts'].map((file) => path.join(root, file));
  execFileSync(process.execPath, [tsc, '--ignoreConfig', '--module', 'commonjs', '--target', 'es2022', '--skipLibCheck', '--rootDir', path.join(root, 'src'), '--outDir', plain, ...sources], { stdio: 'inherit' });
  writeFileSync(path.join(plain, 'package.json'), '{ "type": "commonjs" }\n');
  const need = createRequire(path.join(plain, 'check.cjs'));
  pad = need('./pieces/pad/layout.js');
  board = need('./contact/board.js');
  cliff = need('./config/cliff.js');
  hung = need('./config/hung.js');
} finally {
  rmSync(plain, { recursive: true, force: true });
}
const { HOST, VIEW, STONE, TOWER, LAUNCH } = pad, { BOARD, CONTACT, PAD, FAR, PAD_FAR } = board, { LAYERS } = hung;
const { PICTURE, GRAIN, ROOM, CUTS, DIR, SIZES, SOFT, REACH, NIGHT, SHADE, FIRE, RULE, AHEAD } = cliff;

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
// A file with what it says in words taken out, so a word in a comment is not read as a rule.
const bare = (file) => read(file).replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '').replace(/([;{}),])\s*\/\/ .*$/gm, '$1');
const PART = 'src/components/Cliff.tsx', SHEET = 'src/components/Cliff.module.css', NUMBERS = 'src/config/cliff.ts', LAB = 'src/components/lab/ContactLab.tsx';
const LABSHEET = 'src/components/lab/ContactLab.module.css', STAGE = 'src/contact/stage.ts', PADS = 'src/pieces/pad/index.ts', FOOT = 'src/components/SiteFoot.module.css';
const part = bare(PART).replace(/\{\/\*[\s\S]*?\*\/\}/g, ''), lab = bare(LAB).replace(/\{\/\*[\s\S]*?\*\/\}/g, ''), rules = bare(SHEET), numbers = bare(NUMBERS);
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
const n1 = (v) => v.toFixed(1);

// ---- the cuts and the room
// One grain in the pad's units, one in the board's, and where a place in grains (from the picture's top left
// corner) stands: across from the stone's middle in the pad's units, and on the board where the far side stands.
const grain = 1 / GRAIN.dense, onBoard = grain * FAR.scale;
const mid = [PICTURE.stone[0] * PICTURE.unit * GRAIN.dense, PICTURE.stone[1] * PICTURE.unit * GRAIN.dense];
const across = (g) => (g - mid[0]) * grain;
const boardX = (g) => CONTACT.pad.x + (g - mid[0]) * onBoard, boardY = (g) => FAR.y + (g - mid[1]) * onBoard;
const cut = Object.fromEntries(CUTS.map((c) => [c.name, c]));
const paced = { shelf: 'pace: 1 }', dust: 'pace: LAYERS.deep.pace }', wall: 'pace: LAYERS.far.pace }' };
const written = Object.entries(paced).filter(([name, pace]) => !new RegExp(`\\{ name: '${name}', at: \\[[\\d., ]+\\], w: \\d+, h: \\d+, ${pace.replace(/[.}]/g, '\\$&')}`).test(numbers)).map(([name]) => name);
check('the cuts are the shelf, the dust and the wall, laid in that order, and each pace is taken from the scale the hung pieces keep: the dust the deepest, the wall far',
  CUTS.map((c) => c.name).join(' ') === 'shelf dust wall' && !written.length && numbers.includes("import { LAYERS } from './hung';")
    && cut.dust.pace === LAYERS.deep.pace && cut.wall.pace === LAYERS.far.pace && cut.dust.pace < cut.wall.pace && cut.wall.pace < 1,
  `the cuts are ${CUTS.map((c) => `${c.name} at ${c.pace}`).join(', ')}; not written from the scale: ${written.join(', ') || 'none'}`);
check('the shelf goes with the page (the pad stands on it), two cuts and no more have a pace of their own, and neither goes faster than the page: nothing is passed in front of the pad',
  cut.shelf.pace === 1 && CUTS[0].name === 'shelf' && CUTS.filter((c) => c.pace !== 1).length === 2 && CUTS.every((c) => c.pace <= 1), CUTS.map((c) => `${c.name} ${c.pace}`).join(', '));
const out = CUTS.filter((c) => c.at[0] < ROOM.l || c.at[0] + c.w > ROOM.r || c.at[1] < 0 || c.at[1] + c.h > ROOM.b || !Number.isInteger(c.w) || !Number.isInteger(c.h) || c.w % 2 || c.h % 2);
check('every cut stands inside the room where it rests, on whole grains, and the room begins at the picture\'s left edge', !out.length && ROOM.l === 0 && ROOM.b > mid[1], out.map((c) => c.name).join(', ') || JSON.stringify(ROOM));
check(`the room ends where the title and the form begin: no more than 2 units past them (the plate at ${CONTACT.plate.l})`,
  boardX(ROOM.r) <= CONTACT.plate.l + 2 && CONTACT.title.l === CONTACT.plate.l, `its right edge is at ${n1(boardX(ROOM.r))} on the board`);
// The line the far side keeps left of the tower and all that hangs on it: where it was drawn before the picture.
const CLEAR = -186;
check(`the wall ends left of the tower: at or left of ${CLEAR} in the pad's units, as the far side always has (the tower begins at ${TOWER.l})`,
  across(cut.wall.at[0] + cut.wall.w) <= CLEAR && CLEAR <= TOWER.l - 30, `its right edge is at ${n1(across(cut.wall.at[0] + cut.wall.w))}`);
// Nothing floats beside the pad (Dec 10). The fourth cut, a few loose rocks hung right of the stone and passed
// faster than the page, is gone with its pictures, and no cut is passed in front of the pad.
const loose = existsSync(path.join(root, 'public', DIR)) ? readdirSync(path.join(root, 'public', DIR)).filter((f) => /rock/i.test(f)) : ['no folder'];
check('nothing floats beside the pad: no cut of loose rocks, no picture of one in the folder, and no pace taken from the near side of the scale',
  !CUTS.some((c) => /rock/i.test(c.name)) && !loose.length && !/name: 'rocks'|LAYERS\.(near|close)/.test(numbers) && CUTS.length === 3,
  `the cuts are ${CUTS.map((c) => c.name).join(', ')}; in the folder: ${loose.join(', ') || 'none'}`);

// ---- the pad as it was, and where it stands with the far side
const still = createHash('sha256').update(readFileSync(path.join(root, 'public/media/pad-still.webp'))).digest('hex');
check('the pad is drawn as it was: its host, its view, the stone, the board, its box without the far side and its kept picture',
  HOST.wide === 800 && HOST.up === 132 && VIEW.az === 0 && VIEW.el === 10 && VIEW.back === 3000 && STONE.r === 320 && STONE.edge === 13 && BOARD.w === 1460 && BOARD.least === 1100
    && CONTACT.in === 692 && CONTACT.pad.x === 450 && CONTACT.pad.y === 734 && CONTACT.title.l === 800 && CONTACT.title.t === 131 && CONTACT.title.size === 80
    && CONTACT.plate.l === 800 && CONTACT.plate.t === 230 && CONTACT.plate.w === 520 && CONTACT.plate.h === 514 && CONTACT.h === 803
    && PAD.l === 50 && PAD.w === 800 && PAD.b === 866 && still === '17276b272ace6ff7d09ef5c9c55b3394f8f6ff53175f2fe703c865675ad6e306',
  `HOST ${JSON.stringify(HOST)}, VIEW ${JSON.stringify(VIEW)}, the stone ${STONE.r} and ${STONE.edge}, BOARD ${JSON.stringify(BOARD)}, PAD ${JSON.stringify(PAD)}, CONTACT.h ${CONTACT.h}, the picture ${still.slice(0, 12)}`);
const labRules = bare(LABSHEET), host = block(labRules, '\n.pad {');
check('where the far side stands the pad is three quarters its size with its stone 106 units higher, and its box is laid for that: narrower by the same share, its foot higher, and shorter by as much, so its top is where it was',
  FAR.scale === 0.75 && FAR.y === 628 && CONTACT.pad.y - FAR.y === 106 && PAD_FAR.l === 150 && PAD_FAR.w === 600 && PAD_FAR.b === 727 && PAD_FAR.trim === 139 && PAD_FAR.trim === PAD.b - PAD_FAR.b
    && PAD_FAR.l + PAD_FAR.w / 2 === CONTACT.pad.x && PAD_FAR.b - HOST.up * FAR.scale === FAR.y
    && host.includes('bottom: calc(100% - var(--u) * var(--foot));') && host.includes('height: calc((100vh - var(--u) * 13) * 1.06 + 36vh - var(--u) * var(--trim, 0));') && host.includes('height: calc((100lvh - var(--u) * 13) * 1.06 + 36lvh - var(--u) * var(--trim, 0));')
    && count(labRules, '--trim') === 2 && lab.includes("const host = (at: { l: number; w: number; b: number; trim?: number }) => ({ left: u(at.l), width: u(at.w), '--foot': at.b, '--trim': at.trim }) as CSSProperties;"),
  `FAR ${JSON.stringify(FAR)}, PAD_FAR ${JSON.stringify(PAD_FAR)}`);
// The picture is laid by the pad's own measure, and a sharp picture's pixel is a pixel of a screen 1728 px wide
// at a scale of 2.
check('the picture is laid by the stone: one of its pixels is 1.139 of the pad\'s units, the stone\'s middle is where the picture has it, and a grain is a pixel of a screen 1728 px wide at a scale of 2',
  PICTURE.unit === 1.139 && PICTURE.stone[0] === 427.5 && PICTURE.stone[1] === 625 && Math.abs(GRAIN.dense - ((2 * 1728) / BOARD.w) * FAR.scale) < 1e-9 && numbers.includes('dense: ((2 * 1728) / 1460) * 0.75'),
  `PICTURE ${JSON.stringify(PICTURE)}, ${GRAIN.dense} grains to a unit`);

// ---- where it is built, and by whom
const stage = bare(STAGE), pads = bare(PADS);
check('the far side is built only on the home page\'s wide board, for a computer with a fine pointer that draws the live pad: never on Contact\'s own page, on a handheld, or in a window under the board\'s least width',
  lab.includes("setFar(!alone && !handheld() && matchMedia('(pointer: fine)').matches && webgl());") && count(lab, 'setFar(') === 1 && lab.includes('const [far, setFar] = useState(false);')
    && lab.includes("data-far={far && wide !== null ? (wide ? 'on' : 'off') : undefined} style={host(far && wide ? PAD_FAR : PAD)}") && count(lab, 'PAD_FAR') === 2
    && lab.includes('{far && wide && live && <Cliff root={cliff} contact={section} />}') && count(lab, '<Cliff') === 1 && lab.indexOf('<Cliff ') < lab.indexOf('<PieceView name="pad"') && lab.indexOf('<Cliff ') > 0
    && lab.includes('const fits = matchMedia(`(min-width: ${BOARD.least}px)`), read = () => setWide(fits.matches);'),
  'ContactLab.tsx builds it, or marks the pad\'s box, by other words');
const builders = under('src').filter((f) => f !== PART && /<Cliff[\s>]|import\('[^']*\/Cliff'\)|from '[^']*\/Cliff'/.test(bare(f)));
check('one place builds it: Contact\'s board', builders.join(' ') === LAB, builders.join(', ') || 'none');
check('where the far side stands the pad draws no floor of its own, and is told so by the mark on its box alone',
  pads.includes("const ground = () => { floor.visible = !asked && box?.dataset.far !== 'on'; stale = true; };") && pads.includes("const box = h.closest<HTMLElement>('[data-far]'), asked = q.get('far') === '1';")
    && pads.includes("marked.observe(box, { attributes: true, attributeFilter: ['data-far'] });") && count(pads, 'floor.visible') === 1 && /marked\?\.disconnect\(\)|marked\.disconnect\(\)/.test(pads),
  'src/pieces/pad/index.ts shows or hides its floor by other words');
check('where the far side stands the pad neither makes nor draws what broke away from its stone, told by the same mark on its box; pulled narrower, where it stands on its own floor again, it is given it; and unseen it asks for no frame',
  pads.includes('let shelved = (): boolean => false;') && pads.includes("shelved = () => asked || box?.dataset.far === 'on';") && count(pads, 'shelved = ') === 3
    && pads.includes("const names = only ? [only] : PARTS.filter((name) => name !== 'debris' || !shelved());") && pads.includes('if (there) { there.part.group.visible = !shelved(); stale = true; return; }')
    && pads.includes('if (only || shelved() || making) return;') && count(pads, 'part.group.visible = !shelved();') === 2 && count(pads, 'loaders.debris()') === 1
    && pads.includes('marked = new MutationObserver(() => { ground(); strew(); frame(); });') && count(pads, 'strew();') === 2 && pads.includes("if (name === 'debris' && !part.group.visible) continue;")
    && pads.indexOf("if (name === 'debris' && !part.group.visible) continue;") < pads.indexOf("if (name === 'rocket') {"),
  'src/pieces/pad/index.ts makes or draws its debris by other words');
check('the stage places the stream\'s landing, the seat and the engine\'s light by the pad\'s own box where the far side stands, as it does in one column, and reads nothing else of it',
  stage.includes("const own = narrow || host.dataset.far === 'on';") && stage.includes('kp = own ? (H.r - H.l) / HOST.wide : k;') && stage.includes('mid = own ? { x: (H.l + H.r) / 2, y: H.b - HOST.up * kp } : { x: B.l + CONTACT.pad.x * k, y: top + CONTACT.pad.y * k };')
    && count(stage, 'dataset.far') === 1 && !/cliff|Cliff/.test(stage),
  'src/contact/stage.ts places the pad by other words');
const sources = under('src');
const fire = sources.filter((f) => /data-fire|dataset\.fire/.test(bare(f)) && !f.endsWith('.css')), shelf = sources.filter((f) => /data-shelf|dataset\.shelf/.test(bare(f)) && !f.endsWith('.css'));
check('one hand marks the block while the fire lights it (Contact\'s board), one marks the foot while the shelf is shown (the far side itself), and the foot is not marked for the stone then',
  fire.join(' ') === LAB && count(lab, 'data-fire') === 1 && shelf.join(' ') === PART && count(part, "setAttribute('data-shelf', '')") === 1 && count(part, "removeAttribute('data-shelf')") === 1
    && lab.includes('if (!live || alone || (far && wide)) return;'),
  `the block is marked in ${fire.join(', ') || 'no file'}, the foot in ${shelf.join(', ') || 'no file'}`);
check('nothing of it follows the pointer: no listener for one, and nothing in the sheet answers one',
  !/pointer(move|down|up|enter|leave|over)|mouse|hover|touch|onPointer|onMouse|lamp|cursor/i.test(part) && !/:hover|:active|cursor|pointer-events: (?!none)/.test(rules) && block(rules, '\n.cliff {').includes('pointer-events: none;'),
  'Cliff.tsx or its sheet answers the pointer');

// ---- nothing of it in the first HTML, and no picture before Contact is near
check('nothing of it is in the page\'s first HTML, and no picture of it is in the page or asked for until Contact is within a screen of the window: built after the live pad, placed only once near, and its cuts made only once placed',
  part.includes('const [calm, setCalm] = useState(true), [near, setNear] = useState(false), [placed, setPlaced] = useState(false);') && part.includes('if (!el || !box || !here || !near) return;')
    && part.includes('{placed && CUTS.map((cut, i) => (') && !part.includes('styles.night') && part.includes('rootMargin: `${AHEAD * 100}% 0px`') && count(part, 'setNear(') === 1
    && AHEAD > 0 && AHEAD <= 1 && lab.includes('const [live, setLive] = useState(false);'),
  `AHEAD is ${AHEAD}, or Cliff.tsx builds its cuts by other words`);
check('no picture of it is fetched ahead or read in the way of the page: no preload, no priority, and each is read off the main work',
  !/preload|fetchpriority|fetchPriority|loading="eager"|new Image\(/.test(part) && count(part, 'decoding="async"') === 1 && !/media\/cliff|Cliff/.test(read('src/app/layout.tsx')),
  'Cliff.tsx or the layout asks for a picture early');
check('it is not shown until every cut\'s picture is read into memory, and a picture that will not come leaves it unseen',
  part.includes("void Promise.all([...el.querySelectorAll('img')].map(read)).then(() => {") && part.includes("el.dataset.read = '';") && block(rules, '\n.cliff {').includes('visibility: hidden;')
    && block(rules, '\n.cliff[data-read] {').includes('visibility: visible;') && count(rules, 'visibility:') === 2,
  'Cliff.tsx or its sheet shows it by other words');

// ---- the block ends at Contact's top (Dec 10)
// The pad's box reaches far over the top of Contact's section, for the rocket's climb, and until Dec 10 the block
// began at the box's top: the wall, which stands higher on its way in, was drawn over Contact's top edge, on About.
// The block begins at that edge now and cuts what is in it to itself. A cut is laid from the block's foot, so it
// stands where it stood. The edge is put on the first whole pixel of the screen at or under it: never a part of a
// pixel over it.
const body = block(rules, '\n.cliff {'), laid = block(rules, '\n.cut {');
check('nothing of the far side is drawn over the top of Contact\'s section: the block begins there, on the first whole pixel at or under it, ends at the room\'s foot, and cuts what is in it to itself; a cut is laid from the block\'s foot, so it does not move with the block\'s top',
  body.includes('top: var(--top, 0px);') && body.includes('height: calc(var(--tall, 0px) - var(--top, 0px));') && body.includes('overflow: clip;') && !/overflow: (visible|hidden|auto|scroll)|overflow-clip-margin|inset:|bottom:|margin|translate|transform/.test(body)
    && count(rules, '--top') === 2 && laid.includes('bottom: calc(var(--grain) * var(--y));') && !/\btop:|inset:/.test(laid) && count(rules, 'top:') === 1
    && part.includes("put('--top', Math.max(0, Math.ceil((here.getBoundingClientRect().top + scrollY) * dense - 0.001) / dense - (r.top + scrollY)));") && count(part, "'--top'") === 1
    && part.includes('const el = root.current, box = el?.parentElement, here = contact.current;') && part.includes('}, [root, contact, near]);')
    && part.includes("'--y': ROOM.b - cut.at[1] - cut.h"),
  'Cliff.tsx or its sheet lays the block or a cut by other words');

// ---- reduced motion
const moving = block(rules, '@media (prefers-reduced-motion: no-preference)'), still2 = block(rules, '@media (prefers-reduced-motion: reduce)');
const outside = rules.replace(moving, '').replace(still2, '');
check('with reduced motion nothing slides and nothing lights: every rule that moves a cut or lifts the night is inside the block for a visitor who asked for no less motion, and the block for one who did takes them away',
  moving.length > 0 && !/animation|transition|translate|transform|will-change|@keyframes|data-fire/.test(outside)
    && /\.cut \{\s*animation: none;\s*translate: none;\s*\}/.test(still2) && /\.cliff \{\s*transition: none;\s*\}/.test(still2),
  'a rule that moves or lights stands outside the block');
check('with reduced motion no cut is told to pass, the listener that moves them is never made, and Contact\'s board marks nothing that the sheet would answer',
  part.includes("data-pass={cut.pace === 1 || calm ? undefined : ''}") && part.includes('if (!el || !placed || calm || tied()) return;') && part.includes("const CALM = '(prefers-reduced-motion: reduce)';")
    && part.includes('const less = matchMedia(CALM), is = () => setCalm(less.matches);') && count(rules, '[data-pass]') === 3 && count(moving, '[data-pass]') === 3 && count(moving, '[data-fire]') === 1,
  'Cliff.tsx tells a cut to pass, or makes its listener, by other words');

// ---- the fire
const marks = lab.slice(lab.indexOf('const watched = '), lab.indexOf('const made = '));
check(`only the launch's fire lights it: from the moment the engine lights (${FIRE.from}) until the rocket is well away (${FIRE.to}), never while the launch runs backward, and it is dark again by the launch's end (${LAUNCH.end})`,
  FIRE.from === 0 && FIRE.to === 3.3 && FIRE.in === 1000 && FIRE.out === 1500 && FIRE.to > LAUNCH.lift && FIRE.to + FIRE.out / 1000 <= LAUNCH.end
    && marks.includes('if (age !== was) up = age > was;') && marks.includes('const el = cliff.current, burns = up && age > FIRE.from && age < FIRE.to;')
    && marks.includes("if (burns !== on || el !== at) { on = burns; at = el; el?.toggleAttribute('data-fire', burns); }") && lab.includes('} else pad.current = own && watched(own);')
    && !/getBoundingClientRect|offset(Top|Left|Width|Height)|getComputedStyle|requestAnimationFrame/.test(marks),
  `FIRE is ${JSON.stringify(FIRE)}, or the board marks the block by other words`);
// How far the filter's night is from the sheet's, at its worst, in levels of 255: the sheet left a colour at
// (1 - NIGHT) of itself with NIGHT of the ground in it, and the filter leaves it at `dim` of itself, turned `lift`
// of the way to its opposite.
const ground = [1, 3, 5].map((at) => parseInt(read('src/config/palette.ts').match(/\bbg: '(#[0-9a-f]{6})'/)[1].slice(at, at + 2), 16) / 255);
const off = Math.max(...ground.flatMap((g) => [0, 1].map((c) => Math.abs(SHADE.dim * c * (1 - 2 * SHADE.lift) + SHADE.lift - ((1 - NIGHT) * c + NIGHT * g)) * 255)));
check(`the light is the night lifted and laid again, by the stylesheet alone, and at rest the night is one filter on the block that leaves every cut within two levels of 255 of what ${NIGHT} of the page's own ground, laid over it, left`,
  NIGHT === 0.55 && off <= 2 && SHADE.dim > 0.45 && SHADE.dim < 0.47 && SHADE.lift > 0 && SHADE.lift < 0.02
    && block(rules, '\n.cliff {').includes('filter: brightness(var(--dim)) invert(var(--lift));') && /\.cliff\[data-fire\] \{\s*filter: brightness\(1\) invert\(0\);\s*transition: filter var\(--in\) ease-out;\s*\}/.test(moving)
    && /\.cliff \{\s*transition: filter var\(--out\) ease-in-out;\s*\}/.test(moving) && count(rules, 'filter:') === 2 && !/opacity|\.night/.test(rules)
    && part.includes("const vars = { '--in': `${FIRE.in}ms`, '--out': `${FIRE.out}ms`, '--dim': SHADE.dim, '--lift': SHADE.lift, '--reach': REACH } as CSSProperties;"),
  `NIGHT is ${NIGHT}, the filter is ${JSON.stringify(SHADE)} and ${n1(off)} levels off at its worst, or the sheet lights it by other words`);

// ---- what it costs
const asks = part.slice(part.indexOf('const move = () => {'), part.indexOf('const ask = () =>'));
check('nothing is worked out by the frame: the stylesheet ties each cut to the scroll, and where it cannot one listener asks for one frame at a time, only while Contact is near, and writes one number; nothing reads the layout as the page moves',
  count(part, 'requestAnimationFrame(') === 1 && part.includes("const ask = () => { if (!frame && el.hasAttribute('data-near')) frame = requestAnimationFrame(move); };") && count(asks, 'setProperty(') === 1 && asks.includes("el.style.setProperty('--gone', `${gone}px`);")
    && !/getBoundingClientRect|getComputedStyle|scrollHeight|offset(Top|Height)/.test(asks) && asks.includes('if (gone === was) return;') && part.includes("addEventListener('scroll', ask, { passive: true });")
    && count(part, 'getBoundingClientRect(') === 3 && !/setInterval|setTimeout|new Float32Array|bufferData|bufferSubData|getContext/.test(part)
    && /animation: far-pass linear both;\s*animation-timeline: scroll\(root block\);\s*animation-range: calc\(100% - var\(--reach\) \* 100vh\) 100%;/.test(moving)
    && /from \{\s*translate: 0 calc\(var\(--lag\) \* var\(--reach\) \* 100vh\);\s*\}\s*to \{\s*translate: 0 0;\s*\}/.test(moving) && /translate: 0 calc\(var\(--gone, 0px\) \* var\(--lag\)\);/.test(moving),
  'Cliff.tsx or its sheet moves a cut by other words');
check('a cut is a picture the browser keeps by itself only while Contact is near and only if it has a pace of its own, at the foot of the page each cut is where it rests, and the slide begins no more than 2 screens before it',
  /\.cliff\[data-near\] > \.cut\[data-pass\] \{\s*animation: far-pass/.test(moving) && /\.cliff\[data-passing\]\[data-near\] > \.cut\[data-pass\] \{\s*translate: [^;]+;\s*will-change: translate;\s*\}/.test(moving)
    && /\.cliff\[data-passing\] > \.cut\[data-pass\] \{\s*animation: none;\s*\}/.test(moving) && count(rules, 'will-change') === 1 && count(rules, 'animation:') === 3
    && part.includes("el.toggleAttribute('data-near', is);") && REACH > 0 && REACH <= 2 && part.includes('const far = innerHeight * REACH;')
    && part.includes('const gone = Math.round(Math.min(far, Math.max(0, most - scrollY)) * 10) / 10;') && part.includes("'--lag': Math.round((cut.pace - 1) * 1000) / 1000"),
  `REACH is ${REACH}, or a cut is kept by other words`);
check('the sheet blends, blurs and raises nothing, its one filter is the night\'s, and the block cuts what is in it to itself so the browser knows where a moving cut can be',
  !/mix-blend-mode|backdrop-filter|blur\(|drop-shadow|url\(|box-shadow|text-shadow|gradient|mask|z-index|isolation|contain:|perspective|opacity/.test(rules) && (rules.match(/filter: [^;]+;/g) ?? []).every((f) => /^filter: brightness\([^()]*(\([^()]*\))?\) invert\([^()]*(\([^()]*\))?\);$/.test(f)) && block(rules, '\n.cliff {').includes('overflow: clip;') && block(rules, '\n.cliff {').includes('position: absolute;'),
  'Cliff.module.css has such a rule');

// ---- the pictures
const dir = path.join(root, 'public', DIR), kinds = ['avif', 'webp'];
const sizesOf = (c) => (SOFT.includes(c.name) ? SIZES.slice(-1) : SIZES);
const wanted = CUTS.flatMap((c) => sizesOf(c).flatMap((s) => kinds.map((k) => `${c.name}-${s.name}.${k}`))).sort();
const there = existsSync(dir) ? readdirSync(dir).sort() : [];
check('every cut has its pictures, each as an AVIF with the WebP beside it, the dust one soft picture, and nothing else lies in the folder',
  there.join(' ') === wanted.join(' ') && SIZES.map((s) => `${s.name} ${s.by}`).join(', ') === 'sharp 1, plain 2' && SOFT.join(' ') === 'dust' && SIZES[0].when === '(min-resolution: 1.5dppx), (min-width: 2200px)' && SIZES[1].when === '',
  `the folder has ${there.join(', ') || 'nothing'}`);
const pixels = async (file) => { const { data, info } = await sharp(path.join(dir, file)).ensureAlpha().raw().toBuffer({ resolveWithObject: true }); return { data, w: info.width, h: info.height }; };
const pictures = {};
const wrong = [];
for (const c of CUTS) for (const s of sizesOf(c)) for (const k of kinds) {
  const file = `${c.name}-${s.name}.${k}`;
  if (!there.includes(file)) continue;
  const im = await pixels(file);
  pictures[file] = im;
  if (im.w !== c.w / s.by || im.h !== c.h / s.by) wrong.push(`${file} is ${im.w} by ${im.h} for ${c.w / s.by} by ${c.h / s.by}`);
}
check('each picture has the pixels its cut says: a sharp one a pixel to a grain, a plain one a pixel to two grains each way', !wrong.length && Object.keys(pictures).length === wanted.length, wrong.join('; ') || 'a picture is missing');
const sent = (kind) => SIZES.map((s) => [s.name, CUTS.reduce((sum, c) => { const f = path.join(dir, `${c.name}-${sizesOf(c).includes(s) ? s.name : SIZES[SIZES.length - 1].name}.${kind}`); return sum + (existsSync(f) ? statSync(f).size : Infinity); }, 0)]);
const LIMIT = 110000;
check(`a window is sent no more than ${LIMIT.toLocaleString('en-US')} bytes of it: the AVIFs of one size, of every cut together`, sent('avif').every(([, b]) => b <= LIMIT), sent('avif').map(([n, b]) => `${n} ${b}`).join(', '));

// What a picture is, read from its pixels. Only what shows counts: a pixel more than half there, and for colour
// one that is lit at all.
const looks = [], ends = [];
// How much of each edge of a cut's box may show, in 255. The shelf and the wall die into the dark at the left, the
// shelf's fall into the dark under it; the last loose rock lies in the shelf's last grains at the right.
const EDGE = { shelf: { left: 12, top: 3, right: 28, foot: 3 }, wall: { left: 12, top: 3, right: 3, foot: 3 }, dust: { left: 2, top: 2, right: 2, foot: 2 } };
const rests = {};
for (const [file, im] of Object.entries(pictures)) {
  const name = file.split('-')[0], { data, w, h } = im;
  let lit = 0, cold = 0, yellow = 0, white = 0, shown = 0, sum = 0, most = 0;
  const light = new Uint32Array(256);
  for (let i = 0; i < w * h; i++) {
    const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2], a = data[i * 4 + 3];
    most = Math.max(most, a);
    if (a <= 127) continue;
    const v = Math.max(r, g, b);
    shown += 1; sum += v; light[v] += 1;
    if (v <= 48) continue;
    lit += 1;
    if (b > g + 6 || g > r + 6) cold += 1;
    if (g > 0.9 * r && b < 0.7 * g) yellow += 1;
    if (b > 0.85 * r && v > 150) white += 1;
  }
  // The lightest it is but for one pixel in a thousand.
  let top = 255;
  for (let k = shown / 1000; top > 0; top--) { k -= light[top]; if (k < 0) break; }
  const few = Math.max(2, lit / 1000);
  if (!SOFT.includes(name) && shown < (w * h) / 100) looks.push(`${file}: nearly nothing in it`);
  // A coder may tilt a pixel or two at a hard edge of light: more than two is a colour.
  if (cold > 2) looks.push(`${file}: ${cold} px blue or green`);
  if (yellow > few) looks.push(`${file}: ${yellow} px yellow`);
  if (white > few) looks.push(`${file}: ${white} px white`);
  // The dust is thin: never more than six parts in ten there, so the page's ground shows through all of it.
  if (SOFT.includes(name) && most > 0.6 * 255) looks.push(`${file}: the dust is ${most} of 255 thick`);
  // At rest, under the night.
  const mean = shown ? (sum / shown) * (1 - NIGHT) : 0, peak = top * (1 - NIGHT);
  rests[file] = [mean, peak];
  if (mean > 48 || peak > 122) looks.push(`${file}: at rest ${n1(mean)} of 255 on the whole and ${n1(peak)} at its lightest`);
  // The ends of its box.
  const limit = EDGE[name];
  const row = (j) => { let m = 0; for (let i = 0; i < w; i++) m = Math.max(m, data[(j * w + i) * 4 + 3]); return m; };
  const column = (i) => { let m = 0; for (let j = 0; j < h; j++) m = Math.max(m, data[(j * w + i) * 4 + 3]); return m; };
  const found = { left: column(0), top: row(0), right: column(w - 1), foot: row(h - 1) };
  const over = Object.keys(found).filter((side) => found[side] > limit[side]);
  if (over.length) ends.push(`${file}: ${over.map((side) => `${side} ${found[side]} of 255`).join(', ')}`);
}
check('every picture is copper and bronze: no blue, no green, no white and no yellow in it, and the dust is thin', Object.keys(pictures).length === wanted.length && !looks.some((l) => !l.includes('at rest')), looks.filter((l) => !l.includes('at rest')).join('; ') || 'a picture is missing');
check('at rest it is dark and warm: under the night no cut is lighter than 48 of 255 on the whole, nor than 122 anywhere but in one pixel of a thousand', Object.keys(pictures).length === wanted.length && !looks.some((l) => l.includes('at rest')), looks.filter((l) => l.includes('at rest')).join('; ') || 'a picture is missing');
check('no picture ends in a straight line: at every edge of its box a cut has died into the dark, but for the shelf\'s right, where the last loose rock lies', Object.keys(pictures).length === wanted.length && !ends.length, ends.join('; ') || 'a picture is missing');
// Rock where no rock may be, read from the shelf's pictures. Right of the wall's box nothing of the shelf rises over
// the stone's far rim by more than 8 units: no rock stands behind the tower, the rocket or the stream. And beside the
// title and the form, in the room's last grains, the only rock is under the plate's foot.
const rim = mid[1] - (STONE.r * Math.sin((VIEW.el * Math.PI) / 180) + 8) * GRAIN.dense, beside = (CONTACT.plate.l - boardX(0)) / onBoard, low = mid[1] + (CONTACT.plate.t + CONTACT.plate.h - FAR.y) / onBoard;
const stray = [];
for (const s of SIZES) for (const k of kinds) {
  const im = pictures[`shelf-${s.name}.${k}`];
  if (!im) continue;
  let high = 0, by = 0;
  for (let j = 0; j < im.h; j++) for (let i = 0; i < im.w; i++) {
    if (im.data[(j * im.w + i) * 4 + 3] <= 16) continue;
    const gx = cut.shelf.at[0] + (i + 0.5) * s.by, gy = cut.shelf.at[1] + (j + 0.5) * s.by;
    if (gx > cut.wall.at[0] + cut.wall.w && gy < rim) high += 1;
    if (gx > beside && gy < low) by += 1;
  }
  if (high || by) stray.push(`shelf-${s.name}.${k}: ${high} px over the stone's far rim, ${by} px beside the form`);
}
check('no rock stands behind the tower, the rocket or the stream: right of the wall the shelf\'s picture rises no more than 8 units over the stone\'s far rim, and beside the title and the form its only rock is under the plate\'s foot',
  Object.keys(pictures).length === wanted.length && !stray.length && cut.shelf.at[0] + cut.shelf.w === ROOM.r && cut.shelf.at[1] + cut.shelf.h === ROOM.b, stray.join('; ') || 'a picture is missing');

// ---- the foot's rule
const foot = bare(FOOT);
check('the foot\'s rule passes behind the fall and comes out from behind the last loose rock: cut by one rule, from its left end to where the far side says, inside the room',
  /\.foot\[data-here='home'\]\[data-shelf\]::before,\s*\.foot\[data-here='home'\]\[data-shelf\] \.cut \{\s*clip-path: inset\(-1px 0 -1px var\(--shelf, 0px\)\);\s*\}/.test(foot) && count(foot, 'data-shelf') === 2 && count(foot, '--shelf') === 1
    && RULE <= ROOM.r && RULE >= ROOM.r - 10 && count(part, "'--shelf'") === 2 && part.includes("under?.style.setProperty('--shelf', `${Math.round((r.left + left + (RULE - ROOM.l) * grain - under.getBoundingClientRect().left) * 100) / 100}px`);"),
  `RULE is ${RULE} in a room that ends at ${ROOM.r}, or the foot is cut by other words`);

// ---- the house's rules
const OWN = [PART, SHEET, NUMBERS, 'scripts/check-far.mjs'];
const reads = OWN.filter((f) => /from '[^']*\/stream(\/|')|import\('[^']*\/stream/.test(read(f)));
check('nothing of the far side reads anything from the stream', !reads.length && !/stream\//.test(part + numbers), reads.join(', '));
const dash = String.fromCharCode(0x2014), short2 = String.fromCharCode(0x2013);
const other = new RegExp(`\\b${['wa', 'ter'].join('')}`, 'i');
const worded = OWN.filter((f) => { const t = read(f); return t.includes(dash) || t.includes(short2) || other.test(t); });
check('these files are written as the house writes: no long dash, and the stream by its own name', !worded.length, worded.join(', '));

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
