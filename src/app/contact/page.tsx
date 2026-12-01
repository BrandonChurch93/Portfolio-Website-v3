import type { Metadata } from 'next';
import { ContactPage } from '../../components/ContactPage';
import { SHARE } from '../../config/share';
import { SITE_NAME } from '../../config/site';
import { contact } from '../../content/contact';
import { CONTACT_PAGE } from '../../content/site-pages';

// The page Contact has to itself (the review of Nov 28, number 175). Its name in the tab is Contact's own title, a
// stand in and his to write, and a shared link is named the same. What else a shared link shows is the site's own
// (src/config/share.ts).
const TITLE = `${contact.title} · ${SITE_NAME}`;
export const metadata: Metadata = {
  title: contact.title,
  alternates: { canonical: CONTACT_PAGE },
  openGraph: { ...SHARE.openGraph, title: TITLE, url: CONTACT_PAGE },
  twitter: { ...SHARE.twitter, title: TITLE },
};

export default function Page() {
  return <ContactPage />;
}
