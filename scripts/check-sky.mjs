// The sky behind the far side of Contact, held to what it was bound to. On Dec 9 the room was given a sky from the
// picture he chose for it: a nebula and stars, with a moon at the upper left and a ringed planet at the upper right
// (src/config/farsky.ts, src/components/FarSky.tsx). It stands behind the rock, the pad, the stream, the title and
// the form, and its layers go by at a pace of their own as the page is scrolled, the sky the slowest of all. It was
// let in on these terms: it is held to the site's colours, copper, bronze and gold, with no white in it; all of it
// is dimmer than the stream, and darkest where words stand; the planet stands clear of the title and of the form;
// the moon and the planet can each be taken out by one switch; nothing of it is asked for before Contact is near;
// it is there only where the far side is; and it costs the page nothing by the frame. On Dec 10 he found it too
// bright, too tall (it stood over the section before Contact) and its stars poor beside the rest of the site. So
// it is Contact's own now, as the room behind Skills is that section's: nothing of it is drawn over Contact's top
// edge; it is as dark as that room at rest; and its stars are dealt by the law the hero's sky deals its own by.
// Nothing in the page turns red when one of these gives way. This turns red then:
//
//   the sky is not the slowest thing passed on the page, a layer of it shares its pace with another or with a cut
//   of the far side, or a body is faster than the page;
//   the sky is built anywhere but on Contact's board, by other marks than the far side's, or after the board, so
//   that something of Contact would be drawn under it;
//   its block begins anywhere but at the top of Contact's section, or does not cut what is in it to itself; it
//   comes out of the page's ground there by other steps than the room's behind Skills, or over another length;
//   or a sheet of an end lies under a layer;
//   the moon or the planet has no switch, or its picture is in the page while it is off;
//   anything of it is in the page's first HTML, a picture of it is asked for before Contact is near or fetched
//   ahead, or it is shown before the stars are dealt and every picture is read;
//   reduced motion lets a layer slide;
//   a layer is moved by more than the stylesheet or one listener that writes one number on each, the layout is read
//   as the page moves, or a layer is kept as a picture of its own away from Contact;
//   the sheet blends, blurs, filters or raises anything, or lays a colour that is not the page's own ground;
//   the sky does not end in the page's ground at its left, before the soft sides of the far side's wall and
//   shelf, that side is straight or is made uneven by anything but soft rounds of the ground, or that ground
//   lies whole at the middle of the moon; or the far side's dust is drawn while the sky is seen;
//   a star is not one of the site's colours, is lighter over the ground than a star may be, is dealt where the
//   title stands, or is lighter than copper or has a core where the title and the form stand; the stars are not
//   dealt by the hero's law, are fewer than the hero's on his MacBook's screen, are evenly spread, or are not the
//   same every time; a star has a point or a ray, or lays anything past its own rim; more than a few have a core;
//   or the page is held for longer than a few milliseconds while they are dealt;
//   the moon or the planet does not hold against the page once Contact rests, or stands anywhere but wholly
//   inside Contact there; the moon's disc is not whole inside Contact;
//   the top or the right side of a window cuts the planet as Contact rests or at the foot of the page, the planet
//   stands nearer the right side of a window than 30 units, nearer the form than 28 or the title than 90, or is
//   smaller than 72 units wide: in any window the board is drawn in it is whole or wholly out, and on his three
//   screens it is whole as Contact rests and whole at the foot of the page, 30 units or more under the top of the
//   window there;
//   a picture is missing, has other pixels than the config says, a picture that is no layer's lies in the folder,
//   or a window is sent more of them than it may be;
//   a picture is not copper, bronze and gold (a grey, a white, a rose, a green or a blue in it), is lighter than
//   it may be (the nebula 30 of 100, the planet 38, the moon 45), or is lighter where words stand than words can
//   bear;
//   the nebula's picture ends in a straight line, or a body is cut by its box; or a window wide enough to show
//   the nebula's right end shows it other than thinned out over a long way, or that is laid in a window that
//   shows nothing of the end;
//   one of these files reads anything from the stream, or is written against the house rules (a long dash, the
//   stream called by another name).
//
// It opens no browser. Where each layer stands on a real screen as Contact rests and at the foot of the page, how
// fast it goes by, what the browser keeps as pictures of its own and what is asked for when are measured on a
// built site.
//
//   node scripts/check-sky.mjs
//
// Prints PASS or FAIL for each rule and exits with 1 on any failure.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

// The numbers are TypeScript, and not every Node the site builds on runs TypeScript as it stands. So the
// repository's own TypeScript first writes them out as plain scripts, into a folder of the machine's own that is
// taken away again, and the check reads those (as scripts/check-far.mjs does).
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const plain = mkdtempSync(path.join(tmpdir(), 'check-sky-'));
let board, cliff, sky, hung, colours, room;
try {
  const tsc = path.join(root, 'node_modules/typescript/lib/tsc.js');
  const sources = ['src/contact/board.ts', 'src/config/cliff.ts', 'src/config/farsky.ts'].map((file) => path.join(root, file));
  execFileSync(process.execPath, [tsc, '--ignoreConfig', '--module', 'commonjs', '--target', 'es2022', '--skipLibCheck', '--rootDir', path.join(root, 'src'), '--outDir', plain, ...sources], { stdio: 'inherit' });
  writeFileSync(path.join(plain, 'package.json'), '{ "type": "commonjs" }\n');
  const need = createRequire(path.join(plain, 'check.cjs'));
  board = need('./contact/board.js');
  cliff = need('./config/cliff.js');
  sky = need('./config/farsky.js');
  hung = need('./config/hung.js');
  colours = need('./config/palette.js');
  room = need('./config/room.js');
} finally {
  rmSync(plain, { recursive: true, force: true });
}
const { BOARD, CONTACT } = board, { CUTS, SIZES, REACH, AHEAD } = cliff, { LAYERS } = hung, { palette } = colours;
const { DIR, FIELD, NEBULA, BODIES, STARS, STAR_HUES, WORDS, LIGHT, EDGE, SEAT, THIN, seat, dealt } = sky;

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
const PART = 'src/components/FarSky.tsx', SHEET = 'src/components/FarSky.module.css', NUMBERS = 'src/config/farsky.ts', LAB = 'src/components/lab/ContactLab.tsx';
const part = bare(PART), lab = bare(LAB), rules = bare(SHEET), numbers = bare(NUMBERS);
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

