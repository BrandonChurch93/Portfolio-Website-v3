// The Work filter (src/components/WorkFilter.tsx, laid out by src/components/filter.ts and drawn by
// WorkFilter.module.css), held to its rules. It is the bar of categories on the home page and on the page of all
// his work: one filter in three layouts by the window's width (his yes of Dec 8): the Rail, the Plate and a
// page's own wide layout. On the page of all his work that is the Index, a column beside the cards. On the home
// page it is the Glow row (his pick of Dec 12), which took the place of the Index's flat table there.
// His words of Dec 7 are the rules: his order of the categories; one shows at a time, the first as the page
// arrives, and there is no "All"; "No sub categories anymore"; "an empty category stays off the bar until its
// first project lands"; and "Don't design around exact word lengths". This holds them against the list of
// categories as it stands and against the files below. His Dec 20 choice adds one exception: Software on
// desktop Work can open a list of topics. Home and the touch layouts keep the original bar:
//
//   the widths the layouts change at are written once, and the sheet, the script and the page's own sheet go by
//   them;
//   the Plate lays any number of keys in as few courses as hold them four to a course, with no hole: six stand
//   three over three, seven four over three, eight four over four;
//   the Rail is a loop: the middle key has as many keys before it as after it, the odd one after, and the keys
//   go round it in the bar's order;
//   the two counts the sheet brings the Rail's middle name to the middle by are right for names of any length;
//   a turn of the Rail slides every key the same way and as far, a key carried round the loop's far side is
//   shown at one end of its way alone, and the slide is not for a visitor who asked for less motion;
//   a finger drawn 24 px or more along the Rail, and further along it than up or down, turns it by one name,
//   through what an arrow goes through, and a press or a move of the page is neither;
//   a wheel turned sideways over the Rail turns it by one name for each push, however long a touchpad goes on
//   sending steps after the fingers have left it, and whatever a busy page was kept from; a wheel turned up or
//   down is left to the page, and so is every wheel where the row does not turn;
//   a key's number counts from 01;
//   the bar is his list: his order, the first a pick with no count, every other with the count of what it holds,
//   none empty, none an "All", and the home page's bar the same as the Work page's;
//   the home page shows the chosen four in order, independent of the full list on Work;
//   the filter is one group of keys in the bar's order, each a button that says whether it is lit; the Rail's
//   arrows and ticks are kept from a reader and from the keyboard, which have the keys;
//   no rule is written for one name: no width, size or break by a name, an id or a place in the row;
//   each page's wide layout is that page's own from its own width; a key's number and count show in the Index
//   and in no other layout, and the home page shows no count at any width (his words of Dec 11); neither wide
//   layout has a ground of its own or moves a thing;
//   the Glow row is one line of names, each on one line; its chosen name alone glows, in the stream's own colors
//   from the palette, and a forced palette takes that light off;
//   on the page of all his work the page has a column for the Index, the count and the cards stand beside it in
//   the width the cards alone had, the bar stands in a holder as tall as the two, which is no box under that
//   width, and sticks within it only while the page has moved.
//
// It opens no browser: that the Plate is as tall and as wide as the sheet he said yes to, that the Rail's lit name
// stands in the middle of the bar before and after the page's script runs, that the Glow row's names stand on one
// line in the bar and how its chosen name looks, how many lines a name takes in the Index, that the column stays
// on the screen, and that the stream's own picture is what it was, are measured on a built site.
//
//   node scripts/check-filter.mjs
//
// Prints PASS or FAIL for each check and exits with 1 on any failure.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// filter.ts and work.ts are TypeScript, and not every Node the site builds on runs TypeScript as it stands. So the
// repository's own TypeScript first writes them out as plain scripts, into a folder of the machine's own that is
// taken away again, and the check reads those (as scripts/check-switch.mjs does).
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const plain = mkdtempSync(path.join(tmpdir(), 'check-filter-'));
let rule, work, filters;
try {
  const tsc = path.join(root, 'node_modules/typescript/lib/tsc.js');
  execFileSync(process.execPath, [tsc, '--ignoreConfig', '--module', 'commonjs', '--target', 'es2022', '--skipLibCheck', '--outDir', plain, path.join(root, 'src/components/filter.ts'), path.join(root, 'src/content/work-topics.ts')], { stdio: 'inherit' });
  writeFileSync(path.join(plain, 'package.json'), '{ "type": "commonjs" }\n');
  const load = createRequire(path.join(plain, 'check.cjs'));
  const at = (name) => [`./${name}.js`, `./components/${name}.js`, `./content/${name}.js`].find((file) => existsSync(path.join(plain, file)));
  rule = load(at('filter'));
  work = load(at('work'));
  filters = load(at('work-topics'));
} finally {
  rmSync(plain, { recursive: true, force: true });
}
const { FILTER, WHEEL, coursesOf, loopOf, leanOf, numberOf, restOf, slideOf, swipeOf, wheelOf } = rule;
const { catalog, categories, PLACES } = work;
const { AI, SOFTWARE, desktopCatalog, topics, views, primaryOf, viewFor } = filters;
const read = (file) => readFileSync(path.join(root, file), 'utf8');
const part = read('src/components/WorkFilter.tsx'), sheet = read('src/components/WorkFilter.module.css');
const list = read('src/content/work.ts');
// What the filter does, without what it says of itself: its lines of comment are left out.
const does = part.replace(/^\s*\/\/.*$/gm, '');

let failed = 0;
const check = (name, ok, found) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `: ${found}`}`);
  if (!ok) failed += 1;
};
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const few = (found, n = 4) => `${found.slice(0, n).join('; ')}${found.length > n ? `; and ${found.length - n} more` : ''}`;
const upTo = (n) => Array.from({ length: n }, (_, i) => i);

// ---- The widths. His sheet of Dec 8: "the Index from a window 1400 px wide, the Plate from 700 to 1399, the Rail
// under 700". The Work page's Index is a column beside the cards, from where that page goes to three cards across.
// On Dec 12 the home page's Index gave its place to the Glow row, at the same width.
check('the three layouts keep their widths, with the desktop Index also available on a laptop from 1100 px', same(FILTER, { rail: 700, wide: { home: 1400, work: 1600 }, laptop: 1100, across: 4, swipe: 24 }), JSON.stringify(FILTER));
// Every width the sheet changes at. A window narrower than 320 has smaller letters and no other layout.
const NARROW = 319.98;
const desktop = `(min-width: ${FILTER.laptop}px) and (hover: hover) and (pointer: fine) and (not (any-pointer: coarse))`;
const indexAt = `(min-width: ${FILTER.wide.work}px), ${desktop}`;
const queries = [...sheet.matchAll(/^@media ([^{]+) \{/gm)].map((m) => m[1]);
const widths = queries.flatMap((q) => [...q.matchAll(/\((min|max)-width: ([\d.]+)px\)/g)].map((m) => `${m[1]} ${m[2]}`));
const known = new Set([`min ${FILTER.rail}`, `max ${FILTER.rail - 0.02}`, `max ${NARROW}`, `min ${FILTER.wide.home}`, `min ${FILTER.wide.work}`, `min ${FILTER.laptop}`]);
const strange = [...new Set(widths.filter((w) => !known.has(w)))];
check(`the sheet lays the Plate from ${FILTER.rail} px, the Rail under it, the home page's Glow row from ${FILTER.wide.home} and the Work Index from ${FILTER.wide.work} or ${FILTER.laptop} on a desktop, and changes layout at no other width`, widths.includes(`min ${FILTER.rail}`) && widths.includes(`max ${FILTER.rail - 0.02}`) && widths.filter((w) => w === `min ${FILTER.wide.home}`).length === 1 && widths.filter((w) => w === `min ${FILTER.wide.work}`).length === 1 && widths.filter((w) => w === `min ${FILTER.laptop}`).length === 1 && queries.includes(indexAt) && strange.length === 0, `found ${few(widths, 12)}`);
const narrow = /@media \(max-width: 319\.98px\) \{([\s\S]*?)\n\}/.exec(sheet)?.[1] ?? '';
const narrowSets = [...narrow.matchAll(/^\s+([a-z-]+):/gm)].map((m) => m[1]);
check('a window narrower than 320 px changes the letters and nothing of the layout', narrowSets.length > 0 && narrowSets.every((name) => name === 'font-size' || name === '--track-label'), `it sets ${few([...new Set(narrowSets)], 8)}`);
check('the page asks the browser for the Rail at the sheet\'s own width, read from the rule', part.includes('matchMedia(`(max-width: ${FILTER.rail - 0.02}px)`)'), 'WorkFilter.tsx does not ask (max-width: FILTER.rail - 0.02 px)');
const wider = /@media \(min-width: (\d+)px\) \{\s+\.bar \{\s+width: [^;]+;\s+\}\s+\}/.exec(read('src/components/AllWork.module.css'));
check('on the page of all his work the bar\'s box widens for the Plate at the same width', wider !== null && Number(wider[1]) === FILTER.rail, wider ? `it widens at ${wider[1]}` : 'AllWork.module.css has no such rule');

