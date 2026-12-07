// The style sheets every page has (src/styles/every-page.ts, which says why), held to the pages of the site. A page
// fetches ahead the pages its links lead to, and a sheet only one of them asks for is then fetched on the others
// and left unused: the console says so there, that one page asks for a sheet more, and nothing on a page shows
// either. So this turns red:
//
//   when a page takes on a style sheet module the list does not name (it says the line to add, and where);
//   when the list names one that no page draws any more (every page would carry rules nothing wears);
//   when a sheet is named before the sheet of a part it is drawn over (where both have a rule for the same thing
//   the one named last holds, and that has to be the one drawn over the part);
//   when a page draws a sheet of its own that is not a module (its rules would be every page's if it were named);
//   when the layout stops asking for the list;
//   when a box whose pieces the scroll moves at a pace of their own could be what a browser holds the page to
//   (the last check below says why).
//
// The pages held are every page.tsx under src/app but two kinds, each left out for a reason this check cannot see
// change: the studies (src/app/lab), which no page of the site links to, and a project's own page
// (src/app/work/[slug]), which a card opens with a plain link, so it is not fetched ahead. If a link the router
// follows (next/link: SiteNav, SiteFoot, MetalButton, and Carried in src/components/ending.tsx) comes to lead to
// one of them, take it out of LEFT_OUT below: its sheets then have to be named too.
//
// A page is read as the bundler reads it: from its file through every import written out (import ... from,
// export ... from, import '...'), a file's imports first and then the file. What a page waits for (import(...))
// brings its sheets when it comes, and is left out, as types are.
//
//   node scripts/check-sheets.mjs
//
// Prints PASS or FAIL for each check and exits with 1 on any failure.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const LIST = 'src/styles/every-page.ts', LAYOUT = 'src/app/layout.tsx', APP = 'src/app';
const LEFT_OUT = ['src/app/lab/', 'src/app/work/[slug]/'];

