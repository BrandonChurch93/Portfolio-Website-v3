// The way on at the foot of a project's page (projectOf in src/content/projects.ts), held to its rule (number 370):
// on every real project's page the project before and the project after are real projects with a page of their
// own. A stand in with no page opens the page of all his work, and nothing on a page shows that until somebody
// presses it: this is where a category that loses a real project, or gains its first, turns red.
// Since Dec 4 no category holds a stand in, and the stand ins that keep a page (stood in src/content/work.ts) have
// no card on the site: such a page still opens, by its address, with nothing before or after it. Both are held here.
// It also holds every real project's page to a picture of its own (drawn in src/content/projects.ts): such a page
// draws no place that is still waited for, so one whose places are all waited for would have nothing in its frame.
// Since Dec 8 the way on plays its card's loop while the pointer is on it (his words of that day) or the keyboard's
// focus is, and the loop's rules are held here too, at the end: what the way on is handed, that a way on has no
// film in a page which is only read and asks for none of a loop, where no film is ever made, how the film is cut,
// what it is at rest, and what else it leans on. Those read the files that say so and open no browser: what a
// page asks for on its first load, and that the loop takes its picture's place with nothing drawn between the
// two, are measured on a built site, in each engine.
//
//   node scripts/check-way-on.mjs
//
// Prints PASS or FAIL for each page and exits with 1 on any failure.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// projects.ts and work.ts are TypeScript, and not every Node the site builds on runs TypeScript as it stands: on
// Node 20 this check, as first written, did not start. So the repository's own TypeScript first writes the two out
// as plain scripts, into a folder of the machine's own that is taken away again, and the check reads those.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const plain = mkdtempSync(path.join(tmpdir(), 'check-way-on-'));
let drawn, projectOf, projects, wayOn, ALL_WORK, catalog, stood;
try {
  const tsc = path.join(root, 'node_modules/typescript/lib/tsc.js');
  execFileSync(process.execPath, [tsc, '--ignoreConfig', '--module', 'commonjs', '--target', 'es2022', '--skipLibCheck', '--outDir', plain, path.join(root, 'src/content/projects.ts')], { stdio: 'inherit' });
  writeFileSync(path.join(plain, 'package.json'), '{ "type": "commonjs" }\n');
  const load = createRequire(path.join(plain, 'check.cjs'));
  ({ drawn, projectOf, projects, wayOn } = load('./projects.js'));
  ({ ALL_WORK, catalog, stood } = load('./work.js'));
} finally {
  rmSync(plain, { recursive: true, force: true });
}

let failed = 0;
const check = (name, ok, found) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `: ${found}`}`);
  if (!ok) failed += 1;
};

const cards = catalog.flatMap((c) => c.items);
const standIn = (slug) => stood.some((i) => i.slug === slug);
// A card has a page when it names one at its own address and projects.ts holds that page.
const paged = (item) => !!item && item.page === `${ALL_WORK}/${item.slug}` && projects.some((p) => p.slug === item.slug);
const said = (item) => (item ? `"${item.name}"${item.standIn ? ', a stand in' : ''}${paged(item) ? '' : ', with no page'}` : 'none');

const real = projects.filter((p) => !standIn(p.slug)), alone = projects.filter((p) => standIn(p.slug));
check('projects.ts holds the pages of real projects', real.length > 0, `found ${real.length}`);
check('no category holds a stand in', !cards.some((i) => i.standIn), cards.filter((i) => i.standIn).map(said).join(', '));

for (const { slug } of real) {
  const { prev = null, next = null } = projectOf(slug) ?? {};
  const good = (to) => paged(to) && !to.standIn && to.slug !== slug;
  check(`${slug}: the project before and the project after are two real projects with a page`, good(prev) && good(next) && prev.slug !== next.slug, `before ${said(prev)}, after ${said(next)}`);
}

// A stand in's page is for judging the layout. No card leads to it, so it opens with nothing before or after it.
for (const { slug } of alone) {
  const found = projectOf(slug);
  check(`${slug}, a stand in's page: it opens, with nothing before or after it`, !!found && !found.prev && !found.next, found ? `before ${said(found.prev)}, after ${said(found.next)}` : 'it does not open');
}

