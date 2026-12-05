// The way on at the foot of a project's page (projectOf in src/content/projects.ts), held to its rule (number 370):
// on every real project's page the project before and the project after are real projects with a page of their
// own. A stand in with no page opens the page of all his work, and nothing on a page shows that until somebody
// presses it: this is where a category that loses a real project, or gains its first, turns red.
// Since Dec 4 no category holds a stand in, and the stand ins that keep a page (stood in src/content/work.ts) have
// no card on the site: such a page still opens, by its address, with nothing before or after it. Both are held here.
// It also holds every real project's page to a picture of its own (drawn in src/content/projects.ts): such a page
// draws no place that is still waited for, so one whose places are all waited for would have nothing in its frame.
//
//   node scripts/check-way-on.mjs
//
// Prints PASS or FAIL for each page and exits with 1 on any failure.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// projects.ts and work.ts are TypeScript, and not every Node the site builds on runs TypeScript as it stands: on
// Node 20 this check, as first written, did not start. So the repository's own TypeScript first writes the two out
// as plain scripts, into a folder of the machine's own that is taken away again, and the check reads those.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const plain = mkdtempSync(path.join(tmpdir(), 'check-way-on-'));
let drawn, projectOf, projects, ALL_WORK, catalog, stood;
try {
  const tsc = path.join(root, 'node_modules/typescript/lib/tsc.js');
  execFileSync(process.execPath, [tsc, '--ignoreConfig', '--module', 'commonjs', '--target', 'es2022', '--skipLibCheck', '--outDir', plain, path.join(root, 'src/content/projects.ts')], { stdio: 'inherit' });
  writeFileSync(path.join(plain, 'package.json'), '{ "type": "commonjs" }\n');
  const load = createRequire(path.join(plain, 'check.cjs'));
  ({ drawn, projectOf, projects } = load('./projects.js'));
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

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
