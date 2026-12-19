'use client';

import { pageHeight } from '../config/page-height';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { PAIR } from '../config/front';
import { AHEAD, ARRIVE, BACK, BOARD, CUTS, DEEP, DIR, ENDS, INNER, LIGHT, OWN, PACE, PICTURE, PIER, QUARRY, REACH, SIGHT, STONE, STRIKE, TURN, WORD, seenIn, type Seen } from '../config/walls';
import type { Told } from '../whole/hub';
import { clock } from '../world/clock';
import { webgl } from '../world/device';
import { loading } from '../world/loading';
import { follow } from './passing';
import styles from './Walls.module.css';

// The quarry at Work's sides (src/config/walls.ts): at each side the ruins of a quarry town in cut stone, with
// its torches, and a pier under the Sun stone. They are pictures, all cut from plates of one stone, and all of
// them lie where the hung pieces lie, over the page and under the stream's own drawing. The quarry is moved by
// its transform as the page scrolls, as the hung pieces are (./Hung.tsx): by the stylesheet where it can tie a
// movement to the scroll, and by the one small listener of ./passing.ts where it cannot. It comes in at Work's
// own word and no higher (ENDS): none of it is seen in the fall under the first screen. It comes up into the
// window with the word, whole, its first row on its upper end, and then slows to its own pace (TURN), a little
// slower than the page's, and never changes pace again; a pier goes with the page, as its stone does.
// The quarry is seen only where the page is empty: right up to the bar, and short of the cards, so its stone
// ends on no straight line that the bar does not stand before. Each side has five boxes that go with the page
// and cut what is in them to themselves (seenIn in src/config/walls.ts): at the page's edge from the quarry's
// upper end down to the cards; over the bar, further in; beside the bar; under the bar's foot; and at the
// page's edge beside the cards, down to the quarry's lower end. At the cards it calms down (BACK): no stone
// stands within 100 units of the cards' own box, it is eased into the ground over 100 more, and from there
// down what is left of it is dimmed. Each box holds the part of the one quarry picture it can ever show, and
// no more: the browser keeps a moving picture by itself, at the size of what is moved. Where every piece stands
// is measured from the word, the bar, the cards and the Sun stones when they are built and when the page's or
// the window's size changes, and at no other time. The frame's own line says where the quarry leaves the word
// (DEEP): where it would bring the first row down to the upper end. In a window over 1728 px wide the quarry is
// laid larger than the page's unit has it, from the frame's foot up (OWN): there it holds the window's width
// as the frame has it, whatever the window's height.
// The stream's light. The quarry is told where the stream's leading end is (src/whole/hub.ts) and looks, once a
// frame on the site's own clock and only while a box of it is in the window, how near the end has come to the Sun
// stone: the lit copies come up over the stone as it nears and go down as it draws back, and while the light is
// whole the block is marked data-light. Work's section sends an event for each strike, and a strike lifts the light.
// Their block is empty in the page's first HTML, and no picture of theirs is asked for with the first screen:
// they are built only once the visitor has scrolled a page that is not covered (src/world/loading.ts) and Work
// is near. Nothing of them is shown as they are built: the block is marked (data-arrived) when every picture is
// read into memory, on both sides, and the stylesheet then brings all of it in as one, once.
// A window under 1100 px wide has none, and nor has a browser with no WebGL (src/world/device.ts), whose page has
// no stream and no stones. With reduced motion nothing of it moves: the quarry stands at the word, its first row
// on its upper end, and goes with the page.
// The block is marked data-hung, as the two halves of the hung pieces are: Hung.tsx counts the page's sections
// past every block so marked.
const WORK = 'work';
const TITLE = 'work-title';
const CARDS = '[data-shades]';
const STONES = '[data-part="stone"]';
const CALM = '(prefers-reduced-motion: reduce)';
const SIDES = ['left', 'right'] as const;
type SideName = (typeof SIDES)[number];
// What the stream tells of a strike (src/stream/stream.ts): which stop, on which side (0 is the left), where, and
// how hard, 0 to 1.
interface Strike { stop: 'top' | 'stone' | 'side'; side: 0 | 1; x: number; y: number; hard: number }

