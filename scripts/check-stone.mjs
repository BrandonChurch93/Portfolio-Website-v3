// The mark the home page's foot carries while the live pad stands (data-stone), held to its one name. The stone's
// near edge hangs over the foot's top rule, and the rule and the cursor's light on it pass behind the stone only
// while the foot carries that mark (src/components/SiteFoot.module.css, its last block). The mark is not drawn by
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
//   the cut holds from the width the board is laid out at and no narrower: under it the pad is live too, and
//   stands nowhere near the rule;
//   the same cut stands for the pad's picture in a browser with no WebGL, by the mark such a page carries;
//   the foot's stylesheet asks nothing of the page with :has(): read that way from the pad's board, the mark
//   cost the page more style work at every move of the lamp.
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
//   node scripts/check-stone.mjs
//
// Prints PASS or FAIL for each check and exits with 1 on any failure.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LAB = 'src/components/lab/ContactLab.tsx', FOOT = 'src/components/SiteFoot.tsx', SHEET = 'src/components/SiteFoot.module.css';
const BOARD = 'src/contact/board.ts', DEVICE = 'src/world/device.ts';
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

// The stylesheet without its comments, as its blocks: a block for a width holds rules, and a rule holds what it
// names and what it sets. The cut is the one rule that names the mark.
const sheet = read(SHEET).replace(/\/\*[\s\S]*?\*\//g, '');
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
const rules = blocks(sheet).flatMap((b) => (b.head.startsWith('@') ? blocks(b.body).map((r) => ({ ...r, within: b.head })) : [{ ...b, within: '' }]))
  .map((r) => ({ ...r, names: r.head.split(',').map((n) => n.trim()) }));
const cuts = mark ? rules.filter((r) => r.head.includes(`[${mark}]`)) : [];
const [cut] = cuts, names = cut?.names ?? [];
const HERE = '.foot[data-here=\'home\']';
const byMark = [`${HERE}[${mark}]::before`, `${HERE}[${mark}] .light`], byPicture = [`html[data-plain] main + ${HERE}::before`, `html[data-plain] main + ${HERE} .light`];
check('the stylesheet cuts the rule and the cursor\'s light on it by the same mark, on the home page\'s foot and on no other',
  cuts.length === 1 && /(^|;)\s*clip-path:/.test(cut.body) && byMark.every((n) => names.includes(n)) && names.every((n) => n.includes(HERE)),
  !mark ? 'no mark was found' : cuts.length !== 1 ? `${cuts.length} rules of ${SHEET} name [${mark}]` : `the rule names: ${few(names)}`);
const least = read(BOARD).match(/\bexport const BOARD = \{[^}]*\bleast: (\d+)\b/)?.[1];
check('the cut holds from the width the board is laid out at and no narrower, where the foot is one row under the pad',
  !!cut && !!least && cut.within === `@media (min-width: ${least}px)`,
  !cut ? 'no such rule' : `the rule stands ${cut.within ? `within ${cut.within}` : 'in no block for a width'}, and the board is laid out from ${least ?? 'a width not found'} px`);
check('the same cut stands for the pad\'s picture in a browser with no WebGL, by the mark such a page carries',
  !!cut && byPicture.every((n) => names.includes(n)) && names.length === byMark.length + byPicture.length && /\btoggleAttribute\('data-plain', /.test(read(DEVICE)),
  !cut ? 'no such rule' : `the rule names: ${few(names, 6)}`);
check('the foot\'s stylesheet asks nothing of the page with :has()', !sheet.includes(':has('), `:has( stands in ${SHEET}, outside its comments`);

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
