// The site's bar (src/components/SiteNav.tsx), held to the links it has on each kind of page. A link that leads to
// the page a visitor is already on does nothing when it is pressed, since the router does not take it, and nothing
// on one page shows which links the bar holds on another. On Dec 6 he asked for the turn Work makes on the page of
// all his work to be made by Contact on the page Contact has to itself: the word that names the page a visitor is
// on turns to Home where it stands. This reads the lines that say which links the bar has, works them out for
// each of the four kinds of page the bar is drawn on, and turns red:
//
//   when the page of all his work no longer has Contact and then Home: the word (nav.home), the way home and the
//   arrow of the way back;
//   when the page Contact has to itself no longer has that same Home where Contact stands on every other page, or
//   the link after it is no longer Work with its arrow on;
//   when the home page or a project's page has anything but Contact and Work there, Work with its arrow on, or
//   back from a project's page;
//   when a link at the bar's right leads to the page it stands on;
//   when the two are no longer drawn by one line that keeps the address's ending, or that line marks a link as the
//   page a visitor is on or takes a press of its own;
//   when a link other than his name on the home page is marked as that page or carries a page up;
//   when the bar's sheet (SiteNav.module.css) has a rule for a thing marked as the page a visitor is on that
//   nothing in the bar wears.
//
// It opens no browser: what a page draws, and where a press leads, are measured on a built site.
//
//   node scripts/check-bar.mjs
//
// Prints PASS or FAIL for each check and exits with 1 on any failure.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const NAV = 'src/components/SiteNav.tsx', SHEET = 'src/components/SiteNav.module.css';
const read = (file) => readFileSync(path.join(root, file), 'utf8');

