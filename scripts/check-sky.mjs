// The sky behind the far side of Contact, held to what it was bound to. On Dec 9 the room was given a sky from the
// picture he chose for it: a nebula and stars, with a moon at the upper left and a ringed planet at the upper right
// (src/config/farsky.ts, src/components/FarSky.tsx). It stands behind the rock, the pad, the stream, the title and
// the form, and its layers go by at a pace of their own as the page is scrolled, the sky the slowest of all. It was
// let in on these terms: it is held to the site's colours, copper, bronze and gold, with no white in it; all of it
// is dimmer than the stream, and darkest where words stand; the planet stands clear of the title and of the form;
// the moon and the planet can each be taken out by one switch; nothing of it is asked for before Contact is near;
// it is there only where the far side is; and it costs the page nothing by the frame. Nothing in the page turns red
// when one of these gives way. This turns red then:
//
//   the sky is not the slowest thing passed on the page, a layer of it shares its pace with another or with a cut
//   of the far side, or a body is faster than the page;
//   the sky is built anywhere but on Contact's board, by other marks than the far side's, or after the board, so
//   that something of Contact would be drawn under it;
//   the moon or the planet has no switch, or its picture is in the page while it is off;
//   anything of it is in the page's first HTML, a picture of it is asked for before Contact is near or fetched
//   ahead, or it is shown before every picture is read;
//   reduced motion lets a layer slide;
//   a layer is moved by more than the stylesheet or one listener that writes one number on each, the layout is read
//   as the page moves, or a layer is kept as a picture of its own away from Contact;
//   the sheet blends, blurs, filters or raises anything, or lays a colour that is not the page's own ground;
//   the sky does not end in the page's ground at its left, before the soft sides of the far side's wall and
//   shelf, that side is straight or is made uneven by anything but soft rounds of the ground, or that ground
//   lies whole at the middle of the moon; or the far side's dust is drawn while the sky is seen;
//   a star is not one of the site's colours, is lighter over the ground than a star may be, is drawn with a halo,
//   or is dealt where the title stands; fewer than fourteen or more than sixteen have a glint, or one of those
//   stands where the title or the form passes, behind the moon or where the planet rests;
//   the planet or the moon comes nearer the title or the form than 95 units as Contact rests, or than 72 on the
//   way to the foot of the page;
//   the top or the right side of a window cuts the planet as Contact rests or at the foot of the page, or the
//   planet stands nearer the right side of a window than 34 units: in any window the board is drawn in it is
//   whole or wholly out, and on his three screens it rests whole, 1.3 times as large as it was first drawn or
//   more: whole at the foot of the page too on the largest, and wholly out of the window there on the two smaller;
//   a picture is missing, has other pixels than the config says, a picture that is no layer's lies in the folder,
//   or a window is sent more of them than it may be;
//   a picture is not copper, bronze and gold (a grey, a white, a rose, a green or a blue in it), is lighter than
//   it may be, or is lighter where words stand than words can bear;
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
let board, cliff, sky, hung, colours;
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
} finally {
  rmSync(plain, { recursive: true, force: true });
}
const { BOARD, CONTACT } = board, { CUTS, SIZES, REACH, AHEAD } = cliff, { LAYERS } = hung, { palette } = colours;
const { DIR, FIELD, NEBULA, BODIES, STARS, WORDS, LIGHT, EDGE, SEAT, THIN, seat } = sky;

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
check('it is laid before the board, in a block as large as Contact\'s own with no level of its own, so everything of Contact is drawn over it',
  lab.indexOf('<FarSky') > 0 && lab.indexOf('<FarSky') < lab.indexOf('<div ref={board}') && block(rules, '\n.sky {').includes('position: absolute;') && block(rules, '\n.sky {').includes('inset: 0;')
    && block(labRules, '.page {').includes('position: relative;') && !/z-index/.test(rules),
  'ContactLab.tsx lays it elsewhere, or the sheet places it by other words');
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
    && part.includes('{placed && (') && part.indexOf('{placed && (') < part.indexOf('data-layer="field"') && part.includes('rootMargin: `${AHEAD * 100}% 0px`') && count(part, 'setNear(') === 1
    && AHEAD > 0 && AHEAD <= 1 && lab.includes('const [live, setLive] = useState(false);'),
  `AHEAD is ${AHEAD}, or FarSky.tsx builds its layers by other words`);
