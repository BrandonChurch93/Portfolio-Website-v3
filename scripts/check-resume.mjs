// The choice between his two résumés (src/components/ResumeDoor.tsx, ResumeChoice.tsx; his ask of Dec 7), held
// to what makes it safe to carry on every page. A résumé link stays a plain link to a file that is there, so a
// press hands it with scripts off. Every résumé link carries the one address the door knows it by, so a link
// added later opens the choice too. The choice, its words and its rules are no part of any page: they are
// fetched when a visitor reaches for a résumé link. A press that asks the browser for something else stays the
// browser's. And the choice is the browser's own dialog, each kind a plain link to its file, in the site's own
// colours, answering the pointer only where a device has one, and still for a visitor who asked for less motion.
//
//   node scripts/check-resume.mjs
//
// Prints PASS or FAIL for each rule and exits with 1 on any failure.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let failed = 0;
const check = (name, ok, found) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `: ${found}`}`);
  if (!ok) failed += 1;
};
const read = (file) => readFileSync(path.join(root, file), 'utf8');
// A script without its comments, so a rule is read from what runs and not from what is said about it.
const bare = (text) => text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
const under = (dir) => readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap((e) => (
  e.isDirectory() ? under(path.join(dir, e.name)) : /\.(ts|tsx)$/.test(e.name) ? [path.join(dir, e.name)] : []));
// A file a link hands: there, and not empty.
const there = (address) => {
  const file = path.join(root, 'public', address);
  return address.startsWith('/downloads/') && existsSync(file) && statSync(file).size > 0;
};

const LINK = 'src/content/resume-link.ts', WORDS = 'src/content/resume.ts';
const DOOR = 'src/components/ResumeDoor.tsx', CHOICE = 'src/components/ResumeChoice.tsx', SHEET = 'src/components/ResumeChoice.module.css';
const scripts = under('src').map((file) => ({ file, text: bare(read(file)) }));

// 1. One address, and its file.
const address = /export const RESUME = '([^']+)';/.exec(bare(read(LINK)))?.[1];
check('every résumé link has one address, kept in src/content/resume-link.ts', !!address, 'no RESUME found there');
check('the file at that address is in public, so the link hands it with scripts off', !!address && there(address), `public${address} is missing or empty`);
const written = scripts.filter(({ file, text }) => file !== LINK && /\/downloads\/[^'"`]*\.pdf/i.test(text) && file !== WORDS).map(({ file }) => file);
check('no other file of the site writes a résumé\'s address by hand', written.length === 0, written.join(', '));
for (const file of ['src/content/hero.ts', 'src/content/contact.ts']) {
  const text = bare(read(file));
  check(`${file} takes its résumé link from that address`, /import \{ RESUME \} from '\.\/resume-link';/.test(text) && /href: RESUME\b/.test(text), 'no href: RESUME taken from ./resume-link');
}

