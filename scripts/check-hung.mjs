// The planet's pieces down the home page (src/config/hung.ts, src/components/Hung.tsx), held to what gives them
// their depth and to what they may cost. On Dec 6 a screen as wide as his showed two depths where a phone shows
// six: every far piece went by at one pace, in one size and one light, and nothing passed anything. And every
// piece was a picture the browser kept by itself all the way down the page, with the page's own content pushed
// into one more, as tall as the page, because the far ones lay under it. This is where either turns red again.
//
//   node scripts/check-hung.mjs
//
// Prints PASS or FAIL for each rule and exits with 1 on any failure.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// hung.ts is TypeScript, and not every Node the site builds on runs TypeScript as it stands. So the repository's
// own TypeScript first writes it out as a plain script, into a folder of the machine's own that is taken away
// again, and the check reads that (as scripts/check-sides.mjs does).
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const plain = mkdtempSync(path.join(tmpdir(), 'check-hung-'));
let LAYERS, REACH, WIDE, ROCKS;
try {
  const tsc = path.join(root, 'node_modules/typescript/lib/tsc.js');
  execFileSync(process.execPath, [tsc, '--ignoreConfig', '--module', 'commonjs', '--target', 'es2022', '--skipLibCheck', '--outDir', plain, path.join(root, 'src/config/hung.ts'), path.join(root, 'src/config/debris.ts')], { stdio: 'inherit' });
  writeFileSync(path.join(plain, 'package.json'), '{ "type": "commonjs" }\n');
  const need = createRequire(path.join(plain, 'check.cjs'));
  ({ LAYERS, REACH, WIDE } = need('./hung.js'));
  ({ ROCKS } = need('./debris.js'));
} finally {
  rmSync(plain, { recursive: true, force: true });
}

