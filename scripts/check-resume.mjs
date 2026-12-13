// The choice between his two résumés (src/components/ResumeDoor.tsx, ResumeChoice.tsx; his ask of Dec 7), held
// to what makes it safe to carry on every page. A résumé link stays a plain link to a file that is there, so a
// press hands it with scripts off. Every résumé link carries the one address the door knows it by, so a link
// added later opens the choice too. The choice, its words and its rules are no part of any page: they are
// fetched when a visitor reaches for a résumé link. A press that asks the browser for something else stays the
// browser's. And the choice is the browser's own dialog, each kind a plain link to its file, in the site's own
// colours, answering the pointer only where a device has one, and still for a visitor who asked for less motion.
// Each kind is a plate that shows a picture of its kind in its window, over a band that carries no word: the
// picture is the kind's own and no other kind's, there at every width it is kept at and in both its forms, in
// the shape of a project card's picture, light, fetched with the choice at the one width a screen's window
// shows, and nowhere white.
// It opens struck awake: the panel comes forward with its plates dark, a strike lands on them, its light runs
// across both and the head's words settle last. That is held to its order and its length, to being made of
// moves, sizes and fades alone, to standing in nobody's way while it plays, to leaving nothing behind when it is
// over, and to not being there at all for a visitor who asked for less motion. On a phone its two shades stand
// behind one word of the choice, and what that word takes off, and where, is held as well.
//
//   node scripts/check-resume.mjs
//
// Prints PASS or FAIL for each rule and exits with 1 on any failure.
import { createHash } from 'node:crypto';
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
const choice = bare(read(CHOICE));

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

