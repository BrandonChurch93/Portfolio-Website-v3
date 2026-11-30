import { lamp } from '../lamp/lamp';
import { clock } from '../world/clock';
import { hideLost, sweep } from '../world/contexts';
import { handheld } from '../world/device';
import { MOST, NIGHT, SHAFT, VERT, WALL } from './shaders';

// A room behind a page (Study 33): one canvas as large as the screen, fixed behind the page's things, drawn by one
// shader that is told where the cards are, where the cursor's light is and how far the page is scrolled.
export type Look = 'wall' | 'shaft' | 'night';
export const LOOKS: { name: Look; label: string }[] = [
  { name: 'wall', label: 'A · The wall' },
  { name: 'shaft', label: 'B · The shaft' },
  { name: 'night', label: 'C · The night' },
];
const FRAG: Record<Look, string> = { wall: WALL, shaft: SHAFT, night: NIGHT };
// The most device pixels to a CSS pixel each is drawn at: the wall's grain wants them, haze and a night sky do not.
const SHARP: Record<Look, number> = { wall: 1.5, shaft: 1, night: 1.5 };

export interface Atmosphere { dispose(): void }

// How far a line of type that stands off the wall throws its shadow from the cursor's light, as a share of how far
// the cursor is from it, and the most, in pixels.
const TYPE = { share: 0.035, most: 22 };

// quiet is the wall for a page a person reads: its raking light dies away this many screens down the page, it
// takes this much of the cursor's light, and while a film on the page plays it keeps this much of its light.
export interface Quiet { fall: number; lamp: number; film: number }
// How fast the room's light falls for a film and comes back, per second: most of the way in a second.
const HOUSE = 2.5;
// Chrome on a machine with no graphics card (his number 204) cuts a canvas that lies flat under a whole film into
// pieces and lays the pieces of one WebGL has drawn upside down, which leaves a black block the film's size where
// the film is not. A canvas a hair off the page's plane is not cut, as the frame's copper is not. These are the
// programs that draw WebGL where there is no card, by the names they give: a visitor with a card gets the canvas
// as it was.
const NO_CARD = /swiftshader|basic render/i;

