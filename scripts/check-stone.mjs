// The mark the home page's foot carries while the live pad stands (data-stone), held to its one name. The stone's
// near edge hangs over the foot's top rule, and the rule and the cursor's light on it pass behind the stone only
// while the foot carries that mark (src/components/SiteFoot.module.css, its last blocks). The mark is not drawn by
// the foot: the pad's own page part writes it on the foot by hand and takes it off again
// (src/components/lab/ContactLab.tsx). So nothing in the page turns red when the script and the stylesheet come
// to name two marks, when the mark is set and never taken off, or when the foot starts to draw one of its own:
// the rule only runs across the stone's edge again, or is cut over no stone. This turns red then:
//
//   ContactLab.tsx finds the home page's foot and marks it in one effect, which is run again when the pad comes
//   and when it goes, and marks nothing while the pad is not live or on the page Contact has to itself;
//   the same effect takes the mark off, when the pad goes and when the page does;
//   it is a layout effect, so the foot's mark and the board's own (data-live) change in one frame;
//   nothing else under src writes that mark, and the foot does not draw it itself;
//   the stylesheet cuts the rule and the light by that name, on the home page's foot and on no other;
//   the light's cut is on the part the light stands in, which the foot lays on the home page alone, and no rule
//   cuts the light itself: the lamp's place is written on the light at every move of the lamp, and a cut on the
//   light was worked out again at each write;
//   the cut holds from the width the board is laid out at and no narrower: under it the pad is live too, and
//   stands nowhere near the rule;
//   the same cut stands for the pad's picture in a browser with no WebGL, by the mark such a page carries;
//   the foot's stylesheet asks nothing of the page with :has(): read that way from the pad's board, the mark
//   cost the page more style work at every move of the lamp;
//   the cut is as long as the stone is wide on the rule, in the board's own unit: since Dec 6 the foot is the one
//   every page has and is no longer sized on the board, so the board's sum for its unit is written out in the
//   cut, once for each screen the board is sized for (src/components/lab/ContactLab.module.css). A sum changed
//   there and not here would leave the cut beside the stone.
//
// It opens no browser: that the rule ends at the stone's rim where the stone is drawn, and is whole where it is
// not, is measured on a built site.
//
// His name in the foot is held here too, in one thing (src/components/FootName.tsx). How far the cursor's light
// reaches the letters is counted in the root's type size, and that grows with the window. Read once, when the page
// was opened, it was the size of a window that had since been made wider: the light was first written with its
// pool already on the letters, and they lit all at once. This turns red when that size is read anywhere but where
// the name's own type size is, which is when the name's box has changed: once for the page's whole life again, or
// at every move of the lamp.
//
// The stretch the page runs on under the foot is held here too, in one thing
// (src/components/lab/WholeLab.module.css). It is counted in the root's type size, and a reader's own type size
// makes that larger. The foot grows less, and a stretch longer than the foot makes the page run on under the
// foot's last line. This turns red when a stretch laid for a screen's width is not held to its length at 16 px
// type, or when the root's size written there for that (--at-16) and the root's own sum
// (src/styles/tokens.css) come apart.
//
// The links of the foot are held here too, in one thing (src/components/SiteFoot.tsx and its stylesheet).
// Since Dec 7 a thin line runs under a link's words while the pointer or the keyboard is on it, and its arrow
// takes the light and leans a pixel the way it points. This turns red when a link's words have no box of their
// own, when an arrow is not told its way, when a step is not the way its arrow points or is longer than 2 px
// (the first motion's 3 to 5 px was too far), when the pointer's rules stand outside the block for a device that
// can point (after a finger's press the line and the arrow would stay), when the keyboard gets no such rules, or
// when a visitor who has asked for less motion is not given the line at once and every arrow at its place.
//
//   node scripts/check-stone.mjs
//
// Prints PASS or FAIL for each check and exits with 1 on any failure.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LAB = 'src/components/lab/ContactLab.tsx', FOOT = 'src/components/SiteFoot.tsx', SHEET = 'src/components/SiteFoot.module.css';
const BOARD = 'src/contact/board.ts', DEVICE = 'src/world/device.ts', BOARD_SHEET = 'src/components/lab/ContactLab.module.css';
const read = (file) => readFileSync(path.join(root, file), 'utf8');