// 2. The two kinds, and the file each hands.
const words = bare(read(WORDS));
const kinds = [...words.matchAll(/\{\s*name: '([^']+)',\s*about: '([^']+)',\s*file: (RESUME|'[^']+')\s*\}/g)].map((m) => ({ name: m[1], file: m[3] === 'RESUME' ? address : m[3].slice(1, -1) }));
check('the choice offers two kinds, each with a name, what it is for and a file', kinds.length === 2 && new Set(kinds.map((k) => k.name)).size === 2, `${kinds.length} read: ${kinds.map((k) => k.name).join(' | ')}`);
const gone = kinds.filter((k) => !k.file || !there(k.file));
check('the file of each kind is in public', kinds.length > 0 && gone.length === 0, gone.map((k) => `${k.name}: public${k.file}`).join(', '));
for (const word of ['title', 'lead', 'get', 'close']) check(`the choice has its ${word}`, new RegExp(`\\b${word}: '[^']+'`).test(words), 'not found in src/content/resume.ts');

// 3. On every page, and no part of any page.
const layout = bare(read('src/app/layout.tsx'));
check('the layout stands the door on every page', /import \{ ResumeDoor \} from '[^']*ResumeDoor';/.test(layout) && /<ResumeDoor \/>/.test(layout), 'no <ResumeDoor /> in src/app/layout.tsx');
const door = bare(read(DOOR));
check('the door fetches the choice when it is wanted', /import\('\.\/ResumeChoice'\)/.test(door), "no import('./ResumeChoice') in the door");
const carried = scripts.filter(({ text }) => /from '[^']*\/ResumeChoice'|from '[^']*ResumeChoice\.module\.css'/.test(text)).map(({ file }) => file).filter((file) => file !== CHOICE);
check('nothing else carries the choice or its rules', carried.length === 0, carried.join(', '));
const worded = scripts.filter(({ text }) => /from '[^']*content\/resume'|from '\.\/resume'/.test(text)).map(({ file }) => file).filter((file) => file !== CHOICE);
check('the choice\'s words come with the choice and with nothing else', worded.length === 0, worded.join(', '));
check('the door fetches it as the pointer or the keyboard comes onto a résumé link', ['pointerover', 'pointerdown', 'focusin'].every((e) => door.includes(`addEventListener('${e}'`)), 'pointerover, pointerdown and focusin are not all listened for');

// 4. Which presses are the door's.
check('the door knows a résumé link by that address, and not one inside the choice', /getAttribute\('href'\) === RESUME/.test(door) && /closest\('dialog'\)/.test(door), 'the test of a link has changed');
for (const [name, skip] of [['a press something else has taken', 'e.defaultPrevented'], ['a press that is not the main button', 'e.button !== 0'], ['a press with Command held', 'e.metaKey'], ['a press with Control held', 'e.ctrlKey'], ['a press with Shift held', 'e.shiftKey'], ['a press with Alt held', 'e.altKey']]) {
  check(`${name} stays the browser's`, door.includes(skip), `${skip} is not tested`);
}
check('where the choice cannot be fetched the press hands the file', /fetched\(\)\.then\(\s*\(View\)[\s\S]*?,\s*\(\) => \{[^}]*hand\(\);[^}]*\},?\s*\)/.test(door) && /a\.download = '';/.test(door), 'no hand-over on a failed fetch');
check('one choice at a time: a second press before it is up opens nothing and hands nothing', /e\.preventDefault\(\);\s*if \(busy\.current\) return;/.test(door), 'the second press is not taken');

// 5. The choice itself.
const choice = bare(read(CHOICE));
check('the choice is the browser\'s own dialog, opened over the page', /<dialog\b/.test(choice) && /\.showModal\(\)/.test(choice), 'no <dialog> opened by showModal()');
check('it is named by its title and described by its lead', /aria-labelledby=\{TITLE\}/.test(choice) && /aria-describedby=\{LEAD\}/.test(choice) && /<h2 id=\{TITLE\}/.test(choice) && /<p id=\{LEAD\}/.test(choice), 'the title or the lead is not tied to it');
check('each kind is a plain link that hands its file', /<a href=\{kind\.file\} download\b/.test(choice), 'no <a href={kind.file} download>');
const list = choice.indexOf('</ul>'), close = choice.indexOf('<button type="button"');
check('it has a Close button, after the two kinds in the page\'s order', close > -1 && list > -1 && close > list, close < 0 ? 'no button' : 'Close stands before the kinds');
const settle = Number(/const SETTLE = (\d+);/.exec(choice)?.[1]);
check('for at least 300 ms after it opens it takes no press (a double click on a résumé link)', settle >= 300 && /onClickCapture=\{early\}/.test(choice) && /soon\.current = performance\.now\(\) - since\.current < SETTLE;/.test(choice), `SETTLE ${settle}, or the early press is not taken`);
check('a press on the page behind closes it only if it began there', /behind\.current = !soon\.current && outside\(e\);/.test(choice) && /if \(behind\.current && outside\(e\)\) shut\(\);/.test(choice), 'the press behind is not tested at both ends');
check('it answers the pointer only once the pointer has moved', /d\.dataset\.stirred = '';/.test(choice), 'data-stirred is never set');
check('it holds the page behind it: the keys, the wheel and a finger\'s drag', ["'keydown'", "'wheel'", "'touchmove'"].every((e) => choice.includes(`addEventListener(${e}`)) && /passive: false/.test(choice), 'a listener is missing');

// 6. Its rules. The sheet is read rule by rule, each with the conditions it stands under.
const sheet = read(SHEET).replace(/\/\*[\s\S]*?\*\//g, '');
const rules = [];
{
  const stack = [];
  let text = '';
  for (const c of sheet) {
    if (c === '{') {
      const head = text.trim().replace(/\s+/g, ' ');
      stack.push(head);
      if (!head.startsWith('@')) rules.push({ selector: head, under: stack.filter((s) => s.startsWith('@')).join(' '), set: [] });
      text = '';
    } else if (c === '}') {
      stack.pop();
      text = '';
    } else if (c === ';') {
      const [name, ...value] = text.trim().split(':');
      const last = rules.at(-1);
      if (last && stack.at(-1) === last.selector) last.set.push({ name: name.trim(), value: value.join(':').trim().replace(/\s+/g, ' ') });
      text = '';
    } else text += c;
  }
}
check('the sheet is read: its rules are found', rules.length > 10 && rules.some((r) => r.selector === '.choice'), `${rules.length} rules`);
const hand = /#[0-9a-f]{3,8}\b|\b(rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(/i.exec(sheet);
check('every colour in it is one of the site\'s own', !hand, `${hand?.[0]} is written by hand`);
const hovers = rules.filter((r) => r.selector.includes(':hover'));
const bad = hovers.filter((r) => !r.under.includes('(hover: hover)') || !r.selector.split(',').every((s) => s.trim().startsWith('.choice[data-stirred] ')));
check('it answers the pointer only where a device has one, and only once the pointer has moved', hovers.length > 0 && bad.length === 0, bad.map((r) => `${r.selector} under "${r.under}"`).join('; ') || 'no :hover rule');
const ringed = (sel) => rules.some((r) => r.selector.split(',').some((s) => s.trim() === sel) && r.set.some((d) => d.name === 'outline' && d.value === 'var(--focus)'));
check('a kind and Close wear the site\'s ring under the keyboard', ringed('.kinds a:focus-visible') && ringed('.close:focus-visible'), 'no outline: var(--focus) on one of them');
const still = (r) => r.under.includes('(prefers-reduced-motion: no-preference)');
const moving = rules.filter((r) => !still(r) && r.set.some((d) => (d.name === 'translate' && d.value !== 'none') || ['transform', 'rotate', 'scale', 'animation'].includes(d.name) || (d.name === 'transition' && /translate|transform|opacity|all\b/.test(d.value))));
check('nothing in it moves for a visitor who asked for less motion', moving.length === 0, moving.map((r) => `${r.selector} under "${r.under}"`).join('; '));
const enters = sheet.split('@starting-style').length - 1, entry = rules.filter((r) => r.under.includes('@starting-style'));
check('it arrives only for a visitor who did not', enters === 1 && entry.length > 0 && entry.every(still), `${enters} starting styles, ${entry.filter((r) => !still(r)).length} outside no-preference`);
check('the page behind is dimmed by the panel itself, so in every browser', rules.some((r) => r.selector === '.choice' && r.set.some((d) => d.name === 'box-shadow' && d.value.includes('100vmax'))) && rules.some((r) => r.selector === '.choice::backdrop' && r.set.some((d) => d.name === 'background' && d.value === 'transparent')), 'the dimming has changed');

if (failed) {
  console.error(`\n${failed} failed.`);
  process.exit(1);
}
console.log('\nThe résumé choice holds.');