// A picture, written into its box as markup: React hangs two listeners on every <img> it makes itself (Hung.tsx
// says so), and nothing here waits on one of them. The browser takes the first cut whose rule holds, as an AVIF if
// it can and as a WebP if not. across and down: its size in the picture's own pixels; unit: how many units one of
// those is laid at.
const picture = (name: string, across: number, down: number, unit: number) => {
  const sources = CUTS.flatMap((c) => ['avif', 'webp'].map((kind) => `<source${c.when ? ` media="${c.when}"` : ''} type="image/${kind}" srcset="${DIR}/${name}-${c.name}.${kind}">`));
  const last = CUTS[CUTS.length - 1].name;
  return { __html: `<picture>${sources.join('')}<img src="${DIR}/${name}-${last}.webp" alt="" width="${Math.round(across * unit)}" height="${Math.round(down * unit)}" decoding="async"></picture>` };
};
const QUARRIES = { left: picture('quarry-left', QUARRY.wide, QUARRY.tall, QUARRY.unit), right: picture('quarry-right', QUARRY.wide, QUARRY.tall, QUARRY.unit) };
const LIT = { left: picture('quarry-left-lit', QUARRY.wide, QUARRY.tall, QUARRY.unit), right: picture('quarry-right-lit', QUARRY.wide, QUARRY.tall, QUARRY.unit) };
// The pier's pair is the one that stands in front of the ruins, or the plain one (src/config/front.ts): one
// pair is named here and so one is sent, never both.
const PIERS = { dim: picture(PAIR.dim, PIER.wide, PIER.tall, PICTURE.unit), lit: picture(PAIR.lit, PIER.wide, PIER.tall, PICTURE.unit) };
// The pictures the quarry is not shown without: all of them, on both sides.
const FIRST = 'picture > img';
// A picture read into memory, ready to be drawn. The browser lets an asking go when the picture changes under it
// (a window pulled across a cut's width as the picture comes takes another cut), so it is asked again: three
// times in all and no more. A picture that cannot be read is never answered for, and what waits on it is not
// shown.
const read = (img: HTMLImageElement): Promise<void> => {
  const ask = (more: number): Promise<void> => img.decode().catch((why: unknown) => { if (more < 1) throw why; return ask(more - 1); });
  return ask(2);
};

// An end of the quarry: the ground's own colour over the stone, whole at the end and clear toward the stone by
// the steps the plan gives. An eased step and not a ramp, so neither where the end begins nor where it is whole
// can be read as a line. steps: the stops of one, whole first; most: how much of the ground lies at the end.
const ground = (much: number) => (much >= 1 ? 'var(--bg)' : much <= 0 ? 'transparent' : `color-mix(in srgb, var(--bg) ${Number((much * 100).toFixed(1))}%, transparent)`);
const steps = (most = 1) => ENDS.ease.map((much, i) => `${ground(much * most)} ${Number(((i * 100) / (ENDS.ease.length - 1)).toFixed(2))}%`).join(', ');
const end = (to: 'top' | 'left' | 'right', most = 1) => `linear-gradient(to ${to}, ${steps(most)})`;
// foot: the quarry's lower end, and the picture's own last rows. left and right: down the inner side of a side's
// box beside the cards. rim: over the first row of cards: the stone eased out down to the rim and, under that
// colour, the dim eased in (BACK). dim: what dims the stone from the rim down: that much of the ground's own
// colour over all of the moving picture in the box beside the cards.
const BANDS = { foot: end('top'), left: end('left'), right: end('right'), rim: `${end('top')}, ${end('top', BACK.dim)}`, dim: ground(BACK.dim) };
// The rim's band in a box `wide` px across whose outer side stands `at` px short of the line the stone stands back
// to beside the cards. At 0 or less the box lies past that line and all of it is over the cards: the band is the
// rim's own. Otherwise the cards' upper outer corner is in the box: from the line in, the rim's own band; short of
// the line the stone is eased out round the corner, on a quarter circle `soft` px in radius about the point where
// the line meets the rim; and the dim is eased in across all of it.
const brim = (side: SideName, at: number, wide: number, soft: number) => (at <= 0 ? BANDS.rim : [
  `radial-gradient(circle ${soft}px at ${side === 'left' ? '100%' : '0%'} 100%, ${steps()}) ${side} ${at - soft}px top 0 / ${soft}px 100% no-repeat`,
  ...(wide > at ? [`${end('top')} ${side} ${at}px top 0 / ${wide - at}px 100% no-repeat`] : []),
  end('top', BACK.dim),
].join(', '));
// What a pass needs of a piece (Walls.module.css): how much faster than the page it goes (lag, under 0 for a
// slower one), how far its pass is put up or down so the piece is where it rests at the picture's own moment
// (reg, px), and what makes the listener's sum the whole of the pass for a piece of its height (gain).
interface Pass { lag: number; reg: number; gain: number }
// One of a side's five boxes, px on whole pixels: its upper end in the page's box, its height and its width, and
// near, how far its outer side stands from the page's edge on its own side. And the part of the quarry's picture
// it holds: at, where that part's own box begins against the box's upper end, and rows, its height; first, the
// row of the picture it begins with; off, how far its own pace's line has it from that box at the picture's own
// moment (with reduced motion: where it stands, which is all it is moved by); from and till, the share of its
// pass between which it has anything to show. stay: how far from that box it is while the quarry's first row is
// on its upper end; ride, the share of its pass up to which it is there, or null for a piece whose pass begins
// after that; meet, the share from which it goes at its own pace. down: where the quarry's lower end lies in it,
// its foot against the box's foot; null in a box that holds none of it. And how it stands back from the cards
// (BACK): rim, where the band over the first row of cards begins in it, against its upper end, or null in a box
// that holds none of it; edge, how far its outer side stands short of the line the stone stands back to beside
// the cards; sunk, where the picture's own last rows begin in its piece, against the piece's upper end, or null
// for a piece that holds none of them.
interface Box extends Pass { id: Seen['id']; top: number; tall: number; wide: number; near: number; at: number; rows: number; first: number; off: number; from: number; till: number; stay: number; ride: number | null; meet: number; down: number | null; rim: number | null; edge: number; sunk: number | null }
// A pier: where it stands in the page's box, px on whole pixels.
interface Pier { side: SideName; top: number; left: number; wide: number; tall: number }
// All of it, as last measured. wide and tall: the quarry picture's size; out: how far its outer edge stands from
// the page's edge, 0 or less; turn: how far its own pace carries it over the scroll in which it comes to that
// pace from its upper end; under: the height of its lower end; soft: over how far the stone is eased into the
// ground where it stands back from the cards.
interface Plan { wide: number; tall: number; out: number; turn: number; under: number; soft: number; boxes: Record<SideName, Box[]>; piers: Pier[] }

