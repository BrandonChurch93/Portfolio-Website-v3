import { registry } from '../hooks/registry';
import { clock } from '../world/clock';
import { mountBeams, type Light } from './beams';
import { SCENE, type Cut, type Sprite } from './plan';
import { listen } from './signal';
import { skyFile, type Place } from './sky';
import styles from './scene.module.css';

// The machine behind the Contact page's form. It fills the slot it is put in and knows nothing of the form but
// where its block stands. Back to front: the kept still (in the page from the start), then, once they are in, the
// sky (one picture, worked out from the plan's numbers), the painted plate, the light's own layer (./beams.ts) and
// the near dune. The shade behind the block is the frame's own: the scene lays none. Under a mouse the pointer is
// a light: what it adds to the plate and to the dune is shown through a soft round window that goes where the
// pointer goes. Where the plan asks for it (SCENE.depth) the layers also slide a little against each other.
// Nothing is painted again from frame to frame: transforms and opacities only. The clock is listened to only while
// something is on its way, so with the pointer at rest and no light rising no line of this runs. Where the plan
// asks for one, a timer sends a light of the array's own now and then with nobody at the page: never in a tab
// that is hidden, off the screen or with reduced motion.
// Which picture this is, and where its things stand, is in ./plan.ts. Its light is in ./beams.ts.

interface Lit {
  layer: HTMLElement;
  reach: HTMLElement;
  hold: HTMLElement;
  img: HTMLImageElement;
  sprite: Sprite;
  was: string;
}

interface Built {
  cut: Cut;
  host: HTMLElement;
  still: HTMLElement;
  live: HTMLElement;
  // The sky as the page shows it, its picture's address, and what is called when the first one can be drawn.
  sky: HTMLImageElement;
  skyUrl: string;
  skyIn: () => void;
  slides: { el: HTMLElement; share: number; was: string }[];
  lits: Lit[];
  light: Light;
  at: Place;
  drawn: string;
}

const make = <K extends keyof HTMLElementTagNameMap>(tag: K, cls: string, parent: Element): HTMLElementTagNameMap[K] => {
  const e = document.createElement(tag);
  e.className = cls;
  parent.appendChild(e);
  return e;
};
const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v));
const pct = (n: number): string => `${(n * 100).toFixed(4)}%`;
// How long a new size has to stand before the sky is drawn for it, in milliseconds.
const SETTLE = 140;

