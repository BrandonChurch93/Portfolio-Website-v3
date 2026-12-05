import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProjectSchema } from '../../../components/PageSchema';
import { ProjectView } from '../../../components/ProjectView';
import { SHARE, pictureAt } from '../../../config/share';
import { SITE_NAME } from '../../../config/site';
import { drawn, projectOf, projects, standsIn, wayOn } from '../../../content/projects';
import { ALL_WORK, SHARE_SIZE, sharePicture } from '../../../content/work';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const found = projectOf((await params).slug);
  // No such project: the title is the missing page's own (src/app/not-found.tsx). With nothing said here the
  // browser's tab took the home page's title once the page had loaded.
  if (!found) return { title: 'Not found' };
  const { item, page } = found, url = `${ALL_WORK}/${page.slug}`;
  // Its own picture at the size link previews ask for, where it has one (npm run share). Else the hero's.
  const file = sharePicture(item), own = file && pictureAt(file);
  const images = own ? [{ url: own, width: SHARE_SIZE.w, height: SHARE_SIZE.h, type: 'image/jpeg', alt: item.picture.alt }] : SHARE.openGraph.images;
  const title = `${item.name} · ${SITE_NAME}`;
  return {
    title: item.name,
    description: page.sub,
    alternates: { canonical: url },
    // A stand in's page is for judging the layout, and is never for a search engine. A real project's page leaves
    // robots out, so that the layout's rule holds for it (nothing is indexed until the launch). Written here as
    // "undefined" it would replace that rule, and the real projects alone would be open to a search engine.
    ...(standsIn(page.slug) ? { robots: { index: false } } : {}),
    openGraph: { ...SHARE.openGraph, title, description: page.sub, url, images },
    twitter: { ...SHARE.twitter, title, description: page.sub, images: own ? [own] : SHARE.twitter.images },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const found = projectOf((await params).slug);
  if (!found) notFound();
  // The page is handed the shots it draws (drawn, in projects.ts: a real project's page draws no place that is
  // still waited for), and the way on what it draws of the project before and of the project after, and no more
  // (number 416).
  return (
    <>
      <ProjectView page={{ ...found.page, shots: drawn(found.page, found.item) }} item={found.item} prev={wayOn(found.prev)} next={wayOn(found.next)} />
      {!standsIn(found.page.slug) && <ProjectSchema item={found.item} page={found.page} />}
    </>
  );
}
