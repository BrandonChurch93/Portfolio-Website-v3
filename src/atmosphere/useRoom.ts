import { useEffect, type RefObject } from 'react';
import { CARD, PLATE_INSET } from '../metal/mask';
import { webgl } from '../world/device';
import type { Look, Quiet } from './atmosphere';

// How round a corner the wall gives what stands on it, in CSS pixels (his number 150). A picture's frame
// (Framed.tsx) gets its own: its metal is a card's, as round as CARD.radius on a card CARD.width wide and
// PLATE_INSET inside its box, so the dark line and both shadows turn where the frame turns. Before, every frame
// got 14, and the big frame's shadow showed a square corner beside the frame's round one. A card of All Work and
// its bar keep 14.
const FRAME = (CARD.radius + PLATE_INSET) / CARD.width;
const corner = (el: Element, width: number) => (el.hasAttribute('data-stands') && el.hasAttribute('data-plate-area') ? width * FRAME : 14);

// Puts a room behind a page (./atmosphere.ts) for as long as the page is there. Whatever on the page is marked
// data-stands, and every card, stands off the wall and throws a shadow. Whatever is marked data-casts is type
// that does.
export function useRoom(page: RefObject<HTMLElement | null>, look: Look | null, quiet: Quiet | null = null): void {
  const fall = quiet?.fall, lamp = quiet?.lamp, film = quiet?.film;
  useEffect(() => {
    const host = page.current;
    if (!look || !host || !webgl()) return;
    let made: { dispose(): void } | null = null, gone = false;
    void import('./atmosphere').then(({ mountAtmosphere }) => {
      if (gone) return;
      made = mountAtmosphere(host, look, () => [...host.querySelectorAll('article, [data-stands]')], corner, () => [...host.querySelectorAll<HTMLElement>('[data-casts]')], fall === undefined || lamp === undefined || film === undefined ? null : { fall, lamp, film });
    });
    return () => { gone = true; made?.dispose(); };
  }, [page, look, fall, lamp, film]);
}