// ---- colour, as the eye has it: the lightness of a colour of 100 (the L* of CIE Lab), how strong it is (its
// chroma) and which way it leans (its hue, in degrees: red is near 40, the site's copper and gold 55 to 80, yellow
// near 100, green and blue past that, purple and rose under 30 or over 300).
const LINEAR = Float64Array.from({ length: 256 }, (_, v) => { const c = v / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
const bend = (t) => (t > 216 / 24389 ? Math.cbrt(t) : (t * 24389 / 27 + 16) / 116);
const lab3 = (r, g, b) => {
  const R = LINEAR[r], G = LINEAR[g], B = LINEAR[b];
  const x = bend((0.4124564 * R + 0.3575761 * G + 0.1804375 * B) / 0.95047), y = bend(0.2126729 * R + 0.7151522 * G + 0.072175 * B), z = bend((0.0193339 * R + 0.119192 * G + 0.9503041 * B) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
};
const hueOf = (a, b) => ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360;
const rgbOf = (hex) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));
const GROUND = rgbOf(palette.bg);
// The site's colours: how they lean, and how strong they are for how light they are.
const WARM = [55, 80], NEVER = [40, 85], STRONG = 0.5, LIT = 12;

// ---- the layers and their paces
const paces = [['the sky', FIELD.pace], ...BODIES.map((b) => [`the ${b.name}`, b.pace]), ...CUTS.map((c) => [`the far side's ${c.name}`, c.pace])];
const others = [...BODIES.map((b) => b.pace), ...CUTS.map((c) => c.pace), ...Object.values(LAYERS).map((l) => l.pace)];
check('the sky is the slowest of all that is passed on the page: slower than the planet, the moon, every cut of the far side and every piece hung down the page',
  FIELD.pace > 0 && FIELD.pace < Math.min(...others) && numbers.includes('export const FIELD = { pace: ') && typeof FIELD.stays === 'boolean',
  `the sky goes at ${FIELD.pace}, and the slowest of the rest at ${Math.min(...others)}`);
check('the sky, the planet, the moon and the far side\'s cuts each go by at a pace of their own, and neither body goes faster than the page',
  new Set(paces.map(([, p]) => p)).size === paces.length && BODIES.every((b) => b.pace > FIELD.pace && b.pace <= 1 && typeof b.stays === 'boolean'),
  paces.map(([n, p]) => `${n} ${p}`).join(', '));
check('the planet and the moon each hold against the page once Contact rests: each has one place in Contact from there to the foot of the page, and the sky itself goes on at its pace',
  BODIES.every((b) => b.stays === true) && FIELD.stays === false && numbers.includes("'--lag'") === false && part.includes("'--hold': layer.stays ? 'var(--foot)' : '0px'"),
  BODIES.map((b) => `the ${b.name} ${b.stays ? 'holds' : 'does not hold'}`).join(', '));
check('the sky has two bodies, the planet and the moon, laid in that order over the nebula and its stars, and each has its switch in the config',
  BODIES.map((b) => b.name).join(' ') === 'planet moon' && BODIES.every((b) => new RegExp(`\\{ name: '${b.name}', on: (true|false), at: \\[`).test(numbers)) && NEBULA.name === 'nebula',
  `the bodies are ${BODIES.map((b) => b.name).join(', ')}`);

// ---- where it is built
const sources = under('src');
const builds = sources.filter((f) => f !== PART && /<FarSky\b/.test(bare(f)));
check('one place builds it, Contact\'s board, by the marks the far side is built by (scripts/check-far.mjs holds those to the home page\'s wide board, a fine pointer and the live pad)',
  builds.join(' ') === LAB && count(lab, '<FarSky') === 1 && lab.includes('{far && wide && live && <FarSky contact={section} />}') && lab.includes('{far && wide && live && <Cliff root={cliff} contact={section} />}')
    && lab.includes("import { FarSky } from '../FarSky';"),
  `built in ${builds.join(', ') || 'no file'}`);
const labRules = bare('src/components/lab/ContactLab.module.css');
check('it is laid before the board, in a block of Contact\'s own with no level of its own, so everything of Contact is drawn over it',
  lab.indexOf('<FarSky') > 0 && lab.indexOf('<FarSky') < lab.indexOf('<div ref={board}') && block(rules, '\n.sky {').includes('position: absolute;')
    && block(labRules, '.page {').includes('position: relative;') && !/z-index/.test(rules),
  'ContactLab.tsx lays it elsewhere, or the sheet places it by other words');
// Contact's own, as the room behind Skills is that section's (Dec 10: it stood over the section before, and he
// found that it looked bad there). The block begins at the top of Contact's section, on the first whole pixel of
// the screen at or under it, and ends at the foot of Contact's block; it cuts what is in it to itself; and every
// layer and every sheet of it is inside it. So nothing of the sky can be drawn over Contact's top edge, at any
// step of a layer's way.
const sky0 = block(rules, '\n.sky {'), kids = part.slice(part.indexOf('<div ref={root} className={styles.sky}'));
check('nothing of the sky is drawn over Contact\'s top edge: its block begins at the top of Contact\'s section, on the first whole pixel at or under it, ends at the foot of Contact\'s block and cuts what is in it to itself, and every layer and every sheet is inside it',
  /\n\s*top: var\(--top, 0px\);\s*right: 0;\s*bottom: 0;\s*left: 0;\s*overflow: clip;/.test(sky0) && !/inset|margin|transform|translate|clip-path/.test(sky0) && count(rules, 'overflow:') === 1
    && part.includes('const at = here.getBoundingClientRect(), shell = (el.offsetParent ?? el.parentElement)?.getBoundingClientRect();')
    && part.includes('const top = Math.max(0, Math.ceil((at.top + scrollY) * dense - 0.001) / dense - (shell.top + scrollY));')
    && part.includes("el.style.setProperty('--top', `${top}px`);") && part.includes("put('--oy', at.top - shell.top - top);") && part.includes("put('--ox', at.left - shell.left);")
    && count(kids, '<div ref={root} className={styles.sky}') === 1 && kids.trimEnd().endsWith('</div>\n  );\n}') && !/createPortal|position: fixed|position: sticky/.test(part + rules),
  'FarSky.tsx or its sheet places the block by other words');
check('the moon and the planet are each taken out by one switch, and a body that is off is not in the page: ?farsky=bare looks at the page without them and ?farsky=0 without any of it (the hero keeps ?sky for itself)',
  part.includes("{BODIES.map((body) => body.on && look !== 'bare' && (") && part.includes("if (look === '0') return null;") && part.includes('const [look] = useState(asked);')
    && part.includes("const asked = (): string | null => new URLSearchParams(location.search).get('farsky');") && count(part, 'dangerouslySetInnerHTML={PICTURE') === 2,
  'FarSky.tsx switches a body by other words');
check('nothing of it follows the pointer: no listener for one, and nothing in the sheet answers one',
  !/pointer(move|down|up|enter|leave|over)|mouse|hover|touch|onPointer|onMouse|lamp|cursor/i.test(part) && !/:hover|:active|cursor|pointer-events: (?!none)/.test(rules) && block(rules, '\n.sky {').includes('pointer-events: none;'),
  'FarSky.tsx or its sheet answers the pointer');

// ---- nothing of it in the first HTML, and no picture before Contact is near
check('nothing of it is in the page\'s first HTML, and no picture of it is in the page or asked for until its block is within a screen of the window: built after the live pad, placed only once near, and its layers made only once placed',
  part.includes('const [calm, setCalm] = useState(true), [near, setNear] = useState(false), [placed, setPlaced] = useState(false);') && part.includes('if (!el || !here || !near) return;')
    && part.includes('{built && (') && part.indexOf('{built && (') < part.indexOf('data-layer="field"') && part.includes('rootMargin: `${AHEAD * 100}% 0px`') && count(part, 'setNear(') === 1
    && AHEAD > 0 && AHEAD <= 1 && lab.includes('const [live, setLive] = useState(false);'),
  `AHEAD is ${AHEAD}, or FarSky.tsx builds its layers by other words`);
check('no picture of it is fetched ahead or read in the way of the page: no preload, no priority, and each is read off the main work',
  !/preload|fetchpriority|fetchPriority|loading="eager"|new Image\(/.test(part) && count(part, 'decoding="async"') === 1 && !/media\/sky|FarSky/.test(read('src/app/layout.tsx')),
  'FarSky.tsx or the layout asks for a picture early');
check('it is not shown until the stars are dealt and every picture is read into memory, and a picture that will not come leaves it unseen',
  part.includes("void Promise.all([...el.querySelectorAll('img')].map(read)).then(() => { if (live) el.dataset.read = ''; }, () => undefined);") && block(rules, '\n.sky {').includes('visibility: hidden;')
    && part.includes('const built = placed && field !== null;') && part.includes('if (!el || !built) return;') && part.includes('void starred().then((dealt) => { if (live) setField(dealt); });')
    && part.includes('const [field, setField] = useState<{ __html: string } | null>(null);') && count(part, 'setField(') === 1
    && block(rules, '\n.sky[data-read] {').includes('visibility: visible;') && count(rules, 'visibility:') === 2,
  'FarSky.tsx or its sheet shows it by other words');

// ---- reduced motion
const moving = block(rules, '@media (prefers-reduced-motion: no-preference)'), still = block(rules, '@media (prefers-reduced-motion: reduce)');
const outside = rules.replace(moving, '').replace(still, '');
check('with reduced motion nothing slides: every rule that moves a layer, or lays it lower for its slide, is inside the block for a visitor who asked for no less motion, and the block for one who did takes them away',
  moving.length > 0 && !/animation|transition|translate:|will-change|@keyframes|--drop:/.test(outside) && /\.sky > \* \{\s*animation: none;\s*translate: none;\s*\}/.test(still)
    && /\.sky > \[data-pass\] \{\s*--drop: calc\(max\(0px, var\(--foot\) - var\(--hold\)\) \* -1 \* var\(--lag\)\);\s*\}/.test(moving),
  'a rule that moves a layer stands outside the block');
check('with reduced motion no layer is told to pass and the listener that moves them is never made',
  part.includes("const pass = calm ? undefined : '';") && count(part, 'data-pass={pass}') === 2 && part.includes('if (!el || !built || calm || tied()) return;') && part.includes("const CALM = '(prefers-reduced-motion: reduce)';")
    && part.includes('const less = matchMedia(CALM), is = () => setCalm(less.matches);') && count(rules, '[data-pass]') === 4 && count(moving, '[data-pass]') === 4,
  'FarSky.tsx tells a layer to pass, or makes its listener, by other words');

// ---- what it costs
const asks = part.slice(part.indexOf('const move = () => {'), part.indexOf('const ask = () =>'));
check('nothing is worked out by the frame: the stylesheet ties each layer to the scroll, and where it cannot one listener asks for one frame at a time, only while the sky is near, and writes one number on each layer; nothing reads the layout as the page moves',
  count(part, 'requestAnimationFrame(') === 1 && part.includes("const ask = () => { if (!frame && el.hasAttribute('data-near')) frame = requestAnimationFrame(move); };") && count(asks, 'setProperty(') === 1
    && asks.includes("for (const layer of layers) layer.style.setProperty('--sky-gone', `${gone}px`);") && !/getBoundingClientRect|getComputedStyle|scrollHeight|offset(Top|Height)/.test(asks) && asks.includes('if (gone === was) return;')
    && part.includes("addEventListener('scroll', ask, { passive: true });") && count(part, 'getBoundingClientRect(') === 2 && !/setInterval|new Float32Array|bufferData|bufferSubData|getContext|<canvas/.test(part) && count(part, 'setTimeout(') === 1
    && /animation: sky-pass linear both;\s*animation-timeline: scroll\(root block\);\s*animation-range: calc\(100% - var\(--reach\) \* 100vh\) calc\(100% - var\(--hold\)\);/.test(moving)
    && /from \{\s*translate: 0 calc\(var\(--lag\) \* \(var\(--reach\) \* 100vh - var\(--hold\)\)\);\s*\}\s*to \{\s*translate: 0 0;\s*\}/.test(moving)
    && /translate: 0 calc\(max\(0px, var\(--sky-gone\) - var\(--hold\)\) \* var\(--lag\)\);/.test(moving),
  'FarSky.tsx or its sheet moves a layer by other words');
check('a layer is a picture the browser keeps by itself only while the sky is near, each is where the config has it as Contact rests, and the slide begins no more than 2 screens before the foot of the page',
  /\.sky\[data-near\] > \[data-pass\] \{\s*animation: sky-pass/.test(moving) && /\.sky\[data-passing\]\[data-near\] > \[data-pass\] \{\s*translate: [^;]+;\s*will-change: translate;\s*\}/.test(moving)
    && /\.sky\[data-passing\] > \[data-pass\] \{\s*animation: none;\s*\}/.test(moving) && count(rules, 'will-change') === 1 && count(rules, 'animation:') === 3
    && part.includes("el.toggleAttribute('data-near', is);") && REACH > 0 && REACH <= 2 && part.includes('const long = () => { most = document.documentElement.scrollHeight - innerHeight; far = innerHeight * REACH; ask(); };')
    && part.includes('const gone = Math.round(Math.min(far, Math.max(0, most - scrollY)) * 10) / 10;')
    && part.includes("'--lag': Math.round((layer.pace - 1) * 1000) / 1000, '--hold': layer.stays ? 'var(--foot)' : '0px'"),
  `REACH is ${REACH}, or a layer is kept by other words`);
check('the number the listener writes is each layer\'s own, and is handed down to nothing in it: no star is looked at again when it changes',
  /@property --sky-gone \{\s*syntax: '<length>';\s*inherits: false;\s*initial-value: 0px;\s*\}/.test(rules) && part.includes("const layers = [...el.querySelectorAll<HTMLElement>(':scope > [data-pass]')];"),
  'the sheet or FarSky.tsx hands it down');
// How the sky ends: the ground's own colour, whole at an end and clear at its inner side, by the steps the room
// behind Skills ends by (src/config/room.ts, ENDS.ease), which FarSky.tsx tells the block as the stops of a
// gradient. At the top it comes out of the ground over as long a way as that room's own top end is on its board.
const eased = Array.isArray(EDGE.ease) ? [...EDGE.ease] : [], roomTop = Math.round((room.ENDS.top.clear - room.ENDS.top.ground) * room.PICTURE.unit);
check(`the sheet blends, blurs, filters and raises nothing, the only colour it lays is the page's own ground, where the sky ends at its top, at its foot and at its left and where the nebula thins out at its right; at each end the ground is whole and goes by the steps the room behind Skills ends by, and at the top over the ${roomTop} units that room's own top end is long`,
  !/mix-blend-mode|backdrop-filter|filter:|blur\(|drop-shadow|url\(|box-shadow|text-shadow|mask|z-index|isolation|contain:|perspective|opacity:|#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(|radial-gradient|conic-gradient|color-mix|--shade:/i.test(rules)
    && count(rules, 'gradient(') === 4 && rules.includes('background: linear-gradient(to left, var(--shade));') && rules.includes('background: linear-gradient(to bottom, var(--shade));') && rules.includes('background: linear-gradient(to top, var(--shade));')
    && rules.includes('background: var(--lumps), linear-gradient(to right, var(--shade)) 0 0 / calc(var(--unit) * (var(--edge-side-to) - var(--edge-side))) 100% no-repeat;')
    && count(part, 'radial-gradient') === 1 && part.includes('`radial-gradient(closest-side, var(--shade)) calc(')
    && part.includes("const ground = (much: number) => (much >= 1 ? 'var(--bg)' : much <= 0 ? 'transparent' : `color-mix(in srgb, var(--bg) ${Number((much * 100).toFixed(1))}%, transparent)`);")
    && part.includes("const SHADE = EDGE.ease.map((much, i) => (i && i < EDGE.ease.length - 1 ? `${ground(much)} ${Number(((i * 100) / (EDGE.ease.length - 1)).toFixed(2))}%` : ground(much))).join(', ');")
    && part.includes("'--reach': REACH, '--shade': SHADE, '--edge-top': EDGE.top, '--edge-foot': EDGE.foot,") && count(part, 'color-mix') === 1 && count(part, 'var(--bg)') === 2
    && eased.length >= 5 && eased[0] === 1 && eased[eased.length - 1] === 0 && eased.every((much, i) => !i || much < eased[i - 1]) && JSON.stringify(eased) === JSON.stringify(room.ENDS.ease)
    && numbers.includes("import { ENDS, PICTURE as ROOM } from './room';") && numbers.includes('top: Math.round((ENDS.top.clear - ENDS.top.ground) * ROOM.unit), ease: ENDS.ease,')
    && EDGE.top === roomTop && EDGE.top >= 200 && EDGE.top <= CONTACT.plate.t + 40 && EDGE.foot > 0 && EDGE.foot <= 140
    && /^\s*top: 0;\s*right: 0;\s*left: 0;\s*height: calc\(var\(--unit\) \* var\(--edge-top\)\);\s*background: linear-gradient\(to bottom, var\(--shade\)\);\s*$/.test(block(rules, '\n\n.top {'))
    && /<span className=\{styles\.side\} style=\{LUMPS\} \/>\s*<span className=\{styles\.top\} \/>\s*<span className=\{styles\.foot\} \/>\s*<\/>/.test(part)
    && part.indexOf('<span className={styles.top} />') > part.indexOf('{BODIES.map('),
  `FarSky.module.css has such a rule, or the sky ends by other numbers: ${JSON.stringify({ top: EDGE.top, ease: eased, foot: EDGE.foot })} for the room's ${roomTop} and ${JSON.stringify(room.ENDS.ease)}`);
// The far side's wall and shelf were cut for a dark page, and their left sides are soft: a lit sky under a soft
// side is a blur. On the board the wall's soft side ends within 150 units of the section's corner (MEASURED on a
// built site, Dec 9). The moon is lit from the right, and its lit half is to be seen.
const moon = BODIES.find((b) => b.name === 'moon'), side = block(rules, '\n\n.side {');
// The side is not straight: soft rounds of the ground lie along it (EDGE.lumps: the middle of each across and
// down, and how far it reaches either way and up and down). Each is the sheet's own shade from its middle to its
// rim, so it lays nothing but the ground. None has its middle left of where the ground stops being whole, none
// reaches past EDGE.reach, and at the middle of the moon each is on the last three tenths of its reach, where
// less than a quarter of the ground is left of it. They are of unlike sizes, and they stand all the way from
// Contact's top, where the block begins, to the section's foot.
const lumps = Array.isArray(EDGE.lumps) ? EDGE.lumps : [], moonMid = moon ? moon.at[0] + moon.w / 2 : 0;
const lumpy = lumps.length >= 6 && lumps.every((l) => Array.isArray(l) && l.length === 4 && l[0] >= EDGE.side[0] && l[2] >= 60 && l[3] >= 60 && l[0] + l[2] <= EDGE.reach && (moonMid - l[0]) / l[2] >= 0.7)
  && new Set(lumps.map((l) => l[2])).size >= 4 && Math.min(...lumps.map((l) => l[1] - l[3])) <= 0 && Math.max(...lumps.map((l) => l[1] + l[3])) >= CONTACT.h
  && Math.max(...lumps.map((l) => l[0] + l[2])) >= EDGE.side[1] + 60;
check('at its left the sky ends in the page\'s ground before the soft sides of the far side\'s wall and shelf: the ground is whole from the left of the block to 150 units or more past the section\'s corner, between two lumps the sky has come out of it within 140 units more, which is before the middle of the moon, and the side is uneven: six or more soft rounds of the ground of unlike sizes lie along it, each thin by the middle of the moon',
  Array.isArray(EDGE.side) && EDGE.side.length === 2 && EDGE.side[0] >= 150 && EDGE.side[1] >= EDGE.side[0] + 60 && EDGE.side[1] <= EDGE.side[0] + 140 && Boolean(moon) && EDGE.side[1] <= moonMid && lumpy
    && /^\s*top: 0;\s*bottom: 0;\s*left: 0;\s*box-sizing: content-box;\s*width: calc\(var\(--unit\) \* \(var\(--edge-side-end\) - var\(--edge-side\)\)\);\s*border-left: max\(0px, var\(--ox\) \+ var\(--unit\) \* var\(--edge-side\)\) solid var\(--bg\);\s*background: var\(--lumps\), linear-gradient\(to right, var\(--shade\)\) 0 0 \/ calc\(var\(--unit\) \* \(var\(--edge-side-to\) - var\(--edge-side\)\)\) 100% no-repeat;\s*$/.test(side)
    && part.includes("'--edge-side': EDGE.side[0], '--edge-side-to': EDGE.side[1], '--edge-side-end': EDGE.reach") && count(part, '<span className={styles.side} style={LUMPS} />') === 1
    && part.includes("'--lumps': EDGE.lumps.map(([x, y, wide, tall]) => `radial-gradient(closest-side, var(--shade)) calc(var(--unit) * ${x - wide - EDGE.side[0]}) calc(var(--oy) + var(--unit) * ${y - tall}) / calc(var(--unit) * ${2 * wide}) calc(var(--unit) * ${2 * tall}) no-repeat`).join(', '),")
    && part.indexOf('<span className={styles.side} style={LUMPS} />') > part.indexOf('{BODIES.map('),
  `the sky ends at its left by ${JSON.stringify(EDGE.side)} with ${lumps.length} lumps that reach ${EDGE.reach}, the moon stands at ${moon ? moon.at[0] : '?'} and is ${moon ? moon.w : '?'} wide, or FarSky.tsx or its sheet lays the ground by other words`);
check('the far side\'s dust, which is soft all over, is not drawn while the sky is seen, and is there as before without the sky: one rule of the sheet, which holds only once the sky is read',
  /\.sky\[data-read\] ~ \* \[data-cut='dust'\] \{\s*display: none;\s*\}/.test(rules) && count(rules, 'display: none') === 1 && count(rules, 'data-cut') === 1 && cliff.SOFT.join(' ') === 'dust'
    && CUTS.some((c) => c.name === 'dust') && read('src/components/Cliff.tsx').includes('data-cut={cut.name}'),
  'FarSky.module.css takes the dust out by other words, or the far side marks its cuts by other words');

// ---- the stars
// Where the title stands as Contact rests, in the board's units from the section's corner. Its seven letters are
// no wider than five and a half times its size.
const title = [CONTACT.title.l, CONTACT.title.t, CONTACT.title.l + 5.5 * CONTACT.title.size, CONTACT.title.t + CONTACT.title.size];
const form = [CONTACT.plate.l, CONTACT.plate.t, CONTACT.plate.l + CONTACT.plate.w, CONTACT.plate.t + CONTACT.plate.h];
const holds = (outer, inner, spare = 0) => outer[0] <= inner[0] - spare && outer[1] <= inner[1] - spare && outer[2] >= inner[2] + spare && outer[3] >= inner[3];
// His three screens, and how tall the site's foot is on each, in px (MEASURED on a built site, Dec 9).
const SCREENS = [{ w: 1728, h: 1117, foot: 280.11 }, { w: 2560, h: 1440, foot: 335.94 }, { w: 3840, h: 2160, foot: 434.2 }];
// The board is as wide as the window up to 2400 px (lab/ContactLab.module.css) and stands in the middle of a wider
// one: how many px one unit of it is in a window, and how far the window's sides stand out from the board's.
const WIDEST = 2400;
const unitIn = (w) => Math.min(w, WIDEST) / BOARD.w, asideIn = (w) => (w - Math.min(w, WIDEST)) / 2 / unitIn(w);
// What a window shows of the sky, as a test of a place in the field, as Contact rests and at the foot of the
// page. The sky's block begins at Contact's top and ends at its foot. At the foot of the page the window has come
// down Contact by the site's foot, and the field, which goes on at its own pace, has come down with it by all but
// that pace of it.
const inSight = ({ w, h, foot }, end) => {
  const k = unitIn(w), far = end ? foot / k : 0, drop = (1 - FIELD.pace) * far;
  const l = -asideIn(w), r = BOARD.w + asideIn(w), t = Math.max(0, CONTACT.h - h / k + far);
  return (star) => star.x > l && star.x < r && star.y + drop > t && star.y + drop < CONTACT.h;
};
// The colours a star may be, as the config names them, from the darkest: how each leans, how strong it is for how
// light it is, and how light. A dot is laid with part of its colour or with all of it, and a core is whole only at
// its middle: so over the ground and over the nebula, which are darker, no star is lighter than its colour.
const starry = (Array.isArray(STAR_HUES) ? STAR_HUES : []).map((name) => {
  if (!palette[name]) return [name, NaN, NaN, NaN];
  const [L, a2, b2] = lab3(...rgbOf(palette[name]));
  return [name, hueOf(a2, b2), Math.hypot(a2, b2) / L, L];
});
const lightOf = (name) => starry.find(([n]) => n === name)?.[3] ?? NaN;
// The stars as they are dealt (src/config/farsky.ts, dealt): every dot's place read back from the drawing, with
// its look and its colour, and the few with a core.
const DOT = /M(-?\d+(?:\.\d)?) ?(-?\d+(?:\.\d)?)h\.01/g;
const stars1 = typeof dealt === 'function' ? dealt() : { dots: [], cores: [] };
const dots = stars1.dots.flatMap((piece) => [...piece.d.matchAll(DOT)].map((m) => ({ x: Number(m[1]), y: Number(m[2]), look: piece.look, hue: piece.hue })));
const cores = stars1.cores, lastLook = STARS.looks.length - 1;
const between = (star) => star.x > STARS.words[0] && star.x < STARS.words[1];
check(`every star is one of the site's own colours, bronze, copper or the lighter copper, and none of them white; none is lighter than ${LIGHT.star} of 100, and between the title's and the form's sides none is lighter than ${WORDS.star} and none has a core`,
  starry.map(([name]) => name).join(' ') === 'bronze copper copper-light' && starry.every(([, hue, strong, light], i) => hue >= WARM[0] && hue <= WARM[1] && strong >= STRONG && light <= LIGHT.star && (!i || light > starry[i - 1][3]))
    && lightOf('copper') <= WORDS.star && WORDS.star < LIGHT.star && STARS.looks.every((look) => STAR_HUES.includes(look.hue)) && dots.length > 0
    && dots.every((dot) => STAR_HUES.includes(dot.hue)) && cores.every((core) => core.hue === STARS.looks[lastLook].hue)
    && !dots.some((dot) => between(dot) && lightOf(dot.hue) > WORDS.star) && !cores.some(between) && STARS.words[0] <= title[0] - 10 && STARS.words[1] >= form[2] + 10
    && part.includes('<g stroke="${palette[dot.hue]}" stroke-width="${look.w}" stroke-opacity="${look.much}" stroke-linecap="${look.w < CORE.square ? \'square\' : \'round\'}">')
    && part.includes('<stop offset="${at}" stop-color="${palette[hue]}" stop-opacity="${much}"/>') && count(part, 'palette[') === 2 && !/#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/i.test(part),
  `${starry.map(([name, hue, strong, light]) => `${name}: hue ${n1(hue)}, strength ${strong.toFixed(2)}, lightness ${n1(light)}`).join('; ')}; ${dots.filter((dot) => between(dot) && lightOf(dot.hue) > WORDS.star).length} light dots and ${cores.filter(between).length} cores between the title's and the form's sides`);
// The hero's law (src/hero/sky/field.ts): the sky is laid out in cells and each cell deals its own stars from
// where it lies; a star's light is drawn by a real sky's counts and rounded off at the brightest; the field is
// thick or thin by soft clumps of two sizes and by one soft band across it; and of every sixteen tried ten are
// kept where it is as thick as it gets. Contact's field is dealt by the same words, with the board's units for
// the hero's pixels. If the hero's law is written anew, this says so, and Contact's follows it or says why not.
const hero = read('src/hero/sky/field.ts'), mine = read(NUMBERS);
const heroField = /export const FIELD = \{ cell: \d+, density: ([\d.]+), faint: [\d.]+, slope: ([\d.]+), most: (\d+),/.exec(hero);
const BOTH = [
  '(Math.imul(i + 4099, 73856093) ^ Math.imul(j + 7919, 19349663) ^ Math.imul(k, 83492791)) >>> 0;',
  'let h = cellSeed(i, j, 7);',
  'h ^= h >>> 16; h = Math.imul(h, 0x7feb352d); h ^= h >>> 15; h = Math.imul(h, 0x846ca68b); h ^= h >>> 16;',
  'return (h >>> 0) / 4294967296;',
  'const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);',
  'const a = lattice(i, j), b = lattice(i + 1, j), c = lattice(i, j + 1), d = lattice(i + 1, j + 1);',
  'return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;',
];
const HERO = [
  'const r = seeded(cellSeed(i, j, 1)), n = Math.round(FIELD.density * C * C * (0.85 + 0.3 * r()));',
  'const x = mid + (i + r()) * C, y = (j + r()) * C, f = power(r, FIELD.faint, FIELD.slope, FIELD.most), keep = r(), col = tint(r);',
  'const f = faint * Math.max(1e-6, r()) ** (-1 / slope), m = most * faint;',
  'return m * (1 - Math.exp(-f / m));',
  'const thick = (0.45 + 1.1 * clump(x / 210, y / 210) * clump(x / 90 + 40, y / 90)) * (0.75 + 0.9 * Math.exp(-((bf.b / 4.5) ** 2)));',
  'if (keep * 1.6 > w.dens * thick || f < FIELD.faint * w.limit) continue;',
];
const MINE = [
  'const deal = dealer(cellSeed(i, j, 1)), count = Math.round(tries * cell * cell * (0.85 + 0.3 * deal()));',
  'const x = (i + deal()) * cell, y = (j + deal()) * cell, raw = Math.max(1e-6, deal()) ** (-1 / slope), kept = deal(), tint = deal();',
  'const light = most * (1 - Math.exp(-raw / most)), plain = x > words[0] && x < words[1];',
  'return (0.45 + 1.1 * clump(x / big, y / big) * clump(x / small + 40, y / small)) * (0.75 + 0.9 * Math.exp(-((across / wide) ** 2)));',
  'if (room <= 0 || kept * keep > thick(x, y) * room) continue;',
];
// The hero tries for so many stars to a pixel. In a window 1728 px wide that is so many to a square unit.
const tried = heroField ? Number(heroField[1]) * unitIn(1728) ** 2 : NaN;
check('the stars are dealt by the law the hero\'s sky deals its fine stars by: a cell at a time from where the cell lies, a star\'s light by the same counts and rounded off at the same light, the same clumps of two sizes and one soft band across, the same share kept; and as many are tried for to a pixel as the hero tries for, in a window 1728 px wide',
  Boolean(heroField) && BOTH.every((line) => hero.includes(line) && mine.includes(line)) && HERO.every((line) => hero.includes(line)) && MINE.every((line) => mine.includes(line))
    && STARS.slope === Number(heroField[2]) && STARS.most === Number(heroField[3]) && STARS.keep === 1.6 && STARS.clumps.join(' ') === '210 90' && STARS.drift.wide > 0
    && STARS.tries >= tried && STARS.tries <= tried * 1.05 && read('src/components/lab/ContactLab.module.css').includes(`--u: calc(min(100vw, ${WIDEST}px) / ${BOARD.w});`),
  `the hero's field is ${heroField ? heroField[0] : 'written by other words'}, which is ${tried.toFixed(5)} tried to a square unit at 1728; Contact's tries ${STARS.tries}, with a slope of ${STARS.slope} up to ${STARS.most}; or one of the two deals by other words: ${[...BOTH.filter((line) => !hero.includes(line) || !mine.includes(line)), ...HERO.filter((line) => !hero.includes(line)), ...MINE.filter((line) => !mine.includes(line))].map((line) => line.slice(0, 48)).join(' | ')}`);
check('the stars are the same every time: dealt by numbers from where each cell lies, with nothing drawn by lot or by the clock, and each is dealt all of its numbers whatever becomes of it, so one that is left out moves none of the others',
  typeof dealt === 'function' && JSON.stringify(stars1) === JSON.stringify(dealt()) && !/Math\.random|Date\.now|crypto\./.test(numbers + part) && count(part, 'performance.now()') === 2 && count(numbers, 'dealer(') === 1
    && numbers.indexOf(MINE[1]) > 0 && numbers.indexOf(MINE[1]) < numbers.indexOf('if (x < from[0] || x > to[0] || y < from[1] || y > to[1]) continue;'),
  'two deals differ, or something in farsky.ts or FarSky.tsx is drawn by lot or by the clock');
// Where no star is: the title's box as Contact rests and all it passes over on the way to the foot of the page.
// The field thins out toward it. How far a place is from that box, and how many stars lie within half the
// field's room of it, to a square unit, against the field in sight in a window 1728 px wide as Contact rests.
const clearOf = (star) => Math.hypot(Math.max(0, STARS.clear[0] - star.x, star.x - STARS.clear[2]), Math.max(0, STARS.clear[1] - star.y, star.y - STARS.clear[3]));
const ringWide = STARS.room / 2, ringArea = 2 * ringWide * (STARS.clear[2] - STARS.clear[0] + STARS.clear[3] - STARS.clear[1]) + Math.PI * ringWide ** 2;
const ringed = dots.filter((dot) => clearOf(dot) <= ringWide).length / ringArea;
const seen0 = dots.filter(inSight(SCREENS[0], false));
const open = seen0.length / ((BOARD.w - STARS.from[0]) * CONTACT.h - (STARS.clear[2] - STARS.clear[0]) * (STARS.clear[3] - Math.max(0, STARS.clear[1])));
check('no star is dealt where the title stands as Contact rests or where it passes on the way to the foot of the page, with room round it, and the field thins out toward that box: within half its room of it the field is under half as thick as it is in sight',
  JSON.stringify(STARS.clear) === JSON.stringify(WORDS.box) && holds(STARS.clear, title, 10) && !dots.some((dot) => clearOf(dot) === 0) && !cores.some((core) => clearOf(core) <= core.r) && STARS.room >= 20 && ringed < open / 2
    && mine.includes('return smooth(0, STARS.room, away) * smooth(STARS.to[0], STARS.thin, x);'),
  `no star is dealt in ${JSON.stringify(STARS.clear)}, the title stands in ${JSON.stringify(title)}; ${dots.filter((dot) => clearOf(dot) === 0).length} dots and ${cores.filter((core) => clearOf(core) <= core.r).length} cores stand in it; ${ringed.toFixed(4)} to a square unit near it for ${open.toFixed(4)} in sight`);
// Its counts and its sizes.
const byLook = STARS.looks.map((_, n) => dots.filter((dot) => dot.look === n).length);
const coresSeen = SCREENS.flatMap((screen) => [false, true].map((end) => cores.filter(inSight(screen, end)).length));
check(`the field is of many fine stars of uneven size and light: ${STARS.looks.length} looks from the faintest, each larger and lit more than the one before and each rarer, nearly half of all of the faintest; no dot is wider than 1.8 units; and a few have a soft core, no more than 40 in all, 3.2 units or less from middle to rim, with five to twenty six of them in sight on each of his screens as Contact rests and at the foot of the page`,
  STARS.looks.length >= 6 && STARS.looks[0].from === 1 && STARS.looks.every((look, n) => look.w >= 0.4 && look.w <= 1.8 && look.much > 0 && look.much <= 1 && (!n || (look.w > STARS.looks[n - 1].w && look.much >= STARS.looks[n - 1].much && look.from > STARS.looks[n - 1].from)))
    && byLook.every((n, at) => (at === lastLook ? n === 0 : n > 0 && (!at || n < byLook[at - 1]))) && byLook[0] >= 0.4 * dots.length && dots.length === stars1.dots.reduce((sum, piece) => sum + piece.count, 0)
    && cores.length >= 12 && cores.length <= 40 && STARS.core[0] >= STARS.looks[lastLook].w && STARS.core[0] < STARS.core[1] && STARS.core[1] <= 3.2 && cores.every((core) => core.r >= STARS.core[0] - 1e-9 && core.r <= STARS.core[1] + 1e-9)
    && coresSeen.every((n) => n >= 5 && n <= 26) && STARS.warm > 0 && STARS.warm <= 0.5,
  `${dots.length} dots, by look ${byLook.join(', ')}; ${cores.length} cores, in sight ${coresSeen.join(', ')} (each screen as Contact rests and at the foot of the page)`);
// How uneven it is, in a window 1728 px wide as Contact rests: the stars in squares of 100 units, but for those
// that touch where the field is thinned for the title. An even field's squares differ by as much as their mean
// (the variance over the mean is 1).
const SQUARE = 100, squares = [];
for (let y = 0; y + SQUARE <= CONTACT.h; y += SQUARE) for (let x = STARS.from[0] + 50; x + SQUARE <= BOARD.w; x += SQUARE) {
  if (x < STARS.clear[2] + STARS.room && x + SQUARE > STARS.clear[0] - STARS.room && y < STARS.clear[3] + STARS.room && y + SQUARE > STARS.clear[1] - STARS.room) continue;
  squares.push(dots.filter((dot) => dot.x >= x && dot.x < x + SQUARE && dot.y >= y && dot.y < y + SQUARE).length);
}
const mean = squares.reduce((sum, n) => sum + n, 0) / squares.length, spread = squares.reduce((sum, n) => sum + (n - mean) ** 2, 0) / squares.length / mean;
check('the field is uneven, thin in one place and thick in the next: of the squares of 100 units in sight in a window 1728 px wide the thickest holds three times the thinnest or more, and they differ ten times as much as an even field\'s would',
  squares.length >= 60 && Math.min(...squares) > 0 && Math.max(...squares) >= 3 * Math.min(...squares) && spread >= 10,
  `${squares.length} squares hold ${Math.min(...squares)} to ${Math.max(...squares)} stars, ${n1(mean)} at the mean, and differ ${n1(spread)} times as much as an even field's`);
const starsSeen = SCREENS.map((screen) => [false, true].map((end) => dots.filter(inSight(screen, end)).length));
check('the field is rich: twelve thousand stars or more are in sight as Contact rests on each of his screens, and ten thousand or more at the foot of the page',
  starsSeen.every(([rest, end]) => rest >= 12000 && end >= 10000), starsSeen.map(([rest, end], n) => `${SCREENS[n].w} by ${SCREENS[n].h}: ${rest} as Contact rests, ${end} at the foot of the page`).join('; '));
// How a star is drawn. A dot is the shortest of lines, drawn with a line's own end: nothing but a place. A core
// is a round with a fill that is whole at its middle and gone at its rim.
const soft = /const CORE = \{ square: ([\d.]+), soft: (\[\[[\d., \[\]]+\]\]) \} as const;/.exec(part), stops = soft ? JSON.parse(soft[2]) : [];
check('a star is a dot of its colour and the few with a core are rounds of their colour, whole at the middle and gone at the rim: no point, no ray, nothing laid past a star\'s own rim, no picture, no blur, and nothing drawn by the frame; the dots of one look and one colour in one row of cells are one piece of the drawing',
  !/glint|spark|\bray|<pattern|<use\b|<polygon|<polyline|<line\b|<rect|<image|<filter|feGaussianBlur|blur\(|drop-shadow|<animate|<canvas/i.test(part) && !/glint|spark|\bray\b|pattern/i.test(numbers)
    && stars1.dots.every((piece) => /^(?:M-?\d+(?:\.\d)? ?-?\d+(?:\.\d)?h\.01)+$/.test(piece.d) && [...piece.d.matchAll(DOT)].length === piece.count)
    && new Set(stars1.dots.map((piece) => `${piece.row} ${piece.look} ${piece.hue}`)).size === stars1.dots.length && stars1.dots.length <= 160
    && part.includes('groups.set(open, `${groups.get(open) ?? \'\'}<path d="${dot.d}"/>`);')
    && part.includes('const few = cores.map((core) => `<circle cx="${core.x.toFixed(1)}" cy="${core.y.toFixed(1)}" r="${core.r.toFixed(2)}" fill="url(#${STAR_ID}-${core.hue})"/>`).join(\'\');')
    && part.includes('return `<defs>${fills}</defs><g class="${styles.cells}" fill="none">${fine}${few}</g>`;') && count(part, '<radialGradient') === 1 && count(part, '<circle') === 1 && count(part, '<path') === 1
    && stops.length >= 3 && stops[0][0] === 0 && stops[0][1] === 1 && stops[stops.length - 1][0] === 1 && stops[stops.length - 1][1] === 0 && stops.every(([at, much], n) => !n || (at > stops[n - 1][0] && much < stops[n - 1][1]))
    && Number(soft[1]) <= 1 && count(part, 'dangerouslySetInnerHTML={field}') === 1
    && /^\s*transform: translate\(var\(--ox\), calc\(var\(--oy\) \+ var\(--drop, 0px\)\)\) scale\(var\(--k\)\);\s*$/.test(block(rules, '\n.cells {')),
  `FarSky.tsx draws a star by other words, a core's fill is ${JSON.stringify(stops)}, or the dots are ${stars1.dots.length} pieces`);
// They are many, so they are not dealt in one go: the page would be held for as long as that takes.
const dealMs = /const DEAL_MS = (\d+);/.exec(part);
check('the stars are dealt a cell at a time and never in the way of the page: after a cell the clock is looked at, and after a few milliseconds at the most the page has its turn before the next; they are dealt once for the page, and only once Contact is near',
  Boolean(dealMs) && Number(dealMs[1]) > 0 && Number(dealMs[1]) <= 8 && part.includes('const until = performance.now() + DEAL_MS;') && part.includes('if (performance.now() >= until) break;') && part.includes('setTimeout(some, 0);')
    && part.includes('if (step.done) { done({ __html: drawn(step.value) }); return; }') && part.includes('const starred = (): Promise<{ __html: string }> => (made ??= new Promise((done) => {')
    && count(part, 'starred()') === 1 && count(part, 'drawn(') === 1 && count(part, 'stars()') === 1 && part.indexOf('if (!near) return;') > 0 && part.indexOf('if (!near) return;') < part.indexOf('void starred()')
    && numbers.includes('export function* stars(): Generator<undefined, Dealt, undefined> {') && count(numbers, 'yield') === 1 && /\n {6}yield;\n {4}\}\n {2}\}\n {2}return \{ dots: \[\.\.\.dots\.values\(\)\], cores \};/.test(numbers)
    && STARS.cell <= 256,
  `FarSky.tsx deals for ${dealMs ? dealMs[1] : '?'} ms at a go, or deals by other words`);

// ---- where the bodies stand
// How far two boxes are apart, in units: nothing if they meet.
const apart = (a, b) => Math.hypot(Math.max(0, a[0] - b[2], b[0] - a[2]), Math.max(0, a[1] - b[3], b[1] - a[3]));
// From where Contact rests to the foot of the page the page has still to go by the height of the site's foot,
// which is no taller than this many units on his screens (237 on the smallest, 264 on the largest).
const FOOT = 265;
const planetAt = BODIES.find((b) => b.name === 'planet');
// Both bodies hold against the page once Contact rests, so each has one place in Contact from there to the foot
// of the page. The moon's is the same in every window: left of the title, its box inside Contact but for the
// clear rim over its disc, which may stand over Contact's top (the pictures, below, hold its disc to Contact).
const moonBox = moon ? [moon.at[0], moon.at[1], moon.at[0] + moon.w, moon.at[1] + moon.h] : [0, 0, 0, 0];
const planetBox = planetAt ? [planetAt.at[0], planetAt.at[1], planetAt.at[0] + planetAt.w, planetAt.at[1] + planetAt.h] : [0, 0, 0, 0];
check('the moon rests in one place in every window, wholly left of the title and over the form\'s foot, and no further over Contact\'s top than the clear rim of its box; the planet and the moon never meet',
  Boolean(moon) && Boolean(planetAt) && moon.follows === false && moon.stays === true && moonBox[2] <= title[0] - 100 && moonBox[3] <= form[3] && moonBox[1] <= 0 && moonBox[1] >= -0.05 * moon.h && apart(moonBox, planetBox) >= 300,
  `the moon's box is ${JSON.stringify(moonBox)} and the planet's ${JSON.stringify(planetBox)}`);

// ---- where the planet rests, window by window (src/config/farsky.ts, seat)
// How the planet stands in a window: whole, wholly out, or cut by the window's top, as Contact rests and at the
// foot of the page; how far under the top of the window it is at the foot of the page; and how near the title
// and the form it comes. `foot`: the height of the site's foot in px.
// fair: it is wholly inside Contact; it has kept its column or stands as far left of it as keeps SEAT.side units
// from the right side of the window, or further right where it rests beside the form; it is no smaller than
// SEAT.least and no larger than it is set, in its own shape.
const stands = (w, h, foot) => {
  const k = unitIn(w), over = h / k - CONTACT.h, far = foot / k, right = BOARD.w + asideIn(w);
  const it = seat(planetAt, over, far, right), box = [it.x, it.y, it.x + it.w, it.y + it.h];
  const how = (top) => (it.y >= top + SEAT.edge - 1e-6 ? 'whole' : it.y + it.h <= top - SEAT.edge + 1e-6 ? 'out' : 'cut');
  const fair = it.y >= -1e-6 && it.y + it.h <= CONTACT.h && it.x >= Math.min(planetAt.at[0], right - SEAT.side - it.w) - 1e-6 && it.x + it.w <= right - SEAT.side + 1e-6
    && it.w >= SEAT.least - 1e-6 && it.w <= planetAt.w + 1e-6 && Math.abs(it.h * planetAt.w - it.w * planetAt.h) < 1e-6;
  return { ...it, box, over, rest: how(-over), end: how(-over + far), lead: it.y - (far - over), form: apart(box, form), title: apart(box, title), fair };
};
// Every window the board is drawn in, from the narrowest to 3840 px wide and from 560 px tall to 2200, with a
// foot from 180 to 300 units tall. It holds against the page, so reduced motion changes nothing of this.
const TITLE_ROOM = 90, cut = [];
if (planetAt && typeof seat === 'function') {
  for (let w = BOARD.least; w <= 3840 && cut.length < 4; w += 20) for (let h = 560; h <= 2200; h += 8) for (let f = 180; f <= 300; f += 20) {
    const it = stands(w, h, f * unitIn(w));
    const amiss = it.rest === 'cut' || it.end === 'cut' || !it.fair || it.form < SEAT.clear - 1e-6 || it.title < TITLE_ROOM - 1e-6 || (it.end === 'whole' && it.lead < SEAT.lead - 1e-6 && it.y > 1e-6) || (it.over >= 0 && it.rest !== 'whole');
    if (amiss) { cut.push(`${w} by ${h} with a foot of ${f} units: ${n1(it.w)} units wide, ${n1(it.x)} across and ${n1(it.y)} down, ${it.rest} as Contact rests, ${it.end} at the foot of the page with ${n1(it.lead)} over it, ${n1(it.form)} from the form and ${n1(it.title)} from the title`); break; }
  }
}
check(`neither the top nor the right side of a window cuts the planet as Contact rests or at the foot of the page: in every window the board is drawn in it stands wholly inside Contact, whole or wholly out of sight at both, whole as Contact rests wherever the window shows Contact's top then, never nearer the form than ${SEAT.clear} units or the title than ${TITLE_ROOM}, never nearer the right side of the window than ${SEAT.side}, and never smaller than ${SEAT.least} units wide`,
  Boolean(planetAt) && planetAt.follows === true && planetAt.stays === true && !cut.length && SEAT.least >= 72 && SEAT.least <= planetAt.w && SEAT.side >= 30 && SEAT.clear >= 28 && SEAT.lead >= 30 && SEAT.edge >= 4
    && part.includes('const it = seat(body, (innerHeight - at.height) / unit, foot / unit, (document.documentElement.clientWidth - at.left) / unit);')
    && part.includes("for (const side of ['x', 'y', 'w', 'h'] as const) el.style.setProperty(`--${side}-${body.name}`, it[side].toFixed(2));")
    && part.includes("const told = (plate: Plate, side: 'x' | 'y' | 'w' | 'h', own: number) => (plate.follows ? `var(--${side}-${plate.name})` : own);")
    && part.includes("({ '--x': told(plate, 'x', plate.at[0]), '--y': told(plate, 'y', plate.at[1]), '--w': told(plate, 'w', plate.w), '--h': told(plate, 'h', plate.h) })")
    && part.includes("addEventListener('resize', place, { passive: true });")
    && part.includes('const foot = Math.max(0, document.documentElement.scrollHeight - scrollY - at.bottom);') && part.includes('}, [contact, near]);')
    && numbers.includes('export const seat = (body: Body, over: number, foot: number, right: number): Seat => {'),
  cut.join('; ') || 'FarSky.tsx places the planet by other words, or SEAT gives it less room');
// On his three screens the planet is in sight all the way: whole as Contact rests and whole at the foot of the
// page, SEAT.lead units or more under the top of the window there, as large as it is set. On the largest and on
// the smallest it rests over the form's right corner, where it is set; on his monitor at 1440p, where the top of
// the window comes lower at the foot of the page, beside the form's top corner.
const seen = SCREENS.map((screen) => {
  const it = stands(screen.w, screen.h, screen.foot);
  const ok = it.rest === 'whole' && it.end === 'whole' && it.lead >= SEAT.lead - 1e-6 && it.fair && it.form >= SEAT.clear - 1e-6 && it.title >= TITLE_ROOM - 1e-6 && it.w === planetAt.w
    && (screen.w === 2560 ? it.x === form[2] + SEAT.beside : it.x === planetAt.at[0] && it.y === planetAt.at[1]);
  return [ok, `${screen.w} by ${screen.h}: ${n1(it.w)} units wide, ${n1(it.x)} across and ${n1(it.y)} down, ${it.rest} as Contact rests and ${it.end} at the foot of the page with ${n1(it.lead)} units over it, ${n1(it.form)} from the form and ${n1(it.title)} from the title`];
});
check(`on his three screens the planet is in sight all the way from where Contact rests to the foot of the page: whole at both, ${SEAT.lead} units or more under the top of the window at the foot of the page, as large as it is set, ${SEAT.clear} units or more from the form, ${TITLE_ROOM} or more from the title and ${SEAT.side} or more from the right side of the window`,
  seen.every(([ok]) => ok), seen.map(([, said]) => said).join('; '));

// ---- the pictures
const dir = path.join(root, 'public', DIR), kinds = ['avif', 'webp'];
const plates = [NEBULA, ...BODIES];
const wanted = plates.flatMap((p) => SIZES.flatMap((s) => kinds.map((k) => `${p.name}-${s.name}.${k}`))).sort();
const there = existsSync(dir) ? readdirSync(dir).sort() : [];
check('the nebula, the planet and the moon each have their pictures, at both sizes, each as an AVIF with the WebP beside it, and nothing else lies in the folder',
  there.join(' ') === wanted.join(' ') && SIZES.map((s) => s.name).join(' ') === 'sharp plain' && DIR === '/media/sky', `the folder has ${there.join(', ') || 'nothing'}`);
const pixels = async (file) => { const { data, info } = await sharp(path.join(dir, file)).ensureAlpha().raw().toBuffer({ resolveWithObject: true }); return { data, w: info.width, h: info.height }; };
const pictures = {};
const wrong = [];
for (const p of plates) for (const s of SIZES) for (const k of kinds) {
  const file = `${p.name}-${s.name}.${k}`;
  if (!there.includes(file)) continue;
  const im = await pixels(file);
  pictures[file] = im;
  if (im.w !== p.px[s.name][0] || im.h !== p.px[s.name][1]) wrong.push(`${file} is ${im.w} by ${im.h} for ${p.px[s.name].join(' by ')}`);
}
const shaped = plates.filter((p) => SIZES.some((s) => Math.abs(p.px[s.name][0] / p.px[s.name][1] - p.w / p.h) > 0.01 * (p.w / p.h)) || p.px.sharp[0] !== 2 * p.px.plain[0] || p.px.sharp[1] !== 2 * p.px.plain[1]);
check('each picture has the pixels the config says, in the shape of its box, and a sharp one twice a plain one each way', !wrong.length && !shaped.length && Object.keys(pictures).length === wanted.length,
  wrong.join('; ') || shaped.map((p) => `${p.name} is not in the shape of its box`).join('; ') || 'a picture is missing');
const sent = (kind) => SIZES.map((s) => [s.name, plates.reduce((sum, p) => { const f = path.join(dir, `${p.name}-${s.name}.${kind}`); return sum + (existsSync(f) ? statSync(f).size : Infinity); }, 0)]);
// What a window is sent of the sky: the plain pictures on a plain screen under 2200 px wide, the sharp ones on a
// dense or a wider one.
const LIMIT = { plain: 120000, sharp: 180000 };
check(`a window is sent no more than ${LIMIT.plain.toLocaleString('en-US')} bytes of it on a plain screen and ${LIMIT.sharp.toLocaleString('en-US')} on a dense or a very wide one: the AVIFs of one size, of the three together`,
  sent('avif').every(([n, b]) => b <= LIMIT[n]), sent('avif').map(([n, b]) => `${n} ${b}`).join(', '));

// What a picture is, read from its pixels. Only what shows counts: a pixel more than half there, and for colour
// one that is lit at all and wholly there (the rim of a body is part clear, and takes its colour from what is
// behind it).
const most = { nebula: LIGHT.nebula, planet: LIGHT.planet, moon: LIGHT.moon };
// The nebula's box in the board's units, and a part of it as shares of the picture.
const inPicture = (box) => [(box[0] - NEBULA.at[0]) / NEBULA.w, (box[1] - NEBULA.at[1]) / NEBULA.h, (box[2] - NEBULA.at[0]) / NEBULA.w, (box[3] - NEBULA.at[1]) / NEBULA.h];
const quiet = inPicture(WORDS.box), below = inPicture([WORDS.box[0], WORDS.box[3], WORDS.box[2], WORDS.box[3] + WORDS.under]);
const looks = [], lights = [], words = [], ends = [];
for (const [file, im] of Object.entries(pictures)) {
  const name = file.split('-')[0], { data, w, h } = im, body = name !== 'nebula';
  let shown = 0, lit = 0, off = 0, never = 0, weak = 0, clear = 255, full = 0;
  const light = new Uint32Array(1001), inBox = new Uint32Array(1001), inBand = new Uint32Array(1001);
  let boxed = 0, banded = 0;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const at = (j * w + i) * 4, a = data[at + 3];
    clear = Math.min(clear, a); full = Math.max(full, a);
    if (a <= 127) continue;
    const [L, a2, b2] = lab3(data[at], data[at + 1], data[at + 2]);
    const step = Math.min(1000, Math.max(0, Math.round(L * 10)));
    shown += 1; light[step] += 1;
    if (!body) {
      const u = (i + 0.5) / w, v = (j + 0.5) / h;
      if (u >= quiet[0] && u <= quiet[2] && v >= quiet[1] && v <= quiet[3]) { boxed += 1; inBox[step] += 1; }
      else if (u >= below[0] && u <= below[2] && v > below[1] && v <= below[3]) { banded += 1; inBand[step] += 1; }
    }
    if (L < LIT || a < 250) continue;
    lit += 1;
    const hue = hueOf(a2, b2), strong = Math.hypot(a2, b2);
    if (hue < WARM[0] || hue > WARM[1]) off += 1;
    if (hue < NEVER[0] || hue > NEVER[1]) never += 1;
    if (strong < STRONG * L) weak += 1;
  }
  // The lightest it is but for one pixel in a thousand, of so many pixels.
  const top = (steps, of) => { let at = 1000; for (let k = of / 1000; at > 0; at--) { k -= steps[at]; if (k < 0) break; } return at / 10; };
  if (shown < (w * h) / 100) looks.push(`${file}: nearly nothing in it`);
  // A coder tilts a pixel here and there at a hard edge of light, and more of them in a small picture: more than
  // one in two thousand far off, or one in fifty a little off, is a colour.
  const few = Math.max(8, lit / 2000), some = Math.max(8, lit / 50);
  if (never > few) looks.push(`${file}: ${never} px of ${lit} lean past red or past yellow (a rose, a purple, a green or a blue)`);
  if (off > some) looks.push(`${file}: ${off} px of ${lit} lean outside the site's copper and gold`);
  if (weak > some) looks.push(`${file}: ${weak} px of ${lit} are grey or white for how light they are`);
  const peak = top(light, shown);
  if (peak > most[name]) lights.push(`${file}: ${n1(peak)} of 100 at its lightest for ${most[name]}`);
  if (!body) {
    const here = top(inBox, boxed), near2 = top(inBand, banded);
    if (!boxed || here > WORDS.light) words.push(`${file}: ${n1(here)} of 100 where the title stands and passes for ${WORDS.light}`);
    if (!banded || near2 > WORDS.soft) words.push(`${file}: ${n1(near2)} of 100 under it for ${WORDS.soft}`);
    // The nebula has no clear part: its dark is the page's own ground, and it has died into it at its top and at
    // both sides. Its foot ends inside the sheet that takes the sky back into the ground (EDGE.foot).
    if (clear < 255) ends.push(`${file}: part of it is clear`);
    const far = (i, j) => { const at = (j * w + i) * 4; return Math.max(Math.abs(data[at] - GROUND[0]), Math.abs(data[at + 1] - GROUND[1]), Math.abs(data[at + 2] - GROUND[2])); };
    let side = 0;
    for (let i = 0; i < w; i++) side = Math.max(side, far(i, 0));
    for (let j = 0; j < h; j++) side = Math.max(side, far(0, j), far(w - 1, j));
    if (side > 6) ends.push(`${file}: ${side} of 255 from the ground at its top or at a side`);
  } else {
    // A body is whole inside its box: nothing of it on the box's edge.
    let edge = 0;
    for (let i = 0; i < w; i++) edge = Math.max(edge, data[i * 4 + 3], data[((h - 1) * w + i) * 4 + 3]);
    for (let j = 0; j < h; j++) edge = Math.max(edge, data[j * w * 4 + 3], data[(j * w + w - 1) * 4 + 3]);
    if (edge > 8 || full < 250) ends.push(`${file}: ${edge} of 255 on the edge of its box, ${full} at its most`);
  }
}
const all = Object.keys(pictures).length === wanted.length;
// The moon's disc, from its pictures: the first and the last row of each that hold anything of it, as places down
// Contact where it rests. The clear rim of its box may stand over Contact's top; the disc does not.
const discs = Object.entries(pictures).filter(([file]) => file.startsWith('moon-')).map(([file, { data, w, h }]) => {
  let first = h, last = -1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (data[(j * w + i) * 4 + 3] > 8) { first = Math.min(first, j); last = j; break; }
  return [file, moon.at[1] + (first / h) * moon.h, moon.at[1] + ((last + 1) / h) * moon.h];
});
check('the moon\'s disc is wholly inside Contact where it rests: nothing of it stands over Contact\'s top edge there, in any of its pictures, and the block cuts nothing of it',
  discs.length === 4 && discs.every(([, top, foot]) => top >= 0 && foot <= CONTACT.h), discs.map(([file, top, foot]) => `${file}: its disc stands from ${n1(top)} to ${n1(foot)} units down`).join('; ') || 'a picture of the moon is missing');
check('every picture is copper, bronze and gold on the dark: no rose, no purple, no blue, no green, and no grey or white for how light it is', all && !looks.length, looks.join('; ') || 'a picture is missing');
check(`all of it is dimmer than the stream: the nebula no lighter than ${LIGHT.nebula} of 100, the planet than ${LIGHT.planet} and the moon than ${LIGHT.moon}, anywhere but in one pixel of a thousand (the stream's core is 92)`,
  all && !lights.length && LIGHT.nebula <= 30 && LIGHT.planet <= 38 && LIGHT.moon <= 45 && LIGHT.star <= 75, lights.join('; ') || `a picture is missing, or the config lets the sky be lighter than it may: ${JSON.stringify(LIGHT)}`);
const nebulaFoot = NEBULA.at[1] + NEBULA.h;
check(`where words stand the nebula is dark: no lighter than ${WORDS.light} of 100 where the title stands and passes on to the foot of the page, nor than ${WORDS.soft} just under it`,
  all && !words.length && holds(WORDS.box, title, 10) && WORDS.box[1] <= title[1] - (1 - FIELD.pace) * FOOT && WORDS.light <= 12 && WORDS.soft <= 22 && WORDS.under >= 40,
  words.join('; ') || `the dark part is ${JSON.stringify(WORDS.box)} and the title stands in ${JSON.stringify(title)}`);
check('no picture ends in a straight line: the nebula has died into the page\'s ground at its top and at both sides and ends at its foot inside the sheet that takes the sky back into the ground, and a body is whole inside its box',
  all && !ends.length && nebulaFoot <= CONTACT.h && nebulaFoot >= CONTACT.h - EDGE.foot * 0.5 && NEBULA.at[0] < 0 && NEBULA.at[0] + NEBULA.w > BOARD.w,
  ends.join('; ') || `the nebula's box ends ${nebulaFoot} units down a section ${CONTACT.h} tall`);
// The nebula's right end. Its picture ends past the board, and a window shows that end once its own right side
// stands further out. There the picture dies into the ground over a few units, straight down: the side of a
// picture (MEASURED at 3840 by 2160 on a built site, Dec 9). The sheet that thins the cloud out before it is, by
// its own rule in FarSky.module.css, `rate` times as wide as the window reaches past `from`, `most` at most.
const rightOf = (w) => BOARD.w + (w - Math.min(w, WIDEST)) / 2 / (Math.min(w, WIDEST) / BOARD.w);
const thinIn = (w) => Math.max(0, Math.min(THIN.most, (rightOf(w) - THIN.from) * THIN.rate));
const nebulaEnd = NEBULA.at[0] + NEBULA.w, thin = block(rules, '\n\n.thin {'), sheetAt = part.indexOf('<span className={styles.thin} />');
check('in a window wide enough to show the nebula\'s right end the cloud has thinned out over a long way before it, in the nebula\'s own layer and under the stars; and in a window that shows nothing of that end nothing is laid: none at 1728 or 2560 wide, all of it at 3840',
  THIN.from >= rightOf(2560) && THIN.from < nebulaEnd && THIN.most >= 250 && THIN.most <= NEBULA.w / 4 && (nebulaEnd - THIN.from) * THIN.rate >= THIN.most
    && thinIn(1728) === 0 && thinIn(2560) === 0 && thinIn(3840) === THIN.most && nebulaEnd - THIN.most >= title[2]
    && /^\s*top: 0;\s*bottom: 0;\s*right: calc\(100% - var\(--ox\) - var\(--unit\) \* var\(--thin-end\)\);\s*width: clamp\(0px, \(100% - var\(--ox\) - var\(--unit\) \* var\(--thin-from\)\) \* var\(--thin-rate\), var\(--unit\) \* var\(--thin-most\)\);\s*background: linear-gradient\(to left, var\(--shade\)\);\s*$/.test(thin)
    && part.includes("'--thin-end': NEBULA.at[0] + NEBULA.w, '--thin-from': THIN.from, '--thin-rate': THIN.rate, '--thin-most': THIN.most") && count(part, '<span className={styles.thin} />') === 1
    && sheetAt > part.indexOf('data-plate={NEBULA.name}') && sheetAt < part.indexOf('<svg className={styles.stars}'),
  `the sheet is ${thinIn(1728)}, ${thinIn(2560)} and ${thinIn(3840)} units wide at 1728, 2560 and 3840 by ${JSON.stringify(THIN)}, the picture ends at ${nebulaEnd}, or FarSky.tsx or its sheet lays it by other words`);

// ---- the house's rules
const OWN = [PART, SHEET, NUMBERS, 'scripts/check-sky.mjs'];
const reads = OWN.filter((f) => /from '[^']*\/stream(\/|')|import\('[^']*\/stream/.test(read(f)));
check('nothing of the sky reads anything from the stream', !reads.length && !/stream\//.test(part + numbers), reads.join(', '));
const dash = String.fromCharCode(0x2014), short2 = String.fromCharCode(0x2013);
const other = new RegExp(`\\b${['wa', 'ter'].join('')}`, 'i');
const worded = OWN.filter((f) => { const t = read(f); return t.includes(dash) || t.includes(short2) || other.test(t); });
check('these files are written as the house writes: no long dash, and the stream by its own name', !worded.length, worded.join(', '));

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