let failed = 0;
const check = (name, ok, found) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `: ${found}`}`);
  if (!ok) failed += 1;
};

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const at = (file) => path.join(root, file);
const short = (file) => path.relative(root, file).split(path.sep).join('/');
const name = (sheet) => path.posix.basename(sheet);
// The line that names a sheet in the list, as it is written there.
const line = (sheet) => `import '${path.posix.relative(path.posix.dirname(LIST), sheet)}';`;

// What a file asks for, comments left out: the address, whether names are taken from it, whether it is waited for.
const ASKS = /(?:^|\n)[ \t]*(?:import|export)\s+(type\s)?(?:([^'";]*?)\sfrom\s+)?['"]([^'"]+)['"]|\bimport\(\s*['"]([^'"]+)['"]\s*\)/g;
const read = new Map();
const asks = (file) => {
  if (!read.has(file)) {
    read.set(file, [...readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|\n)[ \t]*\/\/[^\n]*/g, '$1').matchAll(ASKS)]
      .filter(([, type, , , waits]) => !type && !waits)
      .map(([, , names, to]) => ({ to, names: Boolean(names) })));
  }
  return read.get(file);
};
const find = (from, to) => {
  if (!to.startsWith('.')) return null;
  const base = path.resolve(path.dirname(from), to);
  return [base, `${base}.ts`, `${base}.tsx`, path.join(base, 'index.ts'), path.join(base, 'index.tsx')].find((f) => existsSync(f) && statSync(f).isFile()) ?? null;
};

// The sheets a file draws with it, in the order they are met: modules, and any other sheet. Kept on the way: the
// files that take names from each module, which are the files that wear it.
const worn = new Map();
const drawn = (entry) => {
  const seen = new Set(), modules = [], others = [];
  const go = (file) => {
    if (seen.has(file)) return;
    seen.add(file);
    if (file.endsWith('.module.css')) { modules.push(short(file)); return; }
    if (file.endsWith('.css')) { others.push(short(file)); return; }
    if (!/\.tsx?$/.test(file)) return;
    for (const { to, names } of asks(file)) {
      const found = find(file, to);
      if (!found) { if (to.endsWith('.css') && !others.includes(to)) others.push(to); continue; }
      if (names && found.endsWith('.module.css')) worn.set(short(found), (worn.get(short(found)) ?? new Set()).add(file));
      go(found);
    }
  };
  go(entry);
  return { modules, others };
};

// The pages, by their addresses.
const files = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(path.join(dir, e.name)) : [path.join(dir, e.name)]));
const pages = files(at(APP)).filter((f) => path.basename(f) === 'page.tsx' && !LEFT_OUT.some((out) => short(f).startsWith(out)))
  .map((f) => ({ address: `/${short(path.dirname(f)).slice(APP.length + 1)}`, ...drawn(f) }))
  .sort((a, b) => (a.address < b.address ? -1 : 1));

// The list. And the order each file that wears a sheet draws in: for that file's own sheet, the sheets it meets
// first (its parts', which its own is drawn over) and the ones it meets after.
const named = asks(at(LIST)).map(({ to }) => short(path.resolve(path.dirname(at(LIST)), to)));
const met = new Map();
const order = (sheet) => {
  if (!met.has(sheet)) {
    const first = new Map(), after = new Map();
    for (const file of worn.get(sheet) ?? []) {
      const all = drawn(file).modules, i = all.indexOf(sheet);
      for (const s of all.slice(0, i)) first.set(s, short(file));
      for (const s of all.slice(i + 1)) after.set(s, short(file));
    }
    met.set(sheet, { first, after });
  }
  return met.get(sheet);
};
// The file that draws b before a, if one of the two is its own sheet.
const firstly = (a, b) => order(a).first.get(b) ?? order(b).after.get(a);
// Where a new line goes: straight after the last sheet that has to stand before it, or else straight before the
// first that has to stand after it. A line asked for earlier in the same run counts as written, so two new sheets
// are each given their own place.
const list = [...named], places = new Map();
const place = (sheet) => {
  if (!places.has(sheet)) {
    const before = list.filter((s) => firstly(sheet, s)), after = list.filter((s) => firstly(s, sheet));
    const i = before.length ? list.indexOf(before[before.length - 1]) + 1 : after.length ? list.indexOf(after[0]) : list.length;
    places.set(sheet, i > 0 ? `straight after the line of ${name(list[i - 1])}` : list.length ? `straight before the line of ${name(list[0])}` : 'as its first line');
    list.splice(i, 0, sheet);
  }
  return places.get(sheet);
};

check(`the layout asks for ${LIST}`, asks(at(LAYOUT)).some(({ to }) => find(at(LAYOUT), to) === at(LIST)), `${LAYOUT} has no import of it, so no page has the sheets it names: put back  import '../styles/every-page';`);

check(`the pages held are found (${pages.map((p) => p.address).join(', ')})`, pages.length > 0, `no page.tsx under ${APP}`);
for (const page of pages) {
  const missing = page.modules.filter((s) => !named.includes(s));
  check(`${page.address}: every sheet it draws is named (${page.modules.length})`, missing.length === 0,
    missing.map((s) => `${s} is not. Add this line to ${LIST}, ${place(s)}:  ${line(s)}`).join('  '));
}

const idle = named.filter((s) => !pages.some((p) => p.modules.includes(s)));
check(`each of the ${named.length} sheets named is drawn by one of those pages`, idle.length === 0,
  idle.map((s) => `${s} is drawn by none. Take this line out of ${LIST}:  ${line(s)}`).join('  '));

const early = named.flatMap((a, i) => named.slice(i + 1).filter((b) => firstly(a, b))
  .map((b) => `${name(a)} is named before ${name(b)}, and ${firstly(a, b)} draws ${name(b)} first: move the line of ${name(a)} below it`));
check('each sheet is named after the sheets of the parts it is drawn over', early.length === 0, early.join('; '));

const loose = pages.flatMap((p) => p.others.map((s) => `${p.address} draws ${s}`));
check('no page draws a sheet of its own that is not a module', loose.length === 0, `${loose.join('; ')}: make it a module and name it in ${LIST}, or ask for it in ${LAYOUT}`);

// A box whose pieces are passed at a pace of their own as the page scrolls (src/components/passing.ts; its sheet
// has a rule under the box's data-passing mark) is never what a browser holds the page to. When a page's layout
// is made again a browser keeps the page steady by holding on to a box on the screen, and one that counts where a
// box has been moved to takes such a piece's own way for a shift and scrolls the page by it. On Dec 6 Firefox did,
// with the home page's hung pieces: a Page Down just after a load went 1082 px where 948 was asked. So the box
// says  overflow-anchor: none;  which leaves it and its pieces out, and the page is held to what stands still.
const PASSING = 'src/components/passing.ts', MARK = /\.([\w-]+)\[data-passing\]/g;
const rules = (sheet) => readFileSync(at(sheet), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const boxes = named.flatMap((sheet) => [...new Set([...rules(sheet).matchAll(MARK)].map((m) => m[1]))].map((box) => ({ sheet, box })));
const let_go = ({ sheet, box }) => new RegExp(`(?:^|\\})\\s*\\.${box}\\s*\\{[^}]*\\boverflow-anchor:\\s*none\\s*;`).test(rules(sheet));
check(`${PASSING} marks the box it moves the pieces of, and a sheet has rules under the mark (${boxes.length})`,
  /\bdataset\.passing\b/.test(readFileSync(at(PASSING), 'utf8')) && boxes.length > 0,
  'the mark is written another way now, or no sheet reads it: hold the check below to the mark as it is');
const held = boxes.filter((b) => !let_go(b)).map(({ sheet, box }) => `${name(sheet)}: .${box} has pieces the scroll moves, and its own rule lacks  overflow-anchor: none;`);
check('a box whose pieces the scroll moves is never what a browser holds the page to', held.length === 0, held.join('  '));

// Under a finger a browser lays a mark of its own over what is pressed, in a colour of its own: a pale blue in
// Chrome's engine, which the palette does not have, in a square box that passes a rounded corner (seen on Dec 6 on
// the names in the Work page's bar, for about a tenth of a second after the finger left). The colour is handed
// down, so the rule for html in the shared sheet takes it off every link, button and field, and no other sheet may
// give one back. The page answers a press itself: a button goes in, a category changes, a card wakes.
const SHARED = 'src/styles/global.css', TAP = /-webkit-tap-highlight-color\s*:\s*([^;}]+)/g;
const sheetsUnder = (dir) => readdirSync(dir).flatMap((f) => {
  const p = path.join(dir, f);
  return statSync(p).isDirectory() ? sheetsUnder(p) : p.endsWith('.css') ? [p] : [];
});
const forHtml = /(?:^|\})\s*html\s*\{([^}]*)\}/.exec(rules(SHARED));
check(`${SHARED}: the rule for html takes a browser's own tap mark off`,
  Boolean(forHtml && /-webkit-tap-highlight-color:\s*transparent\s*;/.test(forHtml[1])),
  'it lacks  -webkit-tap-highlight-color: transparent;  so a finger leaves the browser\'s own colour on what it pressed');
const marks = sheetsUnder(at('src')).flatMap((f) => [...readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').matchAll(TAP)]
  .filter((m) => m[1].trim() !== 'transparent').map((m) => `${short(f)} names ${m[1].trim()}`));
check('no sheet gives a tap mark of another colour back', marks.length === 0, marks.join('; '));

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