// ---- The Plate's courses.
const laid = upTo(12).map((i) => i + 1).map((n) => ({ n, ...coursesOf(n) }));
const holes = laid.filter(({ n, rows, cols, runs }) => {
  const last = n - (rows - 1) * cols;
  return rows !== Math.ceil(n / FILTER.across) || cols > FILTER.across || last < 1 || last > cols || last - 1 + runs !== cols || (rows > 1 && cols !== Math.ceil(n / rows));
}).map(({ n, rows, cols, runs }) => `${n} keys: ${rows} rows of ${cols}, the last key over ${runs}`);
check(`any number of keys stands in as few courses as hold them ${FILTER.across} to a course, in as few columns as those need, and the last key of a short course runs to its end (1 to 12 keys)`, holes.length === 0, few(holes));
const split = (n) => { const { rows, cols } = coursesOf(n); return upTo(rows).map((r) => Math.min(cols, n - r * cols)).join(' over '); };
check('five stand three over two, six three over three, seven four over three and eight four over four', same([5, 6, 7, 8].map(split), ['3 over 2', '3 over 3', '4 over 3', '4 over 4']), [5, 6, 7, 8].map((n) => `${n}: ${split(n)}`).join('; '));
check('none and one are laid without a throw: one row of one', same(coursesOf(0), { rows: 1, cols: 1, runs: 1 }) && same(coursesOf(1), { rows: 1, cols: 1, runs: 1 }), `${JSON.stringify(coursesOf(0))} and ${JSON.stringify(coursesOf(1))}`);
// Every rule of the sheet that sets columns: the box's one cell, the Plate's columns, and on the page of all his
// work the Index's one column and the three parts of its key (its number, its name, its count). The home page's
// Glow row is a line and sets none.
const columns = [...sheet.matchAll(/^\s+grid-template-columns: ([^;]+);/gm)].map((m) => m[1]);
check('the sheet takes the Plate\'s columns and its last key\'s run from the rule, and gives no column of keys a width of its own', /grid-template-columns: repeat\(var\(--cols\), auto\);/.test(sheet) && /grid-column: span var\(--runs, 1\);/.test(sheet) && part.includes("'--cols': cols") && part.includes("{ '--runs': runs }") && same(columns, ['minmax(0, 1fr)', 'repeat(var(--cols), auto)', 'minmax(0, 1fr)', '2.2rem minmax(0, 1fr) auto']), `the sheet sets columns as ${columns.join(' | ')}`);

// ---- The Rail's loop.
const loops = upTo(12).map((i) => i + 1).flatMap((n) => upTo(n).map((mid) => ({ n, mid, ...loopOf(n, mid) })));
const bent = loops.filter(({ n, mid, before, place }) => {
  const at = upTo(n).map(place);
  return before !== Math.floor((n - 1) / 2) || place(mid) !== before || !same([...at].sort((a, b) => a - b), upTo(n)) || upTo(n).some((k) => place((mid + k) % n) !== (before + k) % n);
}).map(({ n, mid }) => `${n} keys, number ${mid + 1} in the middle`);
check(`the Rail's middle key has as many keys before it as after it, the odd one after it, and the keys go round it in the bar's order (1 to 12 keys, each in the middle: ${loops.length} loops)`, bent.length === 0, few(bent));
check('with eight and the first lit, the row reads 6 7 8 1 2 3 4 5: three before the lit one, four after', same(upTo(8).map((i) => loopOf(8, 0).place(i)), [3, 4, 5, 6, 7, 0, 1, 2]), upTo(8).map((i) => loopOf(8, 0).place(i)).join(' '));
check('no keys make no loop and no throw', loopOf(0, 0).place(0) === 0 && same(leanOf([], 0), { lean: 0, odd: 0 }), `${loopOf(0, 0).place(0)} and ${JSON.stringify(leanOf([], 0))}`);

// ---- The Rail's middle. A name is as wide as its letters and the room at its two sides. The row stands with its
// own middle on the bar's middle, so the middle name is off that by half of what the keys after it are wider by
// than the keys before it. The sheet works that out of two counts, and here they are held to names of any length.
const LETTER = 7.43, ROOM = 17.6;
const off = loops.filter(({ n, mid, before, place }) => {
  const letters = upTo(n).map((i) => ((i * 7 + n * 3) % 23) + 1);
  const wide = letters.map((count) => count * LETTER + 2 * ROOM);
  const over = wide.reduce((sum, w, i) => sum + (place(i) > before ? w : place(i) < before ? -w : 0), 0);
  const { lean, odd } = leanOf(letters, mid);
  return (odd !== 0 && odd !== 1) || odd !== (n - 1) % 2 || Math.abs(lean * LETTER + odd * 2 * ROOM - over) > 1e-6;
}).map(({ n, mid }) => `${n} keys, number ${mid + 1} in the middle`);
check(`the two counts the sheet has say how far the Rail's middle name is off the middle, whatever the names' lengths (${loops.length} loops)`, off.length === 0, few(off));
check('the sheet moves the row by half of that: the letters by one letter\'s width and spacing, the odd key by the room at a name\'s side, until the page has measured it', sheet.includes('transform: translateX(var(--shift, calc(var(--lean) * (1ch + var(--track-label)) / 2 + var(--odd) * var(--side-room))));') && /\.key \{[^}]*?padding: 0 var\(--side-room\);/.test(sheet) && part.includes("'--lean': lean, '--odd': odd") && part.includes('leanOf(list.map((cat) => [...cat.name].length), mid)'), 'the Rail\'s transform, its side room or the two counts are not as the rule has them');
check('the Rail stands each key at its place in the loop, each name on one line at its own width', /order: var\(--at\);/.test(sheet) && part.includes("'--at': place(index)") && /\.key \{[^}]*?flex: none;[^}]*?white-space: nowrap;/.test(sheet), 'order: var(--at), flex: none or white-space: nowrap is missing from the Rail');

