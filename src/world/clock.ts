import { CLOCK } from '../config/site';
import { pageHeight } from '../config/page-height';

export type FrameListener = (t: number, dt: number) => void;

// Where an error nobody caught is told: the console, and the page's error event, which the proof scripts hear.
const tell = (e: unknown): void => {
  if (typeof reportError === 'function') reportError(e);
  else console.error(e);
};

// The one clock. Pieces, water and the lamp drift all read time from here, and freeze(t) holds all of them.
// Time advances by real frame time, clamped, so a tab that was hidden does not jump ahead.
class Clock {
  private t = 0;
  private frozen: number | null = null;
  private lastReal = 0;
  private raf = 0;
  private started = false;
  private listeners = new Set<FrameListener>();
  private last = new Set<FrameListener>();
  // How many times each listener has thrown since it was added.
  private faults = new WeakMap<FrameListener, number>();
  // Where the page is scrolled and how big the window is, read once at the start of a frame, before anything writes:
  // read after a write, these make the browser recalculate styles there and then.
  // h locates the stream, its strikes and the light. visible is the actual lower edge for clipping.
  readonly view = { x: 0, y: 0, w: 1, h: 1, visible: 1 };

  readView(): void {
    if (typeof window === 'undefined') return;
    this.view.x = scrollX;
    this.view.y = scrollY;
    this.view.w = innerWidth;
    this.view.h = pageHeight();
    this.view.visible = innerHeight;
  }

  now(): number {
    return this.frozen ?? this.t;
  }

  isFrozen(): boolean {
    return this.frozen !== null;
  }

  freeze(t: number | null): void {
    if (t === null) {
      if (this.frozen !== null) this.t = this.frozen;
      this.frozen = null;
      this.lastReal = performance.now();
    } else {
      this.frozen = t;
    }
    this.emit(0);
  }

  // last: run after every listener that did not ask for it. For what draws from what the others set this frame:
  // drawn before them, it shows the frame before.
  onFrame(fn: FrameListener, last = false): () => void {
    const set = last ? this.last : this.listeners;
    set.add(fn);
    this.faults.delete(fn);
    this.start();
    return () => set.delete(fn);
  }

  start(): void {
    if (this.started || typeof window === 'undefined') return;
    this.started = true;
    this.lastReal = performance.now();
    const loop = (real: number) => {
      const step = Math.min(CLOCK.maxStep, Math.max(0, (real - this.lastReal) / 1000));
      this.lastReal = real;
      let dt = 0;
      if (this.frozen === null) {
        this.t += step;
        dt = step;
      }
      // The next frame is asked for where it always was, after the listeners, and now whatever became of them.
      try {
        this.emit(dt);
      } finally {
        this.raf = requestAnimationFrame(loop);
      }
    };
    this.raf = requestAnimationFrame(loop);
  }

  // Runs every listener once now, for a frozen frame that must be drawn before the next animation frame.
  emit(dt: number): void {
    this.readView();
    const t = this.now();
    this.run(this.listeners, t, dt);
    this.run(this.last, t, dt);
  }

  // One listener's throw is its own. It used to leave emit, so the loop never asked for its next frame and the whole
  // page stopped moving until it was opened again. Now the throw is told and every other listener has its frame, this
  // one and the ones after. The one that threw is tried again on the next frame, so a fault that comes once does not
  // cost its piece the rest of the visit. At its third throw (CLOCK.faults) it is taken off the clock: a listener that
  // throws on every frame costs three tries and three lines in the console, and no more. Whoever added it can add
  // it again, as a piece does when it is made again, and it then starts from none.
  private run(set: Set<FrameListener>, t: number, dt: number): void {
    for (const fn of set) {
      try {
        fn(t, dt);
      } catch (e) {
        const n = (this.faults.get(fn) ?? 0) + 1;
        this.faults.set(fn, n);
        if (n >= CLOCK.faults) set.delete(fn);
        tell(e);
      }
    }
  }

  stop(): void {
    cancelAnimationFrame(this.raf);
    this.started = false;
  }
}

export const clock = new Clock();
