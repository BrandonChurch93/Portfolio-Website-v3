// What a visitor chose on the page of all his work, kept for the browser's Back (src/components/chosen.ts), held
// to its rule. On Dec 5 Back from a project's page showed the first category, at the place the visitor had left in
// another, and nothing here turned red: the page kept its choice nowhere. It is now kept in the page's own entry
// in the browser's history, and what is kept and what is put back is one rule that reads no page. This holds that
// rule against the list of categories as it stands:
//
//   an entry that holds nothing puts nothing back, and is not written for the first category;
//   every category and every sub category comes back as it was kept, with where the page stood;
//   what the router keeps in the entry is handed back as it was, with the choice in it and with it taken out;
//   a name that is no longer in the list puts nothing back, and a sub category that is no longer under its
//   category gives the category whole;
//   the first category whole is kept as nothing;
//   an entry the router has not marked as its own is never written, on either page: the browser makes one for a
//   link within the page, and the router loads the whole page again when Back or Forward comes to one that holds
//   anything. The mark is the one the router as installed writes;
//   a place the entry holds is where the page goes, and where it holds none the page stays where the browser put
//   it: put back within the page, left alone at its top, and at its end only kept from being drawn up;
//   the home page keeps the category of its own bar the same way, by a few lines and a name of its own
//   (src/components/lab/kept.ts), and neither page reads the other's.
//
// It opens no browser: that Back itself shows the choice is measured on a built site.
//
//   node scripts/check-back.mjs
//
// Prints PASS or FAIL for each check and exits with 1 on any failure.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// chosen.ts, kept.ts and work.ts are TypeScript, and not every Node the site builds on runs it as it stands. So the
// repository's own TypeScript first writes them out as plain scripts, into a folder of the machine's own that is
// taken away again, and the check reads those (as scripts/check-way-on.mjs does).
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const plain = mkdtempSync(path.join(tmpdir(), 'check-back-'));
let chosenIn, chosenOut, placeOf, KEPT, keptIn, keptOut, catalog, categories;
try {
  const tsc = path.join(root, 'node_modules/typescript/lib/tsc.js');
  execFileSync(process.execPath, [tsc, '--ignoreConfig', '--module', 'commonjs', '--target', 'es2022', '--skipLibCheck', '--outDir', plain, path.join(root, 'src/components/chosen.ts'), path.join(root, 'src/components/lab/kept.ts'), path.join(root, 'src/content/work.ts')], { stdio: 'inherit' });
  writeFileSync(path.join(plain, 'package.json'), '{ "type": "commonjs" }\n');
  const load = createRequire(path.join(plain, 'check.cjs'));
  const at = (name) => [`./${name}.js`, `./components/${name}.js`, `./components/lab/${name}.js`, `./content/${name}.js`].find((file) => existsSync(path.join(plain, file)));
  ({ chosenIn, chosenOut, placeOf } = load(at('chosen')));
  ({ KEPT, keptIn, keptOut } = load(at('kept')));
  ({ catalog, categories } = load(at('work')));
} finally {
  rmSync(plain, { recursive: true, force: true });
}

