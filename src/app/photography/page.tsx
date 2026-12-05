import type { Metadata } from 'next';
import { Carried } from '../../components/ending';
import { SiteFoot } from '../../components/SiteFoot';
import { MAIN, SiteNav } from '../../components/SiteNav';
import { photography } from '../../content/site-pages';
import { ALL_WORK } from '../../content/work';
import styles from '../plain.module.css';

// The page his photography has to itself. A small link near the foot of the page of all his work leads here, and
// nothing else does (his thought of Dec 2: "a hidden bonus"). The pictures are his alone to supply. Until he does,
// this is a plain page that says they are coming: the site's own navigation and foot round a few words, and a way
// back. Nothing is drawn here. It is in no sitemap and is kept from search engines until it has something to show.
export const metadata: Metadata = { title: photography.label, robots: { index: false } };

export default function Page() {
  return (
    <>
      <SiteNav here="project" />
      <main id={MAIN} className={`${styles.main} ${styles.inside}`}>
        <p className={styles.label}>{photography.label}</p>
        <h1 className={styles.title}>{photography.title}</h1>
        <p className={styles.note}>{photography.note}</p>
        <div className={styles.links}>
          <Carried href={ALL_WORK} className={styles.link}>← {photography.back}</Carried>
        </div>
      </main>
      <SiteFoot />
    </>
  );
}