// What a real project's page draws in its viewer: at least one picture or film, and none of them a plain shape.
for (const page of real) {
  const shots = drawn(page, cards.find((i) => i.slug === page.slug)), plain = shots.filter((s) => s.standIn || s.src.includes('/stand-in-'));
  check(`${page.slug}: its page draws a picture of its own and no plain shape`, shots.length > 0 && !plain.length, `${shots.length} drawn, ${plain.length} of them plain`);
}

// The way on's loop. First what the way on is handed (wayOn, in projects.ts), asked of every card.
const few = (list, n = 4) => `${list.slice(0, n).join('; ')}${list.length > n ? `; and ${list.length - n} more` : ''}`;
const handed = cards.map((item) => ({ item, to: wayOn(item) }));
const lost = handed.filter(({ item, to }) => to.picture.loop !== item.picture.loop || ('loop' in to.picture) !== !!item.picture.loop);
const led = real.filter(({ slug }) => { const found = projectOf(slug); return [found?.prev, found?.next].some((to) => to && wayOn(to).picture.loop); });
check("the way on is handed its card's loop where the card has one and none where it has none, and a real project's page has such a way (wayOn in projects.ts)", !lost.length && led.length > 0,
  lost.length ? few(lost.map(({ item, to }) => `"${item.name}": its card's loop is ${item.picture.loop ?? 'none'}, the way on's ${to.picture.loop ?? 'none'}`)) : 'no real project has a way on with a loop');
const MAY = { way: ['name', 'page', 'picture'], picture: ['flat', 'focus', 'loop', 'src', 'zoom'] };
const more = handed.filter(({ item, to }) => Object.keys(to).some((k) => !MAY.way.includes(k)) || Object.keys(to.picture).some((k) => !MAY.picture.includes(k))
  || to.page !== item.page || to.name !== item.name || to.picture.src !== item.picture.src);
check('the way on is handed what it draws and no more (number 416): where its link goes, its name, and its picture with the part that is kept and its loop', !more.length,
  few(more.map(({ item, to }) => `"${item.name}": ${Object.keys(to).join(', ')}; picture: ${Object.keys(to.picture).join(', ')}`)));

// Then the files that draw it, with what is said about them left out.
const read = (file) => readFileSync(path.join(root, file), 'utf8');
const lines = (file) => read(file).replace(/(^|\n)[ \t]*\/\/[^\n]*/g, '$1');
const view = lines('src/components/ProjectView.tsx'), route = lines('src/app/work/[slug]/page.tsx'), room = lines('src/atmosphere/atmosphere.ts');
const sheet = read('src/components/ProjectView.module.css').replace(/\/\*[\s\S]*?\*\//g, '');
const film = view.match(/<video\b[^>]*>/g) ?? [], own = film[0] ?? '';
const from = view.indexOf('const wake = (e: Event) => {'), wake = from < 0 ? '' : view.slice(from, view.indexOf('\n    };', from));
const told = view.match(/setWoken\([^)]*\)/g) ?? [];

