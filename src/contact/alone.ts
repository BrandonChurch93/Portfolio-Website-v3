import { FILL, LAUNCH } from '../pieces/pad/layout';
import { unitFor } from '../stream/config';
import type { PlanContext, Planned, StreamHandle } from '../stream/stream';
import type { Hub } from '../whole/hub';
import { clock } from '../world/clock';

// Contact standing as a page of its own (the review of Nov 28, number 175), where there is no stream.
// Contact's stage (./stage.ts) asks a stream how long it has been on the stone, and everything of the launch
// follows from that number. On the home page the hub answers with the one stream (src/whole/hub.ts). Here this
// answers in the stream's place and draws nothing: at rest it says no stream runs, which is the stage's own state
// for a page without one (the plate awake, the stone lit, the rocket on its table), and once it is told to go it
// says the stone has just filled and counts on from there, so the stage launches the rocket as it does when the
// stream lands. Nothing of the stream is mounted, and nothing under src/stream is changed: this reads the stream's
// unit and the shapes of what a stream is asked, and no more.

export interface Alone extends Hub {
  // Whether the stage has handed over its plan: until it has there is nothing to send.
  ready(): boolean;
  // Sends the rocket. Once: when it has gone the table stands empty, as it does on the home page.
  go(): boolean;
  // How far the launch is: not begun, under way, or over.
  state(): 'rest' | 'going' | 'gone';
  // Holds the launch so many seconds in, for a still.
  hold(age: number): void;
}

// How long each step toward the full stone is, when it is told to go: under the stage's own measure of a jump
// (a second), so the stage counts it as time passed and brings nothing on at once.
const STEP = 0.8;

// heard is told when the stage has handed over its plan.
export function alone(page: () => HTMLElement | null, heard?: () => void): Alone {
  let plan: ((c: PlanContext) => Planned) | null = null, after: ((t: number) => void) | null = null;
  let since = 0, going = false, from = 0, held: number | null = null, off: (() => void) | null = null, gone = false;
  let sized: ResizeObserver | null = null;

  // What the stream's own planner is handed (src/stream/stream.ts, build): the same figures, from the same places.
  const replan = () => {
    const host = page();
    if (!plan || !host || gone) return;
    clock.readView();
    const hr = host.getBoundingClientRect();
    const unit = unitFor(innerWidth, parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    const box = (el: Element) => { const r = el.getBoundingClientRect(); return { l: r.left - hr.left, t: r.top - hr.top, r: r.right - hr.left, b: r.bottom - hr.top }; };
    after = plan({ box, width: Math.max(1, hr.width), bottom: hr.height + 260 * unit, unit, view: clock.view.h }).after ?? null;
  };

  const handle: StreamHandle = {
    setLook: () => undefined,
    since: (cue) => (cue === 'land' ? since : 0),
    follow: () => undefined,
    // On the stone, and long since: nothing strikes it here.
    struck: () => ({ on: 1, at: -1e6, hard: 0 }),
    reached: () => 0,
    head: () => 0,
    level: () => 0,
    nearest: () => 0,
    pulse: () => undefined,
    strike: () => undefined,
    replan,
    runs: () => going,
    dispose: () => undefined,
  };

  // Up to the full stone in steps the stage takes as time, all in one turn, so nothing of them is drawn: the stone
  // was full already. Then on from there.
  const fill = (to: number) => {
    const t = clock.now();
    while (since < to - 1e-6) { since = Math.min(to, since + STEP); after?.(t); }
  };
  const run = () => {
    off?.();
    off = clock.onFrame((t) => {
      if (held === null) since = FILL.run + Math.max(0, t - from);
      after?.(t);
    });
  };

  return {
    page,
    work: () => () => undefined,
    skills: () => () => handle,
    contact: () => (p) => {
      plan = p;
      replan();
      const host = page();
      if (host && !sized) { sized = new ResizeObserver(replan); sized.observe(host); addEventListener('resize', replan); }
      if (after) heard?.();
      return handle;
    },
    hero: () => () => handle,
    workTop: () => null,
    wake() { gone = false; },
    dispose() { gone = true; off?.(); off = null; sized?.disconnect(); sized = null; removeEventListener('resize', replan); },
    ready: () => !!after,
    go() {
      if (going || !after || matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
      going = true;
      fill(FILL.run);
      from = clock.now();
      run();
      return true;
    },
    state: () => (!going ? 'rest' : since - FILL.run >= LAUNCH.end ? 'gone' : 'going'),
    hold(age: number) {
      if (!after) return;
      going = true;
      held = age;
      fill(FILL.run + age);
      run();
    },
  };
}