check('no picture of it is fetched ahead or read in the way of the page: no preload, no priority, and each is read off the main work',
  !/preload|fetchpriority|fetchPriority|loading="eager"|new Image\(/.test(part) && count(part, 'decoding="async"') === 1 && !/media\/sky|FarSky/.test(read('src/app/layout.tsx')),
  'FarSky.tsx or the layout asks for a picture early');
check('it is not shown until every picture is read into memory, and a picture that will not come leaves it unseen',
  part.includes("void Promise.all([...el.querySelectorAll('img')].map(read)).then(() => { if (live) el.dataset.read = ''; }, () => undefined);") && block(rules, '\n.sky {').includes('visibility: hidden;')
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
  part.includes("const pass = calm ? undefined : '';") && count(part, 'data-pass={pass}') === 2 && part.includes('if (!el || !placed || calm || tied()) return;') && part.includes("const CALM = '(prefers-reduced-motion: reduce)';")
    && part.includes('const less = matchMedia(CALM), is = () => setCalm(less.matches);') && count(rules, '[data-pass]') === 4 && count(moving, '[data-pass]') === 4,
  'FarSky.tsx tells a layer to pass, or makes its listener, by other words');

// ---- what it costs
const asks = part.slice(part.indexOf('const move = () => {'), part.indexOf('const ask = () =>'));
check('nothing is worked out by the frame: the stylesheet ties each layer to the scroll, and where it cannot one listener asks for one frame at a time, only while the sky is near, and writes one number on each layer; nothing reads the layout as the page moves',
  count(part, 'requestAnimationFrame(') === 1 && part.includes("const ask = () => { if (!frame && el.hasAttribute('data-near')) frame = requestAnimationFrame(move); };") && count(asks, 'setProperty(') === 1
    && asks.includes("for (const layer of layers) layer.style.setProperty('--sky-gone', `${gone}px`);") && !/getBoundingClientRect|getComputedStyle|scrollHeight|offset(Top|Height)/.test(asks) && asks.includes('if (gone === was) return;')
    && part.includes("addEventListener('scroll', ask, { passive: true });") && count(part, 'getBoundingClientRect(') === 2 && !/setInterval|setTimeout|new Float32Array|bufferData|bufferSubData|getContext|<canvas/.test(part)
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
const shade = block(rules, '\n.top,\n.foot,\n.side,\n.thin {');
check('the sheet blends, blurs, filters and raises nothing, the only colour it lays is the page\'s own ground, where the sky ends at its top, at its foot and at its left and where the nebula thins out at its right, and the block cuts what is in it to itself so the browser knows where a moving layer can be',
  !/mix-blend-mode|backdrop-filter|filter:|blur\(|drop-shadow|url\(|box-shadow|text-shadow|mask|z-index|isolation|contain:|perspective|opacity:|#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(|radial-gradient|conic-gradient/i.test(rules)
    && count(rules, 'gradient(') === 4 && rules.includes('background: linear-gradient(to left, var(--shade));') && rules.includes('background: linear-gradient(to bottom, var(--shade));') && rules.includes('background: linear-gradient(to top, var(--shade));')
    && rules.includes('background: var(--lumps), linear-gradient(to right, var(--shade)) 0 0 / calc(var(--unit) * (var(--edge-side-to) - var(--edge-side))) 100% no-repeat;')
    && count(part, 'radial-gradient') === 1 && part.includes('`radial-gradient(closest-side, var(--shade)) calc(')
    && /--shade: var\(--bg\), (color-mix\(in srgb, var\(--bg\) \d+%, transparent\) [\d.]+%, )+transparent;/.test(shade) && block(rules, '\n.sky {').includes('overflow: clip;')
    && EDGE.top > 0 && EDGE.top <= 1 && EDGE.foot > 0 && EDGE.foot <= 140,
  `FarSky.module.css has such a rule, or the sky ends by other numbers: ${JSON.stringify(EDGE)}`);
// The far side's wall and shelf were cut for a dark page, and their left sides are soft: a lit sky under a soft
// side is a blur. On the board the wall's soft side ends within 150 units of the section's corner (MEASURED on a
// built site, Dec 9). The moon is lit from the right, and its lit half is to be seen.
const moon = BODIES.find((b) => b.name === 'moon'), side = block(rules, '\n\n.side {');
// The side is not straight: soft rounds of the ground lie along it (EDGE.lumps: the middle of each across and
// down, and how far it reaches either way and up and down). Each is the sheet's own shade from its middle to its
// rim, so it lays nothing but the ground. None has its middle left of where the ground stops being whole, none
// reaches past EDGE.reach, and at the middle of the moon each is on the last three tenths of its reach, where
// less than a quarter of the ground is left of it. They are of unlike sizes, and they stand all the way from over
// the top of his tallest screen to the section's foot.
const lumps = Array.isArray(EDGE.lumps) ? EDGE.lumps : [], moonMid = moon ? moon.at[0] + moon.w / 2 : 0;
const lumpy = lumps.length >= 6 && lumps.every((l) => Array.isArray(l) && l.length === 4 && l[0] >= EDGE.side[0] && l[2] >= 60 && l[3] >= 60 && l[0] + l[2] <= EDGE.reach && (moonMid - l[0]) / l[2] >= 0.7)
  && new Set(lumps.map((l) => l[2])).size >= 4 && Math.min(...lumps.map((l) => l[1] - l[3])) <= CONTACT.h - 2160 * BOARD.w / 2400 && Math.max(...lumps.map((l) => l[1] + l[3])) >= CONTACT.h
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
const holds = (outer, inner, room = 0) => outer[0] <= inner[0] - room && outer[1] <= inner[1] - room && outer[2] >= inner[2] + room && outer[3] >= inner[3];
// The colours a star is drawn in, as FarSky.tsx names them: the many small ones bronze and copper, the few large
// ones copper and the lighter copper. A star is drawn whole, so the middle of one a pixel wide or more is as light
// as its colour.
const starry = ['bronze', 'copper', 'copper-light'].map((name) => {
  if (!palette[name]) return [name, NaN, NaN, NaN];
  const [L, a2, b2] = lab3(...rgbOf(palette[name]));
  return [name, hueOf(a2, b2), Math.hypot(a2, b2) / L, L];
});
const lightOf = (name) => starry.find(([n]) => n === name)[3];
check(`every star is one of the site's own colours, bronze, copper or the lighter copper, and none of them white; none is lighter than ${LIGHT.star} of 100, and between the title's and the form's sides none is lighter than ${WORDS.star}`,
  starry.every(([, hue, strong, light]) => hue >= WARM[0] && hue <= WARM[1] && strong >= STRONG && light <= LIGHT.star) && lightOf('copper') <= WORDS.star && WORDS.star < LIGHT.star
    && part.includes("hue = deal() < STARS.copper ? 'copper' : 'bronze';") && part.includes("discs[light && (x < from - size || x > to + size) ? 'copper-light' : 'copper'] += disc(x, y, size);")
    && part.includes("const deal = dealer(field.seed), [w, h] = field.tile, discs = { bronze: '', copper: '' };") && part.includes("const deal = dealer(STARS.few.seed), discs = { copper: '', 'copper-light': '' };")
    && part.includes('`<path fill="${palette[hue as PaletteName]}" d="${d}"/>`') && count(part, 'fill=') === 2 && !/#[0-9a-f]{3,8}\b|rgba?\(|opacity/i.test(part)
    && STARS.copper > 0 && STARS.copper < 1 && STARS.few.light > 0 && STARS.few.light < 1 && STARS.words[0] <= title[0] && STARS.words[1] >= form[2] + 10,
  starry.map(([name, hue, strong, light]) => `${name}: hue ${n1(hue)}, strength ${strong.toFixed(2)}, lightness ${n1(light)}`).join('; '));
check('a star is a plain disc dealt by numbers that are the same every time: no halo, no picture, drawn once and not by the frame; the larger a star the rarer, and the few large ones are all larger than the many',
  part.includes('const disc = (x: number, y: number, r: number): string => `M${(x - r).toFixed(2)} ${y.toFixed(2)}a${r.toFixed(2)} ${r.toFixed(2)} 0 1 0 ${(2 * r).toFixed(2)} 0a${r.toFixed(2)} ${r.toFixed(2)} 0 1 0 ${(-2 * r).toFixed(2)} 0z`;')
    && !/radialGradient|linearGradient|feGaussianBlur|<filter|<line|<polygon|<rect|<circle|<image|stroke|Math\.random|Date\.now|performance\.now/.test(part)
    && part.includes('return least * (low + (1 - low) * dealt) ** (-1 / rare);') && part.includes('const starred = () => (made ??= { __html: stars() });') && count(part, 'starred()') === 1 && count(part, 'dealer(') === 2
    && STARS.r[0] > 0 && STARS.r[0] < STARS.r[1] && STARS.r[1] <= STARS.few.r[0] && STARS.few.r[0] < STARS.few.r[1] && STARS.few.r[1] <= 2 && STARS.rare > 1 && STARS.few.rare > 1
    && STARS.many.every((f) => f.count > 0 && f.count <= 1250) && STARS.few.count > 0 && STARS.few.count <= 400,
  `STARS is ${JSON.stringify(STARS)}, or FarSky.tsx draws a star by other words`);
const lcm = (a, b) => { let [x, y] = [a, b]; while (y) [x, y] = [y, x % y]; return (a * b) / x; };
const [one, two] = STARS.many.map((f) => f.tile);
check('no star is dealt where the title stands as Contact rests, with room round it; the many are two small fields of unlike sizes that the browser lays again and again by itself, so the two fall together the same way no nearer than twice the board; the few are one field as wide as the board, laid again at each side and above',
  holds(STARS.clear, title, 10) && part.includes('(x > l - size && x < r + size && y > t - size && y < b + size)) continue;')
    && part.includes('const sheet = `M${-wide} ${-tall}H${2 * wide}V${tall}H${-wide}ZM${l} ${t}V${b}H${r}V${t}Z`;')
    && part.includes('return `<pattern id="${STAR_ID}-${n}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">${drawn(discs)}</pattern>`;')
    && part.includes("const many = STARS.many.map((_, n) => `<path fill=\"url(#${STAR_ID}-${n})\" d=\"${sheet}\"/>`).join('');")
    && STARS.many.length === 2 && lcm(one[0], two[0]) >= 2 * BOARD.w && lcm(one[1], two[1]) >= 2 * CONTACT.h && STARS.few.tile[0] === BOARD.w && STARS.few.tile[1] >= CONTACT.h + 200
    && part.includes('const again = [-1, 0, 1].flatMap((i) => [-1, 0].map((j) => (i || j ? `<use href="#${STAR_ID}-few" x="${i * wide}" y="${j * tall}"/>` : \'\'))).join(\'\');'),
  `no star is dealt in ${JSON.stringify(STARS.clear)}, and the title stands in ${JSON.stringify(title)}; the small fields are ${JSON.stringify(STARS.many.map((f) => f.tile))}`);
// The handful with a glint. Where a window shows the sky as Contact rests, in units from the section's corner: the
// board is as wide as the window up to 2400 px (lab/ContactLab.module.css) and stands in the middle of a wider one.
const WIDEST = 2400;
const shows = (w, h) => { const k = Math.min(w, WIDEST) / BOARD.w, side = (w - Math.min(w, WIDEST)) / 2 / k; return [-side, CONTACT.h - h / k, BOARD.w + side, CONTACT.h]; };
const moonAt = BODIES.find((b) => b.name === 'moon'), planetAt = BODIES.find((b) => b.name === 'planet');
const glints = Array.isArray(STARS.glints) ? STARS.glints : [];
const amiss = glints.flatMap((g, n) => {
  const [x, y] = g.at, said = [];
  if (!['copper', 'copper-light'].includes(g.hue) || lightOf(g.hue) > LIGHT.star) said.push('its colour');
  if (!(g.r > STARS.few.r[1] && g.r <= 4.5 && g.reach >= 3 * g.r && g.reach <= 21)) said.push('its size');
  if (!(x + g.reach < STARS.words[0] || x - g.reach > STARS.words[1])) said.push('it stands where the title and the form pass');
  if (x - g.reach < EDGE.reach) said.push('it stands where the sky has gone into the ground');
  if (moonAt && x - g.reach < moonAt.at[0] + moonAt.w && x + g.reach > moonAt.at[0]) said.push('it stands where the moon passes');
  if (planetAt && x - g.reach < planetAt.at[0] + planetAt.w && x + g.reach > BOARD.w - SEAT.side - planetAt.w && y - g.reach < planetAt.at[1] + planetAt.h + 200) said.push('it stands where the planet rests');
  return said.length ? [`glint ${n + 1}: ${said.join(', ')}`] : [];
});
const inSight = (w, h) => { const [l, t, r, b] = shows(w, h); return glints.filter((g) => g.at[0] > l && g.at[0] < r && g.at[1] > t && g.at[1] < b).length; };
check('fourteen to sixteen of the largest stars have a glint: four thin points drawn with the disc as one plain shape of its one colour, copper or the lighter copper, with no blur and no halo; none stands where the title or the form passes, behind the moon, where the planet rests or in the ground at the left, and ten or more are in sight as Contact rests on each of his screens',
  glints.length >= 14 && glints.length <= 16 && !amiss.length && STARS.thin > 0 && STARS.thin <= 0.5 && [[1728, 1117], [2560, 1440], [3840, 2160]].every(([w, h]) => inSight(w, h) >= 10)
    && part.includes('return `${disc(x, y, r)}M${n(x - reach)} ${n(y)}L${n(x)} ${n(y + thin)}L${n(x + reach)} ${n(y)}L${n(x)} ${n(y - thin)}zM${n(x - thin)} ${n(y)}L${n(x)} ${n(y + reach)}L${n(x + thin)} ${n(y)}L${n(x)} ${n(y - reach)}z`;')
    && part.includes('const thin = r * STARS.thin, n = (v: number): string => v.toFixed(2);')
    && part.includes("for (const star of STARS.glints) lit[star.hue] = (lit[star.hue] ?? '') + glint(star.at[0], star.at[1], star.r, star.reach);") && count(part, 'glint(') === 1
    && part.includes('${again}${drawn(lit)}</g>`;') && read('src/components/lab/ContactLab.module.css').includes(`--u: calc(min(100vw, ${WIDEST}px) / ${BOARD.w});`),
  amiss.join('; ') || `${glints.length} glints, ${[[1728, 1117], [2560, 1440], [3840, 2160]].map(([w, h]) => `${inSight(w, h)} in sight at ${w} by ${h}`).join(', ')}, or FarSky.tsx draws a glint by other words`);

// ---- where the bodies stand
// How far two boxes are apart, in units: nothing if they meet.
const apart = (a, b) => Math.hypot(Math.max(0, a[0] - b[2], b[0] - a[2]), Math.max(0, a[1] - b[3], b[1] - a[3]));
// From where Contact rests to the foot of the page the page has still to go by the height of the site's foot. It is
// no taller than this many units on the screens the board is drawn for (237 on a screen 1728 px wide and 1117
// tall). A body that does not hold against the page falls behind it on that way, by what it is slower. As Contact
// rests a body keeps `rest` units from the title and from the form, and on that way `way` (src/config/farsky.ts,
// SEAT).
const FOOT = 260;
const STEPS = [0, 0.25, 0.5, 0.75, 1];
const near = BODIES.flatMap((b) => {
  const fall = b.stays ? 0 : (1 - b.pace) * FOOT;
  return STEPS.flatMap((step) => {
    const at = [b.at[0], b.at[1] + step * fall, b.at[0] + b.w, b.at[1] + b.h + step * fall], room = step ? SEAT.way : SEAT.rest;
    return [[`the ${b.name} and the title`, apart(at, title)], [`the ${b.name} and the form`, apart(at, form)]].filter(([, d]) => d < room).map(([what, d]) => `${what} ${n1(d)} units apart ${step ? `${step} of the way to the foot of the page` : 'as Contact rests'}`);
  });
});
const boxes = BODIES.map((b) => [b.at[0], b.at[1], b.at[0] + b.w, b.at[1] + b.h]);
check(`the planet and the moon stand clear of the title and of the form, by ${SEAT.rest} units or more as Contact rests and by ${SEAT.way} or more all the way to the foot of the page, and clear of each other`,
  !near.length && apart(boxes[0], boxes[1]) > 0 && SEAT.rest >= 95 && SEAT.way >= 72 && SEAT.way <= SEAT.rest && SEAT.title === 5.5, near.join('; ') || 'the planet and the moon meet, or SEAT gives them less room');

// ---- where the planet rests, window by window (src/config/farsky.ts, seat)
// How the planet stands in a window: whole, wholly out, or cut by the window's top, as Contact rests and at the
// foot of the page, and how near the title and the form it comes. `foot`: the height of the site's foot in px.
// fair: it has kept its column or stands past it, or as far left of it as keeps SEAT.side units from the right side
// of the window, which it keeps in every window; it is no smaller than SEAT.least and no larger than it is set, in
// its own shape, and has not come down beside the form.
const stands = (w, h, foot, pace) => {
  const k = Math.min(w, WIDEST) / BOARD.w, over = h / k - CONTACT.h, far = foot / k, right = BOARD.w + (w - Math.min(w, WIDEST)) / 2 / k;
  const it = seat(planetAt, over, far, right, pace);
  const how = (top) => (it.y >= top + SEAT.edge - 1e-6 ? 'whole' : it.y + it.h <= top - SEAT.edge + 1e-6 ? 'out' : 'cut');
  const fall = (1 - pace) * far, at = (step) => [it.x, it.y + step * fall, it.x + it.w, it.y + it.h + step * fall];
  const room = (step) => Math.min(apart(at(step), title), apart(at(step), form));
  const fair = it.x >= Math.min(planetAt.at[0], right - SEAT.side - it.w) - 1e-6 && it.x + it.w <= right - SEAT.side + 1e-6 && it.w >= SEAT.least - 1e-6 && it.w <= planetAt.w + 1e-6
    && Math.abs(it.h * planetAt.w - it.w * planetAt.h) < 1e-6 && it.y + it.h + fall <= form[1] + 1e-6;
  return { ...it, box: at(0), rest: how(-over), end: how(-over + pace * far), room: room(0), way: Math.min(...STEPS.map(room)), head: it.y + over - SEAT.head, fair };
};
// Every window the board is drawn in, from the narrowest to 3840 px wide and from 560 px tall to 2200, with a
// foot from 180 to 300 units tall, for a visitor who lets the page move and for one who asked for less motion.
const cut = [];
if (planetAt && typeof seat === 'function') {
  for (const pace of [planetAt.pace, 1]) for (let w = BOARD.least; w <= 3840 && cut.length < 4; w += 20) for (let h = 560; h <= 2200; h += 8) for (let f = 180; f <= 300; f += 20) {
    const k = Math.min(w, WIDEST) / BOARD.w, it = stands(w, h, f * k, pace);
    if (it.rest === 'cut' || it.end === 'cut' || it.way < SEAT.way - 1e-6 || !it.fair) { cut.push(`${w} by ${h} with a foot of ${f} units at pace ${pace}: ${n1(it.w)} units wide, ${n1(it.x)} across, ${it.rest} as Contact rests, ${it.end} at the foot of the page, ${n1(it.way)} units from the words`); break; }
  }
}
check(`neither the top nor the right side of a window cuts the planet as Contact rests or at the foot of the page: in every window the board is drawn in it is whole or wholly out of sight at both, with or without reduced motion, never nearer the title or the form than ${SEAT.way} units, never beside the form, never nearer the right side of the window than ${SEAT.side} units, and never smaller than ${SEAT.least} units wide`,
  Boolean(planetAt) && planetAt.follows === true && moonAt.follows === false && !cut.length && SEAT.least >= 110 && SEAT.least <= planetAt.w && SEAT.side >= 34
    && part.includes('const it = seat(body, (innerHeight - at.height) / unit, foot / unit, (document.documentElement.clientWidth - at.left) / unit, calm ? 1 : body.pace);')
    && part.includes("for (const side of ['x', 'y', 'w', 'h'] as const) el.style.setProperty(`--${side}-${body.name}`, it[side].toFixed(2));")
    && part.includes("const told = (plate: Plate, side: 'x' | 'y' | 'w' | 'h', own: number) => (plate.follows ? `var(--${side}-${plate.name})` : own);")
    && part.includes("({ '--x': told(plate, 'x', plate.at[0]), '--y': told(plate, 'y', plate.at[1]), '--w': told(plate, 'w', plate.w), '--h': told(plate, 'h', plate.h) })")
    && part.includes("addEventListener('resize', place, { passive: true });")
    && part.includes('const foot = Math.max(0, document.documentElement.scrollHeight - scrollY - at.bottom);') && part.includes('}, [contact, near, calm]);'),
  cut.join('; ') || 'FarSky.tsx places the planet by other words, SEAT.least is under 110 or SEAT.side under 34');
// His three screens, and how tall the site's foot is on each (MEASURED on a built site, Dec 9). On each the planet
// rests whole, clear of the band the head of the page stands on when it comes back, `wide` units wide or more and
// SEAT.side units or more from the right side of the window. On the tallest it is as large as it is set and whole
// at the foot of the page. The two shorter have no room for one so large to be whole there, between the top of the
// window, the title and the form: on them it is wholly out of the window by then, as `end` says, and as `calm` says
// with reduced motion.
const SCREENS = [
  { w: 1728, h: 1117, foot: 280.11, wide: 110, end: 'out', calm: 'out' },
  { w: 2560, h: 1440, foot: 335.94, wide: 110, end: 'out', calm: 'out' },
  { w: 3840, h: 2160, foot: 434.2, wide: planetAt?.w, end: 'whole', calm: 'whole' },
];
const behind = (box) => glints.filter((g) => apart([g.at[0] - g.reach, g.at[1] - g.reach, g.at[0] + g.reach, g.at[1] + g.reach], box) === 0).length;
const seen = SCREENS.map((screen) => {
  const it = stands(screen.w, screen.h, screen.foot, planetAt.pace), calm = stands(screen.w, screen.h, screen.foot, 1);
  const ok = it.rest === 'whole' && it.end === screen.end && it.fair && it.room >= SEAT.rest - 1e-6 && it.way >= SEAT.way - 1e-6 && it.head >= 0 && it.w >= screen.wide - 1e-6
    && calm.rest === 'whole' && calm.end === screen.calm && calm.fair && calm.room >= SEAT.rest - 1e-6 && calm.head >= 0 && !behind(it.box) && !behind(calm.box)
    && (screen.w !== 3840 || it.x === planetAt.at[0] && it.y === planetAt.at[1] && it.w === planetAt.w);
  return [ok, `${screen.w} by ${screen.h}: ${n1(it.w)} units wide, ${n1(it.x)} across and ${n1(it.y)} down, ${it.rest} as Contact rests and ${it.end} at the foot of the page, ${n1(it.room)} units from the words as Contact rests and ${n1(it.way)} at the nearest, ${n1(it.head)} under the head's band; with reduced motion ${n1(calm.w)} wide, ${n1(calm.x)} across and ${n1(calm.y)} down, ${calm.rest} and ${calm.end}, ${n1(calm.room)} from the words`];
});
check('on his three screens the planet rests whole, clear of the head\'s band and of the words and 34 units or more from the right side of the window: 110 units wide or more on the two smaller, where it is wholly out of the window at the foot of the page, and as large as it is set on the largest, where it is whole there; with reduced motion it rests whole and is whole or wholly out at the foot of the page; no glint stands behind it as Contact rests',
  seen.every(([ok]) => ok) && read('src/components/SiteNav.module.css').includes(`--h: max(var(--nav), calc(var(--k) * ${SEAT.head}));`), seen.map(([, said]) => said).join('; '));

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
check('every picture is copper, bronze and gold on the dark: no rose, no purple, no blue, no green, and no grey or white for how light it is', all && !looks.length, looks.join('; ') || 'a picture is missing');
check(`all of it is dimmer than the stream: the nebula no lighter than ${LIGHT.nebula} of 100, the planet than ${LIGHT.planet} and the moon than ${LIGHT.moon}, anywhere but in one pixel of a thousand (the stream's core is 92)`,
  all && !lights.length && Math.max(LIGHT.nebula, LIGHT.planet, LIGHT.moon) <= 70 && LIGHT.star <= 75, lights.join('; ') || 'a picture is missing');
const nebulaFoot = NEBULA.at[1] + NEBULA.h;
check(`where words stand the nebula is dark: no lighter than ${WORDS.light} of 100 where the title stands and passes on to the foot of the page, nor than ${WORDS.soft} just under it`,
  all && !words.length && holds(WORDS.box, title, 10) && WORDS.box[1] <= title[1] - (1 - FIELD.pace) * FOOT && WORDS.light <= 20 && WORDS.soft <= 36 && WORDS.under >= 40,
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
