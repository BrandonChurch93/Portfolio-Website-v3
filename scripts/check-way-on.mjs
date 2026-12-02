// The way on at the foot of a project's page (projectOf in src/content/projects.ts), held to its rule (number 370):
// on every real project's page the project before and the project after are real projects with a page of their
// own, and a stand in's own page keeps the cards of its category beside it. A stand in with no page opens the page
// of all his work, and nothing on a page shows that until somebody presses it: this is where a category that loses
// a real project, or gains its first, turns red.
//
//   node scripts/check-way-on.mjs
//
// Prints PASS or FAIL for each page and exits with 1 on any failure.
import { registerHooks } from 'node:module';

// projects.ts asks for './work' with no ending, as the site's sources do, and Node wants the ending: a file of the
// site's own that is not found is asked for again as .ts.
registerHooks({
  resolve(specifier, context, nextResolve) {
    try { return nextResolve(specifier, context); } catch (error) {
      if (/^\.\.?\//.test(specifier)) return nextResolve(`${specifier}.ts`, context);
      throw error;
    }
  },
});
const { projectOf, projects } = await import('../src/content/projects.ts');
const { ALL_WORK, catalog } = await import('../src/content/work.ts');

let failed = 0;
const check = (name, ok, found) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `: ${found}`}`);
  if (!ok) failed += 1;
};

const cards = catalog.flatMap((c) => c.items);
const standIn = (slug) => !!cards.find((i) => i.slug === slug)?.standIn;
// A card has a page when it names one at its own address and projects.ts holds that page.
const paged = (item) => !!item && item.page === `${ALL_WORK}/${item.slug}` && projects.some((p) => p.slug === item.slug);
const said = (item) => (item ? `"${item.name}"${item.standIn ? ', a stand in' : ''}${paged(item) ? '' : ', with no page'}` : 'none');

const real = projects.filter((p) => !standIn(p.slug)), stood = projects.filter((p) => standIn(p.slug));
check('projects.ts holds the pages of real projects', real.length > 0, `found ${real.length}`);

for (const { slug } of real) {
  const { prev = null, next = null } = projectOf(slug) ?? {};
  const good = (to) => paged(to) && !to.standIn && to.slug !== slug;
  check(`${slug}: the project before and the project after are two real projects with a page`, good(prev) && good(next) && prev.slug !== next.slug, `before ${said(prev)}, after ${said(next)}`);
}

// A stand in's page is for judging the layout: the cards before and after it in its own category, going round.
for (const { slug } of stood) {
  const own = catalog.find((c) => c.items.some((i) => i.slug === slug)).items, at = own.findIndex((i) => i.slug === slug), n = own.length;
  const want = [own[at - 1] ?? (n > 2 ? own[n - 1] : null), own[at + 1] ?? (n > 2 ? own[0] : null)], { prev = null, next = null } = projectOf(slug) ?? {};
  check(`${slug}, a stand in's page: the cards before and after it in its own category`, prev?.slug === want[0]?.slug && next?.slug === want[1]?.slug, `before ${said(prev)}, after ${said(next)}`);
}

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
