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
//   link within the page that it follows itself, and the router loads the whole page again when Back or Forward
//   comes to one that holds anything. The mark is the one the router as installed writes;
//   a place the entry holds is where the page goes, and where it holds none the page stays where the browser put
//   it: put back within the page, left alone at its top, and at its end only kept from being drawn up;
//   the home page keeps the category of its own bar the same way, by a few lines and a name of its own
//   (src/components/lab/kept.ts), and neither page reads the other's;
//   the page's own "Skip to content" (src/components/SiteNav.tsx) is no such link: the page takes a press on it,
//   makes the entry by history.pushState, which the router marks, hands the router the entry's own state without
//   the mark, keeps the browser from following the link as well, and leaves a press that asks for a new tab or
//   window to the browser;
//   under that link stands a net (the same file): Back or Forward onto an entry that holds nothing, which the
//   router does not answer, is answered there and nowhere else. Under the page's own address the router is told
//   the address and marks the entry, and under another page's the page is loaded again. An entry that holds
//   anything is never touched by it. It stands on three things the router as installed does, and they are read too.
//
// It opens no browser: that Back itself shows the choice, that the entry a press on that link leaves carries the
// mark, and that the net's entry is marked and the page under it the right one, are measured on a built site.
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

// An entry the router has not marked as its own (__NA): the browser makes one for a link within the page that it
// follows itself. The router loads the whole page again when Back or Forward comes to such an entry that holds
// anything, so neither page writes one, whatever is picked there and whatever it holds.
const bare = [null, undefined, {}, { other: 1 }, { __NA: false }, { [KEY]: { category: other.name, sub: null } }, { [KEPT]: { category: categories[1].name, sub: null } }];
const written = bare.filter((state) => chosenOut(state, KEY, { category: other.name, sub: null, y: 300 }) !== null || chosenOut(state, KEY, null) !== null || keptOut(state, categories[1].name) !== null || keptOut(state, null) !== null).map((state) => JSON.stringify(state) ?? 'undefined');
check('an entry the router has not marked as its own is never written, on either page', written.length === 0, few(written));
// The mark is the router's name for its own entries, and the lines above take it on trust: were the router to name
// it otherwise, both pages would keep nothing and every check above would still pass.
const routerFile = 'node_modules/next/dist/client/components/app-router.js';
check('the router as installed marks the entries it writes by that name', existsSync(path.join(root, routerFile)) && /\b__NA:\s*true\b/.test(readFileSync(path.join(root, routerFile), 'utf8')), `not found in ${routerFile}`);

// The page's own "Skip to content" was such a link. A press on it left an entry the router had not marked, and the
// router does not answer Back or Forward to one that holds nothing: after the press and a link to another page,
// Back showed that other page under this page's address. The page now takes the press and makes the entry itself
// (src/components/SiteNav.tsx). These checks read the lines that do it. They fail where the link is a plain link
// again, and where the entry would again be the browser's, or would not be marked as the router marks its own.
const navFile = 'src/components/SiteNav.tsx';
const nav = readFileSync(path.join(root, navFile), 'utf8');
const link = nav.match(/<a\s[^>]*\bhref=\{`#\$\{MAIN\}`\}[^>]*>/)?.[0] ?? '';
const taker = link.match(/\sonClick=\{(\w+)\}/)?.[1] ?? '';
const [, press = '', does = ''] = (taker && nav.match(new RegExp(`\\n  const ${taker} = \\((\\w+): MouseEvent\\) => \\{\\n([\\s\\S]*?)\\n  \\};`))) || [];
const made = does.match(/\bhistory\.pushState\(([^,)]*)/);
const stays = does.indexOf(`${press}.preventDefault()`);
const aside = does.match(/\bif \(([^\n]*)\) return;/);
check('"Skip to content" is a link to the page\'s main block, with or without the page\'s script', !!link, `no link to it in ${navFile}`);
check('the page takes a press on it', !!does, taker ? `the lines of ${taker} were not found` : 'it is a plain link, and the entry is the browser\'s');
check('the page makes the entry by history.pushState, which the router marks', !!made && !/\blocation\.(hash|href)\s*=[^=]|\blocation\.(assign|replace)\(/.test(does), made ? 'the address is also written by the browser\'s own means' : 'no entry is made that way');
check('the router is handed the entry\'s own state without the mark', !!made && /^\w+$/.test(made[1]) && new RegExp(`\\bdelete ${made[1]}\\.__NA\\b`).test(does.slice(0, made.index)), made ? `it is handed ${made[1] || 'nothing'}, with the mark still in it` : 'no entry is made');
check('the browser does not follow the link as well', !!press && stays >= 0, 'the press is not kept from the browser');
check('a press that asks for a new tab or window is left to the browser', !!aside && ['metaKey', 'ctrlKey', 'shiftKey', 'altKey'].every((key) => aside[1].includes(`${press}.${key}`)) && [stays, made?.index ?? -1].every((at) => at < 0 || at > aside.index), 'it is taken as any other');

// Under that link stands a net (the same file). The router marks the entry it wakes on and each one it makes or is
// told of, never one the browser left by itself: the entry a page was opened on, where the link was pressed before
// the page's script was awake, or one made for a name put onto the address by hand. And it does not answer Back or
// Forward to an entry that holds nothing. The bar answers there: under the page's own address it tells the router
// the address, which marks the entry, and under another page's it loads the page again. These checks read the lines
// that do it. They fail where the net is gone, where it listens more than once or is not taken off with the bar,
// where it would touch an entry that holds anything, and where it does anything other than those two things.
const nets = [...nav.matchAll(/\n  useEffect\(\(\) => \{\n([\s\S]*?)\n  \}(?:, \[([^\]]*)\])?\);/g)].filter(([, lines]) => lines.includes('\'popstate\''));
const [, net = '', once] = nets[0] ?? [];
const [, answer = '', event = '', answers = ''] = net.match(/(?:^|\n)    const (\w+) = \((\w+): PopStateEvent\) => \{\n([\s\S]*?)\n    \};/) ?? [];
const steps = answers.split('\n').map((line) => line.trim()).filter(Boolean);
const listens = (how) => [...nav.matchAll(new RegExp(`\\b${how}EventListener\\('popstate', (\\w+)\\)`, 'g'))].map(([, name]) => name);
const [on, off] = [listens('add'), listens('remove')];
const taken = net.match(/\n    return \(\) => removeEventListener\('popstate', (\w+)\);$/)?.[1];
const alone = on.length === 1 && off.length === 1 && on[0] === answer && off[0] === answer && taken === answer && !/\bonpopstate\b/.test(nav);
const heard = nets.length !== 1 ? (nets.length ? `${nets.length} nets` : `no net in ${navFile}`)
  : once === undefined || once.trim() ? 'it is added again when the bar is drawn again'
    : `added: ${on.join(', ') || 'nothing'}; taken off: ${off.join(', ') || 'nothing'}; what answers: ${answer || 'not found'}`;
