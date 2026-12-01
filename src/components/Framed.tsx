'use client';

import { useEffect, useRef, useState, type PointerEvent, type ReactNode, type RefObject, type TransitionEvent } from 'react';
import { hex } from '../config/palette';
import { CARD, PLATE_INSET } from '../metal/mask';
import { Plate } from './Plate';
import { CARD_LOOK } from './WorkCard';
import styles from './Framed.module.css';

// A picture in a card's own frame, with a card's own answer to the pointer (his word, Nov 17): the lit plate with
// its copper edge, turning under the pointer by as much as a project card does and growing by as much, the light
// on its metal moving with the turn. What it holds lies inside the frame's bead and turns with it. It stands off
// the wall and throws a shadow there (data-stands).
const TURN = ((CARD_LOOK.turn * Math.PI) / 180) * (CARD_LOOK.lean === 'toward' ? -1 : 1);
// How far the window stands in from the frame's edge on every side, as a share of the frame's width (the same
// number the stylesheet has, in container units). aspect is the picture's own shape, and the frame is made the
// shape that leaves its window exactly that: sized to the picture's shape itself, the window came out a little
// wider than the picture and a dark strip stood beside it.
const INSET = 0.021;
export const frame = (aspect: number) => 1 / ((1 - 2 * INSET) / aspect + 2 * INSET);
// How far in from the frame's edge its copper begins, as a share of the frame's width: the plate's own margin.
export const EDGE = PLATE_INSET / CARD.width;

// The light a film throws on its frame while it plays (his number 100) falls on the rim's inner slope, the side
// that faces the picture: strongest at the slope's foot and gone at its crest. Where the foot runs in from the
// frame's edge, how wide the slope is (0.44 of the rim: height() in src/metal/shaders.ts) and the foot's corner,
// as shares of the frame's width.
const FOOT = (PLATE_INSET + CARD.edges.deep.rim) / CARD.width;
const SLOPE = (CARD.edges.deep.rim * 0.44) / CARD.width;
const CORNER = (CARD.radius - CARD.edges.deep.rim) / CARD.width;
// most: how far the slope goes, at the light's fullest, from the colour the lamp gives it toward one bright copper.
// lag: how many seconds the light trails the film's picture by. least: the least seconds between two drawings of
// it. even: the grey it is drawn from when motion is reduced, which counts three times over, as a dark film does:
// half the light. halvings: how many times the film is halved on its way down to the light's small picture, which
// is wide by tall. finer: how many times larger that picture is made before it is turned into light.
const SPILL = { most: 13 / 16, lag: 0.12, least: 0.025, even: 43, halvings: 4, wide: 32, tall: 18, finer: 7 };
// The bright copper: the palette's copper turned two degrees toward red, as a stylesheet's hue-rotate(-2deg) turns
// a colour, and made brighter by as much as `most` is under one, so at its fullest the slope is the turned copper
// plus what is left of its own colour. Its red is 251 of 255, under full. The turn keeps the lit metal at the hue
// the lamp alone gives it: under the lamp the metal reads 24.5 to 29.0 round the colour wheel (red 0, yellow 60),
// the palette's copper is 28.7, close under the top, and rounding to whole levels carried lit pixels past it.
const BRIGHT = (() => {
  const rgb = [16, 8, 0].map((by) => (hex('copper') >> by) & 255), turn = (-2 * Math.PI) / 180;
  const grey = 0.213 * rgb[0] + 0.715 * rgb[1] + 0.072 * rgb[2];
  const side = [[-0.213, -0.715, 0.928], [0.143, 0.14, -0.283], [-0.787, 0.715, 0.072]];
  return side.map((row, i) => Math.round((grey + Math.cos(turn) * (rgb[i] - grey) + Math.sin(turn) * (row[0] * rgb[0] + row[1] * rgb[1] + row[2] * rgb[2])) / SPILL.most));
})();
// on: the film plays. film: the film itself, which the frame reads its light from.
export type FrameLight = { on: boolean; film: RefObject<HTMLVideoElement | null> };