let failed = 0;
const check = (name, ok, found) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `: ${found}`}`);
  if (!ok) failed += 1;
};
const few = (list, n = 4) => `${list.slice(0, n).join('; ')}${list.length > n ? `; and ${list.length - n} more` : ''}`;

// His name's script as its lines, without its comments. The lamp calls it at every move, and it measures the
// name's box there: the one block that opens when that box has changed is where a type size may be read.
const NAME = 'src/components/FootName.tsx';
const lines = read(NAME).split('\n').map((line) => line.replace(/(^|\s)\/\/.*$/, '').trim());
const called = lines.findIndex((line) => /\blamp\.subscribe\(/.test(line));
const opens = lines.findIndex((line, at) => at > called && /^if \(r\.width !== w \|\| r\.height !== h\) \{$/.test(line));
const closes = lines.findIndex((line, at) => at > opens && line === '}');
const asked = lines.flatMap((line, at) => (/\bgetComputedStyle\(/.test(line) ? [at] : []));
const outside = asked.filter((at) => at < opens || at > closes);
const [size] = lines.flatMap((line) => line.match(/^(\w+) = parseFloat\(getComputedStyle\(document\.documentElement\)\.fontSize\)/)?.[1] ?? []);
const reach = size ? ['x', 'y'].every((way) => lines.some((line) => line.includes(`(POOL.${way} * ${size})`))) : false;
check('his name\'s light reaches as far as the root\'s type size of the moment: it is read where the name\'s own is, when the name\'s box has changed, and nowhere else',
  called >= 0 && opens > called && closes > opens && outside.length === 0 && asked.length === 2 && !!size && reach,
  called < 0 || opens < 0 ? `${NAME} has no block that opens when the name's box has changed, inside what the lamp calls`
    : outside.length ? `a type size is read outside that block, at line ${few(outside.map((at) => at + 1))}: once for the page's whole life, or at every move of the lamp`
      : !size ? 'the root\'s type size is not read in that block, into a number of its own'
        : !reach ? `the pool's reach (POOL.x, POOL.y) is not counted in ${size}`
          : `${asked.length} type sizes are read in that block, where the name's and the root's are two`);

// The effects of ContactLab.tsx as they are written: which kind, their lines, and what each is run again on. The
// one that marks the foot is the one that asks the page for the home page's foot.
const lab = read(LAB);
const effects = [...lab.matchAll(/\n  (use(?:Layout)?Effect)\(\(\) => \{\n([\s\S]*?)\n  \}, \[([^\]]*)\]\);/g)]
  .map(([all, kind, lines, on]) => ({ all, kind, steps: lines.split('\n').map((line) => line.trim()).filter(Boolean), on: on.split(',').map((word) => word.trim()).filter(Boolean) }));
const HOME = /^const (\w+) = document\.querySelector(?:<\w+>)?\((?:'footer\[data-here="home"\]'|"footer\[data-here='home'\]")\);$/;
const marking = effects.filter((e) => e.steps.some((step) => HOME.test(step)));
const [marks] = marking, steps = marks?.steps ?? [];
const foot = steps.map((step) => step.match(HOME)?.[1]).find(Boolean);
const set = foot ? steps.map((step) => step.match(new RegExp(`^${foot}\\.dataset\\.(\\w+) = '';$`))?.[1]).filter(Boolean) : [];
const name = set[0] ?? '';
// As the browser writes it on the element: dataset.stone is data-stone.
const mark = name ? `data-${name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}` : '';
const live = lab.match(/\n  const \[(\w+), \w+\] = useState\(false\);[\s\S]*?\bdata-live=\{\1 \|\| undefined\}/)?.[1];

