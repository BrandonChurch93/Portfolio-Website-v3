import { registry } from '../hooks/registry';
import { approach } from '../lamp/drift';
import { lamp } from '../lamp/lamp';
import { clock } from '../world/clock';
import { handheld } from '../world/device';
import { FAR_MARK } from '../pieces/world/layout';
import { BOARD } from './board';

// Depth on the first screen (a trial, Dec 4: "feel more premium", "while not losing any performance"). What lies
// behind the world answers the pointer: the sky most, the far city under the towers less. The world itself is the
// thing they turn about and is never moved, nor is its host, so the core and the stream out of it stay where they
// are to the pixel, and his words stay where he reads them.
// It is on a desktop with a mouse. A phone, an iPad and reduced motion are without it, and so is ?depth=0.
export const DEPTH_PARAM = 'depth';

// How far each layer goes, in units of the board. `x` is each way from where it rests, with the pointer at a side of
// the screen. `up` is how far it rises with the pointer at the top of the screen, and with the pointer at the foot
// it is where it rests: the sky's top is the top of the page, so it is never brought down from there. The far city
// stands on the world's ground and goes sideways only. `ease` is how fast, a second, a layer comes to where the
// lamp says: slower than the lamp itself, so the sky has weight. `cover` is the board's attribute while this is on:
// where the sky fills the screen's width its two sides die away into the page (HeroLab.module.css), over more than
// `x`, so the side the sky has left is never a cut edge.
export const DEPTH = {
  sky: { x: 12, up: 8 },
  far: { x: 5, up: 0 },
  ease: 5,
  cover: 'data-depth',
} as const;

export function depthWanted(query: URLSearchParams): boolean {
  if (query.get(DEPTH_PARAM) === '0' || handheld()) return false;
  return matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
}

type Layer = { els: () => Iterable<HTMLElement>; by: { x: number; up: number }; x: number; y: number; own?: boolean };

// Only a transform is written, and only when it has changed by a whole pixel of the screen: no canvas is drawn
// again for it, and a still pointer costs nothing. A whole pixel keeps every star as sharp as it is at rest.
export function mountDepth(board: HTMLElement, sky: HTMLElement, city: HTMLElement): () => void {
  if (!depthWanted(new URLSearchParams(location.search))) return () => {};
  let u = board.offsetWidth / BOARD.w, seen = true, far: HTMLElement | null = null;
  const sized = new ResizeObserver(() => { u = board.offsetWidth / BOARD.w; });
  sized.observe(board);
  const watch = new IntersectionObserver((e) => { seen = e[e.length - 1].isIntersecting; });
  watch.observe(sky);
  const layers: Layer[] = [
    { els: () => sky.children as Iterable<HTMLElement>, by: DEPTH.sky, x: 0, y: 0 },
    { els: () => { if (!far?.isConnected) far = city.querySelector<HTMLElement>(`canvas[${FAR_MARK}]`); return far ? [far] : []; }, by: DEPTH.far, x: 0, y: 0, own: true },
  ];
  board.setAttribute(DEPTH.cover, '');
  // Where the pointer is, eased: across from -1 at the left to 1 at the right, and up from 0 at the foot to 1 at the top.
  let ax = 0, ay = 0, count = 0;
  const put = (l: Layer, x: number, y: number) => {
    let n = 0;
    for (const el of l.els()) {
      // A plain canvas is given a layer of its own, so that sliding it paints nothing. The sky's has one already.
      if (l.own && !el.style.willChange) el.style.willChange = 'translate';
      el.style.translate = x || y ? `${x}px ${y}px` : '';
      n++;
    }
    // A layer not there yet is asked again.
    if (n) { l.x = x; l.y = y; count++; }
  };
  const off = clock.onFrame((_t, dt) => {
    if (!seen) return;
    // Where the pointer rests, the layers rest: the lamp's own drift with no pointer is not followed.
    const p = lamp.plates(), tx = (p.x * 2 - 1) * p.led, ty = (1 - p.y) * p.led;
    if (clock.isFrozen()) { ax = tx; ay = ty; } else { ax = approach(ax, tx, DEPTH.ease, dt); ay = approach(ay, ty, DEPTH.ease, dt); }
    const dense = Math.max(1, devicePixelRatio || 1);
    for (const l of layers) {
      // `|| 0` so that nothing is ever minus nothing, which is not what was written last.
      const x = Math.round(ax * l.by.x * u * dense) / dense || 0, y = Math.round(-ay * l.by.up * u * dense) / dense || 0;
      if (x !== l.x || y !== l.y) put(l, x, y);
    }
  });
  registry.tool('depth', () => ({ ax, ay, writes: count, layers: layers.map((l) => [l.x, l.y]) }));
  return () => {
    off();
    sized.disconnect();
    watch.disconnect();
    board.removeAttribute(DEPTH.cover);
    for (const l of layers) for (const el of l.els()) { el.style.translate = ''; if (l.own) el.style.willChange = ''; }
  };
}
