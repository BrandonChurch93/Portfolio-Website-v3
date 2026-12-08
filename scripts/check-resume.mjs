// The choice between his two résumés (src/components/ResumeDoor.tsx, ResumeChoice.tsx; his ask of Dec 7), held
// to what makes it safe to carry on every page. A résumé link stays a plain link to a file that is there, so a
// press hands it with scripts off. Every résumé link carries the one address the door knows it by, so a link
// added later opens the choice too. The choice, its words and its rules are no part of any page: they are
// fetched when a visitor reaches for a résumé link. A press that asks the browser for something else stays the
// browser's. And the choice is the browser's own dialog, each kind a plain link to its file, in the site's own
// colours, answering the pointer only where a device has one, and still for a visitor who asked for less motion.
// Each kind is a plate that prints how large its file is and shows the file's first page in miniature: the size
// is the file's own, and the picture is there, small, fetched with the choice and nowhere white or near it.
//
//   node scripts/check-resume.mjs
//
// Prints PASS or FAIL for each rule and exits with 1 on any failure.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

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

// 2. The two kinds, the file each hands, and how large its plate says the file is.
const words = bare(read(WORDS));
const kinds = [...words.matchAll(/\{\s*name: '([^']+)',\s*about: '([^']+)',\s*file: (RESUME|'[^']+'),\s*bytes: (\d+)\s*\}/g)].map((m) => ({ name: m[1], file: m[3] === 'RESUME' ? address : m[3].slice(1, -1), bytes: Number(m[4]) }));
check('the choice offers two kinds, each with a name, what it is for, a file and the file\'s size', kinds.length === 2 && new Set(kinds.map((k) => k.name)).size === 2, `${kinds.length} read: ${kinds.map((k) => k.name).join(' | ')}`);
const gone = kinds.filter((k) => !k.file || !there(k.file));
check('the file of each kind is in public', kinds.length > 0 && gone.length === 0, gone.map((k) => `${k.name}: public${k.file}`).join(', '));
const held = kinds.filter((k) => k.file && there(k.file)).map((k) => ({ ...k, real: statSync(path.join(root, 'public', k.file)).size }));
const off = held.filter((k) => k.real !== k.bytes);
check('the size a plate prints is its file\'s own', held.length === 2 && off.length === 0, off.map((k) => `${k.name}: ${k.bytes} written, public${k.file} has ${k.real}`).join(', ') || 'a file is missing');
for (const word of ['kicker', 'title', 'lead', 'get', 'close', 'label', 'type']) check(`the choice has its ${word}`, new RegExp(`\\b${word}: '[^']+'`).test(words), 'not found in src/content/resume.ts');

// 2b. The picture of each file's first page, which the window of its plate shows (scripts/resume-page.mjs makes
// it). It is a sign of a document: small, and laid on the site's metals, so no pixel of it is lighter than the
// light copper.
const PAGES = 'public/media/resume', SMALL = 16000;
const picture = (file) => `${PAGES}/${path.basename(file, '.pdf')}.webp`;
check('a plate takes the picture of its file\'s first page by the file\'s own name', /pageOf = \(file: string\): string => file\.replace\(\/\^\\\/downloads\\\/\(\.\+\)\\\.pdf\$\/, '\/media\/resume\/\$1\.webp'\);/.test(words), 'pageOf has changed in src/content/resume.ts');
const pictures = [...new Set(kinds.filter((k) => k.file).map((k) => picture(k.file)))];
const missing = pictures.filter((f) => !existsSync(path.join(root, f)) || statSync(path.join(root, f)).size === 0);
const heavy = pictures.filter((f) => !missing.includes(f) && statSync(path.join(root, f)).size > SMALL);
check('each kind has the picture of its file\'s first page', pictures.length > 0 && missing.length === 0, missing.join(', ') || 'no kind was read');
check(`a picture is small: ${SMALL} bytes at most`, pictures.length > 0 && missing.length === 0 && heavy.length === 0, heavy.map((f) => `${f}: ${statSync(path.join(root, f)).size}`).join(', ') || 'a picture is missing');
const bright = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
const copper = /'copper-light': '#([0-9a-f]{6})'/.exec(read('src/config/palette.ts'))?.[1];
const limit = copper ? bright([0, 2, 4].map((i) => parseInt(copper.slice(i, i + 2), 16))) : 0;
const lit = [];
for (const f of pictures.filter((f) => !missing.includes(f))) {
  const { data, info } = await sharp(path.join(root, f)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  let most = [0, 0, 0];
  for (let i = 0; i < data.length; i += info.channels) if (bright([data[i], data[i + 1], data[i + 2]]) > bright(most)) most = [data[i], data[i + 1], data[i + 2]];
  if (bright(most) > limit) lit.push(`${f}: a pixel of ${most.join(', ')}`);
}
check('no picture has a pixel lighter than the site\'s light copper: none is white or near it', limit > 0 && pictures.length > 0 && missing.length === 0 && lit.length === 0, lit.join('; ') || 'a picture is missing, or copper-light is not in the palette');

// 3. On every page, and no part of any page.
const layout = bare(read('src/app/layout.tsx'));
check('the layout stands the door on every page', /import \{ ResumeDoor \} from '[^']*ResumeDoor';/.test(layout) && /<ResumeDoor \/>/.test(layout), 'no <ResumeDoor /> in src/app/layout.tsx');
const door = bare(read(DOOR));
check('the door fetches the choice when it is wanted', /import\('\.\/ResumeChoice'\)/.test(door), "no import('./ResumeChoice') in the door");
const carried = scripts.filter(({ text }) => /from '[^']*\/ResumeChoice'|from '[^']*ResumeChoice\.module\.css'/.test(text)).map(({ file }) => file).filter((file) => file !== CHOICE);
check('nothing else carries the choice or its rules', carried.length === 0, carried.join(', '));
const worded = scripts.filter(({ text }) => /from '[^']*content\/resume'|from '\.\/resume'/.test(text)).map(({ file }) => file).filter((file) => file !== CHOICE);
check('the choice\'s words come with the choice and with nothing else', worded.length === 0, worded.join(', '));
// A module the choice takes that the pages do not already carry whole is cut out of their scripts into one of
// its own, which every page then fetches (react-dom, taken here once, added a script to every page's first load).
const TAKES = ['react', '../content/resume', '../lamp/lamp', './ResumeDoor', './ResumeChoice.module.css'];
const taken = [...bare(read(CHOICE)).matchAll(/^import [^;]*? from '([^']+)';|^import '([^']+)';|import\('([^']+)'\)/gm)].map((m) => m[1] ?? m[2] ?? m[3]);
const fresh = taken.filter((from) => !TAKES.includes(from));
check('the choice takes no module that would change a page\'s first load: only react, its words, the lamp, its sheet and the door\'s types', taken.length >= 4 && fresh.length === 0, fresh.join(', ') || `${taken.length} imports read`);
const pictured = scripts.filter(({ file, text }) => file !== WORDS && /media\/resume/.test(text)).map(({ file }) => file);
check('the choice\'s pictures come with the choice and with nothing else', pictured.length === 0, pictured.join(', '));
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
check('the page in a plate\'s window is only drawn: it says nothing to a reader', /<span className=\{styles\.window\} aria-hidden="true">\s*<span[^>]*>\s*<img src=\{pageOf\(kind\.file\)\} alt=""/.test(choice), 'the window is not hidden from a reader, or its picture has words');
const list = choice.indexOf('</ul>'), close = choice.indexOf('<button type="button"');
check('it has a Close button, after the two kinds in the page\'s order', close > -1 && list > -1 && close > list, close < 0 ? 'no button' : 'Close stands before the kinds');
const settle = Number(/const SETTLE = (\d+);/.exec(choice)?.[1]);
check('for at least 300 ms after it opens it takes no press (a double click on a résumé link)', settle >= 300 && /onClickCapture=\{early\}/.test(choice) && /soon\.current = performance\.now\(\) - since\.current < SETTLE;/.test(choice), `SETTLE ${settle}, or the early press is not taken`);
check('a press on the page behind closes it only if it began there', /behind\.current = !soon\.current && outside\(e\);/.test(choice) && /if \(behind\.current && outside\(e\)\) shut\(\);/.test(choice), 'the press behind is not tested at both ends');
check('it answers the pointer only once the pointer has moved', /d\.dataset\.stirred = '';/.test(choice), 'data-stirred is never set');
const leave = Number(/const LEAVE = (\d+)[,;]/.exec(choice)?.[1]);
check('closed, it is taken out of the page when it has gone, or half a second later at most on a machine that draws slowly', leave >= 160 && leave <= 500 && /\.then\(gone\);\s*window\.setTimeout\(gone, LEAVE\);/.test(choice), `LEAVE ${leave}, or its leaving is waited for without an end`);
const slow = Number(/\bSLOW = (\d+);/.exec(choice)?.[1]);
check('on a page too slow to draw for a leaving to be seen, it is taken out with the next frame, as it was before it had one', slow >= 50 && slow <= 250 && /requestAnimationFrame\(\(\) => \{ if \(performance\.now\(\) - at > SLOW\) gone\(\); \}\);/.test(choice) && /left\.current = true;\s*d\.dispatchEvent\(new Event\('close'\)\);/.test(choice) && /if \(left\.current\) \{\s*onClose\(\);/.test(choice), `SLOW ${slow}, or the next frame is not asked, or it is not taken out in the same step`);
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
const lamps = rules.filter((r) => r.set.some((d) => /var\(--at-[xy]\b/.test(d.value)));
const loose = lamps.filter((r) => !r.under.includes('(hover: hover) and (pointer: fine)') || !r.selector.split(',').every((sel) => sel.trim().startsWith('.choice[data-stirred] ')));
check('the pointer\'s light stands only where a mouse leads the page, and only once the pointer has moved', lamps.length > 0 && loose.length === 0, loose.map((r) => `${r.selector} under "${r.under}"`).join('; ') || 'no rule reads --at-x or --at-y');
check('the light beside the panel\'s rim lies over the panel and takes no press', rules.some((r) => r.selector.split(',').some((sel) => sel.trim() === '.spill') && r.set.some((d) => d.name === 'pointer-events' && d.value === 'none')), 'no pointer-events: none on .spill');
// The pointer's light costs a move. Where the lamp is, is read only by the place of a light (its translate, or
// its top and left for a visitor who asked for less motion): no background, and so no pool of light, is drawn
// again as the pointer moves. And a light lies in a strip that cuts it, so a move of it draws no more than that.
const places = lamps.flatMap((r) => r.set.filter((d) => /var\(--at-[xy]\b/.test(d.value)).map((d) => ({ rule: r, name: d.name })));
const drawn = places.filter(({ rule, name }) => !(name === 'translate' && still(rule)) && !((name === 'top' || name === 'left') && rule.under.includes('(prefers-reduced-motion: reduce)')));
check('the pointer\'s light is moved and never drawn again: where the lamp is, is read by a light\'s place alone', places.length > 0 && places.some(({ name }) => name === 'translate') && drawn.length === 0, drawn.map(({ rule, name }) => `${name} in ${rule.selector} under "${rule.under}"`).join('; ') || 'no translate reads --at-x or --at-y');
const has = (sel, name, test) => rules.some((r) => r.selector.split(',').some((part) => part.trim() === sel) && r.set.some((d) => d.name === name && test(d.value)));
check('a light lies in a strip of its rim that cuts it, so a move of it draws that strip again and no more', has('.side', 'overflow', (v) => v === 'hidden') && has('.side', 'position', (v) => v === 'absolute') && /className=\{`\$\{styles\.side\} \$\{side\}`\}><i \/><\/span>/.test(choice), 'no .side that is cut, or a strip without its light');
const cast = rules.filter((r) => r.set.some((d) => d.name === 'box-shadow' || (d.name === 'filter' && d.value !== 'none'))).map((r) => r.selector).filter((sel) => sel !== '.close::after');
check('nothing in it but Close, which is small, casts a shadow or is drawn through a filter: one engine draws each dear', cast.length === 0, cast.join('; '));
// Where a plate does not turn it stands in no depth. With a depth round its plates, one engine took seconds to
// scroll the choice by the wheel in a window too short for it.
const flatPlate = rules.some((r) => r.under.startsWith('@supports (-moz-appearance: none)') && r.selector.split(',').some((part) => part.trim() === '.kinds a') && r.set.some((d) => d.name === 'transform' && d.value === 'none'));
const noDepth = rules.some((r) => r.under === '@supports (-moz-appearance: none)' && r.selector === '.kinds li' && r.set.some((d) => d.name === 'perspective' && d.value === 'none'));
check('where a plate does not turn it stands in no depth, so the wheel scrolls the choice at once in a window too short for it', flatPlate && noDepth, 'a plate that does not turn still stands in a depth');
// A turn and a size said in one rule are folded by the build into a single transform, and the second is lost.
const folded = rules.filter((r) => r.set.some((d) => d.name === 'transform') && r.set.some((d) => ['scale', 'translate', 'rotate'].includes(d.name))).map((r) => r.selector);
check('no rule says a transform and a size, a move or a turn beside it: the build folds the two into one and loses the second', folded.length === 0, folded.join('; '));
const again = rules.filter((r) => r.set.some((d) => /repeating-[a-z]+-gradient\(/.test(d.value)));
check('its fine lines are small tiles laid again and again: no gradient of its sheet says itself again, which one engine draws flat', again.length === 0, again.map((r) => r.selector).join('; '));
const open = rules.filter((r) => r.selector === '.choice[open]').flatMap((r) => r.set.map((d) => d.name)).filter((name) => !['display', 'animation', 'opacity'].includes(name));
check('as it closes nothing of it is laid out again: open, it is only said to be shown', rules.some((r) => r.selector === '.choice[open]') && open.length === 0, `.choice[open] also sets ${open.join(', ')}`);
// The dimming is the choice's own and not the browser's sheet, which reads none of the site's colours in a
// browser of before 2024. It is one flat sheet over the whole window, and it holds still: what comes up as the
// choice opens is the panel's box, so the dimming is not moved, sized or drawn again with it.
const dim = rules.filter((r) => r.selector === '.choice::before' && !r.under);
const flat = dim.length === 1 && [['content', (v) => v === "''"], ['position', (v) => v === 'fixed'], ['inset', (v) => v === '0'], ['background', (v) => /^color-mix\(/.test(v) && /var\(--/.test(v) && !/gradient|url\(/.test(v)]].every(([name, test]) => dim[0].set.some((d) => d.name === name && test(d.value)));
check('the page behind is dimmed by the choice itself, so in every browser: a flat sheet of its own over the whole window, in the site\'s colours', flat && rules.some((r) => r.selector === '.choice::backdrop' && !r.under && r.set.some((d) => d.name === 'background' && d.value === 'transparent')), 'the dimming has changed');
const stirs = rules.filter((r) => ['.choice', '.choice[open]', '.choice::before'].includes(r.selector) && r.set.some((d) => ['animation', 'translate', 'scale', 'rotate', 'transform'].includes(d.name))).map((r) => r.selector);
const comes = rules.some((r) => r.selector === '.box' && still(r) && r.set.some((d) => d.name === 'animation' && /^arrive\b/.test(d.value)));
check('the choice and its dimming hold still as it opens: what comes up is the panel\'s box', stirs.length === 0 && comes, stirs.join('; ') || 'no arrival on .box');

if (failed) {
  console.error(`\n${failed} failed.`);
  process.exit(1);
}
console.log('\nThe résumé choice holds.');
