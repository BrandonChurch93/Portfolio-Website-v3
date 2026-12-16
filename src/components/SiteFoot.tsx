'use client';

import Link from 'next/link';
import type { MouseEvent } from 'react';
import { HOME } from '../config/site';
import { contact } from '../content/contact';
import { hero } from '../content/hero';
import { CONTACT_PAGE, foot as words, nav } from '../content/site-pages';
import { ALL_WORK } from '../content/work-links';
import { useCarry } from './ending';
import { FootLight } from './FootLight';
import { FootName } from './FootName';
import { aside, useAway } from './useAway';
import styles from './SiteFoot.module.css';

// Only the visitor who asks for Share fetches the chooser. The standalone film pages use the same file.
async function share(e: MouseEvent<HTMLButtonElement>) {
  const button = e.currentTarget, file = '/share-page.mjs';
  try {
    const chooser = await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ file);
    if (button.isConnected) chooser.open(button);
  } catch {
    if (button.isConnected) window.prompt('Copy link', location.origin + location.pathname);
  }
}

// Hands the keyboard to a place in the page, as a browser does when it follows a link to that place: nothing there
// is ringed, and the next Tab starts from it. The place can take the keyboard only for as long as it has it, so a
// press of the pointer on it still gives it nothing and Tab does not stop on it.
export function land(place: HTMLElement | null) {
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

// The foot of every page (BRIEF.md, Open 35): his name, in worn metal that stands off the page, with the cursor's
// light on its letters (./FootName.tsx), what he does and where he is, and the ways out of the site. Under a
// hairline the site's own links, the line that says who made it and a way back to the top. The same words in the
// same order on every page. His name is as wide as the foot on a phone. A wider window has it as a signature,
// smaller than the title of the page it closes, and from 1100 px wide half as wide as the foot (Dec 5,
// SiteFoot.module.css). It is laid out the same on every page (Dec 6): the home page, whose foot was a row of its
// own under the pad until then, keeps only its one column's width on a screen too narrow for its board, and the
// cut in the foot's rule where the launch stone stands on it.
// A group's name is kept for a screen reader and is not drawn.
export function SiteFoot({ here = 'page', shareable = here !== 'page' }: { here?: 'home' | 'work' | 'page' | 'contact'; shareable?: boolean }) {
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
  // The ways out of the site stand before the site's own links in the page, as they do on the screen: a keyboard
  // and a screen reader take them in the order they are seen. Each arrow says which way it points (a way out up
  // and to the right, the file down, the way back up, up). Every link's words stand in a box of their own: under
  // the pointer or the keyboard a thin line runs under them toward the arrow, and the arrow takes the light and
  // leans a pixel its way (Dec 7, SiteFoot.module.css).
  // On the home page the rule's light stands in a part of its own: the launch stone stands on the rule there, and
  // that part carries the cut the stone makes in the light (SiteFoot.module.css, its last blocks, says why the
  // light does not carry it itself).
  return (
    <footer className={styles.foot} data-here={here}>
      {here === 'home' ? <span className={styles.cut}><FootLight /></span> : <FootLight />}
      <FootName className={styles.name}>{hero.name}</FootName>
      <p className={styles.role}>{hero.role}</p>
      <p className={styles.based}>{contact.based}</p>
      <div className={`${styles.group} ${styles.out}`}>
        <p className="visually-hidden" id="foot-elsewhere">{words.elsewhere}</p>
        <ul aria-labelledby="foot-elsewhere">
          {contact.foot.links.filter((l) => !('held' in l)).map((l) => <li key={l.label}><a href={l.href} {...out(l.href)} download={l.href.endsWith('.pdf') || undefined}><span className={styles.word}>{l.label}</span><span className={styles.arrow} data-way={l.href.endsWith('.pdf') ? 'down' : 'out'} aria-hidden="true">{l.href.endsWith('.pdf') ? '↓' : '↗'}</span></a></li>)}
        </ul>
      </div>
      <div className={`${styles.group} ${styles.site}`}>
        <p className="visually-hidden" id="foot-site">{words.site}</p>
        <ul aria-labelledby="foot-site">
          {site.map((l) => <li key={l.label}><Link href={keep(l.href)} aria-current={l.now ? 'page' : undefined} onClick={l.now ? top : away(keep(l.href))}><span className={styles.word}>{l.label}</span></Link></li>)}
          {shareable && <li data-share-page=""><button type="button" aria-haspopup="dialog" className={styles.top} onClick={share}><span className={styles.word}>{words.share}</span></button></li>}
        </ul>
      </div>
      <div className={styles.base}>
        <p suppressHydrationWarning>{contact.foot.line} · © {new Date().getFullYear()}</p>
        <button type="button" className={styles.top} onClick={up}><span className={styles.word}>{words.top}</span> <span className={styles.up} aria-hidden="true">↑</span></button>
      </div>
    </footer>
  );
}
