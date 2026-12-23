import { catalog } from './work';

// Desktop Work groups the Software projects once each. Each topic has its own reading order,
// independent of the full Software list, the phone's AI category and the home page.
export const SOFTWARE = catalog.findIndex(({ id }) => id === 'software');
export const AI = catalog.findIndex(({ id }) => id === 'ai');
const software = catalog[SOFTWARE];
export const topics = [
  {
    id: 'software:ai',
    title: 'AI',
    icon: 'M10 3C9 10 8 11 2 12C8 13 9 14 10 21C11 14 12 13 18 12C12 11 11 10 10 3Z M19 2V8 M16 5H22 M19 16V20 M17 18H21',
    slugs: ['generative-ui-github', 'ask-the-claude-docs', 'design-system-extractor', 'proactive-ui-for-ai-glasses'],
  },
  {
    id: 'software:interactive-3d',
    title: 'Interactive 3D',
    icon: 'M12 2 21 7 21 17 12 22 3 17 3 7Z M3.6 7.3 12 12 20.4 7.3 M12 12V21.4',
    slugs: ['kestrel', 'desktop-pc-builder', 'christmas-tree-builder', 'snow-globe-seasons', 'meridian', 'crypto-dex-app'],
  },
  {
    id: 'software:front-end',
    title: 'Front end',
    icon: 'M7 6.5 1.5 12 7 17.5 M17 6.5 22.5 12 17 17.5 M14.5 3 9.5 21',
    slugs: ['modern-softworks', 'hero-animation-builder', 'micro-interactions-library'],
  },
].map(({ id, title, icon, slugs }) => {
  const items = slugs.map((slug) => {
    const item = software.items.find((project) => project.slug === slug);
    if (!item) throw new Error(`Not a Software project in ${title}: ${slug}`);
    return item;
  });
  return { id, title, icon, items };
}).filter(({ items }) => items.length > 0);

// Stable view ids drive the cards, transitions and Back. Only the desktop Index folds AI into
// Software. Keep a direct route to AI wherever the expandable control is unavailable.
export const views = [...catalog, ...topics.map(({ id, title, items }) => ({
  id, name: `${software.name} · ${title}`, kind: 'topic' as const, items,
}))];
const aiTopic = views.findIndex(({ id }) => id === 'software:ai');
export const desktopCatalog = catalog.filter((_, i) => i !== AI);
export const primaryOf = (index: number): number => index < catalog.length ? index : SOFTWARE;

export function viewFor(index: number, desktop: boolean): number {
  if (desktop) return index === AI ? aiTopic : index;
  return index === aiTopic ? AI : primaryOf(index);
}

if (typeof window === 'undefined') {
  const grouped = topics.flatMap(({ items }) => items);
  if (grouped.length !== software.items.length || new Set(grouped).size !== grouped.length) {
    throw new Error('Assign each Software project to exactly one topic');
  }
  const ai = catalog[AI]?.items ?? [], nested = views[aiTopic]?.items ?? [];
  if (ai.length !== nested.length || ai.some((item) => !nested.includes(item))) {
    throw new Error('Keep the same AI projects available on every screen');
  }
}
