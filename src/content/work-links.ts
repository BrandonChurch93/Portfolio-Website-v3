// A menu, a footer and the two cards beside a project need the link rules, not the whole catalog.
import type { WorkItem, WorkLink } from './work';

// The page of all his work on this site (src/app/work/page.tsx), where "View all work" goes.
export const ALL_WORK = '/work';

// Main links carry an arrow. Two where the project is both an app and a site, one on every other.
export const mainLinks = (item: WorkItem): number => (item.links[0]?.label === 'App' && item.links[1]?.label === 'Site' ? 2 : Math.min(1, item.links.length));

// Cards show every link but Evals. The project page keeps the whole list in its original order.
export const cardLinks = (item: WorkItem): WorkLink[] => item.links.filter((l) => l.label !== 'Evals');
