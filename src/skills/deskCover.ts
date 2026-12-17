import { PIECE_MOUNT } from '../config/site';
import { STILLS } from '../config/stills';
import { handheld } from '../world/device';

// A jump can reach Skills while the desktop is still making its first frame. Give a fast desk
// the whole turn. Only a visitor actually looking at the empty place needs the kept picture.
const WAIT = 450;

export function deskCover(skills: HTMLElement, desk: HTMLElement) {
  if (handheld() || typeof IntersectionObserver === 'undefined') return;
  const picture = skills.querySelector<HTMLElement>('[data-still="desk"]');
  const image = picture?.querySelector('img');
  if (!picture || !image) return;
  let needed = false, timer = 0, fade: Animation | undefined;
  const clear = () => picture.removeAttribute('data-cover');
  const watch = new IntersectionObserver((entries) => {
    window.clearTimeout(timer);
    if (!needed || !entries[entries.length - 1].isIntersecting) return;
    timer = window.setTimeout(() => {
      if (!image.hasAttribute('src')) image.src = STILLS.desk.file;
      picture.setAttribute('data-cover', '');
    }, WAIT);
  });
  return {
    show(want: boolean) {
      if (want === needed) return;
      needed = want;
      if (want) { fade?.cancel(); watch.observe(desk); return; }
      watch.disconnect();
      window.clearTimeout(timer);
      if (!picture.hasAttribute('data-cover')) return;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { clear(); return; }
      // The live piece comes up in this same time (PieceView.tsx). Never wait on the picture.
      fade = picture.animate([{ opacity: 1 }, { opacity: 0 }], { duration: PIECE_MOUNT.fade, easing: 'ease-out' });
      fade.onfinish = clear;
    },
    dispose() {
      needed = false;
      watch.disconnect();
      window.clearTimeout(timer);
      fade?.cancel();
      clear();
    },
  };
}
