// The Work filter (src/components/WorkFilter.tsx, laid out by src/components/filter.ts and drawn by
// WorkFilter.module.css), held to its rules. It is the bar of categories on the home page and on the page of all
// his work: one filter in three layouts by the window's width (his yes of Dec 8): the Rail, the Plate and the
// Index, which is a flat table on the home page and a column beside the cards on the page of all his work.
// His words of Dec 7 are the rules: his order of the categories; one shows at a time, the first as the page
// arrives, and there is no "All"; "No sub categories anymore"; "an empty category stays off the bar until its
// first project lands"; and "Don't design around exact word lengths". This holds them against the list of
// categories as it stands and against the three files:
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
//   a key's number counts from 01;
//   the bar is his list: his order, the first a pick with no count, every other with the count of what it holds,
//   none empty, none an "All", and the home page's bar the same as the Work page's;
//   on the home page a category's four are set so that no place holds what an earlier category holds there,
//   wherever an order of the four can help it, so a press changes every card;
//   the filter is one group of keys in the bar's order, each a button that says whether it is lit; the Rail's
//   arrows and ticks are kept from a reader and from the keyboard, which have the keys;
//   no rule is written for one name: no width, size or break by a name, an id or a place in the row;
//   each page's Index is that page's own from its own width, a key's number and count show there and in no
//   other layout, and neither Index has a ground of its own or moves a thing;
//   on the page of all his work the page has a column for the Index, the count and the cards stand beside it in
//   the width the cards alone had, the bar stands in a holder as tall as the two, which is no box under that
//   width, and sticks within it only while the page has moved.
//
// It opens no browser: that the Plate is as tall and as wide as the sheet he said yes to, that the Rail's lit name
// stands in the middle of the bar before and after the page's script runs, how many lines a name takes in an
// Index, that the column stays on the screen, and that the stream's own picture is what it was, are measured on
// a built site.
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
let rule, work;
try {
  const tsc = path.join(root, 'node_modules/typescript/lib/tsc.js');
  execFileSync(process.execPath, [tsc, '--ignoreConfig', '--module', 'commonjs', '--target', 'es2022', '--skipLibCheck', '--outDir', plain, path.join(root, 'src/components/filter.ts'), path.join(root, 'src/content/work.ts')], { stdio: 'inherit' });
  writeFileSync(path.join(plain, 'package.json'), '{ "type": "commonjs" }\n');
  const load = createRequire(path.join(plain, 'check.cjs'));
  const at = (name) => [`./${name}.js`, `./components/${name}.js`, `./content/${name}.js`].find((file) => existsSync(path.join(plain, file)));
  rule = load(at('filter'));
  work = load(at('work'));
} finally {
  rmSync(plain, { recursive: true, force: true });
}
const { FILTER, coursesOf, loopOf, leanOf, numberOf, slideOf, swipeOf } = rule;
const { catalog, categories, placed, PLACES } = work;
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
check('the Rail stands under 700 px, the Plate from there, and the Index from 1400 on the home page and from 1600 on the page of all his work', same(FILTER, { rail: 700, index: { home: 1400, work: 1600 }, across: 4, swipe: 24 }), JSON.stringify(FILTER));
// Every width the sheet changes at. A window narrower than 320 has smaller letters and no other layout.
const NARROW = 319.98;
const widths = [...sheet.matchAll(/@media[^{]*?\((min|max)-width: ([\d.]+)px\)/g)].map((m) => `${m[1]} ${m[2]}`);
const known = new Set([`min ${FILTER.rail}`, `max ${FILTER.rail - 0.02}`, `max ${NARROW}`, `min ${FILTER.index.home}`, `min ${FILTER.index.work}`]);
const strange = [...new Set(widths.filter((w) => !known.has(w)))];
check(`the sheet lays the Plate from ${FILTER.rail} px, the Rail under it, the home page's Index from ${FILTER.index.home} and the Work page's from ${FILTER.index.work}, and changes layout at no other width`, widths.includes(`min ${FILTER.rail}`) && widths.includes(`max ${FILTER.rail - 0.02}`) && widths.filter((w) => w === `min ${FILTER.index.home}`).length === 1 && widths.filter((w) => w === `min ${FILTER.index.work}`).length === 1 && strange.length === 0, `found ${few(widths, 12)}`);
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
// Every rule of the sheet that sets columns: the box's one cell, the row's columns, the three parts of a key of
// the home page's Index (its number, its name, its count), which are no columns of the row, and on the page of all
// his work the Index's one column and the three parts of its key.
const columns = [...sheet.matchAll(/^\s+grid-template-columns: ([^;]+);/gm)].map((m) => m[1]);
check('the sheet takes the columns and the last key\'s run from the rule, in the Plate and in the home page\'s Index alike, and gives no column of keys a width of its own', /grid-template-columns: repeat\(var\(--cols\), auto\);/.test(sheet) && /grid-column: span var\(--runs, 1\);/.test(sheet) && part.includes("'--cols': cols") && part.includes("{ '--runs': runs }") && same(columns, ['minmax(0, 1fr)', 'repeat(var(--cols), auto)', '1.75rem auto 1fr', 'minmax(0, 1fr)', '2.2rem minmax(0, 1fr) auto']), `the sheet sets columns as ${columns.join(' | ')}`);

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
check('there are no sub categories: a category holds projects and nothing between', catalog.every((c) => same(Object.keys(c).sort(), c.count === undefined ? ['id', 'items', 'kind', 'name'] : ['count', 'id', 'items', 'kind', 'name'])) && !/\bsubs?\b|subcategor/i.test(does), `a category holds ${few([...new Set(catalog.flatMap((c) => Object.keys(c)))], 8)}`);
const apart = categories.filter((c, at) => c.id !== catalog[at]?.id || c.name !== catalog[at]?.name || c.count !== catalog[at]?.count || c.items.length !== Math.min(PLACES, catalog[at].items.length)).map((c) => c.id);
check(`the home page's bar is the same list with the same counts, each category showing up to ${PLACES} of its own`, categories.length === catalog.length && apart.length === 0, few(apart));
check('each page hands the filter its own list, and the filter draws a key for each and no other', /<WorkFilter [^>]*page="work"[^>]*list=\{catalog\}/.test(read('src/components/AllWork.tsx')) && /<WorkFilter [^>]*page="home"[^>]*list=\{categories\}/.test(read('src/components/lab/WorkLab.tsx')) && (part.match(/<button\b/g) ?? []).length === 1 && part.includes('{list.map((cat, index) => (\n          <button'), 'AllWork.tsx or WorkLab.tsx hands over another list, or the filter writes a key of its own');

// ---- The home page's four places. A project shows under its home category and may show under Featured, AI and
// Virtual & Augmented Reality as well, so two categories can hold one project. placed (src/content/work.ts) sets
// each category's four so that a place does not hold it under both, wherever an order of the four can help that.
const orders = (n) => (n < 2 ? [upTo(n)] : orders(n - 1).flatMap((rest) => upTo(n).map((at) => [...rest.slice(0, at), n - 1, ...rest.slice(at)])));
const firsts = catalog.map((c) => c.items.slice(0, PLACES).map((i) => i.slug));
const shown = categories.map((c) => c.items.map((i) => i.slug));
check('the home page shows what placed sets, and placed never changes the list it is handed', same(placed(catalog.map((c) => c.items.map((i) => i.slug))), shown) && same(firsts, catalog.map((c) => c.items.slice(0, PLACES).map((i) => i.slug))), 'categories is not placed(catalog)');
check('the first category stands as he picked it', same(shown[0], firsts[0]), `${shown[0]?.join(', ')}`);
const clashes = (four, earlier) => four.filter((slug, place) => earlier.some((set) => set[place] === slug)).length;
const moved = (four, own) => four.reduce((sum, slug, place) => sum + Math.abs(own.indexOf(slug) - place), 0);
const unset = shown.map((four, at) => {
  const own = firsts[at], earlier = shown.slice(0, at);
  if (!same([...four].sort(), [...own].sort())) return `${catalog[at].id}: not its own first ${own.length}`;
  const tries = orders(own.length).map((order) => order.map((from) => own[from]));
  const least = Math.min(...tries.map((t) => clashes(t, earlier)));
  if (clashes(four, earlier) !== least) return `${catalog[at].id}: ${clashes(four, earlier)} places hold what an earlier category holds there, and an order with ${least} stands open`;
  const calm = Math.min(...tries.filter((t) => clashes(t, earlier) === least).map((t) => moved(t, own)));
  return moved(four, own) === calm ? null : `${catalog[at].id}: moved by ${moved(four, own)}, and ${calm} would do`;
}).filter(Boolean);
const twice = shown.reduce((sum, four, at) => sum + clashes(four, shown.slice(0, at)), 0);
check(`each category's four are its own first four, in the order with the fewest places that hold what an earlier category holds there, and of those the one that moves his order least (as the list stands, ${twice} places hold one project under two categories)`, unset.length === 0, few(unset));
const cases = [
  ['a project two categories share is moved off its place by one', [['a', 'b', 'c', 'd'], ['a', 'x', 'y', 'z']], [['a', 'b', 'c', 'd'], ['x', 'a', 'y', 'z']]],
  ['the same four twice change every place', [['a', 'b', 'c', 'd'], ['a', 'b', 'c', 'd']], [['a', 'b', 'c', 'd'], ['b', 'a', 'd', 'c']]],
  ['what cannot be helped stands, with no throw', [['a', 'b', 'c', 'd'], ['a']], [['a', 'b', 'c', 'd'], ['a']]],
  ['a fifth project is not one of the four', [['a', 'b', 'c', 'd', 'e'], ['e', 'a']], [['a', 'b', 'c', 'd'], ['e', 'a']]],
  ['an empty list is left empty', [[]], [[]]],
];
const wrong = cases.filter(([, lists, wanted]) => { try { return !same(placed(lists), wanted); } catch { return true; } }).map(([said]) => said);
check(`placed, by hand (${cases.length} cases): a shared project is moved off its place, the same four twice change every place, what cannot be helped stands, and nothing throws`, wrong.length === 0, few(wrong));

// ---- One group of keys. A reader and a keyboard have the keys: the Rail's arrows and ticks are for the eye and
// the finger, and are kept from both.
check('the filter is one group named Categories, and each key is a button that says whether it is lit', /<div ref=\{ref\} className=\{`\$\{box\} \$\{styles\.filter\}`\} role="group" aria-label="Categories"/.test(part) && /<button\s+key=\{cat\.id\} type="button" className=\{styles\.key\} aria-pressed=\{lit === index\}/.test(part), 'the group or its keys are not written so');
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

// ---- The Index. On the home page a flat table in the bar's place, from FILTER.index.home. On the page of all his
// work a column beside the cards, from FILTER.index.work. Each is one block of the sheet, at its page's own width.
const blockAt = (wide) => new RegExp(`@media \\(min-width: ${wide}px\\) \\{\\n([\\s\\S]*?)\\n\\}`).exec(sheet)?.[1] ?? '';
const rulesOf = (block) => [...block.matchAll(/^ {2}(\S[^\n]*?)(?: \{|,)$/gm)].map((m) => m[1]);
const table = blockAt(FILTER.index.home), column = blockAt(FILTER.index.work);
const HOME = ".filter[data-page='home'] ", WORK = ".filter[data-page='work'] ";
const others = rulesOf(table).filter((rule) => !rule.startsWith(HOME));
check(`from ${FILTER.index.home} px every rule of the table is the home page's own: the page of all his work keeps the Plate there`, rulesOf(table).length > 0 && others.length === 0, rulesOf(table).length ? few(others) : 'the sheet has no such rules');
const homes = rulesOf(column).filter((rule) => !rule.startsWith(WORK));
check(`from ${FILTER.index.work} px every rule of the column is the Work page's own: the home page keeps its table`, rulesOf(column).length > 0 && homes.length === 0, rulesOf(column).length ? few(homes) : 'the sheet has no such rules');
// Outside the two blocks two rules name them: the one that hides them, and the one that stills them for a turn.
const named = [...sheet.replace(table, '').replace(column, '').matchAll(/^[^\n{}]*\.(?:num|count)\b[^\n{}]*(?: \{|,)$/gm)].map((m) => m[0].trim());
check('a key\'s number and its count show in the Index, on either page, and in no other layout', /\n\.num,\n\.count \{\n {2}display: none;\n\}/.test(sheet) && [[table, HOME], [column, WORK]].every(([block, page]) => block.includes(`${page}.num,\n  ${page}.count {\n    display: block;`)) && same(named, ['.num,', '.count {', '.filter[data-still] .num,', '.filter[data-still] .count,']), `outside the Index the sheet names them in ${few(named, 8)}`);
check('the table\'s key lays its number, its name and its count in one line, with the count at its column\'s right', table.includes(`${HOME}.key {\n    grid-template-columns: 1.75rem auto 1fr;`) && table.includes(`${HOME}.count {\n    justify-self: end;`) && !/\.row \{[^}]*grid-template-columns/.test(table), 'the sheet lays the key another way, or types the row\'s columns');
check('a hairline is ruled under every course of the table but the last, which the page marks from the rule', part.includes("const { rows, cols, runs } = coursesOf(n);") && part.includes("data-end={index >= (rows - 1) * cols ? '' : undefined}") && table.includes(`${HOME}.key:not([data-end]) {\n    border-bottom: 1px solid var(--line);`) && (sheet.match(/data-end/g) ?? []).length === 2, 'the page does not mark the last course, or the sheet rules another line');
check('the column lays one key to a line, the last one too: its row is one column and no key runs on', column.includes(`${WORK}.row {\n    grid-template-columns: minmax(0, 1fr);`) && /\.key \{[^}]*grid-column: auto;/.test(column), 'the row has more than the one column, or a key may run over more than one');
check('the column\'s key lays its number, its name and its count in one line: the name in the room the other two leave, the count at the line\'s right', /\.key \{[^}]*grid-template-columns: 2\.2rem minmax\(0, 1fr\) auto;/.test(column) && column.includes(`${WORK}.count {\n    justify-self: end;`), 'the sheet lays the column\'s key another way');
check('a hairline is ruled between one key of the column and the next, by no place in the row and no mark', column.includes(`${WORK}.key + .key {\n    border-top: 1px solid var(--line);`) && !column.includes('data-end') && (column.match(/\bborder(?:-(?:top|bottom|left|right|block|inline)[a-z-]*)?:/g) ?? []).length === 1, 'the sheet rules the column another way');
const grounded = [['table', table], ['column', column]].filter(([, block]) => !/\.row \{[^}]*background: none;/.test(block) || !/\.key \{[^}]*background: none;/.test(block) || /\b(?:translate|transform|position|z-index):/.test(block)).map(([said]) => said);
check('neither Index has a ground of its own, so the bar\'s box shows behind it, and nothing in one is moved or placed by the sheet', grounded.length === 0, `the sheet gives the ${grounded.join(' and the ')} a ground, or moves or places a thing in it`);

// ---- Room for the column, on the page of all his work (AllWork.module.css, AllWork.tsx): the bar's box is the
// page's, and so is where it stands.
const allSheet = read('src/components/AllWork.module.css'), allDoes = read('src/components/AllWork.tsx').replace(/^\s*\/\/.*$/gm, '');
const beside = [...allSheet.matchAll(new RegExp(`@media \\(min-width: ${FILTER.index.work}px\\) \\{\\n([\\s\\S]*?)\\n\\}`, 'g'))].map((m) => m[1]).filter((block) => block.includes('.page > .side {'));
const room = beside[0] ?? '';
check(`the page of all his work has a column for the Index from ${FILTER.index.work} px, in one block of its sheet: the column, the room after it and the cards beside it are as wide together as the cards alone were`, beside.length === 1 && /\.page \{\n {4}--side: [\d.]+rem;\n {4}--between: [\d.]+rem;\n {4}grid-template-columns:\n {6}minmax\(0, 1fr\) var\(--side\) var\(--between\)\n {6}minmax\(0, calc\(var\(--grid\) - var\(--side\) - var\(--between\)\)\) minmax\(0, 1fr\);\n {2}\}/.test(room), beside.length === 1 ? 'the page\'s columns are written another way' : `${beside.length} blocks stand the bar at that width`);
check('the bar stands in that column beside the count and the cards, which stand in theirs at their own height, and every other part of the page lies across all of it', room.includes('.page > * {\n    grid-column: 1 / -1;\n  }') && room.includes('.page > .side {\n    display: block;\n    grid-column: 2;\n    grid-row: span 2;\n    justify-self: stretch;\n  }') && room.includes('.side > .bar {\n    width: auto;\n    margin-top: 2.25rem;\n  }') && room.includes('.page > .count {\n    grid-column: 4;') && room.includes('.page > .cell {\n    grid-column: 4;\n    justify-self: stretch;\n    align-self: start;\n  }') && /\.grid \{\n {4}width: 100%;/.test(room), 'the bar, the count, the cards or the rest are placed another way');
check('what holds the bar is no box under that width, so the bar is the page\'s own part there, and from it a plain block as tall as the two rows, which the bar sticks within in every engine', allSheet.includes('\n.side {\n  display: contents;\n}\n') && (allSheet.match(/\.side \{/g) ?? []).length === 2 && (allDoes.match(/styles\.side/g) ?? []).length === 1 && /<div className=\{styles\.side\}>\s*<WorkFilter ref=\{bar\} page="work" box=\{styles\.bar\}[^\n]*\/>\s*<\/div>/.test(allDoes), 'the holder is a box under that width, is ruled a second time, or does not hold the bar');
check('in a room the bar stands over it as every part of the page does, at every width, and the rule that sticks it is the stronger of the two', allSheet.includes('.page[data-room] > :not(canvas),\n.page[data-room] .bar {\n  position: relative;\n  z-index: 1;\n}') && (allSheet.match(/z-index:/g) ?? []).length === 1 && room.includes('.page > .side > .bar[data-sticks] {'), 'the bar is not named with the page\'s parts, the sheet has a second level, or the rule that sticks the bar is the weaker');
check('the column sticks under the page\'s mark alone, and the page sets the mark while the head\'s top is above the window\'s: the browser tells it, and no move of the page is listened to', (allSheet.match(/position: sticky;/g) ?? []).length === 1 && room.includes('.page > .side > .bar[data-sticks] {\n    position: sticky;\n    top: calc(var(--nav) + 1.5rem);') && (allDoes.match(/data-sticks/g) ?? []).length === 1 && allDoes.includes("bar.current?.toggleAttribute('data-sticks', top < 0);") && allDoes.includes('const sees = new IntersectionObserver(([entry]) => stick(entry.boundingClientRect.top),') && allDoes.includes('sees.observe(head.current);') && allDoes.includes('<header ref={head} className={styles.head}>') && !/addEventListener\('scroll'/.test(allDoes), 'the sheet sticks the bar with no mark, or the page sets the mark another way');

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