check('ContactLab.tsx finds the home page\'s foot in one effect and marks it there, by hand',
  marking.length === 1 && !!foot && set.length === 1 && steps.includes(`if (!${foot}) return;`),
  marking.length !== 1 ? `${marking.length} effects ask the page for footer[data-here="home"]` : set.length !== 1 ? `it writes ${set.length} marks on what it found` : 'it does not leave where there is no such foot');
check('the effect is run again when the pad comes and when it goes: it stands on what the board\'s own mark (data-live) is drawn from',
  !!marks && !!live && marks.on.includes(live),
  !marks ? 'no such effect' : !live ? 'what data-live is drawn from was not found' : `it is run again on: ${marks.on.join(', ') || 'nothing'}`);
const leaves = live ? steps[0]?.match(/^if \((.*)\) return;$/)?.[1].split(' || ') ?? [] : [];
check('it marks nothing while the pad is not live, and nothing on the page Contact has to itself (alone)',
  leaves.includes(`!${live}`) && leaves.includes('alone') && marks.on.includes('alone') && steps.indexOf(`${foot}.dataset.${name} = '';`) > 0,
  steps[0] ? `it starts with: ${steps[0]}` : 'no such effect');
check('the same effect takes the mark off again, when the pad goes and when the page does',
  !!name && steps[steps.length - 1] === `return () => { delete ${foot}.dataset.${name}; };`,
  steps.length ? `it ends with: ${steps[steps.length - 1]}` : 'no such effect');
check('it is a layout effect: the foot\'s mark and the board\'s own change in one frame',
  marks?.kind === 'useLayoutEffect', marks ? `it is ${marks.kind}: the foot's mark comes a frame after the board's` : 'no such effect');

// Every script under src but the lines of that one effect. The mark is one name, written and taken off in one
// place: a second hand on it would leave it on a foot with no stone over it, or take it off one that has.
const scripts = (dir) => readdirSync(path.join(root, dir)).flatMap((entry) => {
  const file = `${dir}/${entry}`;
  return statSync(path.join(root, file)).isDirectory() ? scripts(file) : /\.(ts|tsx|mjs|js)$/.test(entry) ? [file] : [];
});
const written = name ? new RegExp(`\\bdataset\\.${name}\\b|\\bdataset\\[['"]${name}['"]\\]|['"\`]${mark}['"\`]|\\b${mark}=`) : null;
const others = written ? scripts('src').filter((file) => written.test(file === LAB ? lab.replace(marks.all, '') : read(file))) : [];
check('nothing else under src writes that mark, and the foot does not draw it itself',
  !!written && others.length === 0, written ? `also written in: ${few(others)}` : 'no mark was found');

