import { MARK } from '../config/crucible';
import { LAMP, gated } from '../config/gates';
import { PIECE_LOST } from '../config/site';
import { BOARD as SKILLS_BOARD, SKILLS } from '../skills/plan';
import type { StreamHost } from '../skills/stage';
import { join } from '../stream/join';
import { routeThroughWork, type Box, type Route, type WorkPlan } from '../stream/route';
import { gatesFit, routeThroughGates, unseen as hidden } from '../stream/route-gates';
import { mountStream, type Bowl, type PlanContext, type Planned, type StreamHandle, type WorkParts } from '../stream/stream';
import { clock } from '../world/clock';
import { letGo, others, remakes, sweep } from '../world/contexts';
import { handheld, webgl } from '../world/device';

// The whole page so far: the hero, Work, Skills and About, and Contact on one page, with one stream. Each section still lays
// itself out and runs its own stage. What it does not do here is mount a stream of its own: it hands this its part
// (Work its things on the page, the others their plans), and when all of them are in, this mounts the one stream:
// the hero's route, then Work's, then the other two plans' routes, each joined on the end of the one before
// (src/stream/join.ts).

// How far above where Skills takes the stream off its line Work's route hands it over, and how far above the top
// of Contact About's does, in the board's units.
const SEAM = { skills: 150, contact: 40 };
// On a screen too narrow for the layout the hero is a picture of the world, with the stream fallen from its core.
// The page's stream begins this far down that picture, where the picture's own is fading out, so one runs on as
// the other. With no picture it begins this many pixels over Work's title. And it ends this many pixels under
// Work's button.
const NARROW = { still: 0.8, over: 150, past: 26 };

type Plan = (c: PlanContext) => Planned;

// What a part of the page that only looks on is told of the stream (the rock at Work's sides, src/components/Walls.tsx):
// how far along its route the leading end is, and how far along it a place on the page is, both in pixels of the
// page, and how full the bowl hung on its way is, 0 to 1. Three answers of the stream's own handle, read and never
// written: nothing here can change the stream.
export interface Told {
  head(): number;
  nearest(x: number, y: number, from?: number): number;
  level(): number;
}

// The bowl a part of the page hangs on the stream's way (src/components/Crucible.tsx), as the stream is told of it.
export type { Bowl };

export interface Hub {
  page(): HTMLElement | null;
  // Work's things on the page. It answers with what takes them away again.
  work(parts: { title: HTMLElement; work: WorkParts }): () => void;
  // The two sections under Work that plan their own routes, each with the element its section starts at.
  skills(top: HTMLElement): StreamHost;
  contact(top: HTMLElement): StreamHost;
  // The hero, over Work, and what it runs its stream down to: the top of Work's title.
  hero(): StreamHost;
  workTop(): HTMLElement | null;
  // After dispose, when the same page is shown again: React in development takes a page down and puts it straight
  // back, and the sections hand their parts over again before the page itself is told.
  wake(): void;
  dispose(): void;
}

// The home page's own hub: what its sections are handed, and besides, for a part of the page that only looks on,
// where the stream is and nothing else.
export interface Whole extends Hub {
  told(): Told;
  // The bowl hung under Work, or none. The stream pours into it only while the page carries the stone's mark.
  hang(bowl: Bowl | null): void;
}