let failed = 0;
const check = (name, ok, found) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `: ${found}`}`);
  if (!ok) failed += 1;
};
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const few = (list, n = 4) => `${list.slice(0, n).join('; ')}${list.length > n ? `; and ${list.length - n} more` : ''}`;

// The page's own name for its choice (src/components/AllWork.tsx), and an entry as the router writes one.
const KEY = 'site:work';
const router = () => ({ __NA: true, __PRIVATE_NEXTJS_INTERNALS_TREE: { tree: ['', { children: ['work', {}] }], renderedSearch: '' } });
const first = catalog[0];
// Every state the page can show: each category whole, and each of its sub categories.
const states = catalog.flatMap((c, category) => [null, ...(c.subs ?? [])].map((sub) => ({ category, name: c.name, sub })));
const said = (s) => `${s.name}${s.sub ? `, ${s.sub}` : ''}`;

check('the list holds a first category and at least one other', catalog.length > 1 && states.length > 1, `found ${catalog.length}`);
check('an entry that holds nothing puts nothing back', [null, undefined, 'a word', 7, {}, router()].every((state) => chosenIn(state, KEY, catalog) === null), 'something came back');
check('an entry that holds nothing is not written for the first category', [null, {}, router()].every((state) => chosenOut(state, KEY, null) === null), 'it would be written');

// Kept and put back: the same category by its place in the list, the same sub category, the same place on the page.
const astray = states.filter((s) => {
  const got = chosenIn(chosenOut(router(), KEY, { category: s.name, sub: s.sub, y: 1234.5 }), KEY, catalog);
  return s.category === 0 && !s.sub ? got !== null : !same(got, { category: s.category, sub: s.sub, y: 1234.5 });
}).map(said);
check(`every category and every sub category comes back as it was kept (${states.length} of them)`, astray.length === 0, few(astray));

// The router's own part of the entry: the same with the choice in it, and the same again with it taken out.
const mixed = states.filter((s) => {
  const before = router(), held = chosenOut(before, KEY, { category: s.name, sub: s.sub });
  const { [KEY]: choice, ...rest } = held ?? {};
  return !held || !same(before, router()) || !same(rest, router()) || !same(choice, { category: s.name, sub: s.sub }) || !same(chosenOut(held, KEY, null), router());
}).map(said);
check('what the router keeps in the entry is handed back as it was, with the choice in it and with it taken out', mixed.length === 0, few(mixed));

const other = states.find((s) => s.category > 0), under = states.find((s) => s.sub);
check('a category that is no longer in the list puts nothing back', chosenIn({ ...router(), [KEY]: { category: `${other.name} no more`, sub: null, y: 300 } }, KEY, catalog) === null, 'something came back');
check('the list holds a sub category', !!under, 'found none');
if (under) check('a sub category that is no longer under its category gives the category whole', same(chosenIn({ ...router(), [KEY]: { category: under.name, sub: `${under.sub} no more`, y: 300 } }, KEY, catalog), { category: under.category, sub: null, y: 300 }), JSON.stringify(chosenIn({ ...router(), [KEY]: { category: under.name, sub: `${under.sub} no more`, y: 300 } }, KEY, catalog)));
check('the first category whole puts nothing back, whatever place is kept with it', chosenIn({ ...router(), [KEY]: { category: first.name, sub: null, y: 900 } }, KEY, catalog) === null, 'something came back');
const odd = ['900', -1, Number.NaN, Number.POSITIVE_INFINITY, null, undefined].filter((y) => chosenIn({ ...router(), [KEY]: { category: other.name, sub: null, y } }, KEY, catalog)?.y !== null).map(String);
check('where the page stood is put back only where it is a distance down the page', odd.length === 0 && chosenIn({ ...router(), [KEY]: { category: other.name, sub: null, y: 0 } }, KEY, catalog)?.y === 0, few(odd));
check('a choice kept under another name is not this page\'s', chosenIn({ ...router(), 'site:other': { category: other.name, sub: null } }, KEY, catalog) === null, 'it came back');

// Where the page goes once the choice is in it. The numbers are a phone's: the first category's page lets the page
// go 2124 down, and the browser has clamped a deeper place to that (Firefox a little short of it).
let read = 0;
const never = () => { read += 1; return 0; };
check('a place the entry holds is where the page goes, wherever the browser has it', placeOf(900, 0, 0, never) === 900 && placeOf(0, 500, 2124, never) === 0 && placeOf(3000, 2124, 2124, never) === 3000 && read === 0, 'another place');
check('with no place held, a page at its top is left there', placeOf(null, 0, 2124, never) === null && read === 0, 'it would be moved');
check('with no place held, a page within its length goes back where it stood', placeOf(null, 500, 2124, never) === 500 && placeOf(null, 2122.5, 2124, never) === 2122.5 && read === 0, 'another place');
const ends = [[2124, 2124, 3000], [2124, 2124, 2124], [1582.6, 1583, 2100], [1582.6, 1583, 1582.6]].filter(([stood, most, now]) => placeOf(null, stood, most, () => now) !== null).map(String);
check('with no place held, a page at its end is left to the browser, and only kept from being drawn up', ends.length === 0 && placeOf(null, 2124, 2124, () => 514) === 2124, few(ends));

// The home page's bar (src/components/lab/WorkLab.tsx), which keeps its category by lines of its own
// (src/components/lab/kept.ts): each category by its place on the bar, the first as nothing, and the router's part
// of the entry as it was, with the category in it and with it taken out.
const strayed = categories.filter((c, place) => {
  const before = router(), held = keptOut(before, place ? c.name : null);
  if (!place) return held !== null || keptIn(before, categories) !== 0;
  const { [KEPT]: choice, ...rest } = held ?? {};
  return !held || keptIn(held, categories) !== place || !same(choice, { category: c.name, sub: null }) || !same(before, router()) || !same(rest, router()) || !same(keptOut(held, null), router());
}).map((c) => c.name);
check(`every category of the home page's bar comes back as it was kept (${categories.length} of them), and its first as nothing`, categories.length > 1 && strayed.length === 0, few(strayed));
const none = [null, undefined, 'a word', 7, {}, router(), { ...router(), [KEPT]: 'a word' }, { ...router(), [KEPT]: { category: 3 } }, { ...router(), [KEPT]: { category: `${categories[1].name} no more`, sub: null } }].filter((state) => keptIn(state, categories) !== 0).map((state) => JSON.stringify(state));
check('on the home page an entry that holds nothing, or a name that is no longer on the bar, puts the first category back', none.length === 0, few(none));
check('the home page and the page of all his work do not read each other\'s choice', keptIn(chosenOut(router(), KEY, { category: categories[1].name, sub: null }), categories) === 0 && chosenIn(keptOut(router(), other.name), KEY, catalog) === null, 'one read the other\'s');

// An entry the router has not marked as its own (__NA): the browser makes one for a link within the page, the
// page's own "Skip to content". The router loads the whole page again when Back or Forward comes to such an entry
// that holds anything, so neither page writes one, whatever is picked there and whatever it holds.
const bare = [null, undefined, {}, { other: 1 }, { __NA: false }, { [KEY]: { category: other.name, sub: null } }, { [KEPT]: { category: categories[1].name, sub: null } }];
const written = bare.filter((state) => chosenOut(state, KEY, { category: other.name, sub: null, y: 300 }) !== null || chosenOut(state, KEY, null) !== null || keptOut(state, categories[1].name) !== null || keptOut(state, null) !== null).map((state) => JSON.stringify(state) ?? 'undefined');
check('an entry the router has not marked as its own is never written, on either page', written.length === 0, few(written));
// The mark is the router's name for its own entries, and the lines above take it on trust: were the router to name
// it otherwise, both pages would keep nothing and every check above would still pass.
const routerFile = 'node_modules/next/dist/client/components/app-router.js';
check('the router as installed marks the entries it writes by that name', existsSync(path.join(root, routerFile)) && /\b__NA:\s*true\b/.test(readFileSync(path.join(root, routerFile), 'utf8')), `not found in ${routerFile}`);

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