// A stylesheet without its comments, as its blocks: a block for a width holds rules, and a rule holds what it
// names and what it sets. The cuts are the rules that name the mark, one for each screen the board is sized for.
// The light is cut by the part it stands in (.cut), which SiteFoot.tsx lays round it on the home page.
const bare = (file) => read(file).replace(/\/\*[\s\S]*?\*\//g, '');
const blocks = (text) => {
  const found = [];
  for (let at = 0, open = text.indexOf('{'); open >= 0; open = text.indexOf('{', at)) {
    let end = open + 1;
    for (let deep = 1; end < text.length && deep > 0; end += 1) deep += text[end] === '{' ? 1 : text[end] === '}' ? -1 : 0;
    found.push({ head: text.slice(at, open).trim().replace(/\s+/g, ' '), body: text.slice(open + 1, end - 1) });
    at = end;
  }
  return found;
};
const rulesOf = (text) => blocks(text).flatMap((b) => (b.head.startsWith('@') ? blocks(b.body).map((r) => ({ ...r, within: b.head })) : [{ ...b, within: '' }]))
  .map((r) => ({ ...r, names: r.head.split(',').map((n) => n.trim()) }));
// Resolve only the shared large viewport length, on both sides of the comparison. A raw
// viewport length on just one side would change the alignment as the browser bar moves.
const resolveHeight = (css) => css.replaceAll('var(--page-max)', '100vh');
const sheet = resolveHeight(bare(SHEET));
const cuts = mark ? rulesOf(sheet).filter((r) => r.head.includes(`[${mark}]`)) : [];
const HERE = '.foot[data-here=\'home\']';
const byMark = [`${HERE}[${mark}]::before`, `${HERE}[${mark}] .cut`], byPicture = [`html[data-plain] main + ${HERE}::before`, `html[data-plain] main + ${HERE} .cut`];
const some = (list) => list.length > 0 && list.every(Boolean);
check('the stylesheet cuts the rule and the cursor\'s light on it by the same mark, on the home page\'s foot and on no other',
  some(cuts.map((r) => /(^|;)\s*clip-path:/.test(r.body) && byMark.every((n) => r.names.includes(n)) && r.names.every((n) => n.includes(HERE)))),
  !mark ? 'no mark was found' : !cuts.length ? `no rule of ${SHEET} names [${mark}]` : `the rules name: ${few(cuts.flatMap((r) => r.names))}`);
const least = read(BOARD).match(/\bexport const BOARD = \{[^}]*\bleast: (\d+)\b/)?.[1];
const from = (within) => Number(within.match(/^@media \(min-width: (\d+(?:\.\d+)?)px\)/)?.[1] ?? 0);
check('the cut holds from the width the board is laid out at and no narrower',
  !!least && cuts[0]?.within === `@media (min-width: ${least}px)` && cuts.every((r) => from(r.within) >= Number(least)),
  !cuts.length ? 'no such rule' : `the cuts stand within: ${few(cuts.map((r) => r.within || 'no block for a width'))}, and the board is laid out from ${least ?? 'a width not found'} px`);
check('the same cut stands for the pad\'s picture in a browser with no WebGL, by the mark such a page carries',
  some(cuts.map((r) => byPicture.every((n) => r.names.includes(n)) && r.names.length === byMark.length + byPicture.length)) && /\btoggleAttribute\('data-plain', /.test(read(DEVICE)),
  !cuts.length ? 'no such rule' : `the rules name: ${few(cuts.flatMap((r) => r.names), 6)}`);
check('the foot\'s stylesheet asks nothing of the page with :has()', !sheet.includes(':has('), `:has( stands in ${SHEET}, outside its comments`);

// The board's unit, as ContactLab.module.css sets it on the home page's board: one sum for each screen it is sized
// for, with the two lengths it reads written into it. The stone's middle stands at pad.x of the board's w units
// (src/contact/board.ts), and its near edge meets the ground line REACH units to each side of that (the foot's
// stylesheet says where that is from). The board and the foot stand on one middle, so the cut runs between two
// places counted from the middle of the rule. One line of spaces is as good as another.
const REACH = 157;
const flat = (text) => text.replace(/\s+/g, ' ').trim();
const board = read(BOARD), wide = Number(board.match(/\bexport const BOARD = \{[^}]*\bw: (\d+)\b/)?.[1]), across = Number(board.match(/\bpad: \{ x: (\d+)\b/)?.[1]);
const sized = rulesOf(resolveHeight(bare(BOARD_SHEET))).filter((r) => r.names.includes('.page[data-embed] .board'));
const value = (r, what) => r.body.match(new RegExp(`(?:^|;)\\s*${what}:\\s*([^;]+);`))?.[1];
const given = Object.fromEntries(['--uw', '--unit-least'].map((what) => [what, sized.map((r) => value(r, what)).find(Boolean)]));
const units = sized.filter((r) => value(r, '--u')).map((r) => ({ within: r.within, unit: flat(value(r, '--u').replace(/var\((--[\w-]+)\)/g, (all, what) => given[what] ?? all)) }));
const span = (unit) => {
  const [a, b] = [wide / 2 - across + REACH, wide / 2 - across - REACH].map((n) => `calc(50% - ${n} * ${unit})`);
  return `polygon(0 -1px, ${a} -1px, ${a} 2px, ${b} 2px, ${b} -1px, 100% -1px, 100% 2px, 0 2px)`;
};
const wrong = [
  ...units.filter((u) => u.unit.includes('var(')).map((u) => `the board's unit within ${u.within} reads ${u.unit.match(/var\([^)]*\)/)[0]}, which is not known here`),
  ...units.filter((u) => cuts.filter((r) => r.within === u.within).length !== 1).map((u) => `${cuts.filter((r) => r.within === u.within).length} cuts within ${u.within}, where the board has a unit of its own`),
  ...cuts.filter((r) => !units.some((u) => u.within === r.within)).map((r) => `a cut within ${r.within}, where the board has no unit of its own`),
  ...cuts.filter((r) => /var\(/.test(r.body)).map((r) => `the cut within ${r.within} reads a property`),
  ...cuts.flatMap((r) => units.filter((u) => u.within === r.within && flat(value(r, 'clip-path') ?? '') !== span(u.unit)).map((u) => `the cut within ${r.within} is not ${wide / 2 - across + REACH} to ${wide / 2 - across - REACH} of the board's units there (${u.unit}) left of the rule's middle`)),
];
check('the cut is as long as the stone is wide on the rule, in the board\'s own unit, written out for each screen the board is sized for',
  wide > 0 && across > 0 && units.length > 0 && cuts.length === units.length && wrong.length === 0,
  !(wide > 0 && across > 0) ? `the board's width or the pad's place was not found in ${BOARD}` : !units.length ? `no unit of the home page's board was found in ${BOARD_SHEET}` : few(wrong, 3));

// The part round the light: laid by the foot on the home page alone, as long as the rule and off the page's own
// layout, and the only thing of the light's that a rule cuts.
const laid = /\{here === 'home' \? <span className=\{styles\.cut\}><FootLight \/><\/span> : <FootLight \/>\}/.test(read(FOOT));
const part = rulesOf(sheet).filter((r) => r.names.includes('.cut'));
const onLight = rulesOf(sheet).filter((r) => /(^|;)\s*clip-path:/.test(r.body) && r.names.some((n) => /\.light\b/.test(n)));
check('the light\'s cut is on the part the light stands in, which the foot lays on the home page alone, and no rule cuts the light itself',
  laid && part.length === 1 && part[0].within === '' && /(^|;)\s*position:\s*absolute;/.test(part[0].body) && onLight.length === 0,
  !laid ? `${FOOT} does not lay the part round the light on the home page alone` : onLight.length ? `a rule cuts the light itself: ${few(onLight.flatMap((r) => r.names))}` : `${SHEET} does not lay .cut out once, for every width, off the page's own layout`);

// The stretch under the foot on a screen wide enough for the board, mouse or finger. --at-16 is the root's size
// with 16 px written for each rem of tokens.css's sum, and every stretch laid for a width is held to it by a
// min(). The rules are read at any depth: the rounded stretch stands inside @supports and inside @media.
const PAGE = 'src/components/lab/WholeLab.module.css', TOKENS = 'src/styles/tokens.css';
const rootSum = flat(bare(TOKENS).match(/(?:^|[;{])\s*--root:\s*([^;]+);/)?.[1] ?? '');
const at16 = rootSum.replace(/(\d*\.?\d+)rem\b/g, (all, n) => `${Number((Number(n) * 16).toFixed(4))}px`);
const deep = (text, within = []) => blocks(text).flatMap((b) => (b.head.startsWith('@') ? deep(b.body, [...within, b.head]) : [{ ...b, within }]));
const pageRules = deep(bare(PAGE)).filter((r) => r.head === '.page');
const twins = pageRules.map((r) => value(r, '--at-16')).filter(Boolean).map(flat);
const widths = pageRules.filter((r) => r.within.some((w) => w.startsWith('@media')) && value(r, '--spill'));
const loose = widths.filter((r) => !/\bmin\([^;]*var\(--at-16\)/.test(value(r, '--spill')));
check('on a wide screen the stretch under the foot is held to its length at 16 px type, by the root\'s size written with 16 px for each rem of its own sum',
  /rem\b/.test(rootSum) && twins.length === 1 && twins[0] === at16 && widths.length > 0 && loose.length === 0,
  !/rem\b/.test(rootSum) ? `the root's sum was not found in ${TOKENS}` : twins.length !== 1 ? `${twins.length} writings of --at-16 in ${PAGE}`
    : twins[0] !== at16 ? `--at-16 is ${twins[0]}, and the root's sum at 16 px is ${at16}` : !widths.length ? `no stretch laid for a width was found in ${PAGE}`
      : `${loose.length} of ${widths.length} stretches laid for a width are not held by a min() with --at-16`);

// The links of the foot (Dec 7, a second time). While the pointer or the keyboard is on a link a line runs under
// its words, and its arrow turns pale and leans the way it points. Nothing in the page says so when it stops: the
// link only stands still again. Each arrow carries its step (--go), counted in pixels, and none is longer than
// 2 px along either way: the first motion sent each arrow 3 to 5 px, and his word of it was "they move a bit
// too far".
const footScript = read(FOOT), rules = rulesOf(sheet);
const ways = /<span className=\{styles\.arrow\} data-way=\{l\.href\.endsWith\('\.pdf'\) \? 'down' : 'out'\} aria-hidden="true">\{l\.href\.endsWith\('\.pdf'\) \? '↓' : '↗'\}<\/span>/.test(footScript)
  && /<span className=\{styles\.up\} aria-hidden="true">↑<\/span>/.test(footScript);
// Every link's words in a box of their own: the two lists' and the way back up's.
const boxed = (footScript.match(/<span className=\{styles\.word\}>\{l\.label\}<\/span>/g) ?? []).length === 2
  && /<span className=\{styles\.word\}>\{words\.top\}<\/span>/.test(footScript);
const stepOf = (name) => (rules.filter((r) => r.within === '' && r.names.length === 1 && r.names[0] === name).map((r) => value(r, '--go')).find(Boolean) ?? '').trim().split(/\s+/);
const steps3 = ['.arrow', '.arrow[data-way=\'down\']', '.up'].map(stepOf);
const [outward, downward, upward] = steps3.map((st) => st.map(parseFloat));
const points = outward.length === 2 && outward[0] > 0 && outward[1] < 0 && downward.length === 2 && downward[0] === 0 && downward[1] > 0
  && upward.length === 2 && upward[0] === 0 && upward[1] < 0;
// A step is 0 or so many pixels, and no more than 2 of them.
const short = steps3.every((st) => st.every((part) => /^-?(0|\d+(\.\d+)?px)$/.test(part) && Math.abs(parseFloat(part)) <= 2));
const POINTER = ['.out a:hover .arrow', '.top:hover .up'], KEYS = ['.out a:focus-visible .arrow', '.top:focus-visible .up'];
const LINE_POINTER = ['.group a:hover .word::after', '.top:hover .word::after'], LINE_KEYS = ['.group a:focus-visible .word::after', '.top:focus-visible .word::after'];
const alike = (a, b) => a.length === b.length && a.every((n) => b.includes(n));
const going = rules.filter((r) => /(^|;)\s*translate:(?!\s*none\b)[^;]+;/.test(r.body) && r.names.some((n) => /\.(arrow|up)\b/.test(n)));
const byPointer = going.filter((r) => r.names.some((n) => n.includes(':hover'))), byKeys = going.filter((r) => !r.names.some((n) => n.includes(':hover')));
const eased = rules.some((r) => r.within === '' && alike(r.names, ['.arrow', '.up']) && /(^|;)\s*transition:\s*translate\b/.test(r.body));
const held = rules.filter((r) => r.within === '@media (prefers-reduced-motion: reduce)' && /(^|;)\s*translate:\s*none;/.test(r.body));
const later = held.some((r) => [...POINTER, ...KEYS].every((n) => r.names.includes(n)) && going.every((moves) => rules.indexOf(r) > rules.indexOf(moves)));
// The line: nothing of it at rest, whole under the pointer and under the keyboard, and with reduced motion it
// and the arrows change at once.
const lineRest = rules.some((r) => r.within === '' && alike(r.names, ['.word::after']) && value(r, 'scale')?.trim() === '0 1' && /(^|;)\s*transition:\s*scale\b/.test(r.body));
const drawn = rules.filter((r) => r.names.some((n) => n.includes('.word::after')) && value(r, 'scale')?.trim() === '1 1');
const linePointer = drawn.filter((r) => r.names.some((n) => n.includes(':hover'))), lineKeys = drawn.filter((r) => !r.names.some((n) => n.includes(':hover')));
const lined = lineRest && linePointer.length === 1 && linePointer[0].within === '@media (hover: hover)' && alike(linePointer[0].names, LINE_POINTER)
  && lineKeys.length === 1 && lineKeys[0].within === '' && alike(lineKeys[0].names, LINE_KEYS);
const still = rules.some((r) => r.within === '@media (prefers-reduced-motion: reduce)' && alike(r.names, ['.word::after', '.arrow', '.up']) && /(^|;)\s*transition:\s*none;/.test(r.body)
  && rules.indexOf(r) > Math.max(...[...drawn, ...going].map((x) => rules.indexOf(x))));
check('under the pointer and under the keyboard a line runs under a link of the foot and its arrow leans no more than 2 px the way it points; not after a finger\'s press, and with reduced motion at once and with no lean',
  ways && boxed && points && short && eased && going.every((r) => /(^|;)\s*translate:\s*var\(--go\);/.test(r.body))
    && byPointer.length === 1 && byPointer[0].within === '@media (hover: hover)' && alike(byPointer[0].names, POINTER)
    && byKeys.length === 1 && byKeys[0].within === '' && alike(byKeys[0].names, KEYS) && later && lined && still,
  !ways ? `${FOOT} does not give each way out's arrow its way (down for the file, out for the rest) and the way back up's arrow its own class`
    : !boxed ? `${FOOT} does not set the words of every link (the ways out, the site's own, the way back up) in a box of their own (styles.word)`
      : !points ? `the steps (--go) are ${steps3.map((st) => st.join(' ')).join('; ')}: a way out is to go right and up, the file down, the way back up, up`
        : !short ? `the steps (--go) are ${steps3.map((st) => st.join(' ')).join('; ')}: each is to be counted in px and to be no longer than 2 px along either way`
          : !eased ? 'no rule moves the two kinds of arrow over a time (transition: translate)'
            : byPointer.length !== 1 || byPointer[0].within !== '@media (hover: hover)' || !alike(byPointer[0].names, POINTER) ? `under the pointer: ${few(byPointer.map((r) => `${r.names.join(', ')} within ${r.within || 'no block'}`)) || 'no rule'}, where one rule within @media (hover: hover) is to name ${POINTER.join(' and ')}`
              : byKeys.length !== 1 || byKeys[0].within !== '' || !alike(byKeys[0].names, KEYS) ? `under the keyboard: ${few(byKeys.map((r) => `${r.names.join(', ')} within ${r.within || 'no block'}`)) || 'no rule'}, where one rule outside every block is to name ${KEYS.join(' and ')}`
                : !later ? 'with reduced motion not every arrow is held at its place by a rule that stands after the ones that move it'
                  : !lineRest ? 'the line under a link\'s words (.word::after) is not hidden at rest (scale: 0 1) with a time to be drawn in (transition: scale)'
                    : !lined ? `the line is drawn whole (scale: 1 1) by: ${few(drawn.map((r) => `${r.names.join(', ')} within ${r.within || 'no block'}`)) || 'no rule'}, where one rule within @media (hover: hover) is to name ${LINE_POINTER.join(' and ')} and one outside every block ${LINE_KEYS.join(' and ')}`
                      : !still ? 'with reduced motion the line and the arrows are not given at once (transition: none on .word::after, .arrow and .up, after every rule that draws or moves them)'
                        : 'a rule moves an arrow by something other than its own step (--go)');

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