let failed = 0;
const check = (name, ok, found) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `: ${found}`}`);
  if (!ok) failed += 1;
};
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const few = (list, n = 4) => `${list.slice(0, n).join('; ')}${list.length > n ? `; and ${list.length - n} more` : ''}`;

// The bar's lines, with what is said about them left out.
const nav = read(NAV).replace(/\{\/\*[\s\S]*?\*\/\}/g, '').replace(/(^|\n)[ \t]*\/\/[^\n]*/g, '$1');
const lines = nav.split('\n');

// The line that draws the links at the bar's right: one link for each thing of a list, in the list's order. The
// list and the things it is made of are each written on a line of their own (const name = ...;).
const [, list = '', one = '', line = ''] = nav.match(/\{(\w+)\.map\(\((\w+), \w+\) => (<Link\b[^\n]*<\/Link>)\)\}/) ?? [];
const written = (name) => nav.match(new RegExp(`\\n  const ${name} = ([^\\n]*);\\n`))?.[1] ?? '';
const rule = list ? written(list) : '';
const things = [...new Set((rule.match(/\[[^\]]*\]/g) ?? []).flatMap((group) => group.slice(1, -1).split(',').map((word) => word.trim())).filter((word) => /^\w+$/.test(word)))];

// The list on a page of each kind, worked out from those lines as they are written. The words and the addresses
// stand by their names: nav.home is the word and HOME the address, whatever they come to say.
const words = nav.match(/\bimport \{[^}]*\bnav as (\w+)\b[^}]*\} from '\.\.\/content\/site-pages';/)?.[1] ?? 'nav';
const named = (from) => new Proxy({}, { get: (_, word) => `${from}.${String(word)}` });
const at = (here) => {
  try {
    const links = new Function('here', 'HOME', 'ALL_WORK', 'CONTACT_PAGE', words, 'foot', `${things.map((name) => `const ${name} = ${written(name)};`).join(' ')} return ${rule};`)(here, 'HOME', 'ALL_WORK', 'CONTACT_PAGE', named('nav'), named('foot'));
    return Array.isArray(links) ? links.map((l) => ({ href: l.href, label: l.label, way: l.way })) : null;
  } catch {
    return null;
  }
};
const said = (links) => (links ? links.map((l) => `${l.label} to ${l.href}${l.way ? `, ${l.way}` : ''}`).join(', then ') || 'no link' : 'not read');

// The rule. The four kinds of page the bar is drawn on, each with its own address where it has the one.
const CONTACT = { href: 'CONTACT_PAGE', label: 'foot.contact', way: '' }, HOME = { href: 'HOME', label: 'nav.home', way: 'back' };
const WORK = (way) => ({ href: 'ALL_WORK', label: 'nav.work', way });
const OWN = { home: 'HOME', work: 'ALL_WORK', project: null, contact: 'CONTACT_PAGE' };
const kinds = Object.keys(OWN);

check('the bar says in one place which two links stand at its right on each kind of page', !!rule && kinds.every((here) => at(here)?.length === 2), rule ? few(kinds.map((here) => `${here}: ${said(at(here))}`)) : `the list the links are drawn from was not found in ${NAV}`);
check('on the page of all his work they are Contact and then Home: the word nav.home, the way home, the arrow of the way back', same(at('work'), [CONTACT, HOME]), said(at('work')));
check('on the page Contact has to itself that same Home stands where Contact stands on every other page, and the link after it is Work with its arrow on',
  same(at('contact'), [HOME, WORK('on')]) && things.filter((name) => /\.home\b/.test(written(name))).length === 1,
  same(at('contact'), [HOME, WORK('on')]) ? 'Home is written more than once' : said(at('contact')));
check('on the home page and on a project\'s page they are Contact and then Work, with its arrow on, or back from a project\'s page', same(at('home'), [CONTACT, WORK('on')]) && same(at('project'), [CONTACT, WORK('back')]), `home: ${said(at('home'))}; project: ${said(at('project'))}`);
const own = kinds.filter((here) => OWN[here] && (at(here) ?? []).some((l) => l.href === OWN[here]));
check('no link at the bar\'s right leads to the page it stands on', !!rule && own.length === 0, rule ? few(own.map((here) => `${here}: ${said(at(here))}`)) : 'not read');

// The line that draws them: the address with its ending kept, the arrow of the way back before the word and of the
// way on after it, and nothing that marks a link as the page a visitor is on or takes its press.
const arrow = line.match(new RegExp(`>\\{${one}\\.way === 'back' && (\\w+)\\(${one}\\.way\\)\\}\\{${one}\\.label\\}\\{${one}\\.way === 'on' && \\1\\(${one}\\.way\\)\\}</Link>$`))?.[1];
const points = !!arrow && new RegExp(`\\n  const ${arrow} = \\((\\w+)(?:: string)?\\) => <span className=\\{styles\\.arrow\\} aria-hidden="true">\\{\\1 === 'back' \\? '\\\\u2190' : '\\\\u2192'\\}</span>;\\n`).test(nav);
const wrong = !line ? ['the line was not found'] : [
  [line.includes(` href={keep(${one}.href)}`), 'the address is not handed to keep()'],
  [line.includes(` data-way={${one}.way || undefined}`), 'the way is not written on the link'],
  [points, 'the arrow of the way back is not before the word, or of the way on not after it'],
  [!/\baria-current\b/.test(line), 'it marks a link as the page a visitor is on'],
  [!/\bon[A-Z]\w*=/.test(line), 'it takes a press of its own'],
].filter(([ok]) => !ok).map(([, what]) => what);
check('the two are drawn by one line: it keeps the address\'s ending, puts the arrow of the way back before the word and of the way on after it, marks no link as the page a visitor is on and takes no press of its own', wrong.length === 0, few(wrong));

// His name is the bar's other link: it leads home, with the address's ending kept, and on the home page it is the
// one link the bar has to the page it stands on. It is marked as that page there, and its press carries the page
// up there. No other link is, and none does.
const linked = lines.filter((l) => /<Link\b/.test(l));
const name = linked.filter((l) => l.includes(' className={styles.name}'));
const count = (word) => lines.filter((l) => word.test(l)).length;
const amiss = [
  [linked.length === 2 && name.length === 1, `${linked.length} lines draw a link, ${name.length} of them his name`],
  [name[0]?.includes('<Link href={keep(HOME)} '), 'his name does not lead home with the address\'s ending kept'],
  [name[0]?.includes(' aria-current={here === \'home\' ? \'page\' : undefined}') && count(/\baria-current\b/) === 1, `his name is not marked on the home page alone, or another thing is marked (${count(/\baria-current\b/)} marked)`],
  [name[0]?.includes(' onClick={up(here === \'home\')}') && count(/\bonClick=\{up\(/) === 1, `his name's press does not carry the home page alone up, or another press carries a page up (${count(/\bonClick=\{up\(/)} do)`],
].filter(([ok]) => !ok).map(([, what]) => what);
check('his name leads home with the address\'s ending kept, and on the home page it is the bar\'s one link to the page it stands on: it alone is marked as that page, and its press alone carries a page up', amiss.length === 0, few(amiss));

// The sheet. A rule for a thing marked as the page a visitor is on (aria-current) has to have a wearer: a thing of
// the bar that is given the rule's classes and that mark. Until Dec 6 Contact wore one on its own page. It is not in
// the bar there any more, and the rule left the sheet with it: this is where it turns red if it comes back alone.
const sheet = read(SHEET).replace(/\/\*[\s\S]*?\*\//g, '');
const marked = [...sheet.matchAll(/([^\s,{}>+~]*)\[aria-current\b[^\]]*\][^\s,{>+~]*/g)].map(([all, before]) => ({ all, classes: [...before.matchAll(/\.([\w-]+)/g)].map(([, cls]) => cls) }));
const bare = marked.filter(({ classes }) => !lines.some((l) => /\baria-current=/.test(l) && classes.every((cls) => new RegExp(`\\bstyles\\.${cls}\\b`).test(l)))).map(({ all }) => all);
check('the bar\'s sheet has no rule for a thing marked as the page a visitor is on that nothing in the bar wears', bare.length === 0, `${few(bare)} in ${SHEET}`);

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