// Where the light falls, as a sheet w by h, the frame's size in the screen's own pixels: whole at the slope's foot,
// less and less up the slope, next to nothing on the crest, and none on the face inside the foot, which is no
// metal. It is the shadow of a box the foot's size grown by half the slope, blurred by half the slope. The box
// itself is drawn off the sheet, so only its shadow lands there, and the foot's own box is then cut out of it.
const slope = (w: number, h: number) => {
  const sheet = Object.assign(document.createElement('canvas'), { width: w, height: h }), g = sheet.getContext('2d');
  if (!g) return null;
  const foot = FOOT * w, wide = SLOPE * w, corner = CORNER * w;
  g.shadowColor = `rgba(0, 0, 0, ${SPILL.most})`;
  g.shadowBlur = wide / 2;
  g.shadowOffsetX = 2 * w;
  g.beginPath();
  g.roundRect(foot - wide / 2 - 2 * w, foot - wide / 2, w - 2 * foot + wide, h - 2 * foot + wide, corner + wide / 2);
  g.fill();
  g.shadowColor = 'transparent';
  g.globalCompositeOperation = 'destination-out';
  g.beginPath();
  g.roundRect(foot, foot, w - 2 * foot, h - 2 * foot, corner);
  g.fill();
  return sheet;
};