// corner says how round the corner of each thing on the wall is, in CSS pixels, from the thing and its width: the
// dark line where it meets the wall and both of its shadows are drawn on that corner (his number 150).
export function mountAtmosphere(host: HTMLElement, look: Look, cards: () => Element[], corner: (el: Element, width: number) => number = () => 14, type: () => HTMLElement[] = () => [], quiet: Quiet | null = null): Atmosphere | null {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none';
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  // Chrome and Safari say nothing by the plain name and give the true one through an extension. Firefox gives the
  // true one by the plain name, and warns when the extension is asked for.
  let drawer = String(gl.getParameter(gl.RENDERER));
  const more = /^webkit/i.test(drawer) ? gl.getExtension('WEBGL_debug_renderer_info') : null;
  if (more) drawer = String(gl.getParameter(more.UNMASKED_RENDERER_WEBGL));
  if (NO_CARD.test(drawer)) canvas.style.transform = 'translateZ(1px)';
  const make = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(`atmosphere: ${gl.getShaderInfoLog(s)}`); return s; };
  // Everything that is made in the context: with it, and again when the browser hands it back after taking it away.
  const build = () => {
    const prog = gl.createProgram()!;
    gl.attachShader(prog, make(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, make(gl.FRAGMENT_SHADER, FRAG[look]));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(`atmosphere: ${gl.getProgramInfoLog(prog)}`);
    gl.useProgram(prog);
    const vao = gl.createVertexArray()!, buf = gl.createBuffer()!;
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const at = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    const u = (name: string) => gl.getUniformLocation(prog, name);
    return { res: u('uRes'), dpr: u('uDpr'), scroll: u('uScroll'), time: u('uTime'), led: u('uLed'), lamp: u('uLamp'), cards: u('uCards[0]'), on: u('uOn[0]'), fall: u('uFall'), lampK: u('uLampK'), house: u('uHouse'), count: u('uCount'), round: u('uRound[0]') };
  };
  let U = build();
  host.prepend(canvas);

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const boxes = new Float32Array(MOST * 4), on = new Float32Array(MOST), round = new Float32Array(MOST);
  // When each card's plate was first seen ready: a card comes onto the wall over as long as its plate fades in.
  const since = new WeakMap<Element, number>();
  const ARRIVE = 0.9;
  let dpr = 1, w = 1, h = 1, light = { px: innerWidth * 0.3, py: innerHeight * 0.3, led: 0 }, gone = false;
  // The room dims for a film (his number 91): the last film played on the page, and how much light the room has.
  // A film that is taken off the page stops without a word here, so it is asked on every frame.
  let film: HTMLMediaElement | null = null, house = 1;
  const played = (e: Event) => { if (e.target instanceof HTMLMediaElement) film = e.target; };
  if (quiet) host.addEventListener('play', played, true);
  const size = () => {
    w = innerWidth; h = innerHeight;
    dpr = Math.min(devicePixelRatio || 1, handheld() ? 1 : SHARP[look]);
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  size();
  addEventListener('resize', size);
  // The browser can take the context away. Nobody asked for it back, so the room stayed empty from then on. It is
  // asked for, and when it comes it is empty: the room is made in it again. Not on a phone or an iPad, where it
  // stays as it was: what the page holds there while its graphics are handed back has not been measured in Safari's
  // engine (PIECE_LOST in src/config/site.ts).
  const lost = (e: Event) => { if (!handheld()) e.preventDefault(); };
  const back = () => {
    if (gone) return;
    try { U = build(); size(); } catch { /* the page keeps its own ground */ }
  };
  canvas.addEventListener('webglcontextlost', lost);
  canvas.addEventListener('webglcontextrestored', back);
  const offLamp = lamp.subscribe((s) => { light = { px: s.px, py: s.py, led: s.led }; });
  let hid = false;
  const off = clock.onFrame((t, dt) => {
    if (gone) return;
    hid = hideLost(gl, hid);
    if (hid || document.hidden) return;
    const to = quiet && film?.isConnected && !film.paused && !film.ended && !film.error ? quiet.film : 1;
    house = still || clock.isFrozen() ? to : to + (house - to) * Math.exp(-HOUSE * dt);
    let n = 0;
    for (const el of cards()) {
      // A card made ready out of sight (his number 144) has no place on the wall yet, and has arrived when it is shown.
      if (el.closest('[data-waits]')) {
        if (el.querySelector<HTMLElement>('[data-kind="card"]')?.dataset.state === 'ready') since.set(el, -Infinity);
        continue;
      }
      if (n >= MOST) continue;
      const r = el.getBoundingClientRect();
      if (r.bottom < -400 || r.top > h + 400 || r.width < 2) continue;
      const plate = el.querySelector<HTMLElement>('[data-kind="card"]');
      let k = 1;
      if (plate) {
        if (plate.dataset.state !== 'ready') k = 0;
        else { if (!since.has(el)) since.set(el, performance.now()); k = still ? 1 : Math.min(1, (performance.now() - since.get(el)!) / 1000 / ARRIVE); }
      }
      boxes.set([r.left, r.top, r.width, r.height], n * 4);
      on[n] = k * k * (3 - 2 * k);
      round[n] = corner(el, r.width);
      n++;
    }
    for (const el of type()) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > h + 200) continue;
      const dx = (r.left + r.width / 2 - light.px) * TYPE.share, dy = (r.top + r.height / 2 - light.py) * TYPE.share, far = Math.hypot(dx, dy) || 1, k = Math.min(1, TYPE.most / far);
      const sx = `${(dx * k).toFixed(1)}px`, sy = `${(dy * k).toFixed(1)}px`;
      if (el.style.getPropertyValue('--sx') !== sx) el.style.setProperty('--sx', sx);
      if (el.style.getPropertyValue('--sy') !== sy) el.style.setProperty('--sy', sy);
    }
    gl.uniform2f(U.res, w, h);
    gl.uniform1f(U.dpr, dpr);
    gl.uniform1f(U.scroll, scrollY);
    gl.uniform1f(U.time, still ? 20 : t);
    gl.uniform1f(U.led, light.led);
    gl.uniform2f(U.lamp, light.px, light.py);
    gl.uniform4fv(U.cards, boxes);
    gl.uniform1fv(U.on, on);
    gl.uniform1i(U.count, n);
    gl.uniform1fv(U.round, round);
    gl.uniform1f(U.fall, quiet ? quiet.fall * h : 0);
    gl.uniform1f(U.lampK, quiet ? quiet.lamp : 1);
    gl.uniform1f(U.house, house);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  });

  return {
    dispose() {
      gone = true;
      off();
      offLamp();
      host.removeEventListener('play', played, true);
      removeEventListener('resize', size);
      canvas.removeEventListener('webglcontextlost', lost);
      canvas.removeEventListener('webglcontextrestored', back);
      sweep(gl);
      canvas.remove();
    },
  };
}
