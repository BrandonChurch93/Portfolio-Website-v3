import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { compactMakingOf } from '../../../../config/compact-made';
import { sharedMakingOf } from '../../../../config/share-made';
import { projectOf } from '../../../../content/projects';
import { ALL_WORK, madePages } from '../../../../content/work';

// Keep the pages plain HTML. Only the published collection is read, once per build. The original film,
// relative assets, CSP and canonical address still belong to each page.
export const dynamic = 'force-static';
export const dynamicParams = false;
const pages = madePages().map((path) => path.slice(ALL_WORK.length + 1, -'/how-its-made'.length));

export function generateStaticParams() {
  return pages.map((slug) => ({ slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = pages.includes(slug) && projectOf(slug);
  if (!project) return new Response(null, { status: 404 });
  const dir = join(process.cwd(), 'public', 'how-its-made', project.page.slug);
  const source = await readFile(join(dir, 'index.html'), 'utf8');
  const page = await compactMakingOf(source, dir);
  return new Response(sharedMakingOf(page, project.item, project.page.sub), {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}