// 2. The two kinds, the file each hands, and the picture each names.
const words = bare(read(WORDS));
const kinds = [...words.matchAll(/\{\s*name: '([^']+)',\s*about: '([^']+)',\s*file: (RESUME|'[^']+'),\s*picture: '([^']+)'\s*\}/g)].map((m) => ({ name: m[1], about: m[2], file: m[3] === 'RESUME' ? address : m[3].slice(1, -1), picture: m[4] }));
check('the choice offers two kinds, each with a name, what it is for, a file and a picture', kinds.length === 2, `${kinds.length} read: ${kinds.map((k) => k.name).join(' | ')}`);
const alike = [['name', 'name'], ['about', 'account of what it is for']].filter(([part]) => new Set(kinds.map((k) => k[part])).size !== kinds.length).map(([, said]) => said);
check('the two are told apart by name and by what each is for', kinds.length === 2 && alike.length === 0, alike.length ? `both have the same ${alike.join(' and the same ')}` : 'two kinds were not read');
check('each kind names a picture of its own: no two kinds show the same one', kinds.length === 2 && new Set(kinds.map((k) => k.picture)).size === kinds.length, kinds.length === 2 ? `both name '${kinds[0].picture}'` : 'two kinds were not read');
const gone = kinds.filter((k) => !k.file || !there(k.file));
check('the file of each kind is in public', kinds.length > 0 && gone.length === 0, gone.map((k) => `${k.name}: public${k.file}`).join(', '));
for (const word of ['kicker', 'title', 'lead', 'get', 'close']) check(`the choice has its ${word}`, new RegExp(`\\b${word}: '[^']+'`).test(words), 'not found in src/content/resume.ts');

// 2a. How the word is spelled where a visitor reads or hears it: resume, with no accent (his ask of Dec 9: he
// finds the accented spelling hard to read). A script is read without its comments, which no visitor meets,
// and a comment at the end of a line that runs is taken off as well.
const accented = scripts.flatMap(({ file, text }) => text.split('\n').filter((line) => /r(?:ésum[eé]|esumé)/i.test(line.replace(/\s\/\/ .*$/, ''))).map((line) => `${file}: ${line.trim().slice(0, 60)}`));
check('wherever a visitor reads or hears the word it is spelled resume, with no accent', accented.length === 0, accented.slice(0, 6).join(' | '));

// 2b. The picture of each kind, which the window of its plate shows. It is kept at a few widths, so that a screen
// fetches no more of it than its window shows, and at each width in two forms, the first for nearly every
// browser and the second for one that cannot read the first (scripts/resume-pictures.mjs makes them all from a
// master). Every file of it is twice as wide as it is tall, as a project card's picture is, and as wide as its
// name says. It is light: HEAVY is the most a file of each form may weigh for every thousand pixels it holds, in
// bytes. The pictures there are full scenes since Dec 11 (the instruments switched on, on a bench in a torch lit
// room) and weigh 67 to 91 in the first form and 102 to 156 in the second, about three times what the plain ones
// before them did: so a picture a little busier than these still passes, and one stored without loss, or hardly
// packed, does not. And it is in the site's own metals, where the hottest thing is pale gold: nowhere white.
const PICTURES = 'public/media/resume', FORMS = ['avif', 'webp'], HEAVY = { avif: 100, webp: 170 };
// How wide a window's picture is drawn at its widest, in CSS px (in a window 2560 px wide), and on a laptop; how
// many pixels to one the densest wide screen has; and how wide a master is, which nothing made from it exceeds.
const WIDEST = 525, LAPTOP = 390, DENSE = 2, MASTER = 1600;
const widths = (/export const WIDTHS = \[([\d, ]+)\] as const;/.exec(words)?.[1] ?? '').split(',').map((wide) => Number(wide.trim())).filter((wide) => wide > 0);
const rising = widths.every((wide, i) => Number.isInteger(wide) && wide % 2 === 0 && (i === 0 || wide > widths[i - 1]));
check(`a picture is kept at a few widths, narrowest first: from one that a laptop of one pixel to one is not handed twice over (${2 * LAPTOP} px at most) to one that fills the widest window on a screen of ${DENSE} to one (${WIDEST * DENSE} px), and never wider than its master (${MASTER})`, widths.length >= 2 && rising && widths[0] <= 2 * LAPTOP && widths.at(-1) >= WIDEST * DENSE && widths.at(-1) <= MASTER, widths.length ? widths.join(', ') : 'no WIDTHS read from src/content/resume.ts');
check('a plate takes its picture by the name its kind gives: each form as the list of its widths, for the browser to choose one from', /pictureOf = \(name: string\): \{ avif: string; webp: string \} => \(\{\s*avif: WIDTHS\.map\(\(wide\) => `\/media\/resume\/\$\{name\}-\$\{wide\}\.avif\?v=\$\{VERSION\} \$\{wide\}w`\)\.join\(', '\),\s*webp: WIDTHS\.map\(\(wide\) => `\/media\/resume\/\$\{name\}-\$\{wide\}\.webp\?v=\$\{VERSION\} \$\{wide\}w`\)\.join\(', '\),\s*\}\);/.test(words), 'pictureOf has changed in src/content/resume.ts');
const odd = kinds.filter((k) => !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(k.picture)).map((k) => `${k.name}: '${k.picture}'`);
check('a picture\'s name is a plain one: small letters, digits and hyphens', kinds.length > 0 && odd.length === 0, odd.join(', ') || 'no kind was read');
const pictures = [...new Set(kinds.map((k) => k.picture))].flatMap((name) => widths.flatMap((wide) => FORMS.map((form) => ({ name, wide, form, file: `${PICTURES}/${name}-${wide}.${form}` }))));
const missing = pictures.filter((p) => !existsSync(path.join(root, p.file)) || statSync(path.join(root, p.file)).size === 0).map((p) => p.file);
check('each kind has its picture, at every width and in both forms', pictures.length > 0 && missing.length === 0, missing.join(', ') || 'no kind or no width was read');
const beside = existsSync(path.join(root, PICTURES)) ? readdirSync(path.join(root, PICTURES)).map((f) => `${PICTURES}/${f}`).filter((f) => !pictures.some((p) => p.file === f)) : [];
check('nothing lies beside them that no kind names: no master, and no picture of an earlier choice', pictures.length > 0 && beside.length === 0, beside.join(', ') || 'no kind was read');
const whole = pictures.length > 0 && missing.length === 0;
// A picture is asked for by the name of the set the pictures are (VERSION in src/content/resume.ts): the first ten
// characters of the SHA-256 of every file there, one after another in the order of their names. A browser keeps
// a picture for an hour and may show the copy it kept for a week more (next.config.ts), so pictures changed
// under the addresses they had would be shown as they were, once more, to a visitor who came back.
const said = /export const VERSION = '([0-9a-f]+)';/.exec(words)?.[1] ?? '';
const set = whole ? pictures.map((p) => p.file).sort().reduce((sum, file) => sum.update(readFileSync(path.join(root, file))), createHash('sha256')).digest('hex').slice(0, 10) : '';
check('the pictures are asked for by the name of the set they are, so a set that is changed is asked for anew whatever a browser has kept', set !== '' && said === set && words.split('?v=${VERSION}').length - 1 === 2 && !/\.(avif|webp)(?!\?v=\$\{VERSION\})/.test(bare(words)), set === '' ? 'a picture is missing' : said === set ? 'a picture is asked for by an address without the name' : `the files make ${set} and src/content/resume.ts (VERSION) says ${said || 'nothing'}`);
const bright = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
const pale = /\bpale: '#([0-9a-f]{6})'/.exec(read('src/config/palette.ts'))?.[1];
// Pale gold is the lightest thing a picture has: what was lighter in its master is made pale gold, and what is
// lighter than a little under pale gold once it is made smaller is made that, before it is packed
// (scripts/resume-pictures.mjs). Packing with loss puts a pixel back a little lighter here and there. A little
// over pale gold (NOISE) is that packing's noise, and is pale gold still. At a thin bright edge it puts back
// more, on a few pixels: OVER is the most any pixel may be lighter than pale gold (the lightest pixel of the
// files there is 6.2 over it), and FEW is how many pixels in ten thousand may be past the noise (the most in a
// file there is 0.05). White is past the noise and hardly warm, its red less than WARM over its blue (pale gold's
// red is 61 over its blue), and no picture has a pixel of it.
const gold = pale ? bright([0, 2, 4].map((i) => parseInt(pale.slice(i, i + 2), 16))) : 0;
const NOISE = 6, OVER = 15, FEW = 1, WARM = 40;
for (const p of pictures.filter((q) => !missing.includes(q.file))) {
  p.bytes = statSync(path.join(root, p.file)).size;
  const { data, info } = await sharp(path.join(root, p.file)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  p.width = info.width;
  p.height = info.height;
  p.lightest = [0, 0, 0];
  p.most = 0;
  p.light = 0;
  p.white = 0;
  for (let i = 0; i < data.length; i += info.channels) {
    const one = [data[i], data[i + 1], data[i + 2]], is = bright(one);
    if (is > p.most) {
      p.most = is;
      p.lightest = one;
    }
    if (is <= gold + NOISE) continue;
    p.light += 1;
    if (one[0] - one[2] < WARM) p.white += 1;
  }
}
const found = pictures.filter((p) => !missing.includes(p.file));
const sized = found.filter((p) => p.width !== p.wide || 2 * p.height !== p.wide);
check('each file of a picture is as wide as its name says and half as tall: the shape of a project card\'s picture', whole && sized.length === 0, sized.map((p) => `${p.file}: ${p.width} by ${p.height}`).join(', ') || 'a picture is missing');
const most = (p) => Math.round((HEAVY[p.form] * p.width * p.height) / 1000);
const heavy = found.filter((p) => p.bytes > most(p));
check(`a picture is light: for every thousand pixels a file holds, ${HEAVY.avif} bytes at most in the form nearly every browser takes and ${HEAVY.webp} in the other`, whole && heavy.length === 0, heavy.map((p) => `${p.file}: ${p.bytes} bytes, ${most(p)} at most`).join(', ') || 'a picture is missing');
const part = (count, p) => (count * 10000) / (p.width * p.height);
const lit = found.filter((p) => p.most > gold + OVER || part(p.light, p) > FEW || p.white > 0);
check(`no picture is white anywhere: no pixel is more than ${OVER} lighter than pale gold, which is what packing puts back at a thin bright edge; of ten thousand pixels no more than ${FEW} is more than ${NOISE} lighter, which is past its noise; and not one of those is hardly warm`, gold > 0 && whole && lit.length === 0, lit.map((p) => `${p.file}: its lightest pixel (${p.lightest.join(', ')}) is ${(p.most - gold).toFixed(1)} lighter than pale gold, ${part(p.light, p).toFixed(1)} in ten thousand are more than ${NOISE} lighter, ${p.white} of them hardly warm`).join('; ') || 'a picture is missing, or pale is not in the palette');
// The window's markup: both forms with their widths, how wide a window is, and the picture's shape.
const sizes = /export const SIZES = '([^']+)';/.exec(words)?.[1] ?? '';
check('a browser is told how wide a window is, so it fetches one file of each picture and no wider than its window shows: under the width the sheet stands one plate over the other at, the window less its margins', /^\(max-width: 640px\) calc\(100vw - \d+px\), /.test(sizes) && /, [^,()]*(calc\([^()]*\)|\d+px)$/.test(sizes) && read(SHEET).includes('@media (max-width: 40rem) {') && choice.split('sizes={SIZES}').length - 1 === 2, sizes ? `SIZES is '${sizes}', or it is not said for both forms` : 'no SIZES in src/content/resume.ts');
check('the window\'s markup says a picture\'s shape, twice as wide as it is tall', /<img alt="" width=\{WIDTHS\[1\]\} height=\{WIDTHS\[1\] \/ 2\}/.test(choice), 'no width and height on the window\'s picture, or not twice as wide as tall');
// A picture made in the page fetches what it names for itself at once, in one engine, before it stands beside
// the forms it is to choose from: named there too, a form was fetched that is never shown.
const img = /<img\b[^>]*>/.exec(choice.slice(choice.indexOf('<picture>')))?.[0] ?? '';
const forms = [...choice.matchAll(/<source srcSet=\{pictureOf\(kind\.picture\)\.(\w+)\} sizes=\{SIZES\} type="image\/(\w+)" \/>/g)].map((m) => `${m[1]} as ${m[2]}`);
check('a picture names no file for itself: both forms stand beside it, the lighter first, so no browser fetches a picture in two forms', choice.split('<picture>').length - 1 === 1 && choice.split('<img').length - 1 === 1 && img !== '' && !/\b(src|srcSet|srcset)=/.test(img) && forms.join(', ') === 'avif as avif, webp as webp', img === '' ? 'no picture in the choice' : /\b(src|srcSet|srcset)=/.test(img) ? `the picture names a file itself: ${img.slice(0, 90)}` : `beside it: ${forms.join(', ') || 'no form'}`);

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
check('the choice is the browser\'s own dialog, opened over the page', /<dialog\b/.test(choice) && /\.showModal\(\)/.test(choice), 'no <dialog> opened by showModal()');
check('it is named by its title and described by its lead', /aria-labelledby=\{TITLE\}/.test(choice) && /aria-describedby=\{LEAD\}/.test(choice) && /<h2 id=\{TITLE\}/.test(choice) && /<p id=\{LEAD\}/.test(choice), 'the title or the lead is not tied to it');
check('each kind is a plain link that hands its file', /<a href=\{kind\.file\} download\b/.test(choice), 'no <a href={kind.file} download>');
check('the picture in a plate\'s window is only drawn: it says nothing to a reader, and a browser takes the form of it that it can read', /<span className=\{styles\.window\} aria-hidden="true" data-lit="">\s*<picture>\s*<source srcSet=\{pictureOf\(kind\.picture\)\.avif\} sizes=\{SIZES\} type="image\/avif" \/>\s*<source srcSet=\{pictureOf\(kind\.picture\)\.webp\} sizes=\{SIZES\} type="image\/webp" \/>\s*<img alt=""/.test(choice), 'the window is not hidden from a reader, its picture has words, or one of its two forms is not offered');
// The band under a window carried the plate's number and its file's type and size until Dec 9, when he asked to
// see it bare. It is drawn and nothing more: no word on it, nothing for a reader, and no size kept to print.
check('the band under a plate\'s window is only drawn: it carries no word and says nothing to a reader', /<span className=\{styles\.band\} aria-hidden="true" \/>/.test(choice) && !/\bsize\(|words\.(?:label|type)\b|\.bytes\b/.test(choice) && !/\b(?:label|type|bytes): /.test(words), 'the band has a child, is not hidden from a reader, or a word or a size for it is still kept');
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

// 5b. The pieces of its opening: a shade over each plate, and the strike with its flash, its glint and its
// sparks. They are in the page only while the opening plays, they say nothing to a reader, and for a visitor who
// asked for less motion they are never made. One timer takes them out, and nothing is left running after it.
const strike = /\{!awake && \(\s*<span className=\{styles\.strike\} aria-hidden="true">\s*<span className=\{styles\.flash\} \/>\s*<span className=\{styles\.glint\} \/>\s*\{SPARKS\.map\(\([^)]*\) => \(\s*<span key=\{n\} className=\{styles\.spark\} style=\{[^\n]*\} \/>\s*\)\)\}\s*<\/span>\s*\)\}/.test(choice);
const shade = /\{!awake && <span className=\{styles\.shade\} aria-hidden="true" \/>\}/.test(choice);
const twice = ['shade', 'strike', 'flash', 'glint', 'spark'].filter((piece) => choice.split(`styles.${piece}}`).length - 1 !== 1);
check('the pieces of the opening are in the page only while it plays, and say nothing to a reader', strike && shade && twice.length === 0, twice.length ? `${twice.join(', ')}: not made exactly once` : `${shade ? 'the strike' : 'a shade'} is not made under !awake alone, or is not hidden from a reader`);
check('for a visitor who asked for less motion the opening is over before it begins: its pieces are never made', /const \[awake, setAwake\] = useState\(\(\) => matchMedia\('\(prefers-reduced-motion: reduce\)'\)\.matches\);/.test(choice), 'awake does not start from what the visitor asked for');
const opening = Number(/const OPENING = (\d+);/.exec(choice)?.[1]);
check('one timer takes the pieces out, once, and is stopped if the choice goes first', /const done = window\.setTimeout\(\(\) => setAwake\(true\), OPENING\);/.test(choice) && /window\.clearTimeout\(done\);/.test(choice) && choice.split('setAwake(').length - 1 === 1, 'the timer, its stopping, or a second setAwake');
const runs = ['setInterval', '<canvas', 'getContext(', '.animate(', 'new Animation('].filter((word) => choice.includes(word));
const frames = choice.split('requestAnimationFrame(').length - 1;
check('nothing is left running when the opening is over: no timer that repeats, no canvas, no animation made by script, and the one frame the choice asks for is its closing\'s', runs.length === 0 && frames === 1, runs.join(', ') || `${frames} frames asked for`);
// The sparks: how far each flies and falls, how long it lives and waits (s), and how long and thick it is (px).
const table = /const SPARKS: [^=]*= \[([\s\S]*?)\n\];/.exec(choice)?.[1] ?? '';
const sparks = [...table.matchAll(/\[(-?[\d.]+), (-?[\d.]+), (-?[\d.]+), ([\d.]+), ([\d.]+), ([\d.]+), ([\d.]+)\]/g)].map((m) => ({ life: Number(m[4]), wait: Number(m[5]), long: Number(m[6]), thick: Number(m[7]) }));
const large = sparks.filter((k) => k.long > 24 || k.thick > 4);
check(`a strike throws ${sparks.length} sparks: 16 at most, each a small box (24 by 4 px at most)`, sparks.length > 0 && sparks.length <= 16 && large.length === 0, large.map((k) => `${k.long} by ${k.thick}`).join(', ') || `${sparks.length} read`);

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

// 7. The opening, as the sheet plays it. What plays is read from the rules that stand for a visitor who has not
// asked for less motion: side by side in a wide window, and one plate over the other in a narrow one, where the
// narrow rules are laid over the wide. A time is a number of seconds, a spark's own life, or the strike's moment
// and a spark's own wait.
const steps = rules.filter((r) => r.under.includes('@keyframes'));
const wide = (r) => still(r) && !steps.includes(r) && !r.under.includes('max-width') && !r.under.includes('@supports (-moz-appearance');
const narrow = (r) => still(r) && !steps.includes(r) && r.under.includes('(max-width: 40rem)') && !r.under.includes('max-height');
const says = (r, sel) => r.selector.split(',').some((part) => part.trim() === sel);
const parts = (value) => {
  const out = [];
  let depth = 0, text = '';
  for (const c of value) {
    if (c === '(') depth += 1;
    if (c === ')') depth -= 1;
    if (c === ' ' && depth === 0) {
      if (text) out.push(text);
      text = '';
    } else text += c;
  }
  return text ? [...out, text] : out;
};
const TIME = /^(\d*\.?\d+)s$/, LIFE = 'var(--life)', WAIT = /^calc\((\d*\.?\d+)s \+ var\(--wait\)\)$/;
const timed = (token) => TIME.test(token) || token === LIFE || WAIT.test(token);
// What a box plays: its animation's name, how long it lasts and how long it waits, as written, and whether it
// holds its first step until it begins.
const plays = (sels, phone) => {
  let found = null;
  for (const r of rules.filter((q) => (wide(q) || (phone && narrow(q))) && sels.some((sel) => says(q, sel)))) for (const d of r.set) {
    if (d.name === 'animation') {
      const said = parts(d.value), times = said.filter(timed);
      found = { name: said[0], lasts: times[0], waits: times[1] ?? '0s', held: said.includes('backwards') || said.includes('both'), stays: said.includes('forwards') || said.includes('both') };
    }
    if (found && d.name === 'animation-duration') found.lasts = d.value;
    if (found && d.name === 'animation-delay') found.waits = d.value;
  }
  return found;
};
// When it begins and ends, in seconds: for a spark, the earliest beginning and the latest end of them all.
const span = (played) => {
  if (!played || !timed(played.lasts ?? '') || !timed(played.waits ?? '')) return null;
  const each = (sparks.length ? sparks : [{ life: NaN, wait: NaN }]).map((k) => {
    const from = WAIT.test(played.waits) ? Number(WAIT.exec(played.waits)[1]) + k.wait : parseFloat(played.waits);
    return [from, from + (played.lasts === LIFE ? k.life : parseFloat(played.lasts))];
  });
  return { from: Math.min(...each.map((e) => e[0])), to: Math.max(...each.map((e) => e[1])), held: played.held, stays: played.stays, name: played.name };
};
const dims = Number(/^opacity (\d*\.?\d+)s\b/.exec(rules.find((r) => wide(r) && r.selector === '.choice::before')?.set.find((d) => d.name === 'transition')?.value ?? '')?.[1]);
const LONGEST = 0.9;
// The picture's part has one step: clear, at its beginning.
const wakes = steps.filter((r) => r.under.includes('@keyframes wake'));
const cleared = wakes.length === 1 && wakes[0].selector === 'from' && wakes[0].set.length === 1 && wakes[0].set[0].name === 'opacity' && wakes[0].set[0].value === '0';
const near = (a, b) => Math.abs(a - b) < 1e-9;
let whole_ms = 0;
for (const [where, phone] of [['side by side', false], ['one plate over the other', true]]) {
  const box = span(plays(['.box'], phone)), flash = span(plays(['.flash'], phone)), glint = span(plays(['.glint'], phone)), spark = span(plays(['.spark'], phone));
  const first = span(plays(['.shade::before'], phone)), second = span(plays(['.shade::before', '.kinds li:last-child .shade::before'], phone));
  const head = ['.kicker', '.title', '.lead'].map((sel) => span(plays([sel], phone)));
  const picture = span(plays(['.window img'], phone));
  const all = [box, flash, glint, spark, first, second, picture, ...head];
  if (all.some((piece) => !piece)) {
    check(`the opening is read, ${where}: the panel's box, the strike, the light's run on each plate, the picture under it and the head's words each play`, false, 'a piece plays nothing, or its times are not read');
    continue;
  }
  const ends = Math.max(...all.map((piece) => piece.to));
  whole_ms = Math.max(whole_ms, Math.round(ends * 1000));
  check(`${where}, the page dims and the panel comes forward first, with its plates dark from the first frame`, dims > 0 && dims <= 0.2 && box.name === 'arrive' && box.from === 0 && box.to <= 0.35 && first.name === 'run' && second.name === 'run' && first.held && second.held && first.from > 0 && second.from > 0, `the dimming ${dims} s, the box from ${box.from} to ${box.to} s, a shade ${first.held && second.held ? 'begins at once' : 'is not held on its plate until its run'}`);
  check(`${where}, the strike lands when the page has dimmed: its flash, its glint and its first sparks at one moment`, flash.from >= dims && near(glint.from, flash.from) && near(spark.from, flash.from), `the dimming ends at ${dims} s, the flash is at ${flash.from} s, the glint at ${glint.from} s, the first spark at ${spark.from} s`);
  check(`${where}, a window is black until the strike: its picture is clear until then, and comes up in the strike's moment`, picture.name === 'wake' && picture.held && !picture.stays && near(picture.from, flash.from) && picture.to - picture.from <= 0.15 + 1e-9 && cleared, `the strike at ${flash.from} s; the picture ${picture.held ? '' : 'is not held clear until it plays, and '}plays ${picture.name} from ${picture.from} to ${picture.to} s${cleared ? '' : '; its first step is not clear, or it has other steps'}`);
  const follows = phone ? first.from >= flash.from && first.from <= flash.from + 0.1 && second.from > first.from && second.from < first.to : first.from >= flash.from && first.from <= flash.from + 0.1 && near(second.from, first.from) && near(second.to, first.to);
  check(phone ? `${where}, the light runs from the strike down through the first plate and then the second, without a pause between` : `${where}, the light runs from the strike across both plates at once`, follows, `the strike at ${flash.from} s, the first plate from ${first.from} to ${first.to} s, the second from ${second.from} to ${second.to} s`);
  const last = Math.max(...head.map((word) => word.to)), others = Math.max(box.to, flash.to, glint.to, spark.to, first.to, second.to, picture.to);
  const quick = head.every((word) => word.name === 'word' && word.held && word.to - word.from <= 0.3 && word.from >= flash.to) && head[0].from <= head[1].from && head[1].from <= head[2].from;
  check(`${where}, the head's words settle last, and fast: none begins before the flash is out, and a word is the last thing to end`, quick && last >= others, `the flash is out at ${flash.to} s; the words run ${head.map((word) => `${word.from} to ${word.to}`).join(', ')} s; the last other piece ends at ${others} s`);
  check(`${where}, the whole of it plays in ${LONGEST} s at the longest`, ends <= LONGEST + 1e-9, `${ends.toFixed(2)} s`);
  const left = [flash, glint, spark].filter((piece) => piece.stays || piece.held).map((piece) => piece.name);
  check(`${where}, the flash, the glint and the sparks show nothing but in their own moment`, left.length === 0, `${left.join(', ')} holds a step outside its moment`);
}
check('the pieces stay in the page until the opening has played, and no longer than two seconds', whole_ms > 0 && opening >= whole_ms && opening <= 2000, `OPENING ${opening} ms, the opening ${whole_ms} ms`);
check('a press during the opening works: the pause a double click is given is over before the opening is', whole_ms > 0 && settle < whole_ms, `SETTLE ${settle} ms, the opening ${whole_ms} ms`);
// Every step is a move, a size or a fade of a box that is drawn once.
const MOVES_ONLY = ['translate', 'scale', 'opacity'];
const drawn_again = steps.flatMap((r) => r.set.filter((d) => !MOVES_ONLY.includes(d.name)).map((d) => `${d.name} in ${/@keyframes ([\w-]+)/.exec(r.under)?.[1]}`));
check('every step of the opening is a move, a size or a fade: translate, scale and opacity and nothing else', steps.length > 0 && drawn_again.length === 0, [...new Set(drawn_again)].join(', ') || 'no steps were read');
const PLAYED = { arrive: ['.box'], run: ['.shade::before'], wake: ['.window img'], flash: ['.flash'], glint: ['.glint'], spark: ['.spark'], word: ['.kicker', '.title', '.lead'] };
const named = [...new Set(steps.map((r) => /@keyframes ([\w-]+)/.exec(r.under)?.[1]))];
const stray = rules.filter((r) => r.set.some((d) => d.name.startsWith('animation'))).flatMap((r) => {
  const name = parts(r.set.find((d) => d.name === 'animation')?.value ?? '')[0];
  const boxes = Object.values(PLAYED).flat();
  return r.selector.split(',').map((part) => part.trim()).filter((sel) => (name ? !(PLAYED[name] ?? []).includes(sel) : !boxes.some((box) => sel === box || sel.endsWith(` ${box}`)))).map((sel) => `${sel}${name ? ` plays ${name}` : ''}`);
});
check('what plays is the panel\'s box, the shade of each plate, the picture under it, the strike\'s pieces and the head\'s words, and nothing else', named.length === Object.keys(PLAYED).length && named.every((name) => name in PLAYED) && stray.length === 0, stray.join('; ') || `the sheet has ${named.join(', ')}`);
// No line of light runs round the panel as it opens: the rim, the light beside it and their strips rest.
const RIM = /\.(rim|spill|edge|side|top|bottom|left|right)\b|(^|\s)i$/;
const round = rules.filter((r) => r.selector.split(',').some((part) => RIM.test(part.trim())) && r.set.some((d) => d.name.startsWith('animation') || d.name.startsWith('transition'))).map((r) => r.selector);
check('no line of light runs round the panel as it opens: its rim, the light beside it and their strips neither play nor ease', round.length === 0 && !named.includes('lap'), round.join('; ') || 'the sheet still has the run round the rim');
const EASED = ['opacity', 'transform', 'scale', 'translate', 'color', 'overlay', 'display'];
const dear = rules.flatMap((r) => r.set.filter((d) => d.name === 'transition').flatMap((d) => d.value.split(/,(?![^(]*\))/).map((one) => one.trim().split(' ')[0]).filter((what) => !EASED.includes(what)).map((what) => `${what} in ${r.selector}`)));
check('nothing in the sheet eases a mask, a cut, a filter or a size of a box: only a place, a scale, a fade and a colour', dear.length === 0, dear.join('; '));
// Nothing in the sheet is held ready to move: a box held so is a sheet of its own for as long as it is held, and
// what moves here is one for the moment it moves and no longer.
const ready = rules.filter((r) => r.set.some((d) => d.name === 'will-change'));
check('nothing is held ready to move: what moves is a sheet of its own only while it moves', ready.length === 0, ready.map((r) => `${r.selector}${r.under ? ` under "${r.under}"` : ''} sets ${r.set.filter((d) => d.name === 'will-change').map((d) => `${d.name}: ${d.value}`).join(', ')}`).join('; '));
// No piece of it takes a press, and nothing that is pressed is switched off, or plays, while it runs.
const takes = ['.shade', '.strike'].filter((sel) => !rules.some((r) => still(r) && says(r, sel) && r.set.some((d) => d.name === 'pointer-events' && d.value === 'none')));
const PRESSED = ['.choice', '.choice[open]', '.box', '.panel', '.stage', '.kinds', '.kinds li', '.kinds a', '.close'];
const deaf = rules.filter((r) => PRESSED.some((sel) => says(r, sel)) && r.set.some((d) => (d.name === 'pointer-events' && d.value === 'none') || (d.name.startsWith('animation') && !says(r, '.box')))).map((r) => r.selector);
check('no piece of the opening takes a press, and nothing a visitor presses is switched off or plays while it runs', takes.length === 0 && deaf.length === 0, [...takes.map((sel) => `${sel} takes a press`), ...deaf].join('; '));
// For a visitor who asked for less motion, and under a contrast theme, the pieces are not shown even if made.
const shown = rules.filter((r) => ['.shade', '.strike'].some((sel) => says(r, sel)) && r.set.some((d) => d.name === 'display' && d.value !== 'none') && !still(r)).map((r) => `${r.selector} under "${r.under}"`);
const hidden = rules.some((r) => !r.under && says(r, '.shade') && says(r, '.strike') && r.set.some((d) => d.name === 'display' && d.value === 'none'));
const plain = rules.some((r) => r.under === '@media (forced-colors: active)' && says(r, '.choice .shade') && says(r, '.choice .strike') && r.set.some((d) => d.name === 'display' && d.value === 'none'));
check('the pieces of the opening are shown only to a visitor who has not asked for less motion, and never under a contrast theme', hidden && plain && shown.length === 0, shown.join('; ') || 'no display: none on .shade and .strike at rest, or under forced colours');
// Over, it leaves nothing to see even before its pieces are taken out: the strike's are clear, and a shade's
// sheet lies off its plate, where the shade cuts it.
const clear = rules.some((r) => wide(r) && says(r, '.flash') && says(r, '.glint') && says(r, '.spark') && r.set.some((d) => d.name === 'opacity' && d.value === '0'));
const cuts = rules.some((r) => wide(r) && says(r, '.shade') && r.set.some((d) => d.name === 'overflow' && d.value === 'hidden'));
const rests = ['-100% 0', '100% 0', '0 100%'].every((place) => rules.some((r) => still(r) && r.selector.includes('.shade::before') && r.set.some((d) => d.name === 'translate' && d.value === place)));
const starts = steps.filter((r) => r.under.includes('@keyframes run')).every((r) => r.selector === 'from' && r.set.length === 1 && r.set[0].value === '0 0');
check('over, the opening leaves nothing to see: the strike\'s pieces are clear, and each shade\'s sheet has run off its plate, where the shade cuts it', clear && cuts && rests && starts, `${clear ? '' : 'a piece of the strike rests seen; '}${cuts ? '' : 'the shade does not cut its sheet; '}${rests && starts ? '' : 'a sheet does not rest off its plate'}`);
// 7b. A phone's two shades stand behind one word of the choice, SHADES_ON_A_PHONE. On, a phone opens as the
// sheet plays it above. Off, the choice says so to the sheet, and where one plate stands over the other the sheet
// shows no shade: the plates are lit from the first frame. That is all the word does. It reaches no wide window
// and no visitor who asked for less motion, and it takes off nothing else: the strike lands, a window's picture
// wakes in its moment and the head's words settle as they do.
const word = /\bconst SHADES_ON_A_PHONE = (true|false);/.exec(choice)?.[1];
const told = /<dialog\b[^>]*\sdata-unshaded=\{SHADES_ON_A_PHONE \? undefined : ''\}/.test(choice) && choice.split('SHADES_ON_A_PHONE').length - 1 === 2 && choice.split('data-unshaded').length - 1 === 1;
check(`a phone's two shades stand behind one word of the choice, and it is ${word === 'false' ? 'off' : 'on'}: the choice tells the sheet when it is off, and nothing else reads it`, !!word && told, word ? 'the choice does not say data-unshaded by that word alone, or the word is read elsewhere' : 'no SHADES_ON_A_PHONE that is true or false');
const PHONE = '@media (prefers-reduced-motion: no-preference) and (max-width: 40rem)';
const OFF = { '.choice[data-unshaded] .shade': ['display', 'none'] };
const unshaded = rules.filter((r) => r.selector.includes('data-unshaded'));
const amiss = unshaded.filter((r) => r.under !== PHONE || !(r.selector in OFF) || r.set.length !== 1 || r.set[0].name !== OFF[r.selector][0] || r.set[0].value !== OFF[r.selector][1]);
const unsaid = Object.keys(OFF).filter((sel) => !unshaded.some((r) => r.selector === sel));
check('with that word off a phone has no shade, so its plates are lit from the first frame: only where one plate stands over the other and only for a visitor who has not asked for less motion, and nothing else is taken off, so the strike lands, a window\'s picture wakes in its moment and the head\'s words settle as they do', unshaded.length === 1 && amiss.length === 0 && unsaid.length === 0 && sheet.split('data-unshaded').length - 1 === 1, [...amiss.map((r) => `${r.selector} under "${r.under}" sets ${r.set.map((d) => `${d.name}: ${d.value}`).join(', ')}`), ...unsaid.map((sel) => `no rule for ${sel}`)].join('; ') || `${unshaded.length} rules read data-unshaded`);
// The picture in a window, as a project card shows its own.
const tone = Number(rules.find((r) => !r.under && r.selector === '.window img')?.set.find((d) => d.name === 'opacity')?.value);
const waits = rules.some((r) => !r.under && r.selector === '.window img:not([data-in])' && r.set.some((d) => d.name === 'opacity' && d.value === '0'));
const comes_up = rules.some((r) => r.under === '@media (hover: hover)' && r.selector === '.choice[data-stirred] .kinds a:hover .window img[data-in]' && r.set.some((d) => d.name === 'opacity' && d.value === '1')) && rules.some((r) => !r.under && r.selector === '.kinds a:focus-visible .window img[data-in]' && r.set.some((d) => d.name === 'opacity' && d.value === '1'));
check('a window shows its picture as a project\'s card does: dim at rest, whole under the pointer and under the keyboard, and dark until the picture has arrived', tone > 0 && tone < 1 && waits && comes_up && /const shown = \(img: HTMLImageElement\) => \{ img\.dataset\.in = ''; \};/.test(choice) && /onLoad=\{arrived\}/.test(choice), `at rest ${tone}; ${waits ? '' : 'a picture not yet there is not held dark; '}${comes_up ? '' : 'it does not come up under the pointer and the keyboard'}`);
// A window covers itself with its picture and keeps one part of it, the same in both pictures: where a window is
// lower than the picture's shape, a band a little under its middle, where what tells a kind lies.
const cover = rules.filter((r) => r.set.some((d) => d.name === 'object-fit' || d.name === 'object-position'));
const heldAt = /^(\d+)% (\d+)%$/.exec(cover[0]?.set.find((d) => d.name === 'object-position')?.value ?? '')?.slice(1).map(Number);
check('a window covers itself with its picture, held at one point for both pictures: at its middle from side to side, and between its middle and two thirds of the way down', cover.length === 1 && !cover[0].under && cover[0].selector === '.window img' && cover[0].set.some((d) => d.name === 'object-fit' && d.value === 'cover') && !!heldAt && heldAt[0] === 50 && heldAt[1] >= 50 && heldAt[1] <= 67, cover.length === 1 ? `held at ${heldAt ? heldAt.join('% ') + '%' : 'no point'}` : `${cover.length} rules say how a picture lies in its window`);
// The picture lies behind its glass: it slides a little as its plate leans, and no further than the room it has.
const pic = rules.find((r) => !r.under && r.selector === '.window img');
const room = Number(/^-(\d*\.?\d+)px$/.exec(pic?.set.find((d) => d.name === 'top')?.value ?? '')?.[1]);
const roomy = room > 0 && ['top', 'left'].every((name) => pic.set.some((d) => d.name === name && d.value === `-${room}px`)) && ['width', 'height'].every((name) => pic.set.some((d) => d.name === name && d.value === `calc(100% + ${2 * room}px)`));
const slid = rules.filter((r) => wide(r) && r.selector === '.window img').flatMap((r) => r.set.filter((d) => d.name === 'translate'));
const slide = slid.length === 1 ? /^calc\(var\(--lean-x, 0\) \* -(\d*\.?\d+)px\) calc\(var\(--lean-y, 0\) \* -(\d*\.?\d+)px\)$/.exec(slid[0].value)?.slice(1).map(Number) : undefined;
const leant = /const x = \(\(e\.clientX - r\.left\) \/ r\.width - 0\.5\) \* 2, y = \(\(e\.clientY - r\.top\) \/ r\.height - 0\.5\) \* 2;/.test(choice) && /el\.style\.setProperty\('--lean-x', x\.toFixed\(3\)\);\s*el\.style\.setProperty\('--lean-y', y\.toFixed\(3\)\);/.test(choice);
check('a picture slides behind its glass as its plate leans, and no further than the room it has past its window: its own edge is never seen', roomy && !!slide && slide.every((far) => far > 0 && far <= room) && leant, `room ${room} px, slide ${slide?.join(' and ') ?? 'not read'} px${leant ? '' : '; the lean is not written from -1 to 1'}`);

if (failed) {
  console.error(`\n${failed} failed.`);
  process.exit(1);
}
console.log('\nThe résumé choice holds.');