export function Framed({ aspect, className, light, children }: { aspect: number; className?: string; light?: FrameLight; children: ReactNode }) {
  const [hover, setHover] = useState({ on: false, x: 0, y: 0 });
  // The film's light is one sheet the frame's size, inside the turning part, over the metal and under the window:
  // the bright copper, see-through by how bright the film's picture is beside each part of the slope. Laid plainly
  // over the metal, each part of the slope goes that share of the way from the colour the lamp gives it to the
  // bright copper: never past either, so no part is brighter than the brighter of the two, and its hue lies
  // between theirs. The film's own colours never reach the copper.
  const glow = useRef<HTMLCanvasElement>(null);
  const on = light?.on ?? false, film = light?.film;
  useEffect(() => {
    const v = film?.current, out = glow.current, big = out?.getContext('2d');
    if (!on || !v || !out || !big || !('roundRect' in big)) return;
    const { wide, tall, finer } = SPILL, W = wide << SPILL.halvings, H = tall << SPILL.halvings;
    const sheet = (w: number, h: number, read?: boolean) => Object.assign(document.createElement('canvas'), { width: w, height: h }).getContext('2d', { willReadFrequently: read })!;
    // Browsers do not shrink a film alike. Asked for one sixty times smaller, some take a sample of each part and
    // not its mean, which leaves the light blotched. All of them halve a picture as the mean of four pixels. So the
    // film is drawn sixteen times the small picture's size and halved from there, on two sheets that take turns.
    const [a, b] = [1, 2].map((by) => sheet(W / by, H / by));
    // The small picture is drawn over what the last ones left there, so a cut in the film is a quick change on the
    // copper and never a flash. lit holds it `finer` times larger, and then the copper it makes: a browser
    // stretches a picture smoothly, and the film's grey is counted three times over only after that, so a bright
    // part of the film ends as sharply on the slope as it does in the grey.
    const small = sheet(wide, tall, true), lit = sheet(wide * finer, tall * finer, true);
    lit.globalCompositeOperation = 'copy';
    const copper = lit.createImageData(wide * finer, tall * finer);
    for (let i = 0; i < copper.data.length; i += 4) copper.data.set(BRIGHT, i);
    // With motion reduced the light is even all round and holds still.
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still) for (let i = 3; i < copper.data.length; i += 4) copper.data[i] = 3 * SPILL.even;
    let where: HTMLCanvasElement | null = null, w = 0, h = 0, last = 0, next = 0, near = true;
    // A film the page may not read (one from another site) gives no light: false, and nothing more is drawn.
    const take = (t: number) => {
      a.drawImage(v, 0, 0, W, H);
      let cw = W, ch = H, from = a, to = b;
      while (cw > wide * 2) {
        to.drawImage(from.canvas, 0, 0, cw, ch, 0, 0, cw / 2, ch / 2);
        [cw, ch, from, to] = [cw / 2, ch / 2, to, from];
      }
      small.globalAlpha = last ? 1 - Math.exp((last - t) / 1000 / SPILL.lag) : 1;
      small.drawImage(from.canvas, 0, 0, cw, ch, 0, 0, wide, tall);
      lit.drawImage(small.canvas, 0, 0, wide * finer, tall * finer);
      try {
        const d = lit.getImageData(0, 0, wide * finer, tall * finer).data;
        for (let i = 0; i < d.length; i += 4) copper.data[i + 3] = 3 * (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]);
      } catch {
        return false;
      }
      last = t;
      return true;
    };
    // The copper is stretched over the frame, as far out as half the foot's inset, and what lies off the slope is
    // cut away. Both drawings keep to four strips along the frame's edges, which hold all of the slope.
    const lay = () => {
      if (!where) return;
      const foot = FOOT * w;
      lit.putImageData(copper, 0, 0);
      big.globalCompositeOperation = 'copy';
      big.drawImage(lit.canvas, foot / 2, foot / 2, w - foot, h - foot);
      big.globalCompositeOperation = 'destination-in';
      big.drawImage(where, 0, 0);
    };
    // The sheet is the frame's size in the screen's own pixels, and is made again when the frame changes size. A
    // frame whose light is not on the page (its metal not drawn, or put away) has no size: its sheet is given back
    // and nothing is drawn for it.
    const fit = (cw: number, ch: number) => {
      const dpr = devicePixelRatio || 1, nw = Math.round(cw * dpr), nh = Math.round(ch * dpr);
      if (nw === w && nh === h) return;
      [w, h] = [nw, nh];
      if (where) where.width = 0;
      where = w && h ? slope(w, h) : null;
      out.width = where ? w : 0;
      out.height = where ? h : 0;
      if (!where) return;
      const deep = Math.ceil(FOOT * w + CORNER * w * (1 - Math.SQRT1_2)) + 1;
      big.beginPath();
      big.rect(0, 0, w, deep);
      big.rect(0, h - deep, w, deep);
      big.rect(0, deep, deep, h - 2 * deep);
      big.rect(w - deep, deep, deep, h - 2 * deep);
      big.clip();
      if (!still && !last && v.readyState >= 2) take(performance.now());
      lay();
    };
    const sized = new ResizeObserver(([e]) => fit(e.contentRect.width, e.contentRect.height));
    sized.observe(out);
    // Nothing is drawn while the frame is off the screen, or the film fills it.
    const seen = new IntersectionObserver(([e]) => { near = e.isIntersecting; });
    seen.observe(out);
    // A browser that cannot say when the film has a new picture is asked at each of the page's own frames.
    const told = 'requestVideoFrameCallback' in v;
    const draw = () => {
      const t = performance.now();
      if (where && near && !document.fullscreenElement && v.readyState >= 2 && t - last >= SPILL.least * 1000) {
        if (!take(t)) return;
        lay();
      }
      next = told ? v.requestVideoFrameCallback(draw) : requestAnimationFrame(draw);
    };
    if (!still) draw();
    // The sheets' memory is given back at once: a browser may keep a canvas long after the page has let it go. The
    // light's own sheet is given back when the light has gone: at once where it does not fade.
    return () => {
      sized.disconnect();
      seen.disconnect();
      if (told) v.cancelVideoFrameCallback(next); else cancelAnimationFrame(next);
      for (const each of [a.canvas, b.canvas, small.canvas, lit.canvas, where]) if (each) each.width = 0;
      if (still) out.width = out.height = 0;
    };
  }, [on, film]);
  // After the fade, or when the fade is cut short (the metal put away meanwhile), and when the sheet leaves the page.
  const gone = (e: TransitionEvent<HTMLCanvasElement>) => {
    if (!on && e.propertyName === 'opacity') e.currentTarget.width = e.currentTarget.height = 0;
  };
  const has = Boolean(light);
  useEffect(() => {
    const out = glow.current;
    return () => {
      if (out) out.width = out.height = 0;
    };
  }, [has]);
  const enter = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const r = e.currentTarget.getBoundingClientRect();
    setHover({ on: true, x: e.clientX - r.left, y: e.clientY - r.top });
  };
  return (
    <div className={`${styles.area} ${className ?? ''}`} style={{ aspectRatio: String(frame(aspect)), '--grow': CARD_LOOK.grow, '--inset': `${INSET * 100}cqw` } as React.CSSProperties} data-plate-area="" data-stands="" data-awake={hover.on} onPointerEnter={enter} onPointerLeave={() => setHover((h) => ({ ...h, on: false }))}>
      <div className={styles.turn}>
        <Plate finish="card" kind="card" card={{ aspect: frame(aspect), edge: 'deep', plain: true, near: true }} turn={TURN} hover={hover} tilt={false} className={styles.metal} />
        {light && <canvas ref={glow} className={styles.glow} width={0} height={0} data-on={on} aria-hidden="true" onTransitionEnd={gone} onTransitionCancel={gone} />}
        <div className={styles.window}>{children}</div>
      </div>
    </div>
  );
}
