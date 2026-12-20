import { catalog } from './work';

// Only the desktop Work page offers these narrower views of Software. They do not add categories to
// the bar or change where a project lives. A project can appear in both, in its usual Software order.
export const SOFTWARE = catalog.findIndex(({ id }) => id === 'software');
const software = catalog[SOFTWARE];
export const topics = [
  {
    id: 'software:live-3d',
    title: 'Live 3D',
    icon: 'M12 2 21 7 21 17 12 22 3 17 3 7Z M3.6 7.3 12 12 20.4 7.3 M12 12V21.4',
    slugs: ['kestrel', 'desktop-pc-builder', 'snow-globe-seasons', 'meridian', 'crypto-dex-app', 'proactive-ui-for-ai-glasses', 'christmas-tree-builder'],
  },
  {
    id: 'software:builders',
    title: 'Builders',
    icon: 'M12 2.7 22 8 12 13.3 2 8Z M2 12.1l10 5.3 10-5.3 M2 16.2l10 5.3 10-5.3',
    slugs: ['hero-animation-builder', 'desktop-pc-builder', 'christmas-tree-builder'],
  },
].map(({ id, title, icon, slugs }) => {
  const items = software.items.filter((item) => slugs.includes(item.slug));
  if (typeof window === 'undefined' && items.length !== slugs.length) throw new Error(`Check the Software projects in ${title}`);
  return { id, title, icon, items };
}).filter(({ items }) => items.length > 1);

// The cards, changes of view and Back use this longer list. Only the original keys belong to the Rail,
// the Plate and the Index. An open topic leaves its parent lit.
export const views = [...catalog, ...topics.map(({ id, title, items }) => ({
  id, name: `${software.name} · ${title}`, kind: 'topic' as const, items,
}))];
export const primaryOf = (index: number): number => index < catalog.length ? index : SOFTWARE;
