import { useRouter } from 'next/navigation';
import type { MouseEvent } from 'react';

// A press that asks for a new tab or window. It stays the browser's.
export const aside = (e: MouseEvent) => e.metaKey || e.ctrlKey || e.shiftKey || e.altKey;

// The press of a link that leads to another page and is the router's to take: a link of the foot (SiteFoot.tsx), and
// a button that is such a link (MetalButton.tsx). The keyboard's arrival on a link that is out of sight glides the
// page to it (src/styles/global.css), and a press before that glide had ended opened the new page off its place:
// Chrome's engine adds the step the glide has just made to the place the router puts the page at, so Contact stood
// past its place, and Home and All work below their top. The page is told to stand where it is, and the going is
// done here one frame of the page later: told to stand and put with no frame between, the page still lands a step
// off. A page that is not being drawn makes no frame, so there the link goes as it always has.
export function useAway() {
  const router = useRouter();
  return (href: string) => (e: MouseEvent) => {
    if (aside(e) || document.hidden) return;
    e.preventDefault();
    scrollTo({ top: scrollY, left: scrollX, behavior: 'instant' });
    requestAnimationFrame(() => router.push(href));
  };
}