// `has` is asked when the stream is mounted and not before: the hub is made while the page is still being written
// on the server, where there is no screen to measure.
export function createHub(page: () => HTMLElement | null, has: () => { hero: boolean } = () => ({ hero: false })): Whole {
  let real: StreamHandle | null = null, gone = false, planned = false;
  let work: { title: HTMLElement; work: WorkParts } | null = null;
  const plans: { skills: Plan | null; contact: Plan | null; hero: Plan | null } = { skills: null, contact: null, hero: null };
  const tops: { skills: HTMLElement | null; contact: HTMLElement | null } = { skills: null, contact: null };
  const wide = () => matchMedia(`(min-width: ${SKILLS_BOARD.least}px)`).matches;

  // What a section holds until the stream is there, and after.
  const handle: StreamHandle = {
    setLook: (l) => real?.setLook(l),
    since: (c) => real?.since(c) ?? 0,
    follow: (c, s) => real?.follow(c, s),
    struck: (n) => real?.struck(n) ?? { on: 0, at: -1e9, hard: 0 },
    reached: (c) => real?.reached(c) ?? 0,
    head: () => real?.head() ?? 0,
    level: () => real?.level() ?? 0,
    nearest: (x, y, from) => real?.nearest(x, y, from) ?? 0,
    pulse: (from, to, seconds) => real?.pulse(from, to, seconds),
    strike: (n, hard) => real?.strike(n, hard),
    replan: () => real?.replan(),
    runs: () => (real ? real.runs() : webgl()),
    dispose: () => undefined,
  };

  // The three answers a looker-on is given, and no way to the handle itself: the same object every time, and it
  // cannot be added to.
  const told: Told = Object.freeze({ head: () => handle.head(), nearest: (x: number, y: number, from?: number) => handle.nearest(x, y, from), level: () => handle.level() });
  // The bowl the page has hung under Work, as it was last told of it.
  let hung: Bowl | null = null;

  const unit = (c: PlanContext, el: HTMLElement) => { const b = c.box(el); return (b.r - b.l) / SKILLS_BOARD.w; };

  // The stream does not ask the browser for its graphics back, and Chrome paints a drawing that has none white the
  // next time it paints it afresh. The stream's drawing lies over the whole window, so after a loss the whole page
  // turned white when the window changed size (measured). And for as long as the stream says it is on, Work keeps
  // its own title, bar, stones and rail clear for the stream's lit ones (src/components/lab/WorkLab.module.css). So
  // the stream's drawing is asked once a frame, as every piece's is (src/world/contexts.ts). From the frame it has
  // no graphics it is hidden and the page is told the stream is off, as the stream tells it where it cannot start:
  // the page is whole, without the stream, until it is made again (below). The stream says it is on each time it
  // plans, which a change of the window's size makes it do, so that is heard and answered before the browser paints.
  // Off, Work shows its own plain title and bar. Its plain stones and rail are not to show: the rail's is a line
  // across the foot of Work, which he ruled out (Nov 16), and a browser with no WebGL is shown neither. So with the
  // loss the page is given a mark of this hub's own, data-stream-lost, and Work's style sheet hides the two by it.
  // They keep their boxes, so nothing on the page moves and the stream, which goes on planning, finds them there.
  // Graphics the browser hands back to that drawing afterwards change nothing: the stream does not make itself again
  // with them, and nobody asks for them.
  // A loss the site makes itself, when it has finished with the drawing (sweep), is not answered.
  // Nothing under src/stream knows of this. Its canvas is the one it has just put last in the page. The graphics
  // asked of that canvas are the stream's own and never new ones: they are asked for once the stream has said it is
  // planned, which it says only with graphics in hand.
  //
  // After the loss the stream is made again, as a piece is and by a piece's rules (src/components/PieceView.tsx):
  // at once the first time, then after PIECE_LOST's waits if its graphics go again within the calm or the browser
  // has none to give, and not at all once those are used up. Never in a hidden tab, which draws nothing: it is made
  // as the tab is seen again. Never by itself on a phone or an iPad, nor outside Chrome's engine and Firefox's
  // (remakes), nor where the browser took the stream's graphics to stay within its limit while the rest of the page
  // kept theirs (others): one more made would take the next. That is asked as the loss is first known, by the frame
  // or by the browser's own word on the canvas, whichever is first, since a piece made again a moment later would
  // read as one that had kept its graphics.
  // It is made from here and not from inside: the stream is let go by its own dispose and mounted again, as it is
  // when a narrow page is handed Contact's plan (mount). First a canvas that is never shown is asked for graphics
  // and swept, as webgl() does (src/world/device.ts): while the browser gives none, the stream that is there is left
  // as it is, hidden, and the page stays whole without it. The mark stays on through the making, so the plain stones
  // and rail never show, and comes off when the new stream says it is on.
  let unseen = () => {};
  // tries: how many times running the stream has been made again. madeAt: when it last said it was planned. away:
  // its graphics were taken while the rest of the page kept theirs, and it is not made again on this page. beside:
  // what is asked a moment after a loss, whether they did.
  let tries = 0, madeAt = 0, away = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let beside: (() => boolean) | null = null;
  let offSeen: (() => void) | null = null;
  const rest = () => { clearTimeout(timer); timer = undefined; offSeen?.(); beside?.(); beside = null; };
  const again = (): void => {
    if (handheld() || !remakes() || away) return;
    if (beside) {
      const alone = beside;
      timer = setTimeout(() => { timer = undefined; beside = null; if (alone()) away = true; else again(); }, PIECE_LOST.waits[0] * 1000);
      return;
    }
    if (tries > PIECE_LOST.waits.length) return;
    timer = setTimeout(make, tries ? (PIECE_LOST.waits[tries - 1] ?? 0) * 1000 : 0);
    tries++;
  };
  const make = (): void => {
    timer = undefined;
    if (gone || !real) return;
    if (document.hidden) {
      const seen = () => { offSeen?.(); make(); };
      offSeen = () => { document.removeEventListener('visibilitychange', seen); offSeen = null; };
      document.addEventListener('visibilitychange', seen);
      return;
    }
    let given: WebGL2RenderingContext | null = null;
    try { given = document.createElement('canvas').getContext('webgl2'); } catch { given = null; }
    const can = !!given && !given.isContextLost();
    sweep(given);
    if (!can) { again(); return; }
    const host = page();
    stop();
    mount();
    if (host) host.dataset.streamLost = '';
  };
  const start = (host: HTMLElement, opts: Parameters<typeof mountStream>[1]) => {
    const before = host.lastElementChild;
    real = mountStream(host, opts);
    const canvas = host.lastElementChild;
    if (canvas === before || !(canvas instanceof HTMLCanvasElement)) return;
    let gl: WebGL2RenderingContext | null | undefined;
    let heard = false;
    const hear = () => {
      if (heard || letGo(canvas)) return;
      heard = true;
      if (!away && !handheld() && remakes()) beside = others(canvas);
    };
    const off = () => { if (host.dataset.stream === 'on') host.dataset.stream = 'off'; };
    const said = new MutationObserver(off);
    const asked = clock.onFrame(() => {
      if (letGo(canvas)) return;
      if (gl === undefined) {
        if (host.dataset.stream === undefined) return;
        gl = canvas.getContext('webgl2');
        madeAt = performance.now();
        if (host.dataset.stream === 'on') delete host.dataset.streamLost;
      }
      if (!gl?.isContextLost()) return;
      asked();
      canvas.style.visibility = 'hidden';
      host.dataset.streamLost = '';
      off();
      said.observe(host, { attributes: true, attributeFilter: ['data-stream'] });
      hear();
      if (performance.now() - madeAt > PIECE_LOST.calm * 1000) tries = 0;
      again();
    });
    canvas.addEventListener('webglcontextlost', hear, true);
    unseen = () => { asked(); said.disconnect(); canvas.removeEventListener('webglcontextlost', hear, true); delete host.dataset.streamLost; };
  };
  const stop = () => { rest(); unseen(); unseen = () => {}; real?.dispose(); real = null; };

  // A section hands its plan over when its stage is made, and its stage is made again when the window crosses the
  // line between the narrow layout and the wide one. A stream that is there then was mounted with the plan of a
  // stage that is gone: it runs the other layout's route, and the new stage is told nothing by it. So it is let go
  // here, and mount() makes the stream again once the sections of this layout have handed over, as on a page just
  // opened at this width. Where the layout is another than at the last hand over, the plans held are of stages that
  // are gone too, and each section that has a stage in this layout hands over again.
  let laid: boolean | null = null;
  const handed = () => {
    const now = wide();
    if (laid !== null && laid !== now) plans.skills = plans.contact = plans.hero = null;
    laid = now;
    // A stream let go here while it had no graphics leaves its mark on the page, and the mark comes off when the
    // stream made in its place says it is on (start), as it does where the stream is made again after a loss (make).
    // Taken off here, a hand over at which the browser had no graphics to give left a wide page with no stream, no
    // word of one and no mark, and Work's plain stones and its rail's line showed (measured Dec 4, the graphics
    // withheld by the test).
    const host = page(), lost = host?.dataset.streamLost !== undefined;
    stop();
    if (lost && host) { host.dataset.streamLost = ''; unseen = () => { delete host.dataset.streamLost; }; }
  };

  const mount = () => {
    const host = page();
    if (real && !wide() && !planned && plans.contact && !gone) stop();
    if (real || gone || !host || !work || !webgl()) return;
    // The bowl hung under Work, as the stream is given it: none while the page does not carry the stone's mark.
    const bowl = () => (hung && host.hasAttribute(MARK) ? hung : null);
    // A screen too narrow for the sections under Work shows them as plain stand ins, and Work runs its stream alone.
    // With the hero's stand in above it, the stream begins under the hero and not at the top of the page.
    if (!wide()) {
      // The world's picture by its name: the night sky behind the hero's words is a picture too, and comes first.
      const title = work.title, still = host.querySelector('[data-still="world"]');
      // Under the fall in the picture, which is the picture's middle, where there is a picture.
      const begins = (box: (el: Element) => Box): number | { x: number; y: number } => {
        const img = still?.querySelector('img'), b = img ? box(img) : null;
        return b && b.b - b.t > 1 ? { x: (b.l + b.r) / 2, y: b.t + (b.b - b.t) * NARROW.still } : box(title).t - NARROW.over;
      };
      // Its two sides end at the foot of Work, beside the button. Run on to the foot of the page they crossed the
      // words of every section under it.
      const button = work.work.button;
      // Under Work nothing of it is seen until Contact, where it comes on beside the title, falls beside the plate
      // and lands on the stone (src/contact/stage.ts). Contact hands its plan over after Work has: the stream is
      // then mounted again with it.
      const contact = plans.contact;
      // Under the gates (src/config/gates.ts) Work's route is the gates': to the two stones at the word, unseen
      // down the page, through the smelter and onto the desk lamp, whose place is read off the desk's picture.
      // Where the page has not what that route needs, Work's own route is planned as it was.
      const through = (P: WorkPlan, box: (el: Element) => Box): Route => {
        const desk = gated() && gatesFit(P) ? host.querySelector('[data-still="desk"] img') : null, top = desk?.closest('section');
        const d = desk ? box(desk) : null;
        if (!d || !top || !(d.r - d.l > 1 && d.b - d.t > 1)) return routeThroughWork(P);
        return hidden(routeThroughGates(P, { lamp: { x: d.l + LAMP.x * (d.r - d.l), y: d.t + LAMP.y * (d.b - d.t), face: LAMP.face }, board: (d.r - d.l) / LAMP.wide, ground: box(top).t }));
      };
      start(host, { title, work: work.work, begins, until: (box) => box(button).b + NARROW.past, plan: contact ?? undefined, through, bowl });
      planned = !!contact;
      return;
    }
    if (!plans.skills || !plans.contact || !tops.skills || !tops.contact || (has().hero && !plans.hero)) return;
    const skills = plans.skills, contact = plans.contact, sTop = tops.skills, cTop = tops.contact;
    start(host, {
      title: work.title,
      work: work.work,
      before: plans.hero ?? undefined,
      bowl,
      until: (box: (el: Element) => Box) => { const b = box(sTop); return b.t - (SKILLS.lead + SEAM.skills) * ((b.r - b.l) / SKILLS_BOARD.w); },
      plan: (c) => {
        const a = skills({ ...c, bottom: c.box(cTop).t - SEAM.contact * unit(c, cTop) });
        const br = a.route.branches[0], lead = br.len;
        const b = contact({ ...c, from: { x: br.x[br.n - 1], y: br.y[br.n - 1] } });
        return {
          route: join(a.route, b.route),
          rails: a.rails,
          after: (t) => { a.after?.(t); b.after?.(t); },
          off: (x, y) => !!a.off?.(x, y) || !!b.off?.(x, y),
          quiet: a.quiet && ((s) => (s > lead ? 1 : a.quiet!(s))),
        };
      },
    });
  };

  return {
    page,
    work(parts) { work = parts; mount(); return () => { work = null; stop(); }; },
    skills(top) { tops.skills = top; return (plan) => { handed(); plans.skills = plan; mount(); return handle; }; },
    contact(top) { tops.contact = top; return (plan) => { handed(); plans.contact = plan; mount(); return handle; }; },
    hero() { return (plan) => { handed(); plans.hero = plan; mount(); return handle; }; },
    workTop: () => work?.title ?? null,
    told: () => told,
    hang: (bowl) => { hung = bowl; },
    wake() { gone = false; mount(); },
    dispose() { gone = true; stop(); },
  };
}