check('a way on has no film in a page as it is sent: its one film is drawn only once its way has woken, and only its waking puts it there (ProjectView.tsx)',
  film.length === 1 && /\{loop && woken === loop && <video /.test(view) && /const \[woken, setWoken\] = useState<string \| null>\(null\);/.test(view)
  && told.filter((t) => t !== 'setWoken(null)').join() === 'setWoken(loop)' && wake.includes('setWoken(loop);'),
  `${film.length} films written; the page is told of a film by ${told.join(', ') || 'nothing'}`);

const ahead = /\b(?:preload|prefetch|preinit|preloadModule)\(|rel=["'](?:preload|prefetch|modulepreload)["']/;
check("nothing of a loop is asked for while a page is only read: its address is given to the film alone, the way wakes at the pointer's coming and at the keyboard's focus and at nothing else, and neither the page nor its view asks for anything ahead (ProjectView.tsx, page.tsx)",
  (view.match(/=\{loop\}/g) ?? []).length === 1 && /\bsrc=\{loop\}/.test(own) && (view.match(/\.picture\.loop\b/g) ?? []).length === 1
  && /way\.addEventListener\('pointerenter', wake\);\s*way\.addEventListener\('focus', wake\);/.test(view) && (view.match(/\bwake\b/g) ?? []).length === 5
  && !ahead.test(view) && !ahead.test(route),
  `the loop's address is given ${(view.match(/=\{loop\}/g) ?? []).length} times and read ${(view.match(/\.picture\.loop\b/g) ?? []).length} times; the waking is named ${(view.match(/\bwake\b/g) ?? []).length} times; asked ahead: ${ahead.test(view) || ahead.test(route) ? 'yes' : 'no'}`);

check('where there is no pointer, under a finger, and for a visitor who asks for less motion, the way does not wake and no film is made; one that is in the page is taken out when either changes (ProjectView.tsx, restPicture.ts)',
  /export const POINTER = '\(hover: hover\) and \(pointer: fine\)';/.test(read('src/components/restPicture.ts'))
  && /const pointer = matchMedia\(POINTER\), still = matchMedia\('\(prefers-reduced-motion: reduce\)'\);/.test(view)
  && /^const wake = \(e: Event\) => \{\s*if \(!pointer\.matches \|\| still\.matches \|\| \(e as PointerEvent\)\.pointerType === 'touch'\) return;\s*if \(e\.type === 'focus' && !way\.matches\(':focus-visible'\)\) return;/.test(wake)
  && /may = pointer\.matches && !still\.matches;\s*const want = may && way\.matches\(':hover, :focus-visible'\);/.test(view)
  && /const asked = \(\) => \{ if \(!pointer\.matches \|\| still\.matches\) setWoken\(null\); \};/.test(view)
  && /pointer\.addEventListener\('change', asked\);\s*still\.addEventListener\('change', asked\);/.test(view),
  'the waking, the frame or the watch on the two questions is not written as it was');

check("the film is cut as the picture is: both are given the one cut, and the sheet gives both the one size (ProjectView.tsx, ProjectView.module.css)",
  /const cut = kept\(to, shape\);/.test(view) && /<img ref=\{img\} [^>]*\bstyle=\{cut\}/.test(view) && /\bstyle=\{cut\}/.test(own) && (own.match(/\bstyle=/g) ?? []).length === 1
  && /\.wayPicture img,\s*\.wayPicture \.wayLoop \{\s*display: block;\s*width: 100%;\s*height: 100%;\s*object-fit: cover;\s*\}/.test(sheet)
  && /\.wayPicture \.wayLoop \{\s*position: absolute;\s*inset: 0;\s*opacity: 0;\s*clip-path: inset\(50%\);\s*pointer-events: none;\s*\}/.test(sheet),
  'the film has a cut or a size of its own');

check('the film takes the place of its picture only once it runs and has moved, and until then it is clear; at rest it is paused and put back to its first frame; it is never stopped while a turn of its own is under way, and one found off its first frame when its way next wakes is put back before it plays (ProjectView.tsx, ProjectView.module.css)',
  /if \(runs && !v\.paused && v\.currentTime > 0\) shows = true;\s*v\.toggleAttribute\('data-shows', shows\);/.test(view)
  && /else if \(colour <= 0\) runs = shows = false;/.test(view) && /else if \(rests && !v\.paused && !v\.seeking\) \{ v\.pause\(\); v\.currentTime = 0; lap\.sought = t0; \}/.test(view)
  && /if \(want \|\| !rests \|\| !v\.paused\) next = requestAnimationFrame\(frame\);/.test(view)
  && /else if \(want && !run && !v\.paused && !v\.seeking\) \{ v\.pause\(\); if \(v\.currentTime > 0\) \{ v\.currentTime = 0; lap\.sought = t0; \} \}/.test(view)
  && /setWoken\(loop\);\s*if \(next\) return;\s*const v = film\.current;\s*if \(v && !v\.error && v\.paused && !v\.seeking && v\.currentTime > 0\) \{ v\.currentTime = 0; lap\.sought = performance\.now\(\); \}\s*next = requestAnimationFrame\(frame\);$/.test(wake)
  && /\.wayPicture \.wayLoop\[data-shows\] \{\s*opacity: 1;\s*\}/.test(sheet) && (sheet.match(/\.wayLoop\b[^{]*\{[^}]*\bopacity:/g) ?? []).length === 2 && !/\.wayLoop\b[^{]*\{[^}]*\b(?:transition|animation)/.test(sheet),
  'the film may be seen before it has a frame of its own to draw, or is not put back');

// A film is a layer of its own to Chrome's engine, and the rest picture over one was drawn apart from the picture and
// softer than it is today. Clipped to nothing at rest, the film lies under nothing. Hidden, it never moved in Safari's
// engine for Linux.
const rules = sheet.match(/[^{}]*\.wayLoop\b[^{}]*\{[^}]*\}/g) ?? [];
check('a film whose way is at rest, and one that cannot be played, is clipped to nothing, so that the rest picture is drawn as it was before the way woke, and is never hidden or taken out of the drawing; awake it is whole (ProjectView.tsx, ProjectView.module.css)',
  /const rests = !want && colour <= 0;\s*v\.toggleAttribute\('data-unclipped', !rests\);/.test(view) && (view.match(/data-unclipped/g) ?? []).length === 2
  && /if \(!v \|\| v\.error\) \{\s*for \(const mark of \['data-shows', 'data-unclipped'\]\) v\?\.removeAttribute\(mark\);/.test(view)
  && /\.wayPicture \.wayLoop\[data-unclipped\] \{\s*clip-path: none;\s*\}/.test(sheet) && (sheet.match(/\.wayLoop\b[^{]*\{[^}]*\bclip-path:/g) ?? []).length === 2
  && !rules.some((r) => /\b(?:visibility|content-visibility)\s*:|\bdisplay:\s*none\b/.test(r)),
  `${rules.length} rules name the film; ${(sheet.match(/\.wayLoop\b[^{]*\{[^}]*\bclip-path:/g) ?? []).length} of them clip it`);

check('the film is silent and in its place, turns for ever, has no controls and does not start by itself, and is kept from the keyboard and from what is read aloud (ProjectView.tsx)',
  ['muted', 'loop', 'playsInline', 'disablePictureInPicture', 'disableRemotePlayback'].every((w) => new RegExp(` ${w}(?= |/>)`).test(own)) && / aria-hidden="true"/.test(own) && / preload="auto"/.test(own)
  && !/\b(?:controls|autoPlay|tabIndex|aria-label|poster)\b/.test(own),
  own.slice(0, 200) || 'no film');

// A card's own figures (renderer.ts does not hand them out), kept the same in both files.
const figure = (text, name) => (text.match(new RegExp(`\\bconst ${name} = ([^;]+);`)) ?? [])[1];
const metal = lines('src/metal/renderer.ts');
check("the film is waited for and watched by a card's own figures (EARLY and SEEK_WAIT in ProjectView.tsx and in src/metal/renderer.ts)",
  ['EARLY', 'SEEK_WAIT'].every((name) => !!figure(view, name) && figure(view, name) === figure(metal, name)),
  ['EARLY', 'SEEK_WAIT'].map((name) => `${name}: ${figure(view, name) ?? 'none'} on the way on, ${figure(metal, name) ?? 'none'} on a card`).join('; '));

check('the room behind a page does not dim for a loop: it takes a film that turns for ever for none (atmosphere.ts)',
  /const played = \(e: Event\) => \{ if \(e\.target instanceof HTMLMediaElement && !e\.target\.loop\) film = e\.target; \};/.test(room),
  "a way on's loop would take the room's light as his film does");

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