let failed = 0;
const check = (name, ok, found) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `: ${found}`}`);
  if (!ok) failed += 1;
};
const read = (file) => readFileSync(path.join(root, file), 'utf8');
const sheet = read('src/components/Hung.module.css'), hung = read('src/components/Hung.tsx'), passing = read('src/components/passing.ts');
// The stylesheet with what it says in words taken out, so a word in a comment is not read as a rule.
const rules = sheet.replace(/\/\*[\s\S]*?\*\//g, '');

// The depths. Pace, size and light go together, from the deepest to the closest.
const { deep, far, near, close } = LAYERS;
check('four depths, each passed faster than the one behind it, and the page between far and near', deep.pace < far.pace && far.pace < 1 && 1 < near.pace && near.pace < close.pace, JSON.stringify(LAYERS));
check('the deeper a piece hangs the fainter it is, and a near or a close one keeps all its light', deep.dim < far.dim && far.dim < near.dim && near.dim === 1 && close.dim === 1, JSON.stringify(LAYERS));
check('slowest to fastest are at least 0.7 of the page apart (a phone has 0.45)', close.pace - deep.pace >= 0.7, `${(close.pace - deep.pace).toFixed(2)}`);
// A slow piece is ahead of its box as it comes up into sight, by lag / 2 / (1 - lag) of a screen. Its pass has to
// have begun by then, or it would go by at the page's pace first and change pace in sight.
const lead = (pace) => ((1 - pace) * 0.5) / pace;
check('the slowest piece is at its pace before any of it is in sight', lead(deep.pace) <= REACH, `it is ${lead(deep.pace).toFixed(3)} of a screen ahead and the pass begins ${REACH} off`);
const pct = Math.round(REACH * 100), half = Math.round((0.5 + REACH) * 100);
check(`the stylesheet's pass has the list's reach: view(block -${pct}%) and ${half}vh either way`, rules.includes(`animation-timeline: view(block -${pct}%)`) && rules.includes(`calc(var(--lag) * ${half}vh)`) && rules.includes(`calc(var(--lag) * -${half}vh)`), 'Hung.module.css has another reach than REACH');
check('Hung.tsx hands the same reach to the listener that moves them where the stylesheet cannot', /follow\(root\.current, \{ reach: REACH, mark: true \}\)/.test(hung), 'follow() is not given REACH and the mark');

// The list.
const ids = WIDE.map((p) => p.id);
check('every piece has a name of its own', new Set(ids).size === ids.length, ids.filter((id, i) => ids.indexOf(id) !== i).join(' '));
const SMALL = ['chip', 'flake', 'tooth', 'wedge'], LARGE = ['pair', 'slab'];
const of = (layer) => WIDE.filter((p) => p.layer === layer);
const bad = (list, ok) => list.filter((p) => !ok(p)).map((p) => p.id).join(' ');
check('a deep piece is one of the small rocks, 22 to 40 units wide', !bad(of('deep'), (p) => SMALL.includes(p.rock) && p.w >= 22 && p.w <= 40), bad(of('deep'), (p) => SMALL.includes(p.rock) && p.w >= 22 && p.w <= 40));
check('a far piece is 48 to 82 units wide', !bad(of('far'), (p) => p.w >= 48 && p.w <= 82), bad(of('far'), (p) => p.w >= 48 && p.w <= 82));
check('a near or a close piece takes a picture with the pixels for it, the pair or the slab', !bad([...of('near'), ...of('close')], (p) => LARGE.includes(p.rock)), bad([...of('near'), ...of('close')], (p) => LARGE.includes(p.rock)));
// Three of a picture's pixels are one unit, and the widest board draws a unit as 3.3 pixels at scale 2: the
// slab by the top of Work is drawn at 1.43 times its own size there, and nothing is to be softer than that.
const soft = (p) => (p.w * 3) / ROCKS[p.rock].w;
check('no piece is drawn at more than 1.45 times its own picture on a board 2400 px wide at scale 2', !bad(WIDE, (p) => soft(p) * (2400 / 1460) * (2 / 3) <= 1.45), bad(WIDE, (p) => soft(p) * (2400 / 1460) * (2 / 3) <= 1.45));
// The board is 1460 units wide, so the screen's edge is 730 from the middle.
const shown = (p) => Math.max(0, Math.min(p.w, 730 - (Math.abs(p.x) - p.w / 2)));
check('a close piece is the pair, the widest thing hung, and three quarters of it or more is out of the frame', !bad(of('close'), (p) => p.rock === 'pair' && p.w >= Math.max(...WIDE.map((q) => q.w)) && shown(p) <= p.w / 4), bad(of('close'), (p) => p.rock === 'pair' && shown(p) <= p.w / 4));
check('a close piece hangs in a gap between two sections and not beside one: under Work, within 300 units of the top of Skills', !bad(of('close'), (p) => p.at === 'skills' && p.y >= 150 && p.y <= 300), bad(of('close'), (p) => p.at === 'skills' && p.y >= 150 && p.y <= 300));
check('a near piece hangs at the screen\'s edge: a quarter of it or more is out of the frame', !bad(of('near'), (p) => shown(p) <= (p.w * 3) / 4), bad(of('near'), (p) => shown(p) <= (p.w * 3) / 4));
check('nothing hangs beside About: no piece is measured from it, and none from Skills hangs lower than the rows', !bad(WIDE, (p) => ['work', 'skills', 'contact'].includes(p.at) && (p.at !== 'skills' || p.y <= 1500)), bad(WIDE, (p) => p.at !== 'skills' || p.y <= 1500));
// Below Work: whatever screen a piece is on, three depths are on it. His shortest screen is 944 units tall
// (1728 by 1117), so the pieces within 700 units of a piece are on the screen with it.
const below = WIDE.filter((p) => p.at !== 'work');
const thin = below.filter((p) => new Set(below.filter((q) => q.at === p.at && Math.abs(q.y - p.y) <= 700).map((q) => q.layer)).size < 3).map((p) => p.id).join(' ');
check('below Work every piece has three depths within a screen of it', !thin, thin);
check('the stretch below Work has all four depths', new Set(below.filter((p) => p.at === 'skills' && p.y <= 700).map((p) => p.layer)).size === 4, 'a depth is missing between Work and Skills');
// The same rock twice on one side, within a screen, is mirrored or turned by a sixth of a turn or more.
const twins = [];
for (const p of WIDE) for (const q of WIDE) {
  if (p.id >= q.id || p.rock !== q.rock || p.at !== q.at || Math.sign(p.x) !== Math.sign(q.x) || Math.abs(p.y - q.y) > 700) continue;
  const turned = Math.abs((((p.turn ?? 0) - (q.turn ?? 0)) % 360 + 540) % 360 - 180);
  if (!!p.flip === !!q.flip && turned < 60) twins.push(`${p.id} ${q.id}`);
}
check('no two pieces near each other on one side show the same rock the same way up', !twins.length, twins.join(', '));
check('the pieces are pictures already in the site: none asks for a rock the hero has not', !bad(WIDE, (p) => p.rock in ROCKS), bad(WIDE, (p) => p.rock in ROCKS));

// What they cost. A piece that moves is a picture the browser keeps by itself.
check('both halves lie over the page and under the stream\'s drawing: nothing of the page is pushed into a picture of its own', /\.hung \{\s*z-index: 2;\s*\}/.test(rules) && !/data-hung/.test(rules), 'the two halves are not both at z-index 2');
check('neither half has a height of its own or cuts what hangs from it: a half as tall as the page is a picture as tall as the page', /\.hung \{[^}]*inset: 0 0 auto;\s*height: 0;/.test(rules) && !/overflow: (clip|hidden)/.test(rules), 'a half has a height, or cuts its pieces');
check('a piece\'s box is never shown itself, only its picture', /\.piece \{[^}]*visibility: hidden;[^}]*\}/.test(rules), 'a piece\'s own box is shown');
check('a piece is hidden, and not moved, until it is marked as near', /\.piece img \{[^}]*visibility: hidden;[^}]*\}/.test(rules) && /\.piece\[data-near\] img \{\s*visibility: visible;\s*\}/.test(rules) && /\.piece\[data-near\] img \{\s*animation: pass linear both;/.test(rules) && !/\n\s*\.piece \{\s*animation:/.test(rules), 'a piece is shown or moved without the mark');
check('where a listener moves them, only a marked piece is kept as a picture of its own', /\.hung\[data-passing\] \.piece\[data-near\] img \{[^}]*will-change: translate;[^}]*\}/.test(rules) && (rules.match(/will-change/g) ?? []).length === 1, 'will-change is on a piece that is not marked');
check('the marks come from observers and not from the scroll: the reach goes by the piece\'s pace, with a third of a screen in hand', /const SLACK = 1 \/ 3;/.test(passing) && /const lead = \(lag: number\): number => \(lag < 0 \? \(-lag \* 0\.5\) \/ \(1 \+ lag\) : 0\);/.test(passing) && /rootMargin: `\$\{far\}% 0px`/.test(passing), 'passing.ts watches from another distance');
check('the scroll is listened to only where the stylesheet cannot move them, and by one listener', (passing.match(/addEventListener\('scroll'/g) ?? []).length === 1 && /any \|\|= p\.near && p\.moved/.test(passing), 'passing.ts listens to the scroll more than once, or for pieces the stylesheet moves');
check('nothing is laid over a piece or worked out for it as it moves: no filter, no shadow, no blend', !/filter|box-shadow|mix-blend|mask/.test(rules), 'the stylesheet has a filter, a shadow, a blend or a mask');
check('no piece takes the pointer', /\.hung \{[^}]*pointer-events: none;/.test(rules), 'pointer-events is not none');

// What was ruled before and stays.
check('a browser keeps the page to no piece when the layout changes (Firefox)', /\.hung \{[^}]*overflow-anchor: none;/.test(rules), 'overflow-anchor is not none');
check('a page with no 3D is given no piece and asks for none of their pictures', /if \(shown \|\| !webgl\(\)\) return;/.test(hung) && /html\[data-plain\]\) \.hung \{\s*display: none;/.test(rules), 'Hung.tsx hangs them without WebGL, or the stylesheet shows them on a plain page');
check('no picture of theirs is asked for until the preloader has gone or an uncovered page is scrolled', /loading\.state\(\)\.gone \|\| \(scrolled && !loading\.covered\(\)\)/.test(hung) && /\{hang && HALVES\[part\]/.test(hung) && /loading="lazy"/.test(hung), 'Hung.tsx hangs them at once');
check('a screen under 1100 px wide has none, and one under 1280 none beside a section', /const BOARD = '\(min-width: 1100px\)';/.test(hung) && /@media \(min-width: 1100px\) \{\s*\.hung \{\s*display: block;/.test(rules) && /@media \(max-width: 1279\.98px\) \{\s*\.piece\[data-side\] \{\s*display: none;/.test(rules), 'the widths have changed');
check('with reduced motion nothing slides and every piece is there, where it rests', /@media \(prefers-reduced-motion: reduce\) \{\s*\.piece img \{\s*animation: none;\s*visibility: visible;\s*\}\s*\}/.test(rules) && /matchMedia\('\(prefers-reduced-motion: reduce\)'\)\.matches/.test(passing), 'reduced motion is not held');

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
