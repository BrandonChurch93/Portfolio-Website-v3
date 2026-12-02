'use client';

import Link from 'next/link';
import type { MouseEvent } from 'react';
import { HOME } from '../config/site';
import { contact } from '../content/contact';
import { hero } from '../content/hero';
import { CONTACT_PAGE, foot as words, nav } from '../content/site-pages';
import { ALL_WORK } from '../content/work';
import { useCarry } from './ending';
import { FootLight } from './FootLight';
import { aside, useAway } from './useAway';
import styles from './SiteFoot.module.css';

// Hands the keyboard to a place in the page, as a browser does when it follows a link to that place: nothing there
// is ringed, and the next Tab starts from it. The place can take the keyboard only for as long as it has it, so a
// press of the pointer on it still gives it nothing and Tab does not stop on it.
function land(place: HTMLElement | null) {
  if (!place || document.activeElement === place) return;
  const own = place.hasAttribute('tabindex'), ring = place.style.outline;
  const leave = () => {
    if (!own) place.removeAttribute('tabindex');
    place.style.outline = ring;
    if (!place.getAttribute('style')) place.removeAttribute('style');
  };
  if (!own) place.tabIndex = -1;
  place.style.outline = 'none';
  place.addEventListener('blur', leave, { once: true });
  place.focus({ preventScroll: true });
  if (document.activeElement === place) return;
  place.removeEventListener('blur', leave);
  leave();
}

// The foot of every page (BRIEF.md, Open 35): who he is at the left, where the site goes and where else he can be
// found at the right, and under a hairline the line that says who made it and a way back to the top. The same on
// every page. On the home page it is sized on the page's own board, so it grows with the screen as everything
// over it does. board: another page drawn on that board (Contact's own) keeps the foot to the board's width.
export function SiteFoot({ here = 'page', board }: { here?: 'home' | 'work' | 'page' | 'contact'; board?: boolean }) {
  const away = useAway();
  // A page opened with the address's ending keeps it on the links to this site's pages, and on the going that is
  // done for them here (./ending.tsx). The links that leave the site and the file handed for download are as they
  // were.
  const keep = useCarry();
  const out = (href: string) => (href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {});
  // The page goes up and the keyboard goes up with it, to the start of the page's main block, where the page's own
  // "Skip to content" puts it: the next Tab is the first control of the page's content, and Shift and Tab the last
  // of the navigation. Left at the foot, the next Tab left the page, and Shift and Tab threw the page back down.
  // Not to the navigation itself: it stays on the screen for as long as it holds the keyboard.
  // The address goes up with the page. A place it still names (as /#contact, which an older link may still ask
  // for) comes off it as a new entry, before the page moves, so the Back button returns to that place and a reload
  // shows the top.
  const up = () => {
    if (location.hash) history.pushState(null, '', location.pathname + location.search);
    scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    land(document.querySelector<HTMLElement>('main'));
  };
  // The router does not take a link to the address the page is already at: Home did nothing on the home page and
  // All work did nothing on the page of all his work. There the foot does the going. A link to the page it stands
  // on goes up, as the name in the navigation does on the home page. Contact leads to the page Contact has to
  // itself (number 175 of the review of Nov 28) and no longer down the home page: on every page but its own it is
  // a link to another page, and is pressed as Home and All work are (./useAway.ts). A press that asks for a new
  // tab or window stays the browser's.
  const top = (e: MouseEvent) => {
    if (aside(e)) return;
    e.preventDefault();
    up();
  };
  const site = [
    { label: nav.home, href: HOME, now: here === 'home' },
    { label: nav.work, href: ALL_WORK, now: here === 'work' },
    { label: words.contact, href: CONTACT_PAGE, now: here === 'contact' },
  ];
  return (
    <footer className={styles.foot} data-here={here} data-board={board ? '' : undefined}>
      <FootLight />
      <div className={styles.who}>
        <p className={styles.name}>{hero.name}</p>
        <p className={styles.role}>{hero.role}</p>
        <p className={styles.based}>{contact.based}</p>
      </div>
      <div className={styles.group}>
        <p className={styles.label} id="foot-site">{words.site}</p>
        <ul aria-labelledby="foot-site">
          {site.map((l) => <li key={l.label}><Link href={keep(l.href)} aria-current={l.now ? 'page' : undefined} onClick={l.now ? top : away(keep(l.href))}>{l.label}</Link></li>)}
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