check('the net listens for Back and Forward once, from when the bar wakes, and is taken off with the bar', nets.length === 1 && !!answer && once !== undefined && once.trim() === '' && alone, heard);
check('it leaves an entry that holds anything to the router', !!event && steps[0] === `if (${event}.state || history.state) return;`, steps[0] ? `it starts with: ${steps[0]}` : 'no net');
const own = steps[1]?.match(/^if \(location\.pathname === (\w+)\) history\.replaceState\(null, '', location\.href\);$/)?.[1];
check('under the page\'s own address, the one the bar woke under, it tells the router the address and hands it nothing', !!own && net.startsWith(`    const ${own} = location.pathname;\n`) && !answers.includes(`const ${own} `), !steps[1] ? 'no net' : own ? `${own} is not the address the bar woke under` : `it does: ${steps[1]}`);
check('under another page\'s address it loads the page again, and does nothing more', steps.length === 3 && steps[2] === 'else location.reload();', steps.length ? `it ends with: ${steps.slice(2).join(' ') || 'nothing'}` : 'no net');
const more = ['pushState', 'scroll', 'focus', 'location.hash', 'location.assign', 'location.replace', 'history.go', 'history.back', 'history.forward'].filter((word) => net.includes(word)).concat(/\blocation\.href\s*=[^=]/.test(net) ? ['location.href written'] : []);
check('it makes no entry of its own, and moves neither the page nor the keyboard', !!net && more.length === 0, net ? `found in it: ${few(more)}` : 'no net');
// The net stands on what the router does, and takes it on trust as the mark's name is taken above: were the router
// to answer an entry that holds nothing itself, or no longer be told of an address written by history.replaceState,
// every check above would still pass.
const routerLines = existsSync(path.join(root, routerFile)) ? readFileSync(path.join(root, routerFile), 'utf8') : '';
const trust = [
  ['does not answer Back or Forward to an entry that holds nothing', /function handlePopState\(state\) \{\s*if \(!state\) \{\s*(?:\/\/[^\n]*\s*)*return;\s*\}/],
  ['loads the page again for an entry that holds something without its mark', /if \(!state\.__NA\) \{\s*window\.location\.reload\(\);/],
  ['is told of an address written by history.replaceState', /history\.replaceState = function replaceState\(data, _unused, url\) \{[^}]*\}\s*data = copyNextJsInternalHistoryState\(data\);\s*if \(url\) \{\s*applyUrlFromHistoryPushReplace\(url\);/],
].filter(([, lines]) => !lines.test(routerLines)).map(([what]) => what);
check('the router as installed does what the net stands on', trust.length === 0, `not found in ${routerFile}: that it ${trust.join('; that it ')}`);

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