// One step of a fade: a level of light, and where in the fade it is reached and how it goes on from there if the
// fade says.
interface Step { level: number; offset?: number; easing?: string }
// A side's lit copies, the fades now on them, and when its light last came up.
interface Side { lits: HTMLElement[]; runs: Animation[]; at: number }
// One fade of a side's light, on all of its lit copies as one: whatever fade was on them is let go.
const fade = (side: Side, steps: Step[], timing: KeyframeAnimationOptions): void => {
  for (const run of side.runs) run.cancel();
  const frames: Keyframe[] = steps.map(({ level, offset, easing }) => ({ opacity: level, ...(offset === undefined ? {} : { offset }), ...(easing ? { easing } : {}) }));
  side.runs = side.lits.map((lit) => lit.animate(frames, timing));
};
const still = (side: Side): void => { for (const run of side.runs) run.cancel(); side.runs = []; };

export function Walls({ page, told }: { page: () => HTMLElement | null; told: Told }) {
  const root = useRef<HTMLDivElement>(null);
  // What was last measured, as written out: a measuring that finds the same changes nothing.
  const last = useRef('');
  // Where the left Sun stone's middle is in the page's box, and the page's unit in px, as last measured; and
  // how many times they have been measured.
  const stone = useRef({ x: 0, y: 0, unit: 1, n: 0 });
  const [wide, setWide] = useState(false), [calm, setCalm] = useState(true), [shown, setShown] = useState(false);
  const [near, setNear] = useState(false), [plan, setPlan] = useState<Plan | null>(null);
  // Whether every picture is read into memory, on both sides.
  const [arrived, setArrived] = useState(false);

  // Whether the window is wide enough for them, and whether the visitor asked for less motion.
  useEffect(() => {
    const board = matchMedia(BOARD), less = matchMedia(CALM);
    const is = () => { setWide(board.matches); setCalm(less.matches); };
    is();
    board.addEventListener('change', is);
    less.addEventListener('change', is);
    return () => { board.removeEventListener('change', is); less.removeEventListener('change', is); };
  }, []);

  // Whether they may be built yet: never before the visitor's first scroll, and never while the page is covered.
  // Never on a plain page.
  useEffect(() => {
    if (shown || !webgl()) return;
    let scrolled = scrollY > 0;
    const look = () => { if (scrolled && !loading.covered()) setShown(true); };
    const moved = () => { scrolled = true; look(); };
    look();
    const heard = loading.subscribe(look);
    addEventListener('scroll', moved, { passive: true });
    return () => { heard(); removeEventListener('scroll', moved); };
  }, [shown]);

  // Whether Work is near. Once it has been, the quarry stays built.
  useEffect(() => {
    if (!shown || !wide || near) return;
    const work = document.getElementById(WORK);
    if (!work) return;
    const seen = new IntersectionObserver((all) => { if (all.some((e) => e.isIntersecting)) setNear(true); }, { rootMargin: `${AHEAD * 100}% 0px` });
    seen.observe(work);
    return () => seen.disconnect();
  }, [shown, wide, near]);

  // Where everything stands. Every place and size is put on whole pixels of the screen, so at the picture's own
  // moment each picture is drawn on its own pixels and not between them.
  useEffect(() => {
    const host = page();
    if (!host || !wide || !near) return;
    const keep = (next: Plan | null) => { const said = JSON.stringify(next); if (said !== last.current) { last.current = said; setPlan(next); } };
    const place = () => {
      const work = document.getElementById(WORK), title = document.getElementById(TITLE);
      const parts = [title, title?.nextElementSibling, work?.querySelector(CARDS), work?.lastElementChild];
      const posts = [...(work?.querySelectorAll<HTMLElement>(STONES) ?? [])];
      const stones = SIDES.map((side) => posts.find((p) => p.dataset.side === side)?.getBoundingClientRect());
      const unit = (stones[0]?.width ?? 0) / STONE;
      if (!unit || parts.some((p) => !p)) { keep(null); return; }
      const box = host.getBoundingClientRect(), dense = devicePixelRatio || 1, screen = pageHeight();
      const snap = (px: number) => Math.round(px * dense) / dense, under = (px: number) => Math.floor(px * dense) / dense, above = (px: number) => Math.ceil(px * dense) / dense;
      const [word, bar, cards, foot] = parts.map((p) => { const b = (p as Element).getBoundingClientRect(); return { top: b.top - box.top, left: b.left - box.left, right: box.right - b.right, tall: b.height }; });
      // A row of the frame, in the page's box: the frame is laid by the middle of the word's letters. k: a pixel of
      // the frame by the page's unit, and of the pier's cut.
      const k = PICTURE.unit * unit, letters = word.top + WORD * word.tall, row = (r: number) => letters + (r - PICTURE.word) * k;
      // The quarry's own unit (OWN): the page's, and in a wide window the window's width over OWN.wide, as far as
      // the cut's pixels allow, whatever the window's height. With reduced motion it is the page's. kq: a pixel of
      // the quarry's cut; kf: a pixel of the frame as the quarry has it; rise: how far that puts the frame's first
      // row up, its foot staying where the page's unit has it.
      const own = calm ? unit : Math.max(unit, Math.min(box.width / OWN.wide, OWN.most));
      const kq = QUARRY.unit * own, kf = PICTURE.unit * own, rise = (PICTURE.foot - QUARRY.top) * (kf - k);
      // The page's own upper end in the document, and the picture's own moment: the scroll at which its foot is at
      // the foot of the window.
      const page0 = box.top + scrollY, rest = Math.round(row(PICTURE.foot) + page0 - screen);
      const pass = (lag: number, from: number, size: number): Pass => ({
        lag: Math.round(lag * 1000) / 1000,
        reg: Math.round(-lag * (page0 + from + size / 2 - rest - screen / 2) * 1000) / 1000,
        gain: Math.round((1 + size / (2 * (0.5 + REACH) * screen)) * 100000) / 100000,
      });
      // The quarry's inner side: where the picture has it from the page's middle, and never further in than its
      // own width from the page's edge.
      const size = snap(QUARRY.wide * kq), inner = snap(Math.min(box.width / 2 - QUARRY.in * kf, QUARRY.wide * kq));
      // The quarry's upper end, the bar's top and its foot, the cards' top, and the quarry's lower end. The upper
      // end is by the word in every window (ENDS): it is not put up with the quarry's first row. With reduced
      // motion the quarry stands at the word, its first row on its upper end, and its lower end is the picture's
      // own, or Work's where that comes first.
      const tall = snap(QUARRY.tall * kq), line = snap(word.top - ENDS.over * unit), low0 = snap(ENDS.foot * unit);
      // How far the stone stands back from the cards, and over how far more it is eased into the ground (BACK).
      const back = snap(BACK.off * unit), soft = snap(BACK.ease * unit);
      // The frame's own line (DEEP): the quarry's upper end as the frame has it at the picture's own moment, going
      // by at DEEP from there. Where it has brought the first row down to the quarry's upper end, the quarry leaves
      // the word: `line - deep` px of the page on, at 1 - DEEP of the scroll.
      const deep = snap(row(QUARRY.top) - rise);
      // The quarry at its own pace: the line that meets the upper end there. q0: where it has the quarry's upper
      // end in the page's box at the picture's own moment; and where it has it when the window's upper end is at
      // `s` of the document: it is carried along with the page by all of the page's way but its own pace.
      const slow = 1 - PACE, q0 = calm ? line : snap(line - (slow * (line - deep)) / (1 - DEEP)), topAt = (s: number) => q0 + slow * (s - rest);
      const lines = [line, snap(bar.top), snap(bar.top + bar.tall), snap(cards.top), snap(calm ? Math.min(foot.top - ENDS.short * unit, q0 + tall) : foot.top - ENDS.short * unit)];
      // How it comes in (TURN): its first row is on its upper end, and it goes with the page, until its own pace's
      // line has that row on the end: at the scroll `meet`. From there it goes at its own pace. So the
      // first row is at the lower of the two at every scroll and never over the end. The change of pace is
      // rounded from `turn` px of scroll before the two meet to as much after it: over that way the first row
      // comes away from the end by the square of the way gone, and it leaves the rounding at its own pace and on
      // its own line. With reduced motion it stays on the end.
      const meet = rest + (line - q0) / slow, turn = TURN * unit;
      const endAt = (s: number) => { const u = s - meet + turn; return calm || u <= 0 ? line : u >= 2 * turn ? topAt(s) : line + (slow * u * u) / (4 * turn); };
      const boxes = (side: SideName): Box[] => seenIn(inner, lines, under(bar[side] - 1), under(cards[side] - 1), back).map(({ id, from, to, near, far }, _, parts) => {
        // The rim: the line the stone stands back to over the first row of cards, where the box beside the cards
        // begins. aside: the line it stands back to beside them, from the page's edge on this side.
        const rim = parts[parts.length - 1].from, aside = under(cards[side] - 1) - back;
        // A box that holds only the picture's inmost columns has nothing to show over the row from which those
        // columns hold stone, which is its side's own (INNER.bare, the narrowest step that holds the box; a box
        // holds no more columns than the cut has).
        const step = INNER.bare.find((s) => Math.min(QUARRY.wide, (inner - near) / kq) <= s.cols);
        const bare = step ? Math.min(tall, under(step.rows[side] * kq)) : 0;
        // The rows of the picture the box can ever show. As the page scrolls: the highest when its upper end goes
        // out at the window's top, the lowest when its foot comes up into the window. With reduced motion: the
        // rows in it where the quarry stands, and no others.
        const first = Math.min(tall, Math.max(bare, under(from - endAt(page0 + from))));
        const low = Math.max(first, Math.min(tall, above(to - endAt(page0 + to - screen))));
        const rows = low - first;
        // Where the window's upper end is in the page's box when the box has nothing more of the piece to show: at
        // the box's foot, or where the last of the piece's rows goes out at the window's top, or where the first
        // of them has gone under the box's foot, whichever is first.
        const out = Math.min(to, Math.max(line + low, (q0 + low - slow * (rest - page0)) / PACE), rest - page0 + (to - q0 - first) / slow);
        // Its own box: in the box that cuts it. With reduced motion, where the piece stands. With motion, in the
        // middle of the part of that box that is in the window while the piece has anything to show: a piece is
        // marked as near the window by its own box (./passing.ts), from half a screen off at this pace, so its own
        // box is as near the window as it can be for as long as the piece shows.
        // stay: how far from there it is while the quarry's first row is on its upper end.
        const at = snap(Math.min(Math.max(calm ? q0 + first : from + (out - from - rows) / 2, from), Math.max(from, to - rows))), off = snap(q0 + first - at), stay = snap(line + first - at);
        const moved = pass(PACE - 1, at, rows);
        // Its pass runs from a reach before its own box comes up into the window to a reach after it has gone. It
        // has something to show from when the box that cuts it is in sight to when that box is out of sight or
        // the first of its rows has gone under the box's foot, whichever is first (by its own pace: it is never
        // over that pace's line, so the row is under the foot by then).
        const begin = page0 + at - (1 + REACH) * screen, whole = rows + (1 + 2 * REACH) * screen;
        const share = (s: number) => Math.round(Math.min(1, Math.max(0, (s - begin) / whole)) * 10000) / 100;
        const seen = page0 + from - (1 + SIGHT) * screen, gone = Math.min(page0 + to + SIGHT * screen, rest + (to - q0 - first) / slow);
        // Where in its pass the rounding begins and where it ends, to a ten thousandth of a hundredth: where it
        // ends the pass's own line takes the piece on, and the two are to meet there. A piece whose pass begins
        // after the rounding does is not yet in the window when the rounding ends, and goes by its pass alone.
        const fine = (s: number) => Math.round(((s - begin) / whole) * 100000000) / 1000000;
        const ride = calm || begin >= meet - turn ? null : fine(meet - turn);
        // The quarry's lower end lies across all of its width: a box holds its part of it, where it reaches it.
        const down = to > lines[4] - low0 ? to - lines[4] : null;
        // The picture's own last rows are eased into the ground in the piece that holds any of them: at its own
        // pace the picture's foot may stand over the quarry's lower end. Not with reduced motion: there the box
        // ends at the picture's own end or over it, and the lower end's band lies on those rows.
        const sunk = !calm && first + rows > tall - low0 ? tall - low0 - first : null;
        // The band over the first row of cards lies in every box over the rim that reaches down into it.
        const over = id !== 'e' && to > Math.max(from, rim - soft) ? rim - soft - from : null;
        return { id, top: from, tall: to - from, wide: far - near, near, at: at - from, rows, first, off, from: share(seen), till: share(gone), stay, ride, meet: fine(meet + turn), down, rim: over, edge: aside - near, sunk, ...moved, reg: Math.round((moved.reg + off) * 1000) / 1000 };
      });
      // A pier stands under its Sun stone: its seat's middle at the stone's. The right one is turned over.
      const piers = SIDES.flatMap((side, i): Pier[] => {
        const s = stones[i];
        if (!s) return [];
        const across = snap(PIER.wide * k), seat = (side === 'left' ? PIER.seat[0] : PIER.wide - PIER.seat[0]) * k;
        return [{ side, top: snap(s.top + s.height / 2 - box.top - PIER.seat[1] * k), left: snap(s.left + s.width / 2 - box.left - seat), wide: across, tall: snap(PIER.tall * k) }];
      });
      const a = stones[0];
      if (a) stone.current = { x: a.left + a.width / 2 - box.left, y: a.top + a.height / 2 - box.top, unit, n: stone.current.n + 1 };
      keep({ wide: size, tall, out: inner - size, turn: Math.round(slow * turn * 1000) / 1000, under: low0, soft, boxes: { left: boxes('left'), right: boxes('right') }, piers });
    };
    place();
    const seen = new ResizeObserver(place);
    seen.observe(host);
    addEventListener('resize', place, { passive: true });
    return () => { seen.disconnect(); removeEventListener('resize', place); };
  }, [page, wide, near, calm]);

  const up = plan !== null && shown && wide && near;
  // The arrival. The quarry is built clear (Walls.module.css) and is marked as arrived only when every picture of
  // it is read into memory: so no piece comes in before another, none comes in part drawn, and both sides come in
  // together. The stylesheet eases the change from clear, and a browser eases a change only from what it last
  // knew of a box: so how clear each piece is is read before the mark, which lays nothing out, and a piece built
  // and marked in one go is not there at once. A quarry that is taken down and built again arrives again.
  useEffect(() => {
    const el = root.current;
    if (!up || !el) return;
    let live = true;
    void Promise.all([...el.querySelectorAll<HTMLImageElement>(FIRST)].map(read)).then(() => {
      if (!live) return;
      for (const piece of el.children) void getComputedStyle(piece).opacity;
      setArrived(true);
    }, () => undefined);
    return () => { live = false; setArrived(false); };
  }, [up]);

  // The pass of every piece. Not with reduced motion.
  useEffect(() => (up && !calm && root.current ? follow(root.current, { reach: REACH, mark: true }) : undefined), [up, calm]);

  // The light. How much of it is on goes with the stream's leading end (LIGHT): none, a part of it, or all of it.
  // A part is written on the lit copies themselves; while all of it is on the block is marked data-light, and the
  // stylesheet holds the copies at the hold. The mark and what is written are set in one go, so no frame has one
  // without the other.
  useEffect(() => {
    const el = root.current, host = page(), work = document.getElementById(WORK);
    if (!up || !el) return;
    // With reduced motion the piers are lit from their first paint and never change, and the quarry stands dim,
    // as the picture has it at rest (Walls.module.css): nothing is watched for.
    if (calm) { el.dataset.light = 'on'; return () => { delete el.dataset.light; }; }
    if (!arrived || !host || !work) return;
    const sides: Side[] = SIDES.map((side) => ({ lits: [...el.querySelectorAll<HTMLElement>(`[data-lit][data-side="${side}"]`)], runs: [], at: -STRIKE.every }));
    if (sides.some((side) => !side.lits.length)) return;
    const copies = sides.flatMap((side) => side.lits);
    const born = performance.now(), ease = getComputedStyle(el).getPropertyValue('--ease-settle').trim() || 'ease-out';
    // much: how much of the light is on, in steps of LIGHT.steps, as last written. kept: whether the browser is
    // told the copies are about to change, so it keeps each by itself and a change draws nothing again. idle: for
    // how many frames the light has not changed since. first: the next look is the first since the quarry was
    // built, since the route was planned again or since a box came back into the window.
    let much = 0, kept = false, idle = 0, first = true;
    const keep = (on: boolean) => {
      if (on === kept) return;
      kept = on;
      for (const copy of copies) copy.style.willChange = on ? 'opacity' : '';
    };
    const light = (to: number, plain: boolean) => {
      const whole = to >= LIGHT.steps, part = to > 0 && !whole;
      if (whole !== (much >= LIGHT.steps)) { if (whole) el.dataset.light = 'on'; else delete el.dataset.light; }
      much = to;
      idle = 0;
      keep(part);
      const level = part ? String(Math.round((LIGHT.hold * to * 1000) / LIGHT.steps) / 1000) : '';
      for (const copy of copies) copy.style.opacity = level;
      for (const side of sides) {
        // Whatever a strike was doing to the light is let go.
        still(side);
        // Whole as the quarry itself comes in: the lit copies come in with it, by how clear they are.
        if (plain && whole && performance.now() - born < ARRIVE) side.runs = side.lits.map((copy) => copy.animate([{ opacity: 0 }, { opacity: LIGHT.hold }], { duration: ARRIVE, easing: ease }));
      }
    };
    // Where the stone is along the stream's route, in px of the page: asked once a plan. The stream says it is on
    // each time it plans (data-stream on the page, src/stream/stream.ts), and the quarry is placed again when the
    // page's size changes: after either it is asked again. 0: not known yet, or no route.
    let at = 0, placing = -1, stale = true, runs = host.dataset.stream === 'on';
    const planned = new MutationObserver(() => { runs = host.dataset.stream === 'on'; stale = true; });
    planned.observe(host, { attributes: true, attributeFilter: ['data-stream'] });
    // Once a frame: how far short of the stone the stream's leading end is, in units, and so how much of the light
    // is on: none at LIGHT.far, all of it within LIGHT.lead. A light that is kept and has not changed for
    // LIGHT.rest frames is let go.
    const look = () => {
      const s = stone.current;
      if (stale || s.n !== placing) { at = told.nearest(s.x, s.y); placing = s.n; stale = !(at > 0); first = true; }
      const short = runs && at > 0 ? (at - told.head()) / s.unit : LIGHT.far;
      const to = Math.round(LIGHT.steps * Math.min(1, Math.max(0, (LIGHT.far - short) / (LIGHT.far - LIGHT.lead))));
      if (to !== much) light(to, first);
      else if (kept && ++idle >= LIGHT.rest) keep(false);
      first = false;
    };
    // Only while a box of the quarry is in the window, and after every other listener of the frame, the stream's
    // among them: so what is compared is where the end is in this frame.
    let off: (() => void) | null = null;
    const inside = new Set<Element>();
    const seen = new IntersectionObserver((all) => {
      for (const e of all) { if (e.isIntersecting) inside.add(e.target); else inside.delete(e.target); }
      if (inside.size && !off) { first = true; off = clock.onFrame(look, true); }
      else if (!inside.size && off) { off(); off = null; keep(false); }
    });
    for (const box of el.querySelectorAll('[data-box]')) seen.observe(box);
    // A strike on a side while all of the light is on: that side's light is lifted from the hold toward the peak
    // by the strike's strength, at once, and falls back to the hold. The listener reads nothing of the layout.
    const struck = (e: Event) => {
      const said = (e as CustomEvent<Strike>).detail, side = said ? sides[said.side === 1 ? 1 : 0] : null;
      if (!said || !side || much < LIGHT.steps || e.timeStamp - side.at < STRIKE.every) return;
      side.at = e.timeStamp;
      const lift = STRIKE.lifts[said.hard >= STRIKE.hard[1] ? 2 : said.hard >= STRIKE.hard[0] ? 1 : 0];
      fade(side, [{ level: LIGHT.hold + (LIGHT.peak - LIGHT.hold) * lift }, { level: LIGHT.hold }], { duration: STRIKE.ms, easing: STRIKE.ease });
    };
    work.addEventListener('streamstrike', struck);
    return () => {
      off?.();
      seen.disconnect();
      planned.disconnect();
      work.removeEventListener('streamstrike', struck);
      sides.forEach(still);
      for (const copy of copies) { copy.style.opacity = ''; copy.style.willChange = ''; }
      delete el.dataset.light;
    };
  }, [page, told, up, calm, arrived]);

  const vars = (p: Pass) => ({ '--lag': p.lag, '--reg': `${p.reg}px`, '--gain': p.gain });
  const all = plan && up ? ({ '--arrive': `${ARRIVE}ms`, '--hold': LIGHT.hold, '--wide': `${plan.wide}px`, '--tall': `${plan.tall}px`, '--out': `${plan.out}px`, '--turn': `${plan.turn}px` } as CSSProperties) : undefined;
  return (
    <div ref={root} className={styles.walls} data-hung="walls" data-arrived={arrived ? '' : undefined} aria-hidden="true" style={all}>
      {plan && up && SIDES.flatMap((side) => plan.boxes[side].map((b) => (
        <div key={`${side}-${b.id}`} className={styles.box} data-side={side} data-box={b.id} style={{ top: b.top, height: b.tall, width: b.wide, '--in': `${b.near}px` } as CSSProperties}>
          <div className={styles.piece} data-pass="" data-ride={b.ride === null ? undefined : ''} style={{ top: b.at, height: b.rows, '--first': `${-b.first}px`, '--off': `${b.off}px`, '--from': `${b.from}%`, '--till': `${b.till}%`, ...(b.ride === null ? {} : { '--stay': `${b.stay}px`, '--ride': `${b.ride}%`, '--meet': `${b.meet}%` }), ...vars(b) } as CSSProperties}>
            <div className={styles.moved}>
              <span className={styles.stone} dangerouslySetInnerHTML={QUARRIES[side]} />
              <span className={styles.lit} data-lit="" data-side={side} dangerouslySetInnerHTML={LIT[side]} />
              {b.id === 'e' && <span className={styles.eased} data-end="dim" style={{ inset: 0, background: BANDS.dim }} />}
              {b.sunk !== null && <span className={styles.eased} data-end="last" style={{ top: b.sunk, left: 0, right: 0, height: plan.under, background: BANDS.foot }} />}
              {b.id === 'e' && b.edge - plan.soft < b.wide && <span className={styles.eased} data-end="side" style={{ top: 0, bottom: 0, [side]: b.edge - plan.soft, width: plan.soft, background: BANDS[side] }} />}
            </div>
          </div>
          {b.rim !== null && <span className={styles.band} data-end="rim" style={{ top: b.rim, height: plan.soft, background: brim(side, b.edge, b.wide, plan.soft) }} />}
          {b.down !== null && <span className={styles.band} data-end="foot" style={{ bottom: b.down, height: plan.under, background: BANDS.foot }} />}
        </div>
      )))}
      {plan && up && plan.piers.map((p) => (
        <span key={`pier-${p.side}`} className={styles.pier} data-pier="" data-side={p.side} style={{ top: p.top, left: p.left, width: p.wide, height: p.tall }}>
          <span className={styles.stone} dangerouslySetInnerHTML={PIERS.dim} />
          <span className={styles.lit} data-lit="" data-side={p.side} dangerouslySetInnerHTML={PIERS.lit} />
        </span>
      ))}
    </div>
  );
}