export function mountScene(root: HTMLElement): () => void {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // A mouse, or what moves like one. A finger has no place to rest, so it gets neither the depth nor the light.
  const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches;
  // The layers slide only where the plan asks for it. The light needs no more than the mouse.
  const depth = SCENE.depth && mouse && !reduced;
  const frame = root.closest('[data-contact-frame]');
  const block = frame?.querySelector<HTMLElement>('[data-part="block"]') ?? null;
  const hosts = Array.from(root.querySelectorAll<HTMLElement>('[data-cut]'));
  // As tall as the site's bar (the stylesheet): read where the point of light is placed.
  const bar = make('i', styles.bar, root);
  const built = new Map<HTMLElement, Built>();
  let now: Built | null = null, disposed = false, off: (() => void) | null = null, wait = 0, near = true;
  // The array's own lights: whether they go, the timer for the next, and when somebody was last at the page.
  const own = SCENE.script.idle;
  let idle = own !== null, due = 0, stirred = performance.now();
  // The pointer in the frame, and as shares of the way from the frame's middle to its edges.
  const ptr = { x: 0, y: 0, nx: 0, ny: 0, cx: 0, cy: 0, in: false, seen: false };
  // Where the layers and the light are now, on their way to the pointer.
  const cur = { nx: 0, ny: 0, x: 0, y: 0, set: false };
  let reach = 0;

  const sprite = (parent: Element, cut: Cut, s: Sprite): HTMLElement => {
    const box = make('div', styles.art, parent), img = make('img', styles.sprite, box);
    Object.assign(img.style, { left: pct(s.box[0] / cut.stage[0]), top: pct(s.box[1] / cut.stage[1]), width: pct(s.box[2] / cut.stage[0]), height: pct(s.box[3] / cut.stage[1]) });
    img.alt = '';
    img.decoding = 'async';
    img.src = `${SCENE.dir}/${s.file}`;
    return box;
  };
  const lit = (parent: Element, s: Sprite): Lit => {
    const layer = make('div', `${styles.art} ${styles.lit}`, parent), reachEl = make('div', styles.reach, layer), hold = make('div', styles.hold, reachEl), img = make('img', styles.sprite, hold);
    img.alt = '';
    img.decoding = 'async';
    return { layer, reach: reachEl, hold, img, sprite: s, was: '' };
  };

  const build = (host: HTMLElement): Built | null => {
    const name = host.dataset.cut as keyof typeof SCENE.cuts, cut: Cut | undefined = SCENE.cuts[name], still = host.querySelector<HTMLElement>('img');
    if (!cut || !still) return null;
    const live = make('div', styles.live, host);
    const sky = make('img', styles.sky, live);
    sky.alt = '';
    sky.decoding = 'async';
    const plate = sprite(live, cut, cut.plate), plateLit = mouse ? lit(live, cut.plate) : null;
    const beams = make('div', styles.light, live);
    const dune = sprite(live, cut, cut.dune), duneLit = mouse ? lit(live, cut.dune) : null;
    const lits = [plateLit, duneLit].filter((l): l is Lit => l !== null);
    const slides = [
      { el: sky as HTMLElement, share: SCENE.slide.sky, was: '' },
      { el: plate, share: cut.plate.slide, was: '' },
      { el: beams, share: cut.plate.slide, was: '' },
      { el: dune, share: cut.dune.slide, was: '' },
      ...lits.map((l) => ({ el: l.layer, share: l.sprite.slide, was: '' })),
    ];
    let skyIn = (): void => undefined;
    const skied = new Promise<void>((done) => { skyIn = done; });
    const b: Built = { cut, host, still, live, sky, skyUrl: '', skyIn, slides, lits, light: mountBeams(beams, cut, reduced), at: { w: 0, h: 0, x: 0, y: 0, k: 1 }, drawn: '' };
    // The layers are shown when the sky, the two painted ones and the ray's picture can be drawn, the still stands
    // until then. What the pointer's light adds is asked for after them, and only where there is a mouse.
    const painted = [plate, dune].map((e) => (e.firstElementChild as HTMLImageElement).decode().catch(() => undefined));
    void Promise.all([...painted, skied, b.light.ready]).then(async () => {
      if (disposed) return;
      host.setAttribute('data-in', '');
      if (!lits.length) return;
      await Promise.all(lits.map((l) => { l.img.src = `${SCENE.dir}/${l.sprite.lit}`; return l.img.decode().catch(() => undefined); }));
      if (!disposed) host.setAttribute('data-lit', '');
    });
    return b;
  };

  // The sky is one picture, worked out from the plan's numbers (./sky.ts). The one before it is let go when the
  // new one can be drawn.
  const paint = (b: Built, margin: number): void => {
    const key = `${b.at.w}x${b.at.h}@${devicePixelRatio}`;
    if (key === b.drawn || b.at.w <= 0 || b.at.h <= 0) return;
    b.drawn = key;
    const url = URL.createObjectURL(skyFile(b.cut, b.at, margin)), old = b.skyUrl;
    b.skyUrl = url;
    b.sky.src = url;
    void b.sky.decode().catch(() => undefined).then(() => {
      if (old) URL.revokeObjectURL(old);
      b.skyIn();
    });
  };

  // Reads where everything stands, then writes it. Called at the start and whenever the frame, or the block in it,
  // is a new size.
  const measure = (): void => {
    if (disposed) return;
    const host = hosts.find((h) => h.offsetWidth > 0);
    if (!host) return;
    let b = built.get(host) ?? null;
    if (!b) {
      b = build(host);
      if (!b) return;
      built.set(host, b);
    }
    now = b;
    const rr = root.getBoundingClientRect(), ar = b.still.getBoundingClientRect(), br = block?.getBoundingClientRect() ?? null;
    const at: Place = { w: rr.width, h: rr.height, x: ar.left - rr.left, y: ar.top - rr.top, k: ar.width / b.cut.stage[0] };
    if (at.w <= 0 || at.h <= 0 || at.k <= 0) return;
    const first = b.at.w === 0;
    b.at = at;
    // The point of light: over the middle of the block's top where there is a block, where the picture has it where
    // there is none. Where the block begins close under the site's bar, the point stands between the two.
    const P = SCENE.point, under = bar.getBoundingClientRect().height, top = br ? br.top - rr.top : 0;
    const point: [number, number] = br
      ? [br.left - rr.left + br.width / 2, Math.max(P.edge, top - clamp(Math.min(P.rise[0] * at.h, P.rise[1] * at.w), P.least, P.most), under + (top - under) * P.between)]
      : [at.x + b.cut.point[0] * at.k, at.y + b.cut.point[1] * at.k];
    const margin = Math.ceil(SCENE.slide.sky * at.w) + 1;
    Object.assign(b.sky.style, { left: `${-margin}px`, top: `${-margin}px`, width: `${at.w + 2 * margin}px`, height: `${at.h + 2 * margin}px` });
    clearTimeout(wait);
    if (first) paint(b, margin);
    else { const held = b; wait = window.setTimeout(() => { if (!disposed) paint(held, margin); }, SETTLE); }
    reach = clamp(SCENE.reach.share * at.w, SCENE.reach.least, SCENE.reach.most);
    for (const l of b.lits) {
      const s = l.sprite.box;
      Object.assign(l.reach.style, { width: `${(2 * reach).toFixed(1)}px`, height: `${(2 * reach).toFixed(1)}px` });
      Object.assign(l.img.style, { left: `${(s[0] * at.k).toFixed(2)}px`, top: `${(s[1] * at.k).toFixed(2)}px`, width: `${(s[2] * at.k).toFixed(2)}px`, height: `${(s[3] * at.k).toFixed(2)}px` });
      l.was = '';
    }
    b.light.place(at, point, br ? [br.left - rr.left, br.top - rr.top, br.right - rr.left, br.bottom - rr.top] : null);
    for (const s of b.slides) s.was = '';
    if (ptr.seen) wake();
  };

  const tick = (t: number, dt: number): void => {
    const b = now;
    if (!b || disposed) { sleep(); return; }
    let busy = false;
    const w = b.at.w;
    if (depth) {
      const tx = ptr.in ? ptr.nx : 0, ty = ptr.in ? ptr.ny : 0, a = 1 - Math.exp(-SCENE.ease.depth * dt);
      cur.nx += (tx - cur.nx) * a;
      cur.ny += (ty - cur.ny) * a;
      if (Math.abs(tx - cur.nx) < 0.002 && Math.abs(ty - cur.ny) < 0.002) { cur.nx = tx; cur.ny = ty; } else busy = true;
      for (const s of b.slides) {
        const to = `translate3d(${(-cur.nx * s.share * w).toFixed(2)}px,${(-cur.ny * s.share * w * SCENE.lift).toFixed(2)}px,0)`;
        if (to !== s.was) { s.was = to; s.el.style.transform = to; }
      }
    }
    if (ptr.seen && b.lits.length) {
      if (!cur.set) { cur.x = ptr.x; cur.y = ptr.y; cur.set = true; }
      // With reduced motion the light is where the pointer is, with no ease after it.
      const a = reduced ? 1 : 1 - Math.exp(-SCENE.ease.light * dt);
      cur.x += (ptr.x - cur.x) * a;
      cur.y += (ptr.y - cur.y) * a;
      if (Math.abs(ptr.x - cur.x) < 0.3 && Math.abs(ptr.y - cur.y) < 0.3) { cur.x = ptr.x; cur.y = ptr.y; } else busy = true;
      for (const l of b.lits) {
        // The window goes to the pointer, and what it holds goes back by as much, so the light's picture stays on
        // the layer it lights.
        const dx = depth ? -cur.nx * l.sprite.slide * w : 0, dy = depth ? -cur.ny * l.sprite.slide * w * SCENE.lift : 0;
        const x = (cur.x - b.at.x - dx - reach).toFixed(1), y = (cur.y - b.at.y - dy - reach).toFixed(1), to = `${x},${y}`;
        if (to === l.was) continue;
        l.was = to;
        l.reach.style.transform = `translate3d(${x}px,${y}px,0)`;
        l.hold.style.transform = `translate3d(${-Number(x)}px,${-Number(y)}px,0)`;
      }
    }
    if (b.light.frame(t)) busy = true;
    if (!busy) sleep();
  };
  const wake = (): void => { if (!off && !disposed) off = clock.onFrame(tick); };
  const sleep = (): void => { off?.(); off = null; };

  // Sets the timer for the array's next light, or stops it. One goes only when everything else is at rest and has
  // been for the least wait: one that comes due sooner is let go by.
  const arm = (): void => {
    clearTimeout(due);
    due = 0;
    if (!own || !idle || reduced || disposed || !near || document.hidden) return;
    due = window.setTimeout(() => {
      due = 0;
      if (now && !off && performance.now() - stirred >= own.every[0] * 1000) {
        now.light.idle(clock.now());
        wake();
      }
      arm();
    }, 1000 * (own.every[0] + Math.random() * (own.every[1] - own.every[0])));
  };

  // The pointer, heard on the window: the slot itself takes no pointer.
  const where = (): void => {
    const r = root.getBoundingClientRect(), top = Math.max(r.top, 0), foot = Math.min(r.bottom, innerHeight);
    ptr.x = ptr.cx - r.left;
    ptr.y = ptr.cy - r.top;
    ptr.nx = r.width > 0 ? clamp((ptr.x - r.width / 2) / (r.width / 2), -1, 1) : 0;
    ptr.ny = foot > top ? clamp((ptr.cy - (top + foot) / 2) / ((foot - top) / 2), -1, 1) : 0;
  };
  const moved = (e: PointerEvent): void => {
    if (e.pointerType !== 'mouse' || !near) return;
    ptr.cx = e.clientX;
    ptr.cy = e.clientY;
    stirred = performance.now();
    where();
    if (!ptr.in || !ptr.seen) { ptr.in = true; ptr.seen = true; root.setAttribute('data-light', ''); }
    wake();
  };
  const gone = (e: PointerEvent): void => {
    if (e.pointerType !== 'mouse' || e.relatedTarget !== null || !ptr.in) return;
    ptr.in = false;
    root.removeAttribute('data-light');
    wake();
  };
  // The page moved under a pointer that did not.
  const scrolled = (): void => { if (ptr.in) { where(); wake(); } };

  const sized = new ResizeObserver(measure);
  sized.observe(root);
  if (frame) sized.observe(frame);
  if (block) sized.observe(block);
  const seen = new IntersectionObserver((es) => { near = es.some((e) => e.isIntersecting); arm(); });
  seen.observe(root);
  document.addEventListener('visibilitychange', arm);
  if (mouse) {
    addEventListener('pointermove', moved, { passive: true });
    addEventListener('pointerout', gone, { passive: true });
    addEventListener('scroll', scrolled, { passive: true });
  }
  if (depth) root.setAttribute('data-depth', '');
  const unheard = listen((what) => {
    if (!now || disposed) return;
    stirred = performance.now();
    if (what === 'typed') now.light.typed(clock.now());
    else now.light.sent(clock.now());
    wake();
  });
  // For the test hooks: the feeds' and the star's rest strength set to another number, the rays' (0: no rays), the
  // array's own lights stopped, started or one sent now, and what stands.
  registry.tool('contactSceneRest', (share?: number) => { now?.light.rest(share ?? SCENE.rest); });
  registry.tool('contactSceneRays', (share?: number) => { now?.light.rays(share); });
  registry.tool('contactSceneIdle', (on?: boolean | 'now') => {
    if (on === 'now') { now?.light.idle(clock.now()); wake(); return; }
    idle = on ?? own !== null;
    arm();
  });
  registry.tool('contactSceneState', () => ({ cut: now?.host.dataset.cut ?? null, awake: off !== null, idle: idle && due !== 0, depth, mouse, reduced, ...now?.light.state() }));
  measure();
  arm();

  return () => {
    disposed = true;
    sleep();
    clearTimeout(wait);
    clearTimeout(due);
    document.removeEventListener('visibilitychange', arm);
    unheard();
    sized.disconnect();
    seen.disconnect();
    removeEventListener('pointermove', moved);
    removeEventListener('pointerout', gone);
    removeEventListener('scroll', scrolled);
    for (const b of built.values()) {
      b.light.dispose();
      b.live.remove();
      if (b.skyUrl) URL.revokeObjectURL(b.skyUrl);
      b.host.removeAttribute('data-in');
      b.host.removeAttribute('data-lit');
    }
    built.clear();
    bar.remove();
    now = null;
    due = 0;
    root.removeAttribute('data-light');
    root.removeAttribute('data-depth');
  };
}
