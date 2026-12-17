import { LAMP, QUIET } from '../config/gates';
import type { Told } from '../whole/hub';
import { clock } from '../world/clock';

// Skills on a screen of the gates (src/config/gates.ts). No stream is drawn in Skills there. The pour from the
// smelter strikes the desk lamp at the section's head, and the desk, which is one picture there, is the lit one
// from that strike on: until then a picture of the desk in the room's light alone lies over it
// (src/components/lab/SkillsLab.tsx), and this says when it goes. Each row's thing, a picture too, stands dim
// until the page has brought its row up to the line the stream's leading end keeps on the screen, and comes up
// quietly then. Scrolled back, each goes back as it came.
// Where no stream runs the desk is lit, and for a visitor who asked for less motion every thing is lit from the
// start. Nothing here is drawn: it writes two marks, and the style sheet does the rest.
export function mountSkillsGate(host: HTMLElement, section: HTMLElement, told: Told): () => void {
  const desk = section.querySelector<HTMLElement>('[data-still="desk"] img');
  const rows = [...section.querySelectorAll<HTMLElement>('[data-part="row"]')];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  section.dataset.gate = '';

  // The lamp: how far along the stream's route the place on its shade is, and whether the leading end is there.
  // It is asked again whenever the stream is planned again.
  let at = 0, stale = true;
  const again = () => { stale = true; };
  const planned = new MutationObserver(again), sized = new ResizeObserver(again);
  planned.observe(host, { attributes: true, attributeFilter: ['data-stream'] });
  sized.observe(host);
  const look = () => {
    const runs = host.dataset.stream === 'on';
    if (runs && stale && desk) {
      const h = host.getBoundingClientRect(), d = desk.getBoundingClientRect();
      at = told.nearest(d.left - h.left + LAMP.x * d.width, d.top - h.top + LAMP.y * d.height);
      stale = !(at > 0);
    }
    const lit = !runs || (!stale && told.head() >= at - 1);
    if (lit !== (section.dataset.lamp === 'on')) { if (lit) section.dataset.lamp = 'on'; else delete section.dataset.lamp; }
  };
  // Looked at once a frame, and only while the desk is near the screen.
  let off: (() => void) | null = null;
  const near = new IntersectionObserver((all) => {
    const is = all.some((e) => e.isIntersecting);
    if (is && !off) { stale = true; off = clock.onFrame(look, true); }
    else if (!is && off) { off(); off = null; }
  }, { rootMargin: '50% 0px' });
  if (desk) near.observe(desk);
  look();

  // The things: a row is reached when its top has come up to the line.
  const reached = new IntersectionObserver((all) => {
    for (const e of all) (e.target as HTMLElement).toggleAttribute('data-lit', e.isIntersecting || e.boundingClientRect.top < 0);
  }, { rootMargin: `0px 0px ${-Math.round((1 - QUIET.line) * 100)}% 0px` });
  if (calm) for (const row of rows) row.dataset.lit = '';
  else for (const row of rows) reached.observe(row);

  return () => {
    off?.();
    near.disconnect();
    reached.disconnect();
    planned.disconnect();
    sized.disconnect();
    delete section.dataset.gate;
    delete section.dataset.lamp;
    for (const row of rows) delete row.dataset.lit;
  };
}
