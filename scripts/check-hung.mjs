// The planet's pieces down the home page (src/config/hung.ts, src/components/Hung.tsx), held to what gives them
// their depth and to what they may cost. On Dec 6 a screen as wide as his showed two depths where a phone shows
// six: every far piece went by at one pace, in one size and one light, and nothing passed anything. And every
// piece was a picture the browser kept by itself all the way down the page, with the page's own content pushed
// into one more, as tall as the page, because the far ones lay under it. And on Dec 8, on his own screen, the
// rocks in the fall under the hero were there and had no depth: the far ones all hung together and the near ones
// out at the edges, so no piece went by its neighbour. This is where any of the three turns red again. (Since
// Dec 10 the quarry at Work's sides begins at Work's word, and the fall under the hero is the planet's again: no
// step of a piece's pass may bring it down on the quarry, and scripts/check-walls.mjs holds where that begins.)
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
let LAYERS, REACH, WIDE, ROOMED, STONED, ROCKS;
try {
  const tsc = path.join(root, 'node_modules/typescript/lib/tsc.js');
  execFileSync(process.execPath, [tsc, '--ignoreConfig', '--module', 'commonjs', '--target', 'es2022', '--skipLibCheck', '--outDir', plain, path.join(root, 'src/config/hung.ts'), path.join(root, 'src/config/debris.ts')], { stdio: 'inherit' });
  writeFileSync(path.join(plain, 'package.json'), '{ "type": "commonjs" }\n');
  const need = createRequire(path.join(plain, 'check.cjs'));
  ({ LAYERS, REACH, WIDE, ROOMED, STONED } = need('./hung.js'));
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
check(`the stylesheet's pass has the list's reach: view(block -${pct}%) and ${half}vh either way`, rules.includes(`animation-timeline: var(--pass-${pct}, view(block -${pct}%));`) && rules.includes(`calc(var(--lag) * ${half / 100} * var(--page-h, 100vh))`) && rules.includes(`calc(var(--lag) * -${half / 100} * var(--page-h, 100vh))`), 'Hung.module.css has another reach than REACH');
check('Hung.tsx hands the same reach to the listener that moves them where the stylesheet cannot', /follow\(root\.current, \{ reach: REACH, mark: true \}\)/.test(hung), 'follow() is not given REACH and the mark');

// The list.
const ids = WIDE.map((p) => p.id);
check('every piece has a name of its own', new Set(ids).size === ids.length, ids.filter((id, i) => ids.indexOf(id) !== i).join(' '));
const SMALL = ['chip', 'flake', 'tooth', 'wedge'], LARGE = ['pair', 'slab'];
const of = (layer) => WIDE.filter((p) => p.layer === layer);
const bad = (list, ok) => list.filter((p) => !ok(p)).map((p) => p.id).join(' ');
// A fall is the open dark between two sections: under the hero down to Work's title, and under Work down to the
// desk. There the pieces are drawn larger than beside a section, and hang in pairs.
const inFall = (p) => (p.at === 'work' || p.at === 'skills') && p.y <= 300;
const FALLS = [['under the hero', WIDE.filter((p) => p.at === 'work' && p.y <= 300)], ['under Work', WIDE.filter((p) => p.at === 'skills' && p.y <= 300)]];
check('a deep piece is one of the small rocks, 22 to 40 units wide beside a section and no more than 70 in a fall', !bad(of('deep'), (p) => SMALL.includes(p.rock) && p.w >= 22 && p.w <= (inFall(p) ? 70 : 40)), bad(of('deep'), (p) => SMALL.includes(p.rock) && p.w >= 22 && p.w <= (inFall(p) ? 70 : 40)));
check('a far piece is 48 to 82 units wide beside a section and no more than 140 in a fall', !bad(of('far'), (p) => p.w >= 48 && p.w <= (inFall(p) ? 140 : 82)), bad(of('far'), (p) => p.w >= 48 && p.w <= (inFall(p) ? 140 : 82)));
check('a near or a close piece takes a picture with the pixels for it, the pair or the slab', !bad([...of('near'), ...of('close')], (p) => LARGE.includes(p.rock)), bad([...of('near'), ...of('close')], (p) => LARGE.includes(p.rock)));
// Three of a picture's pixels are one unit, and the widest board draws a unit as 3.3 pixels at scale 2: the
// slab by the top of Work is drawn at 1.43 times its own size there, and nothing is to be softer than that.
const soft = (p) => (p.w * 3) / ROCKS[p.rock].w;
check('no piece is drawn at more than 1.45 times its own picture on a board 2400 px wide at scale 2', !bad(WIDE, (p) => soft(p) * (2400 / 1460) * (2 / 3) <= 1.45), bad(WIDE, (p) => soft(p) * (2400 / 1460) * (2 / 3) <= 1.45));
// The board is 1460 units wide, so the screen's edge is 730 from the middle.
const shown = (p) => Math.max(0, Math.min(p.w, 730 - (Math.abs(p.x) - p.w / 2)));
const widest = Math.max(...of('near').map((q) => q.w));
check('a close piece is the pair, as wide as any near piece or wider, and three quarters of it or more is out of the frame', !bad(of('close'), (p) => p.rock === 'pair' && p.w >= widest && shown(p) <= p.w / 4), bad(of('close'), (p) => p.rock === 'pair' && p.w >= widest && shown(p) <= p.w / 4));
check('a close piece hangs in a fall between two sections and not beside one: over the top of Work, or within 300 units under the top of Skills', !bad(of('close'), (p) => (p.at === 'work' && p.y <= 0) || (p.at === 'skills' && p.y >= 150 && p.y <= 300)), bad(of('close'), (p) => (p.at === 'work' && p.y <= 0) || (p.at === 'skills' && p.y >= 150 && p.y <= 300)));
check('a near piece beside a section hangs at the screen\'s edge: a quarter of it or more is out of the frame', !bad(of('near'), (p) => inFall(p) || shown(p) <= (p.w * 3) / 4), bad(of('near'), (p) => inFall(p) || shown(p) <= (p.w * 3) / 4));
// What he asked for on Dec 8: the near ones going by at another speed than the ones behind them. A near piece
// that rests no more than 120 units from a far one's height crosses it while both are on the screen, on the
// shortest of his screens (876 units tall, 2560 by 1440).
const beside = (list) => list.filter((p) => p.layer === 'near' && shown(p) === p.w && list.some((q) => q.layer === 'far' && Math.sign(q.x) === Math.sign(p.x) && Math.abs(q.x - p.x) <= 200 && Math.abs(q.y - p.y) <= 120));
const pairs = FALLS.map(([, list]) => beside(list));
check('in each fall a near piece hangs whole on the screen beside a far one, at each side of the stream', pairs.every((list) => new Set(list.map((p) => Math.sign(p.x))).size === 2), FALLS.map(([name], i) => `${pairs[i].map((p) => p.id).join(' ') || 'none'} ${name}`).join(', '));
// Under the hero the quarry at Work's sides is the deepest thing in sight: it begins at Work's word and goes by
// more slowly than any piece (src/config/walls.ts). A deep piece is behind its place by a quarter of the screen's
// height and more as it leaves, and comes down past the quarry's upper end wherever it rests under the planet's debris:
// so none hangs there.
check('the fall under the hero holds the far and the near and no deep piece, and the fall under Work the far, the near and the close', ['far', 'near'].every((l) => FALLS[0][1].some((p) => p.layer === l)) && FALLS[0][1].every((p) => p.layer === 'far' || p.layer === 'near') && ['far', 'near', 'close'].every((l) => FALLS[1][1].some((p) => p.layer === l)), FALLS.map(([name, list]) => `${[...new Set(list.map((p) => p.layer))].join(' ')} ${name}`).join(', '));
// His widest screen is 3840 px and the board stops growing at 2400, so a tenth of that screen is 234 units.
check('the largest piece whole on the screen under the hero is a tenth of the screen\'s width or more, on every screen', Math.max(0, ...FALLS[0][1].filter((p) => shown(p) === p.w).map((p) => p.w)) >= 234, `${Math.max(0, ...FALLS[0][1].filter((p) => shown(p) === p.w).map((p) => p.w))} units`);
// A turned piece is wider than its width: the room is measured from the box round it as it hangs.
const wide = (p) => { const h = (p.w * ROCKS[p.rock].h) / ROCKS[p.rock].w, a = ((p.turn ?? 0) * Math.PI) / 180; return Math.abs(p.w * Math.cos(a)) + Math.abs(h * Math.sin(a)); };
const off280 = bad(FALLS[0][1], (p) => Math.abs(p.x) - wide(p) / 2 >= 280);
check('under the hero nothing hangs within 280 units of the middle, where the stream falls', !off280, off280);
// A piece is not where it rests until it is in the middle of the screen: a slow one is behind its place above the
// middle and ahead of it below, a fast one the other way, and the taller the screen the further. On the tallest
// of his (2160 px, 657 units from the middle to an edge) that is this far, at the moment the last of it leaves.
const tall = (p) => { const h = (p.w * ROCKS[p.rock].h) / ROCKS[p.rock].w, a = ((p.turn ?? 0) * Math.PI) / 180; return Math.abs(p.w * Math.sin(a)) + Math.abs(h * Math.cos(a)); };
const off = (p) => Math.abs(1 - 1 / LAYERS[p.layer].pace) * (657 + tall(p) / 2);
const top = (p) => p.y - tall(p) / 2 - off(p), foot = (p) => p.y + tall(p) / 2 + off(p);
// Measured on the page, in units: the stream's arms round Work's title reach 440 either side of the middle and
// begin 377 under Work's top; Work's rail ends 616 either side and 6 over the top of Skills, and the desk's
// picture begins 434 under it. 15 units are 24 px on the widest board.
const inner = (p) => Math.abs(p.x) - wide(p) / 2;
// The planet's own debris hangs down the fall, drawn with the planet, and a piece hung over it would cross it, a
// far or a deep one as a thing seen through. Measured on the page at 1728 and at 2560 px wide, going down it as a
// visitor does: the lowest of that debris in each stretch across, in units from the middle and from Work's top.
const FIELD = [[-730, -480, -158], [-480, -280, -24], [280, 440, -33], [440, 480, -235], [480, 520, -133], [520, 730, -249]];
const under = (p) => FIELD.every(([a, b, low]) => p.x + wide(p) / 2 <= a || p.x - wide(p) / 2 >= b || top(p) >= low + 15);
check('under the hero no step of a pass brings a piece up into the planet\'s own debris', !bad(FALLS[0][1], under), bad(FALLS[0][1], under));
// The quarry at Work's sides begins 100 units of its own over Work's word (src/config/walls.ts), from 213 units
// either side of the middle, at the nearest, out to the screen's edge. How far under Work's top that is goes with the screen's
// width: it is this many units at the least, on a screen 3840 px wide (scripts/check-walls.mjs reads it on
// Work's own sheet at every width, and holds it to this number).
const RUINS = 382;
check('under the hero no step of a pass brings a piece down on the quarry at Work\'s sides: every piece that hangs from Work\'s top hangs in that fall', !bad(FALLS[0][1], (p) => foot(p) <= RUINS - 15) && WIDE.every((p) => p.at !== 'work' || inFall(p)), bad(WIDE.filter((p) => p.at === 'work'), (p) => inFall(p) && foot(p) <= RUINS - 15));
check('under the hero no step of a pass brings a piece down on the stream\'s arms round the title', !bad(FALLS[0][1], (p) => inner(p) >= 440 + 15 || foot(p) <= 377 - 15), bad(FALLS[0][1], (p) => inner(p) >= 440 + 15 || foot(p) <= 377 - 15));
check('under Work no step of a pass brings a piece up on the rail or down on the desk', !bad(FALLS[1][1], (p) => inner(p) >= 616 + 15 || (top(p) >= -6 + 15 && foot(p) <= 434 - 15)), bad(FALLS[1][1], (p) => inner(p) >= 616 + 15 || (top(p) >= -6 + 15 && foot(p) <= 434 - 15)));
check('the depth costs no more pieces than it did: 26 or fewer', WIDE.length <= 26, `${WIDE.length}`);
check('nothing hangs beside About: no piece is measured from it, and none from Skills hangs lower than the rows', !bad(WIDE, (p) => ['work', 'skills', 'contact'].includes(p.at) && (p.at !== 'skills' || p.y <= 1500)), bad(WIDE, (p) => p.at !== 'skills' || p.y <= 1500));
// Below Work: whatever screen a piece is on with another, three depths are on it. His shortest screen is 944
// units tall (1728 by 1117), so the pieces within 700 units of a piece are on the screen with it. A stretch may
// be given to a room that draws its own depth on a computer, and its pieces are then not hung there (ROOMED): the
// rules read the whole list, which is what a screen with no room hangs. Where a room stands, a piece left to hang
// alone has what the room draws to go by and is asked for no more.
const below = WIDE.filter((p) => p.at !== 'work');
const withIt = (p) => below.filter((q) => q.at === p.at && Math.abs(q.y - p.y) <= 700);
const thin = below.filter((p) => withIt(p).length > 1 && new Set(withIt(p).map((q) => q.layer)).size < 3).map((p) => p.id).join(' ');
check('below Work every piece that has another within a screen of it has three depths there', !thin, thin);
const stretch = below.filter((p) => p.at === 'skills' && p.y <= 700), depths = new Set(stretch.map((p) => p.layer)).size;
check('the stretch below Work has all four depths, or its fall\'s three where nothing hangs beside Skills\' first rows', stretch.some((p) => !inFall(p)) ? depths === 4 : depths >= 3, `${depths} depths between Work and Skills`);
// The same rock twice on one side, within a screen, is mirrored or turned by a sixth of a turn or more.
const twins = [];
for (const p of WIDE) for (const q of WIDE) {
  if (p.id >= q.id || p.rock !== q.rock || p.at !== q.at || Math.sign(p.x) !== Math.sign(q.x) || Math.abs(p.y - q.y) > 700) continue;
  const turned = Math.abs((((p.turn ?? 0) - (q.turn ?? 0)) % 360 + 540) % 360 - 180);
  if (!!p.flip === !!q.flip && turned < 60) twins.push(`${p.id} ${q.id}`);
}
check('no two pieces near each other on one side show the same rock the same way up', !twins.length, twins.join(', '));
check('the pieces are pictures already in the site: none asks for a rock the hero has not', !bad(WIDE, (p) => p.rock in ROCKS), bad(WIDE, (p) => p.rock in ROCKS));
// A room that draws its own depth stands in for the small pieces in its place, on a computer and nowhere else.
const strays = ROOMED.filter((id) => !WIDE.some((p) => p.id === id && p.at !== 'work'));
check('the pieces a room stands in for are pieces of the list below Work, and they are left out only where a room may stand: never on a handheld, and not before the page knows', !strays.length && new Set(ROOMED).size === ROOMED.length
  && /setRooms\(handheld\(\) \? \[\] : /.test(hung) && /ROOMED\.includes\(p\.id\) && \(!rooms \|\| rooms\.includes\(p\.at\)\)/.test(hung) && /p\.layer === layer && !roomed\(p\)/.test(hung),
  strays.length ? `not in the list below Work: ${strays.join(' ')}` : 'Hung.tsx leaves them out by another rule');

// The Crucible at Work's foot stands in for the four pieces that rest where its piers end, while it stands.
const between = WIDE.filter((p) => p.at === 'skills' && p.y <= 300 && p.layer !== 'close').map((p) => p.id);
const lost = STONED.filter((id) => !between.includes(id));
check('the pieces the Crucible stands in for are the far and the near ones between Work and Skills, hung and marked as ever, and only the stone\'s mark on the page hides them: the close one at the edge stays',
  !lost.length && new Set(STONED).size === STONED.length && STONED.length === between.length && /data-yields=\{STONED\.includes\(p\.id\) \? '' : undefined\}/.test(hung)
    && /\n\[data-crucible\] > \.hung \.piece\[data-yields\] img \{\s*visibility: hidden;\s*\}/.test(rules) && (rules.match(/data-crucible/g) ?? []).length === 1 && (rules.match(/data-yields/g) ?? []).length === 1,
  lost.length ? `not between Work and Skills, or close: ${lost.join(' ')}` : 'Hung.tsx does not mark them, the list is not the four, or the stylesheet hides them by another rule');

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
