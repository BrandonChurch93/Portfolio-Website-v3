'use client';

import Link from 'next/link';
import type { MouseEvent } from 'react';
import { HOME } from '../config/site';
import { contact } from '../content/contact';
import { hero } from '../content/hero';
import { foot as words, nav } from '../content/site-pages';
import { ALL_WORK } from '../content/work';
import { FootLight } from './FootLight';
import styles from './SiteFoot.module.css';

// The id the Contact section carries (src/components/lab/ContactLab.tsx).
const CONTACT = 'contact';

// The foot of every page (BRIEF.md, Open 35): who he is at the left, where the site goes and where else he can be
// found at the right, and under a hairline the line that says who made it and a way back to the top. The same on
// every page. On the home page it is sized on the page's own board, so it grows with the screen as everything
// over it does.
export function SiteFoot({ here = 'page' }: { here?: 'home' | 'work' | 'page' }) {
  const out = (href: string) => (href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {});
  const up = () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  // The router does not take a link to the address the page is already at: Home did nothing on the home page, All
  // work did nothing on the page of all his work, and Contact worked once, since its first press leaves the address
  // naming it. Nor does it move the page when a press changes more of the address than the place it names: with a
  // query in the address Contact did nothing at all. There the foot does the going. A link to the page it stands
  // on goes up, as the name in the navigation does on the home page. Contact is the router's from the page's plain
  // address, so the address and the Back button are as they were. From any other address of the home page it is
  // the foot's, by the call the router itself makes, and the address stays as it is. A press that asks for a new
  // tab or window stays the browser's.
  const aside = (e: MouseEvent) => e.metaKey || e.ctrlKey || e.shiftKey || e.altKey;
  const top = (e: MouseEvent) => {
    if (aside(e)) return;
    e.preventDefault();
    up();
  };
  const toContact = (e: MouseEvent) => {
    if (here !== 'home' || aside(e) || !(location.hash || location.search)) return;
    e.preventDefault();
    document.getElementById(CONTACT)?.scrollIntoView();
  };
  const site = [
    { label: nav.home, href: HOME, now: here === 'home' },
    { label: nav.work, href: ALL_WORK, now: here === 'work' },
    { label: words.contact, href: `${HOME}#${CONTACT}`, now: false, press: toContact },
  ];
  return (
    <footer className={styles.foot} data-here={here}>
      <FootLight />
      <div className={styles.who}>
        <p className={styles.name}>{hero.name}</p>
        <p className={styles.role}>{hero.role}</p>
        <p className={styles.based}>{contact.based}</p>
      </div>
      <div className={styles.group}>
        <p className={styles.label} id="foot-site">{words.site}</p>
        <ul aria-labelledby="foot-site">
          {site.map((l) => <li key={l.label}><Link href={l.href} aria-current={l.now ? 'page' : undefined} onClick={l.now ? top : l.press}>{l.label}</Link></li>)}
        </ul>
      </div>
      <div className={styles.group}>
        <p className={styles.label} id="foot-elsewhere">{words.elsewhere}</p>
        <ul aria-labelledby="foot-elsewhere">
          {contact.foot.links.filter((l) => !('held' in l)).map((l) => <li key={l.label}><a href={l.href} {...out(l.href)} download={l.href.endsWith('.pdf') || undefined}>{l.label}</a></li>)}
        </ul>
      </div>
      <div className={styles.base}>
        <p suppressHydrationWarning>{contact.foot.line} · © {new Date().getFullYear()}</p>
        <button type="button" className={styles.top} onClick={up}>{words.top} <span aria-hidden="true">↑</span></button>
      </div>
    </footer>
  );
}
