import type { Metadata } from 'next';
import { HomeSchema } from '../components/PageSchema';
import { WholeLab } from '../components/lab/WholeLab';
import { SHARE, TITLE } from '../config/share';

export const metadata: Metadata = { title: { absolute: TITLE }, alternates: { canonical: '/' }, openGraph: { ...SHARE.openGraph, url: '/' } };

// The home page: the hero, Work, Skills and About, and Contact on one page with one stream.
export default function Home() {
  return (
    <>
      <WholeLab />
      <HomeSchema />
    </>
  );
}