// ---- The Rail's turn. The row as the sheet lays it: the keys side by side in the loop's order, the middle key's
// middle on the bar's middle. A turn goes from one such row to another.
const rowOf = (wide, mid, bar) => {
  const { place } = loopOf(wide.length, mid);
  const left = [];
  let x = 0;
  for (let at = 0; at < wide.length; at++) { const index = upTo(wide.length).find((i) => place(i) === at); left[index] = x; x += wide[index]; }
  const shift = bar / 2 - (left[mid] + wide[mid] / 2);
  return wide.map((w, i) => ({ left: left[i] + shift, right: left[i] + shift + w }));
};
const near = (a, b) => Math.abs(a - b) < 1e-6;
const turns = upTo(11).map((i) => i + 2).flatMap((n) => upTo(n).flatMap((mid) => upTo(n).filter((to) => to !== mid).flatMap((to) => [260, 344, 627].map((bar) => ({ n, mid, to, bar })))));
const torn = turns.filter(({ n, mid, to, bar }) => {
  const wide = upTo(n).map((i) => 40 + ((i * 37 + n * 11) % 150));
  const was = rowOf(wide, mid, bar), now = rowOf(wide, to, bar), moves = slideOf(was, now, to, bar);
  const travel = was[to].left - now[to].left;
  return moves.length !== n || moves.some(({ from, to: end }, i) => {
    // Every key goes the same way and as far as the new middle key.
    if (!near(from - end, travel)) return true;
    // A key the turn does not carry round the far side goes from where it was to where it stands.
    if (near(was[i].left - now[i].left, travel)) return !near(from, travel) || !near(end, 0);
    // One it does carry round either comes in with the row or goes out from where it was, and takes no third way.
    return !(near(from, travel) && near(end, 0)) && !near(from, was[i].left - now[i].left);
  }) || !near(moves[to].from, travel) || !near(moves[to].to, 0);
}).map(({ n, mid, to, bar }) => `${n} keys, from number ${mid + 1} to number ${to + 1}, a bar ${bar} wide`);
check(`a turn slides every key the same way and as far as the new middle key comes, and the new middle key ends in its place (${turns.length} turns of 2 to 12 keys)`, torn.length === 0, few(torn));
// By hand: six keys as wide as the six names stood on a phone, in a bar 344 wide.
const SIX = [90.28, 90.28, 104.06, 69.63, 97.17, 48.97];
const hand = (mid, to) => slideOf(rowOf(SIX, mid, 344), rowOf(SIX, to, 344), to, 344).map(({ from, to: end }) => `${Math.round(from * 100) / 100} to ${Math.round(end * 100) / 100}`);
const on = hand(0, 1), back = hand(0, 5);
check('one name on: the first key of the row stood partly in sight, so it goes out with the row and takes its new place at the far end after; the rest come 90.28', same(on, ['90.28 to 0', '90.28 to 0', '90.28 to 0', '90.28 to 0', '-410.11 to -500.39', '90.28 to 0']), on.join('; '));
check('one name back: the last key of the row stood out of sight, so it comes in with the row; every key comes 69.63 the other way', back.every((move) => move === '-69.63 to 0' || move === '-69.62 to 0'), back.join('; '));
const stays = slideOf(rowOf(SIX, 2, 344), rowOf(SIX, 2, 344), 2, 344);
check('no turn moves nothing, and no keys make no throw', stays.every(({ from, to: end }) => from === 0 && end === 0) && same(slideOf([], [], 0, 344), []), JSON.stringify(stays));
const swipes = [[-24, 0, 1], [24, 0, -1], [-23.9, 0, 0], [23.9, 0, 0], [-40, 39, 1], [-40, 40, 0], [40, -41, 0], [0, 80, 0], [0, 0, 0], [-300, 12, 1], [300, -12, -1]];
const missed = swipes.filter(([across, down, want]) => swipeOf(across, down) !== want).map(([across, down, want]) => `${across} along and ${down} down gives ${swipeOf(across, down)}, not ${want}`);
check(`a finger drawn ${FILTER.swipe} px or more along the Rail, and further along than up or down, turns it one name its own way; less is a press and more up or down is the page (${swipes.length} cases)`, missed.length === 0, few(missed));
check('a swipe turns the row once, through what an arrow goes through, and the press that ends it picks nothing; a click the keyboard makes is let by, and a mouse with no button down is no drag', /const by = swipeOf\(press\.clientX - from\.x, press\.clientY - from\.y\);\s+if \(!by\) return;\s+drawn\.current = null;\s+swiped\.current = true;\s+step\(by\);/.test(part) && part.includes('if (swiped.current && click.detail !== 0) { click.preventDefault(); click.stopPropagation(); }') && part.includes('if (!(press.buttons & 1)) { drawn.current = null; return; }') && part.includes('onPointerDown={down} onPointerMove={along} onPointerUp={up} onPointerCancel={up} onClickCapture={quiet}'), 'WorkFilter.tsx does not turn by swipeOf through step, or does not hold the click back');
check('where the row turns the browser keeps the page\'s way up and down and two fingers\' zoom, and nothing else of a touch is taken from it', (sheet.match(/touch-action:/g) ?? []).length === 1 && /\.row:not\(\[data-fits\]\),\s+\.row:not\(\[data-fits\]\) \+ \.signs \{\s+touch-action: pan-y pinch-zoom;/.test(sheet), 'the sheet sets another touch-action');
const tokens = read('src/styles/tokens.css');
check('the slide moves a key by translate alone, for as long as the site\'s own token says and on its curve, begun on the page\'s own clock, and the sheet sets no translate on a key', part.includes("const slide = keys[index].animate({ translate: [`${from}px 0`, `${to}px 0`] }, { duration: ms, easing: curve });") && part.includes('slide.id = SLIDE;') && part.includes("if (typeof at === 'number') { try { slide.startTime = at; } catch { /* begun by the browser */ } }") && part.includes("getPropertyValue('--dur-2')") && part.includes("getPropertyValue('--ease-settle')") && /--dur-2: [\d.]+m?s;/.test(tokens) && /--ease-settle: cubic-bezier\(/.test(tokens) && !/\.key[^{]*\{[^}]*\btranslate:/.test(sheet), 'WorkFilter.tsx or the sheet moves a key another way');
check('no slide for a visitor who asked for less motion, on a frozen clock, or for a category the page itself put back', /const still = \(\): boolean => matchMedia\('\(prefers-reduced-motion: reduce\)'\)\.matches \|\| clock\.isFrozen\(\)/.test(part) && part.includes('if (asked.current === mid && was && now && ms > 0 && !still()) {'), 'WorkFilter.tsx slides without asking');

// ---- The wheel. His words of Dec 9: on a MacBook, in a narrow window, "it would be nice to be able to sideways
// scroll on it as well". A wheel turned sideways over the Rail turns it as a finger drawn along it does, one name
// for each push. A touchpad goes on sending steps for a second or so after the fingers have left it, so the
// pushes below are a touchpad's: a few steps faster and faster, then each slower than the last, down to 1 px.
const wheels = typeof wheelOf === 'function' && WHEEL !== undefined;
const noWheel = 'filter.ts has no wheelOf: a wheel turns nothing';
check('a run of the wheel is over after 200 ms with no step, waited 50 at a time and begun again where a part of the wait ends 25 late or more; a new push comes 300 ms on or later, slowed to half and then twice as fast', wheels && same(WHEEL, { rest: 200, tick: 50, late: 25, hold: 300, fall: 0.5, rise: 2 }), wheels ? JSON.stringify(WHEEL) : noWheel);
// One push: n steps, every ms apart from begun, the fastest of them top px, sign's way, after up steps of rise.
const pushOf = (top, n, every, begun = 0, sign = 1, up = 4) => {
  const slows = Math.pow(1 / top, 1 / Math.max(1, n - up - 1));
  return upTo(n).map((i) => ({ across: sign * Math.max(1, Math.round(i < up ? (top * (i + 1)) / (up + 1) : top * Math.pow(slows, i - up))), down: 0, at: begun + i * every }));
};
// The steps as the filter hands them to the rule: a run is over when no step has come for WHEEL.rest ms, but not
// for a step the page kept waiting (held), which the wait makes room for.
const turnsOf = (steps) => {
  if (!wheels) return { turns: [], taken: -1 };
  let run = null, last = -Infinity, taken = 0;
  const turns = [];
  for (const step of steps) {
    if (!step.held && step.at - last > WHEEL.rest) run = null;
    const told = wheelOf(run, step.across, step.down, step.at);
    run = told.run;
    if (told.ours) { taken += 1; last = step.at; }
    if (told.by) turns.push(told.by);
  }
  return { turns, taken };
};
// A page busy from step `from` for `count` steps: it is handed the first of them late, as it is, and then the
// rest as one step, added up, made when the last of them was.
const keptFrom = (steps, from, count) => {
  const kept = steps.slice(from, from + count);
  if (kept.length < 2) return steps;
  const lump = { across: kept.slice(1).reduce((sum, step) => sum + step.across, 0), down: 0, at: kept[kept.length - 1].at, held: true };
  return [...steps.slice(0, from), { ...kept[0], held: true }, lump, ...steps.slice(from + count)];
};
const told = (found) => `${found.turns.length ? found.turns.map((by) => (by > 0 ? 'on' : 'back')).join(', ') : 'no turn'}`;
const ONE = [[60, 60, 16.7], [60, 60, 8.3], [30, 120, 8.3], [150, 90, 16.7], [12, 40, 16.7], [8, 30, 16.7]];
const once = ONE.flatMap(([top, n, every]) => [1, -1].map((sign) => ({ top, n, every, sign, found: turnsOf(pushOf(top, n, every, 0, sign)) })));
const amiss = once.filter(({ n, sign, found }) => !same(found.turns, [sign]) || found.taken !== n).map(({ top, n, every, sign, found }) => `${n} steps ${every} ms apart, the fastest ${top} px ${sign > 0 ? 'on' : 'back'}: ${told(found)}, ${found.taken} taken`);
check(`one push of a touchpad turns the Rail by one name, its own way, and every step of it is taken from the browser: 30 to 120 steps slowing to 1 px, at 60 and at 120 steps a second, a hard push and a soft one (${once.length} pushes)`, wheels && amiss.length === 0, wheels ? few(amiss) : noWheel);
// Rough pushes: every step off by up to a seventh, every time by up to 2 ms, the rise from 0 to 7 steps long.
let seed = 20261209;
const chance = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const rough = (steps) => steps.map((step) => ({ ...step, across: Math.sign(step.across) * Math.max(1, Math.round(Math.abs(step.across) * (1 + (chance() - 0.5) * 0.3))), at: step.at + (chance() - 0.5) * 4 }));
const ROUGH = 2000;
const roughs = upTo(ROUGH).map(() => { const every = chance() < 0.5 ? 16.7 : 8.3; return rough(pushOf(8 + chance() * 150, 30 + Math.floor(chance() * 90), every, 0, chance() < 0.5 ? 1 : -1, Math.floor(chance() * 8))); });
const uneven = roughs.filter((steps) => !same(turnsOf(steps).turns, [Math.sign(steps[0].across)]));
check(`a push of uneven steps at uneven times turns it by one name all the same (${ROUGH} pushes made up from one seed)`, wheels && uneven.length === 0, wheels ? `${uneven.length} did not turn it once: the first has ${uneven[0]?.length} steps and gives ${told(turnsOf(uneven[0] ?? []))}` : noWheel);
// A second push while the touchpad is still sending the first: the fingers come down again, the first stops, and
// they push again. It is a new push from 300 ms after the turn.
const AGAIN = [400, 500, 700, 900];
const pairs = AGAIN.flatMap((ms) => [[60, 1], [60, -1], [20, 1]].map(([top, sign]) => {
  const first = pushOf(60, 60, 16.7), cut = first.findIndex((step) => step.at >= ms);
  return { ms, top, sign, found: turnsOf([...first.slice(0, cut), ...pushOf(top, 50, 16.7, first[cut].at + 40, sign)]) };
}));
const lost = pairs.filter(({ sign, found }) => !same(found.turns, [1, sign])).map(({ ms, top, sign, found }) => `a push of ${top} px ${sign > 0 ? 'on' : 'back'} ${ms} ms after the first began: ${told(found)}`);
check(`a second push begun before the first has died away turns it one name more, or one name back: ${AGAIN.join(', ')} ms after the first began (${pairs.length} pairs)`, wheels && lost.length === 0, wheels ? few(lost) : noWheel);
// A busy page: what it was kept from is handed over late and added up, and is no new push.
const KEPT = [[1, 3], [1, 6], [1, 12], [1, 24], [1, 40], [0, 20], [5, 12], [20, 12], [30, 20]];
const stalls = [...KEPT.map(([from, count]) => ({ name: `busy from step ${from + 1} for ${count} steps`, steps: keptFrom(pushOf(60, 60, 16.7), from, count) })),
  { name: 'busy three times over, 10 steps each', steps: keptFrom(keptFrom(keptFrom(pushOf(60, 60, 16.7), 1, 10), 4, 10), 7, 10) },
  { name: 'busy three times over, 20 steps each, at 120 steps a second', steps: keptFrom(keptFrom(keptFrom(pushOf(60, 120, 8.3), 1, 20), 4, 20), 7, 20) }];
const jumped = stalls.filter(({ steps }) => !same(turnsOf(steps).turns, [1])).map(({ name, steps }) => `${name}: ${told(turnsOf(steps))}`);
check(`a page that was busy and is handed its steps late, added up, turns it by one name for one push all the same (${stalls.length} cases)`, wheels && jumped.length === 0, wheels ? few(jumped) : noWheel);
// The same pushes on a page as a browser runs one. It is handed the wheel's steps at the start of a frame: those
// made since the frame before added up into one, made when the last of them was (hand 'one'); or the oldest of
// them as it is and then the rest as one ('alone'); or two at a time, each two as one step, one after another in
// the same moment ('twos', which is what Chrome's engine 158 was seen to do with a page kept busy, Dec 9). While
// its thread is busy it is handed nothing and no wait of its own ends: both come when it is free again, the step
// first or the wait first. The filter's own part is played as WorkFilter.tsx has it: a step of the Rail's begins
// the wait again, and a part of the wait that is over asks restOf.
const waits = wheels && typeof restOf === 'function';
// A mouse's wheel, tilted or turned with Shift: a notch is one step of 100 px.
const notchesOf = (n, apart, sign = 1) => upTo(n).map((i) => ({ across: sign * 100, down: 0, at: i * apart }));
const noWait = wheels ? 'filter.ts has no restOf: the wait is not the rule\'s' : noWheel;
const pageOf = (steps, busy = [], { frame = 16.7, first = 'step', hand = 'one' } = {}) => {
  if (!waits) return { turns: [], taken: -1 };
  // The first moment at or after t when the page's thread is free.
  const free = (t) => { let at = t; for (const [from, to] of busy) if (at >= from && at < to) at = to; return at; };
  let run = null, waited = 0, due = Infinity, next = 0, taken = 0, frameAt = free(0);
  const turns = [];
  const hear = (step, now) => {
    const found = wheelOf(run, step.across, step.down, step.at);
    if (!found.ours) return;
    run = found.run; taken += 1; waited = 0; due = now + WHEEL.tick;
    if (found.by) turns.push(found.by);
  };
  for (let guard = 0; guard < 200000 && (next < steps.length || due < Infinity); guard += 1) {
    const waitAt = due < Infinity ? free(due) : Infinity;
    if (waitAt < frameAt || (waitAt === frameAt && first === 'wait')) {
      const rest = restOf(waited, waitAt - due);
      waited = rest.waited;
      due = rest.over ? Infinity : waitAt + WHEEL.tick;
      if (rest.over) run = null;
      continue;
    }
    const made = [];
    while (next < steps.length && steps[next].at <= frameAt) { made.push(steps[next]); next += 1; }
    const lumps = hand === 'twos' ? upTo(Math.ceil(made.length / 2)).map((i) => made.slice(2 * i, 2 * i + 2)) : made.length > 1 && hand === 'alone' ? [[made[0]], made.slice(1)] : made.length ? [made] : [];
    for (const lump of lumps) hear({ across: lump.reduce((sum, step) => sum + step.across, 0), down: lump.reduce((sum, step) => sum + step.down, 0), at: lump[lump.length - 1].at }, frameAt);
    frameAt = free(frameAt + frame);
  }
  return { turns, taken };
};
// Every way the page may be run: 60 and 120 frames a second, the step or the wait first, and the three ways of handing over.
const WAYS = [16.7, 8.3].flatMap((frame) => ['step', 'wait'].flatMap((first) => ['one', 'alone', 'twos'].map((hand) => ({ frame, first, hand }))));
const wayOf = (way) => `${Math.round(1000 / way.frame)} frames a second, the ${way.first} first, handed over by '${way.hand}'`;
const freely = WAYS.flatMap((way) => [
  ...ONE.flatMap(([top, n, every]) => [1, -1].map((sign) => ({ name: `one push of ${n} steps ${sign > 0 ? 'on' : 'back'}`, want: [sign], found: pageOf(pushOf(top, n, every, 0, sign), [], way) }))),
  ...AGAIN.flatMap((ms) => [1, -1].map((sign) => { const one = pushOf(60, 60, 16.7), cut = one.findIndex((step) => step.at >= ms); return { name: `a second push ${sign > 0 ? 'on' : 'back'} ${ms} ms after the first began`, want: [1, sign], found: pageOf([...one.slice(0, cut), ...pushOf(60, 50, 16.7, one[cut].at + 40, sign)], [], way) }; })),
  { name: 'four notches of a mouse with a rest after each', want: [1, 1, 1, 1], found: pageOf(notchesOf(4, 250), [], way) },
  { name: 'ten notches spun at once', want: [1], found: pageOf(notchesOf(10, 30), [], way) },
].map((one) => ({ ...one, way })));
const unfree = freely.filter(({ want, found }) => !same(found.turns, want)).map(({ name, way, found }) => `${name}, ${wayOf(way)}: ${told(found)}`);
check(`on a page that is free, handed its steps a frame at a time, the wait ends the run as the rule says: one push one name, a second push one more or one back, a mouse's notches one each with a rest between (${freely.length} cases)`, waits && unfree.length === 0, waits ? few(unfree) : noWait);
// A page busy again and again: busy for so long, free for so long, from some moment on. Nothing it is kept from
// may be read as a new push, however its busy spells fall across the wait.
const spells = (busy, rest, from, until = 4000) => { const out = []; for (let at = from; at < until; at += busy + rest) out.push([at, at + busy]); return out; };
const SPELLS = [20, 30, 45, 60, 80, 100, 130, 160, 185, 200, 215, 230, 245, 260, 300, 400, 550, 700, 1200].flatMap((busy) => [4, 20, 40].flatMap((rest) => [0, 7, 50, 120, 333].map((from) => ({ busy, rest, from }))));
const PUSHED = [[60, 60, 16.7], [60, 120, 8.3], [150, 90, 16.7], [12, 40, 16.7]];
const spelled = SPELLS.flatMap(({ busy, rest, from }) => PUSHED.flatMap(([top, n, every]) => [1, -1].flatMap((sign) => WAYS.map((way) => ({ busy, rest, from, n, sign, way, found: pageOf(pushOf(top, n, every, 0, sign), spells(busy, rest, from), way) })))));
const doubled = spelled.filter(({ sign, found }) => !same(found.turns, [sign])).map(({ busy, rest, from, n, sign, way, found }) => `busy ${busy} ms and free ${rest} ms from ${from} ms on, ${n} steps ${sign > 0 ? 'on' : 'back'}, ${wayOf(way)}: ${told(found)}`);
check(`on a page busy again and again, from 20 ms to 1200 ms at a time, one push turns the Rail by one name, wherever the busy spells fall across the wait (${spelled.length} cases)`, waits && doubled.length === 0, waits ? `${doubled.length} did not: ${few(doubled, 3)}` : noWait);
// And busy at any moments at all: up to 8 spells of 10 to 600 ms in the push's first 1.4 s.
const ANY = 3000;
const anyhow = upTo(ANY).map(() => {
  const every = chance() < 0.5 ? 16.7 : 8.3, sign = chance() < 0.5 ? 1 : -1;
  const steps = rough(pushOf(8 + chance() * 150, 30 + Math.floor(chance() * 90), every, 0, sign, Math.floor(chance() * 8)));
  const busy = upTo(1 + Math.floor(chance() * 8)).map(() => { const from = chance() * 1400; return [from, from + 10 + chance() * 590]; }).sort((a, b) => a[0] - b[0]);
  const way = WAYS[Math.floor(chance() * WAYS.length)];
  return { steps, busy, way, sign, found: pageOf(steps, busy, way) };
});
const astray = anyhow.filter(({ sign, found }) => !same(found.turns, [sign]));
check(`on a page busy at any moments, one push of uneven steps turns it by one name (${ANY} pushes and their busy spells made up from the one seed)`, waits && astray.length === 0, waits ? `${astray.length} did not: the first, busy ${astray[0]?.busy.map(([from, to]) => `${Math.round(from)} to ${Math.round(to)}`).join(', ')}, gives ${told(astray[0]?.found ?? { turns: [] })}` : noWait);
// Up and down is the page's.
const down60 = pushOf(60, 60, 16.7).map((step) => ({ ...step, down: step.across, across: 0 }));
const slant = pushOf(60, 60, 16.7).map((step) => ({ ...step, down: step.across, across: Math.round(step.across / 3) }));
const level = pushOf(60, 60, 16.7).map((step) => ({ ...step, down: step.across }));
const pages = [down60, slant, level].map(turnsOf);
check('a wheel turned up or down is the page\'s own: no step of it is taken and nothing turns, with a third as much sideways in it, and where it goes as far down as across', wheels && pages.every((found) => found.turns.length === 0 && found.taken === 0), wheels ? pages.map((found) => `${told(found)}, ${found.taken} taken`).join('; ') : noWheel);
const slow = (px) => turnsOf(upTo(px).map((i) => ({ across: 1, down: 0, at: i * 16.7 })));
check(`a wheel that goes ${FILTER.swipe - 1} px sideways turns nothing and ${FILTER.swipe} px turns it, as a finger does`, wheels && slow(FILTER.swipe - 1).turns.length === 0 && same(slow(FILTER.swipe).turns, [1]), wheels ? `${FILTER.swipe - 1} px: ${told(slow(FILTER.swipe - 1))}; ${FILTER.swipe} px: ${told(slow(FILTER.swipe))}` : noWheel);
// A mouse's wheel, tilted or turned with Shift (notchesOf).
const mouse = [turnsOf(notchesOf(1, 0)), turnsOf(notchesOf(1, 0, -1)), turnsOf(notchesOf(10, 30)), turnsOf(notchesOf(4, 250))];
check('a mouse\'s wheel: one notch turns it one name, ten notches spun at once turn it one name, and four notches with a rest after each turn it four', wheels && same(mouse.map((found) => found.turns), [[1], [-1], [1], [1, 1, 1, 1]]), wheels ? mouse.map(told).join('; ') : noWheel);
const stray = turnsOf(pushOf(60, 60, 16.7).map((step, i) => (i === 25 ? { ...step, across: -1 } : step)));
const there = turnsOf([...pushOf(60, 20, 16.7), ...pushOf(60, 40, 16.7, 20 * 16.7, -1)]);
check('one step back in a push changes nothing, and a push on and then back turns it on and back', wheels && same(stray.turns, [1]) && same(there.turns, [1, -1]), wheels ? `a stray step: ${told(stray)}; on and back: ${told(there)}` : noWheel);
const listens = /const wheel = \(roll: WheelEvent\) => \{\s+if \(!stood\.current \|\| roll\.ctrlKey \|\| roll\.metaKey \|\| !roll\.cancelable\) return;/.test(does) && /const \{ by, ours, run \} = wheelOf\(wheeled\.current, roll\.deltaX \* unit, roll\.deltaY \* unit, roll\.timeStamp\);\s+if \(!ours\) return;\s+roll\.preventDefault\(\);/.test(does) && (does.match(/roll\.preventDefault\(\)/g) ?? []).length === 1;
check('the box listens for the wheel itself, as one the page may take from the browser; it takes a step only where the row turns, with no Control or Command held, that the browser has not begun to move the page by, and that the rule says is the Rail\'s', listens && does.includes("el.addEventListener('wheel', wheel, { passive: false });") && does.includes("el.removeEventListener('wheel', wheel);") && !/onWheel/.test(does), 'WorkFilter.tsx does not listen so, or takes a step it should leave');
check('a wheel\'s turn goes through what an arrow goes through, as that stands now; and the run ends by the filter\'s own wait, a part at a time as the rule says, begun again at every step the Rail takes', does.includes('if (by) turn.current(by);') && /useLayoutEffect\(\(\) => \{ turn\.current = step; \}\);/.test(does) && /window\.clearTimeout\(wait\);\s+waited = 0;\s+due = performance\.now\(\) \+ WHEEL\.tick;\s+wait = window\.setTimeout\(over, WHEEL\.tick\);\s+if \(by\) turn\.current\(by\);/.test(does) && /const rest = restOf\(waited, now - due\);\s+waited = rest\.waited;\s+if \(!rest\.over\) \{ due = now \+ WHEEL\.tick; wait = window\.setTimeout\(over, WHEEL\.tick\); return; \}\s+wait = 0;\s+wheeled\.current = null;/.test(does) && does.includes('window.clearTimeout(wait); };'), 'WorkFilter.tsx turns another way, or does not end the run so');

// ---- A key's number.
check('a key\'s number counts from 01', same([0, 7, 8, 9, 11].map(numberOf), ['01', '08', '09', '10', '12']), [0, 7, 8, 9, 11].map(numberOf).join(' '));

// ---- The bar is his list. His order of Dec 7, told by what the site knows a category by: the names are his to
// change, and "Cinematics" stands in for one he has not picked.
const HIS = ['featured', 'software', 'films', 'games', 'assets', 'physical', 'ai', 'xr'];
const bar = /const BAR:[^=]*= \[([\s\S]*?)\n\];/.exec(list)?.[1] ?? '';
const written = [...bar.matchAll(/\bid: '([^']+)',\s+name: '[^']*',\s+kind: '[a-z]+',\s+slugs: \[([^\]]*)\]/g)].map((m) => ({ id: m[1], holds: m[2].trim() ? m[2].split(',').filter((s) => s.trim()).length : 0 }));
check('the bar is written in his order: Featured, Software, Cinematics, Games, 3D Assets, Physical Products, AI, Virtual & Augmented Reality', same(written.map((c) => c.id), HIS), `found ${written.map((c) => c.id).join(', ')}`);
const full = written.filter((c) => c.holds > 0);
check(`a category that holds nothing is off the bar, and every other is on it in his order (${full.length} of ${written.length} hold a project)`, same(catalog.map((c) => c.id), full.map((c) => c.id)) && catalog.every((c) => c.items.length > 0), `the bar shows ${catalog.map((c) => `${c.id} ${c.items.length}`).join(', ')}`);
const counts = catalog.filter((c, at) => (at === 0 ? c.kind !== 'pick' || c.count !== undefined : c.kind === 'pick' || c.count !== c.items.length)).map((c) => `${c.id}: ${c.kind}, count ${c.count}, holds ${c.items.length}`);
check('the first category is his pick and has no count, and every other says how many projects it holds', catalog.length > 0 && catalog[0].id === 'featured' && counts.length === 0, few(counts));
const alls = [...catalog, ...categories].filter((c) => /^all\b/i.test(c.name) || c.id === 'all').map((c) => c.id);
check('there is no "All": no such category, and no such key written by the filter', alls.length === 0 && !/\bAll\b/.test(does), alls.length ? few(alls) : 'WorkFilter.tsx writes an "All"');
check('the main lists stay flat: a category holds projects and nothing between', [...catalog, ...categories].every((c) => same(Object.keys(c).sort(), c.count === undefined ? ['id', 'items', 'kind', 'name'] : ['count', 'id', 'items', 'kind', 'name'])) && !/\bsubs?\b|subcategor/i.test(does), `a category holds ${few([...new Set(catalog.flatMap((c) => Object.keys(c)))], 8)}`);
const apart = categories.filter((c, at) => c.id !== catalog[at]?.id || c.name !== catalog[at]?.name || c.count !== catalog[at]?.count || c.items.length !== Math.min(PLACES, catalog[at].items.length)).map((c) => c.id);
check(`the home page's bar is the same list with the same counts, each category showing up to ${PLACES} of its own`, categories.length === catalog.length && apart.length === 0, few(apart));
check('each page hands the filter its own list, and only the main keys count for the Rail', /<WorkFilter [^>]*page="work"[^>]*list=\{keys\}/.test(read('src/components/AllWork.tsx')) && /<WorkFilter [^>]*page="home"[^>]*list=\{categories\}/.test(read('src/components/lab/WorkLab.tsx')) && (part.match(/<button\b/g) ?? []).length === 1 && part.includes('{list.map((cat, index) => (\n          <Fragment key={cat.id}>\n            <button') && part.includes("el.querySelectorAll<HTMLButtonElement>(':scope > button')"), 'AllWork.tsx or WorkLab.tsx hands over another list, or the filter writes a key of its own');

// ---- The landing selections have their own order, independent of the Work page.
const home = (id) => categories.find((c) => c.id === id)?.items.map((i) => i.slug);
const all = (id) => catalog.find((c) => c.id === id)?.items.map((i) => i.slug);
for (const [id, slugs] of Object.entries({
  featured: ['solar-system-fly-through', 'desktop-pc-builder', 'halation-v2', 'fantasy-weapon-pack-2'],
  software: ['generative-ui-github', 'ask-the-claude-docs', 'snow-globe-seasons', 'crypto-dex-app'],
  films: ['sunflower', 'cyberpunk-car-showcase', 'the-carcass', 'galactic-war'],
  ai: ['ask-the-claude-docs', 'design-system-extractor', 'generative-ui-github', 'proactive-ui-for-ai-glasses'],
  games: ['halation-v2', 'halation'],
  assets: ['fantasy-weapon-pack-1', 'fantasy-weapon-pack-2', 'cultist-leader'],
})) {
  check(`home: ${id} has its chosen cards in order`, same(home(id), slugs), String(home(id)));
}
check('Work opens with its eight Featured projects in order, separate from the four on Home', same(all('featured'), [
  'generative-ui-github', 'galactic-war', 'desktop-pc-builder', 'snow-globe-seasons',
  'kestrel', 'halation-v2', 'fantasy-weapon-pack-2', 'slow-motion-film',
]), String(all('featured')));
check('each landing list is unique and draws from its own category except Featured', categories.every((c) => new Set(c.items).size === c.items.length && (c.kind === 'pick' || c.items.every((i) => all(c.id).includes(i.slug)))), 'duplicate or misplaced pick');
check('the second game and the chatbot use their public labels', catalog.some((c) => c.items.some((i) => i.slug === 'halation-v2' && i.name === 'Halation 2')) && catalog.some((c) => c.items.some((i) => i.slug === 'ask-the-claude-docs' && i.kind === 'RAG Chatbot')), 'project label mismatch');

// The extra views have stable ids of their own for Back, but use only the parent key in the bar.
check('only Software has desktop topics, with separate history ids and the original project objects',
  SOFTWARE === catalog.findIndex((c) => c.id === 'software') && SOFTWARE > 0 &&
  views.length === catalog.length + topics.length && new Set(views.map((v) => v.id)).size === views.length &&
  catalog.every((c, i) => views[i] === c && primaryOf(i) === i) &&
  same(topics.map((t) => t.title), ['AI', 'Interactive 3D', 'Front end']) &&
  topics.every((t, i) => {
    const at = catalog.length + i, view = views[at];
    return primaryOf(at) === SOFTWARE && view.id === t.id && view.kind === 'topic' &&
      view.name === catalog[SOFTWARE].name + ' · ' + t.title && view.items === t.items &&
      t.items.length > 0 && t.items.every((item) => catalog[SOFTWARE].items.includes(item));
  }), views.map((v) => v.id).join(', '));
const grouped = topics.map((t) => t.items.map((item) => item.slug));
check('each Software project appears exactly once across the three topics',
  same(grouped.flat().sort(), all('software').sort()) && new Set(grouped.flat()).size === grouped.flat().length,
  grouped.flat().join(', '));
check('the topic lists keep their chosen order independently from Software', same(grouped, [
  ['generative-ui-github', 'ask-the-claude-docs', 'design-system-extractor', 'proactive-ui-for-ai-glasses'],
  ['kestrel', 'desktop-pc-builder', 'christmas-tree-builder', 'snow-globe-seasons', 'meridian', 'crypto-dex-app'],
  ['modern-softworks', 'hero-animation-builder', 'micro-interactions-library'],
]), 'wrong members or order');
const nestedAI = views.findIndex((v) => v.id === 'software:ai');
check('AI has one route per layout: directly on phones, tablets and Home, first under Software on desktop Work',
  AI > 0 && catalog[AI].id === 'ai' && nestedAI === catalog.length &&
  same(desktopCatalog, catalog.filter((c) => c.id !== 'ai')) && same([...grouped[0]].sort(), all('ai').sort()) &&
  same(all('ai'), ['proactive-ui-for-ai-glasses', 'ask-the-claude-docs', 'design-system-extractor', 'generative-ui-github']) &&
  viewFor(AI, true) === nestedAI && viewFor(nestedAI, false) === AI,
  'missing, repeated or changed AI selection');
check('restoring each view twice is stable and always leaves exactly one reachable primary key',
  [true, false].every((wide) => views.every((_, index) => {
    const to = viewFor(index, wide), list = wide ? desktopCatalog : catalog;
    const expected = wide ? (index === AI ? nestedAI : index) : (index === nestedAI ? AI : index >= catalog.length ? SOFTWARE : index);
    return to === expected && viewFor(to, wide) === to && list.includes(catalog[primaryOf(to)]);
  })), 'a resize or reload can restore a view without a control');
const workPage = read('src/components/AllWork.tsx'), homePage = read('src/components/lab/WorkLab.tsx');
check('only Work offers topics, with a fine pointer, hover, room for the Index and no handheld or coarse pointer',
  !/branch=|work-topics/.test(homePage) && workPage.includes('const DESKTOP = `' + desktop.replace(String(FILTER.laptop), '${FILTER.laptop}') + '`;') &&
  workPage.includes('if (handheld() || !topics.length) return;') && workPage.includes("media.addEventListener('change', sync);") &&
  workPage.includes('const branch = !canExpand ? undefined :') && workPage.includes('const keys = canExpand ? desktopCatalog : catalog;') &&
  workPage.includes('lit={keys.indexOf(catalog[primary])}') && workPage.includes('pick={pickCategory} reach={(pos) => reach(fromKey(pos))} branch={branch}'),
  'the topic list is not gated to desktop Work');
check('Back and an interrupted change cannot leave a hidden Software filter on a smaller screen',
  workPage.includes('chosenIn(history.state, CHOSEN, views)') && workPage.includes('category: views[category].id') &&
  workPage.includes('was.category = viewFor(was.category, !handheld() && matchMedia(DESKTOP).matches);') &&
  workPage.includes('const primary = primaryOf(change.lit);') && workPage.includes('const to = viewFor(change.lit, enabled);') &&
  workPage.includes('if (to !== change.lit) pick(to);'), 'restore or resize did not use the available view');
check('a long view can recover its place only on reload of that same entry when history lost the position',
  workPage.includes('was.y ??= reloadPlace(was.category);') && workPage.includes('if (view.items.length <= catalog[0].items.length) return null;') &&
  workPage.includes('window.navigation?.currentEntry?.key') && workPage.includes("?.type === 'reload'") &&
  workPage.includes('entry === key && id === view.id && Number.isFinite(y) && y >= 0') &&
  workPage.includes("addEventListener('pagehide', leave)") && !workPage.includes("addEventListener('scroll'"),
  'the tab fallback is not limited to the same entry or it listens to scrolling');
check('the topic keys follow their parent, declare their state and can be cleared by a second press or Escape',
  part.includes('aria-expanded={branch?.at === index ? !!branch.content : undefined}') &&
  part.includes('aria-controls={branch?.at === index && branch.content ? branch.id : undefined}') &&
  part.includes('{branch?.at === index && branch.content}') && part.includes("if (event.key !== 'Escape') return;") &&
  part.includes('key.focus({ preventScroll: true });') && workPage.includes('role="group" aria-label="Software topics"') &&
  workPage.includes('aria-pressed={active}') && workPage.includes('const to = active ? SOFTWARE : view;'),
  'a keyboard or accessibility control is missing');

// ---- One group of keys. A reader and a keyboard have the keys: the Rail's arrows and ticks are for the eye and
// the finger, and are kept from both.
check('the filter is one group named Categories, and each key is a button that says whether it is lit', /<div ref=\{ref\} className=\{`\$\{box\} \$\{styles\.filter\}`\} role="group" aria-label="Categories"/.test(part) && /<Fragment key=\{cat\.id\}>\s+<button\s+type="button" className=\{styles\.key\} aria-pressed=\{lit === index\}/.test(part), 'the group or its keys are not written so');
const signs = /<div className=\{styles\.signs\} aria-hidden="true">([\s\S]*?)\n      <\/div>/.exec(part)?.[1] ?? null;
check('the arrows and the ticks are hidden from a reader and hold nothing the keyboard stops at', signs !== null && !/<button|<a\b|tabIndex|role=/.test(signs) && (signs.match(/styles\.arrow/g) ?? []).length === 2 && signs.includes('styles.ticks'), signs === null ? 'no hidden block of signs' : 'the signs hold a button, a link, a role or a tab stop');
check('an arrow lights the name before or the name after, round the loop, through what a press on a key goes through', part.includes('const to = (((lit + by) % n) + n) % n;') && /reach\?\.\(to\);\s+pick\(to\);/.test(part) && part.includes('onClick={() => step(-1)}') && part.includes('onClick={() => step(1)}'), 'step does not go one name back or on, or does not call reach and pick');
check('the keys are written in the bar\'s order whichever layout shows: the order a reader and a keyboard go by', !/\.sort\(|\.reverse\(|toSorted|toReversed/.test(does), 'WorkFilter.tsx sorts or turns the list');

// ---- No rule for one name (his words: "Don't design around exact word lengths").
const byName = [/:nth-(?:last-)?(?:child|of-type)/, /\[data-(?:id|name|cat|slug)\b/, /\[aria-label/].filter((rule) => rule.test(sheet)).map(String);
check('the sheet has no rule for one key: none by a place in the row, by an id or by a name', byName.length === 0, few(byName));
const uses = does.match(/cat\.name/g) ?? [];
check('the filter reads a name to write it and to count its letters, and for nothing else', uses.length === 2 && part.includes('<span className={styles.word}>{cat.name}</span>') && part.includes('[...cat.name].length') && !/cat\.id\s*[!=]==|cat\.name\s*[!=]==/.test(does), `cat.name is read ${uses.length} times`);
const typed = [...sheet.matchAll(/^\s+(?:min-|max-)?(?:width|inline-size): ([^;]+);/gm)].map((m) => m[1]).filter((v) => !/^(?:var\(--touch\)|6px|min-content|31\.5cqi|none)$/.test(v));
check('no key is given a width: a key is as wide as its name wants, the Plate\'s line of a name is a share of the plate, and the Index sets no measure of a line', typed.length === 0, `the sheet sets ${few(typed)}`);

// ---- The wide layouts. On the home page the Glow row in the bar's place, from FILTER.wide.home (his pick of Dec 12:
// "my favorite is Glow row"). On the page of all his work the Index, a column beside the cards, from
// FILTER.wide.work. Each is one block of the sheet, at its page's own width.
const blockAt = (css, query) => {
  const prefix = `@media ${query} {\n`;
  const start = css.indexOf(prefix);
  return start < 0 ? '' : css.slice(start + prefix.length, css.indexOf('\n}', start));
};
const rulesOf = (block) => [...block.matchAll(/^ {2}(\S[^\n]*?)(?: \{|,)$/gm)].map((m) => m[1]);
const line = blockAt(sheet, `(min-width: ${FILTER.wide.home}px)`), column = blockAt(sheet, indexAt);
const HOME = ".filter[data-page='home'] ", WORK = ".filter[data-page='work'] ";
const others = rulesOf(line).filter((rule) => !rule.startsWith(HOME));
check(`from ${FILTER.wide.home} px every rule of the Glow row is the home page's own: the page of all his work is not changed by it`, rulesOf(line).length > 0 && others.length === 0, rulesOf(line).length ? few(others) : 'the sheet has no such rules');
const homes = rulesOf(column).filter((rule) => !rule.startsWith(WORK));
check(`from ${FILTER.wide.work} px every rule of the column is the Work page's own: the home page keeps its row`, rulesOf(column).length > 0 && homes.length === 0, rulesOf(column).length ? few(homes) : 'the sheet has no such rules');
// Outside the column two rules name them: the one that hides them, and the one that stills them for a turn.
const named = [...sheet.replace(column, '').matchAll(/^[^\n{}]*\.(?:num|count)\b[^\n{}]*(?: \{|,)$/gm)].map((m) => m[0].trim());
check('a key\'s number and its count show in the Index, on the page of all his work, and in no other layout: the home page shows no count at any width (his words of Dec 11)', /\n\.num,\n\.count \{\n {2}display: none;\n\}/.test(sheet) && column.includes(`${WORK}.num,\n  ${WORK}.count {\n    display: block;`) && same(named, ['.num,', '.count {', '.filter[data-still] .num,', '.filter[data-still] .count,']), `outside the Index the sheet names them in ${few(named, 8)}`);

// The Glow row: one slim row of names in the bar's place. What one rule of its block sets, by the rule's own name.
const ruleIn = (block, name) => { const from = block.indexOf(`\n  ${name} {\n`); return from < 0 ? '' : block.slice(from, block.indexOf('\n  }', from)); };
const rowRule = ruleIn(`\n${line}`, `${HOME}.row`), keyRule = ruleIn(`\n${line}`, `${HOME}.key`);
const litRule = ruleIn(`\n${line}`, `${HOME}.key[aria-pressed='true']`), underRule = ruleIn(`\n${line}`, `${HOME}.key[aria-pressed='true'] .word::after`);
check('the Glow row lays the names in one line, each as wide as its name and an even share of the room that is left, each name on its one line, and takes a second line before a name is cut', /\n {4}display: flex;/.test(rowRule) && /\n {4}flex-wrap: wrap;/.test(rowRule) && /\n {4}display: flex;/.test(keyRule) && /\n {4}flex: 1 1 auto;/.test(keyRule) && /\n {4}white-space: nowrap;/.test(keyRule) && !/grid-template-columns/.test(line), 'the row or its key is laid another way, or the block sets columns');
check('the Glow row has no ground of its own, so the bar\'s box shows behind it, and nothing in it is moved or placed by the sheet', /\n {4}background: none;/.test(rowRule) && /\n {4}background: none;/.test(keyRule) && !/\b(?:translate|transform|position|z-index):/.test(line), 'the sheet gives the row or its key a ground, or moves or places a thing in it');
// Nothing glows at rest but the stream, and the chosen name: his pick. Its letters, the light behind them and the
// hairline under them, and nothing else the sheet draws.
const glows = [...sheet.matchAll(/^\s+(text-shadow|box-shadow|filter|backdrop-filter):/gm)].map((m) => m[1]);
check('the chosen name alone glows, in the Glow row and in no other layout: its letters, the light behind them and the hairline under them', same(glows, ['text-shadow', 'filter']) && /\n {4}text-shadow:\n/.test(litRule) && /\n {4}background: var\(--halo, radial-gradient\(/.test(litRule) && /\n {4}filter: drop-shadow\(/.test(underRule), `the sheet sets ${glows.join(', ') || 'no glow'}, or sets it on another rule`);
const raw = [...line.matchAll(/#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/g)].map((m) => m[0]);
const tones = [...new Set([...`${litRule}\n${underRule}`.matchAll(/var\(--([a-z-]+)\)/g)].map((m) => m[1]))].sort();
check('its colors are the stream\'s own, from the palette: the pale core, the hot edge and the flame, and no color is written out', raw.length === 0 && same(tones, ['flame', 'hot', 'pale']), raw.length ? `written out: ${few(raw)}` : `it draws on ${tones.join(', ') || 'no tone of the palette'}`);
check('a forced palette takes the light behind the chosen name off, by the name the row asks for it by', /@media \(min-width: 700px\) and \(forced-colors: active\) \{\n {2}\.key\[aria-pressed='true'\] \{\n {4}--halo: none;\n {4}background-image: none;\n {2}\}\n\}/.test(sheet) && (sheet.match(/--halo/g) ?? []).length === 3, 'the forced palette\'s rule does not set --halo to none, or the name is used elsewhere');
check('the glow comes and goes over the moment the name\'s tone takes, and stands at once for the one turn a category is put back', sheet.includes('  transition: color var(--dur-1) var(--ease-settle), text-shadow var(--dur-1) var(--ease-settle);\n') && !/transition/.test(line) && sheet.includes('.filter[data-still] .key,\n'), 'the key\'s one rule of pace does not name the glow, or the row sets a pace of its own that the still turn does not reach');
check('no key is marked for a ruled line any more: the table that ruled one under each course is gone', !does.includes('data-end') && !sheet.includes('data-end') && does.includes('const { cols, runs } = coursesOf(n);'), 'the page still marks a course\'s last keys, or the sheet still names the mark');

// The Index: a column beside the cards on the page of all his work.
check('the column lays one key to a line, the last one too: its row is one column and no key runs on', column.includes(`${WORK}.row {\n    grid-template-columns: minmax(0, 1fr);`) && /\.key \{[^}]*grid-column: auto;/.test(column), 'the row has more than the one column, or a key may run over more than one');
check('the column\'s key lays its number, its name and its count in one line: the name in the room the other two leave, the count at the line\'s right', /\.key \{[^}]*grid-template-columns: 2\.2rem minmax\(0, 1fr\) auto;/.test(column) && column.includes(`${WORK}.count {\n    justify-self: end;`), 'the sheet lays the column\'s key another way');
check('a hairline is ruled between one key of the column and the next, by no place in the row and no mark', column.includes(`${WORK}.key + .key {\n    border-top: 1px solid var(--line);`) && !column.includes('data-end') && (column.match(/\bborder(?:-(?:top|bottom|left|right|block|inline)[a-z-]*)?:/g) ?? []).length === 1, 'the sheet rules the column another way');
check('the Index has no ground of its own, so the bar\'s box shows behind it, and nothing in it is moved or placed by the sheet', /\.row \{[^}]*background: none;/.test(column) && /\.key \{[^}]*background: none;/.test(column) && !/\b(?:translate|transform|position|z-index):/.test(column), 'the sheet gives the column a ground, or moves or places a thing in it');

// ---- Room for the column, on the page of all his work (AllWork.module.css, AllWork.tsx): the bar's box is the
// page's, and so is where it stands.
const allSheet = read('src/components/AllWork.module.css'), allDoes = read('src/components/AllWork.tsx').replace(/^\s*\/\/.*$/gm, '');
check('only an unfitted desktop Index hides a key before the page knows the pointer',
  blockAt(allSheet, desktop).includes('.bar:not([data-fitted]) [data-nested] {\n    display: none;') &&
  part.includes("data-nested={nested === index ? '' : undefined}") && allDoes.includes('nested={canExpand ? undefined : AI}') &&
  allDoes.includes("bar.current?.setAttribute('data-fitted', '');") && !homePage.includes('nested='),
  'the initial Work keys can change on first paint or a touch screen can lose the AI key');
const beside = [...allSheet.matchAll(/^@media ([^{]+) \{\n([\s\S]*?)\n\}/gm)].filter((m) => m[2].includes('.page > .side {')).map((m) => m[1]);
const room = blockAt(allSheet, indexAt);
const wide = blockAt(allSheet, `(min-width: ${FILTER.wide.work}px)`);
check('the Index leaves two cards on a laptop and the original three-card grid on wide screens',
  same(beside, [indexAt]) && room.includes('--grid: min(76.25rem, 100vw - 2 * var(--gut));') &&
  room.includes('--side: 14.25rem;') && room.includes('--between: 2rem;') &&
  wide.includes('--grid: min(91.25rem, 100vw - 2 * var(--gut));') && wide.includes('--side: 15.5rem;') &&
  wide.includes('--between: 3.25rem;') && wide.includes('grid-template-columns: repeat(6, minmax(0, 1fr));'),
  'a card lost its room or the column and bar use different rules');
check(`the page of all his work has a column for the Index at the same widths as the bar, in one block of its sheet: the column, the room after it and the cards beside it are as wide together as the page grid`, beside.length === 1 && /\.page \{\n {4}--grid: [^;]+;\n {4}--side: [\d.]+rem;\n {4}--between: [\d.]+rem;\n {4}grid-template-columns:\n {6}minmax\(0, 1fr\) var\(--side\) var\(--between\)\n {6}minmax\(0, calc\(var\(--grid\) - var\(--side\) - var\(--between\)\)\) minmax\(0, 1fr\);\n {2}\}/.test(room), beside.length === 1 ? 'the page\'s columns are written another way' : `${beside.length} blocks stand the bar at that width`);
check('the bar stands in that column beside the count and the cards, which stand in theirs at their own height, and every other part of the page lies across all of it', room.includes('.page > * {\n    grid-column: 1 / -1;\n  }') && room.includes('.page > .side {\n    display: block;\n    grid-column: 2;\n    grid-row: span 2;\n    justify-self: stretch;\n  }') && room.includes('.side > .bar {\n    width: auto;\n    margin-top: 2.25rem;\n  }') && room.includes('.page > .count {\n    grid-column: 4;') && room.includes('.page > .cell {\n    grid-column: 4;\n    justify-self: stretch;\n    align-self: start;\n  }') && /\.grid \{\n {4}width: 100%;/.test(room), 'the bar, the count, the cards or the rest are placed another way');
check('what holds the bar is no box under that width, so the bar is the page\'s own part there, and from it a plain block as tall as the two rows, which the bar sticks within in every engine', allSheet.includes('\n.side {\n  display: contents;\n}\n') && (allSheet.match(/\.side \{/g) ?? []).length === 2 && (allDoes.match(/styles\.side/g) ?? []).length === 1 && /<div className=\{styles\.side\}>\s*<WorkFilter ref=\{bar\} page="work" box=\{styles\.bar\}[^\n]*\/>\s*<\/div>/.test(allDoes), 'the holder is a box under that width, is ruled a second time, or does not hold the bar');
check('in a room the bar stands over it as every part of the page does, at every width, and the rule that sticks it is the stronger of the two', allSheet.includes('.page[data-room] > :not(canvas),\n.page[data-room] .bar {\n  position: relative;\n  z-index: 1;\n}') && (allSheet.match(/z-index:/g) ?? []).length === 1 && room.includes('.page > .side > .bar[data-sticks] {'), 'the bar is not named with the page\'s parts, the sheet has a second level, or the rule that sticks the bar is the weaker');
check('the column sticks under the page\'s mark alone, and the page sets the mark while the head\'s top is above the window\'s: the browser tells it, and no move of the page is listened to', (allSheet.match(/position: sticky;/g) ?? []).length === 1 && room.includes('.page > .side > .bar[data-sticks] {\n    position: sticky;\n    top: calc(var(--nav) + 1.5rem);') && (allDoes.match(/data-sticks/g) ?? []).length === 1 && allDoes.includes("bar.current?.toggleAttribute('data-sticks', top < 0);") && allDoes.includes('const sees = new IntersectionObserver(([entry]) => stick(entry.boundingClientRect.top),') && allDoes.includes('sees.observe(head.current);') && allDoes.includes('<header ref={head} className={styles.head}>') && !/addEventListener\('scroll'/.test(allDoes), 'the sheet sticks the bar with no mark, or the page sets the mark another way');

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
