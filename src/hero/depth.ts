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
// lamp says: slower than the lamp itself, so the sky has weight. `cover` is the board's attribute while this is on.
// `fade` is how far in from each side the sky's own light dies away where the sky fills the screen's width: its
// canvas draws it so (sky/index.ts, SkyPlan.sides), to nothing at the canvas's edge, so the side the sky has left
// is the page's ground and never a cut edge. It is twice the sky's reach and no wider: with the pointer still it is
// the one thing on the first screen that differs from the page without the depth, so it is kept narrow. `wide` is
// the screen wider than the board, where the sky's box fades at its sides and the field's stars go on beside it
// (HeroLab.module.css, sky/sides.ts).
export const DEPTH = {
  sky: { x: 12, up: 8 },
  far: { x: 5, up: 0 },
  ease: 5,
  fade: 24,
  cover: 'data-depth',
  wide: '(min-width: 2401px)',
} as const;

export function depthWanted(query: URLSearchParams): boolean {
  if (query.get(DEPTH_PARAM) === '0' || handheld()) return false;
  return matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// How far in the sky's two sides die away, in units of the board, on this screen: `fade` where the depth is on and
// the sky fills the screen's width, and nothing anywhere else.
export function depthFade(query: URLSearchParams): number {
  return depthWanted(query) && !matchMedia(DEPTH.wide).matches ? DEPTH.fade : 0;
}

type Layer = { els: () => Iterable<HTMLElement>; by: { x: number; up: number }; x: number; y: number };

// Only a transform is written, and only when it has changed by a whole pixel of the screen: no canvas is drawn
// again for it, and a still pointer costs nothing. A whole pixel keeps every star as sharp as it is at rest.
// The sky is one sheet. Where it fills the screen's width, what is in its box is slid and the box stays; the
// canvas's own two sides hold no light (`fade`). On a screen wider than the board the box itself is slid, so the
// fade of its sides goes with it, and so are the stars beside it (`beside`, sky/sides.ts, which paints them that
// much wider at the screen's edges): a star under the faded side is the sky's own star in the same place, and
// stays so.
export function mountDepth(board: HTMLElement, sky: HTMLElement, beside: HTMLElement | null, city: HTMLElement): () => void {
  if (!depthWanted(new URLSearchParams(location.search))) return () => {};
  let u = board.offsetWidth / BOARD.w, seen = true, far: HTMLElement | null = null;
  const sized = new ResizeObserver(() => { u = board.offsetWidth / BOARD.w; });
  sized.observe(board);
  const watch = new IntersectionObserver((e) => { seen = e[e.length - 1].isIntersecting; });
  watch.observe(sky);
  const wide = matchMedia(DEPTH.wide);
  const inside = (): HTMLElement[] => Array.from(sky.children) as HTMLElement[];
  const stars = (): HTMLElement[] => (beside ? (Array.from(beside.children) as HTMLElement[]) : []);
  const sheet: Layer = { els: () => (wide.matches ? [sky, ...stars()] : inside()), by: DEPTH.sky, x: 0, y: 0 };
  const town: Layer = { els: () => { if (!far?.isConnected) far = city.querySelector<HTMLElement>(`canvas[${FAR_MARK}]`); return far ? [far] : []; }, by: DEPTH.far, x: 0, y: 0 };
  const layers = [sheet, town];
  board.setAttribute(DEPTH.cover, '');
  // Where the pointer is, eased: across from -1 at the left to 1 at the right, and up from 0 at the foot to 1 at the top.
  let ax = 0, ay = 0, count = 0;
  const put = (l: Layer, x: number, y: number) => {
    let n = 0;
    for (const el of l.els()) {
      // A plain canvas and the sky's box are given a layer of their own, so that sliding them paints nothing. What
      // is in the sky's box has one already.
      if (el.parentElement !== sky && !el.style.willChange) el.style.willChange = 'translate';
      el.style.translate = x || y ? `${x}px ${y}px` : '';
      n++;
    }
    // A layer not there yet is asked again.
    if (n) { l.x = x; l.y = y; count++; }
  };
  const bare = (el: HTMLElement) => { el.style.translate = ''; el.style.willChange = ''; };
  // A window dragged across that width: the sheet is let go as it was held, and held the other way at the next frame.
  const turned = () => { [sky, ...inside(), ...stars()].forEach(bare); sheet.x = sheet.y = 0; };
  wide.addEventListener('change', turned);
  // The stars beside the sky are painted again when the window or the sky changes: the new ones go where the sky is.
  const again = beside ? new MutationObserver(() => { if (sheet.x || sheet.y) put(sheet, sheet.x, sheet.y); }) : null;
  if (beside) again?.observe(beside, { childList: true });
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
    again?.disconnect();
    wide.removeEventListener('change', turned);
    board.removeAttribute(DEPTH.cover);
    turned();
    for (const el of town.els()) bare(el);
  };
}
