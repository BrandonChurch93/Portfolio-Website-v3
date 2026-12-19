import { lamp } from '../lamp/lamp';
import { workLight } from '../lamp/workWall';
import { clock } from '../world/clock';
import { hideLost, sweep } from '../world/contexts';
import { handheld } from '../world/device';
import { CARVE, DOTS, MOST, NIGHT, PLASTER, SHAFT, VERT, WALL, WALL_TURNED, steep, tall } from './shaders';
import { standing } from './standing';

// A room behind a page (Study 33): one canvas as large as the screen, fixed behind the page's things, drawn by one
// shader that is told where the cards are, where the cursor's light is and how far the page is scrolled.
export type Look = 'wall' | 'shaft' | 'night';
export const LOOKS: { name: Look; label: string }[] = [
  { name: 'wall', label: 'A · The wall' },
  { name: 'shaft', label: 'B · The shaft' },
  { name: 'night', label: 'C · The night' },
];
const FRAG: Record<Look, string> = { wall: WALL, shaft: SHAFT, night: NIGHT };
// The wall's second program (his number 270): the wall's own text with the lines for a thing the pointer has turned
// (./shaders.ts). No other room has one.
const TURNED: Partial<Record<Look, string>> = { wall: WALL_TURNED };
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

// A frame or a card that the pointer has turned and grown is drawn past its own box, and covered the dark line on
// its sides away from the pointer (his number 270). While one is, the wall draws with its second program, which is
// told how to get from a place on the screen back to the thing at rest (uLean in ./shaders.ts), and lays the line
// and both shadows round the thing as it is drawn. With nothing turned the wall draws with the program it always
// had, and is sent what it always was.
// rest is the turn, in degrees, under which a thing is at rest: the plate renderer writes a thing's turn on it to
// a thousandth of a degree, and a thing the pointer has left comes back to none (LEAN in src/metal/renderer.ts).
// watch is how long after it was last awake, turned or grown a thing's size is still read, in milliseconds: it
// shrinks back over 0.18 s.
const LEAN = { rest: 0.0015, watch: 600 };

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
  // Where a program takes what the room sends it.
  const places = (p: WebGLProgram) => { const u = (name: string) => gl.getUniformLocation(p, name); return { prog: p, res: u('uRes'), dpr: u('uDpr'), scroll: u('uScroll'), time: u('uTime'), led: u('uLed'), lamp: u('uLamp'), cards: u('uCards[0]'), on: u('uOn[0]'), fall: u('uFall'), lampK: u('uLampK'), house: u('uHouse'), count: u('uCount'), round: u('uRound[0]') }; };
  // Tells a program of the wall's, the one in use, which of the plaster's three pictures is which (his number 70):
  // the wall's first program as it is made, and its second (his number 270) before its first draw.
  const pictures = (p: WebGLProgram) => ['uLarge', 'uMiddle', 'uFine'].forEach((name, k) => gl.uniform1i(gl.getUniformLocation(p, name), k));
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
    // The wall's plaster is carved once, here, into its three pictures (his number 70), and the wall reads them on
    // every frame after. Each is one draw of DOTS by DOTS, and the pictures are the context's own: they go when it
    // is swept, and they are carved again with the rest when the browser hands the context back. They stay where
    // they are put here, one to a place, for both of the wall's programs.
    if (look === 'wall') {
      const carver = gl.createProgram()!, shaders = [make(gl.VERTEX_SHADER, VERT), make(gl.FRAGMENT_SHADER, CARVE)];
      for (const shader of shaders) gl.attachShader(carver, shader);
      gl.bindAttribLocation(carver, at, 'aPos');
      gl.linkProgram(carver);
      if (!gl.getProgramParameter(carver, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(`atmosphere: ${gl.getProgramInfoLog(carver)}`);
      gl.useProgram(carver);
      const frame = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
      gl.viewport(0, 0, DOTS, DOTS);
      PLASTER.forEach((picture, k) => {
        const dots = gl.createTexture();
        gl.activeTexture(gl.TEXTURE0 + k);
        gl.bindTexture(gl.TEXTURE_2D, dots);
        gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, DOTS, DOTS);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, dots, 0);
        gl.uniform3fv(gl.getUniformLocation(carver, 'uLayer[0]'), picture.layers.flat());
        gl.uniform1i(gl.getUniformLocation(carver, 'uLayers'), picture.layers.length);
        gl.uniform3f(gl.getUniformLocation(carver, 'uPicture'), picture.span / DOTS, tall(k), steep(k));
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      });
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.deleteFramebuffer(frame);
      for (const shader of shaders) gl.deleteShader(shader);
      gl.deleteProgram(carver);
      gl.useProgram(prog);
      pictures(prog);
    }
    return { at, ...places(prog) };
  };
  // first is the room's own program. U is the program the room draws with and where it takes what it is sent: the
  // first, and for the wall its second while a thing is turned or grown.
  let first = build();
  let U: ReturnType<typeof places> = first;
  host.prepend(canvas);

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const boxes = new Float32Array(MOST * 4), on = new Float32Array(MOST), round = new Float32Array(MOST), leans = new Float32Array(MOST * 6);
  // The wall's second program is not made with the first. The first frame is drawn and shown, and after the next the
  // browser is given the second to make. Where the browser can say when it is done (KHR_parallel_shader_compile)
  // it is not asked for until then. Then it draws once on a pixel of its own that is never shown, so that what a
  // browser leaves for a program's first draw is over before the pointer turns anything. It comes ready on a frame
  // in which nothing is turned or grown, so the wall changes program only as a thing leaves rest and as the last
  // comes back to it. Until it is ready, and if it cannot be made, the wall draws every thing as it always did.
  // It is not made at all where no pointer hovers and none is fine: a finger turns nothing (Framed.tsx, Plate.tsx).
  const wanted = (matchMedia('(any-hover: hover), (any-pointer: fine)').matches && TURNED[look]) || null;
  let want = wanted, par = want ? gl.getExtension('KHR_parallel_shader_compile') : null;
  let T: (ReturnType<typeof places> & { lean: WebGLUniformLocation; leanN: WebGLUniformLocation }) | null = null;
  let making: WebGLProgram | null = null, shown = 0, stirred = false;
  // One step of that, taken after each frame is drawn until the second program is ready or has failed.
  const prepare = (text: string): void => {
    if (!making) {
      if (++shown < 2) return;
      // Graphics taken this very moment give no program and no shader. The second is then let be, and is wanted
      // again when the loss is heard (lost, below).
      const p = gl.createProgram(), v = gl.createShader(gl.VERTEX_SHADER), f = gl.createShader(gl.FRAGMENT_SHADER);
      if (!p || !v || !f) { want = null; return; }
      for (const [s, src] of [[v, VERT], [f, text]] as const) { gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s); }
      gl.bindAttribLocation(p, first.at, 'aPos');
      gl.linkProgram(p);
      making = p;
      return;
    }
    if (stirred || (par && !gl.getProgramParameter(making, par.COMPLETION_STATUS_KHR))) return;
    want = null;
    const rows = gl.getProgramParameter(making, gl.LINK_STATUS) ? gl.getUniformLocation(making, 'uLean[0]') : null, count = gl.getUniformLocation(making, 'uLeanN');
    if (!rows || !count) { if (!gl.isContextLost()) console.warn(`atmosphere: ${gl.getProgramInfoLog(making)}`); return; }
    const fb = gl.createFramebuffer(), rb = gl.createRenderbuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.bindRenderbuffer(gl.RENDERBUFFER, rb);
    gl.renderbufferStorage(gl.RENDERBUFFER, gl.RGB8, 1, 1);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, rb);
    gl.viewport(0, 0, 1, 1);
    gl.useProgram(making);
    // The second program reads the plaster's three pictures as the first does (his number 70), from this draw on.
    if (look === 'wall') pictures(making);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.useProgram(U.prog);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.bindRenderbuffer(gl.RENDERBUFFER, null);
    gl.deleteFramebuffer(fb);
    gl.deleteRenderbuffer(rb);
    T = { ...places(making), lean: rows, leanN: count };
  };
  // When each thing was last awake, turned or grown.
  const moved = new WeakMap<Element, number>();
  // The things whose stylesheet is known to turn them. Where a stylesheet turns nothing (a card or a frame in
  // Firefox, number 418), the thing leans in its light only, as a button does: the plate renderer writes the turn
  // as it does everywhere, and the wall counts none, so its line and its shadows lie round the thing as it is
  // drawn. A thing that turns is asked once. One that answers none is asked again each time.
  const turns = new WeakSet<Element>();
  // Says whether a thing is turned or grown now and the second program is ready for it, and if so writes its six
  // numbers of uLean from to on. Its turn is what the plate renderer wrote on it this frame, its size and its depth
  // are the stylesheet's, as the browser has them.
  const lean = (el: Element, plate: HTMLElement | null, to: number): boolean => {
    if (!(want || T) || !(el instanceof HTMLElement)) return false;
    let ax = parseFloat(el.style.getPropertyValue('--turn-x')) || 0, ay = parseFloat(el.style.getPropertyValue('--turn-y')) || 0;
    let turned = Math.abs(ax) > LEAN.rest || Math.abs(ay) > LEAN.rest;
    const awake = el.getAttribute('data-awake') === 'true', now = performance.now();
    if (!turned && !awake && !(now - (moved.get(el) ?? -Infinity) < LEAN.watch)) return false;
    const inner = plate?.parentElement;
    if (turned && inner && !turns.has(inner)) {
      if (getComputedStyle(inner).transform === 'none') { ax = 0; ay = 0; turned = false; } else turns.add(inner);
    }
    const k = (inner && parseFloat(getComputedStyle(inner).scale)) || 1;
    if (turned || awake || k !== 1) moved.set(el, now);
    if (!turned && k === 1) return false;
    stirred = true;
    if (!T) return false;
    const deep = parseFloat(getComputedStyle(el).perspective) || Infinity;
    const a = (ax * Math.PI) / 180, b = (ay * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    const a00 = 1 / (k * cb), a10 = -(sa * sb) / (k * cb * ca), a11 = 1 / (k * ca);
    leans.set([a00, a10, a11, -(ca * sb * a00 - sa * a10) / deep, (sa * a11) / deep, k * Math.sqrt(ca * cb)], to);
    return true;
  };
  // When each card's plate was first seen ready: a card comes onto the wall over as long as its plate fades in.
  const since = new WeakMap<Element, number>();
  const ARRIVE = 0.9;
  const steady = workLight(host);
  let dpr = 1, w = 1, h = 1, gone = false;
  // The room dims for a film (his number 91): the last film played on the page, and how much light the room has.
  // A film that is taken off the page stops without a word here, so it is asked on every frame. A loop is not one:
  // a way on plays its card's loop under the pointer (ProjectView.tsx) in the room's own light, as a card of All
  // Work does.
  let film: HTMLMediaElement | null = null, house = 1;
  const played = (e: Event) => { if (e.target instanceof HTMLMediaElement && !e.target.loop) film = e.target; };
  if (quiet) host.addEventListener('play', played, true);
  const size = () => {
    w = innerWidth; h = innerHeight;
    dpr = Math.min(devicePixelRatio || 1, handheld() ? 1 : SHARP[look]);
    const width = Math.round(w * dpr), height = Math.round(h * dpr);
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;
    if (steady) canvas.style.height = h + 'px';
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  size();
  // A resize clears the canvas. While a touch scroll moves the browser bar, keep the previous
  // picture at its own scale until a frame actually needs a different size and can draw it.
  if (!steady) addEventListener('resize', size);
  // The browser can take the context away. Nobody asked for it back, so the room stayed empty from then on. It is
  // asked for, and when it comes it is empty: the room is made in it again. Not on a phone or an iPad, where it
  // stays as it was: what the page holds there while its graphics are handed back has not been measured in Safari's
  // engine (PIECE_LOST in src/config/site.ts).
  // The wall's second program (his number 270) goes with the graphics it was made in. At the loss it and where it
  // takes what it is sent are forgotten, with one still being made and the browser's way of saying when it is done,
  // and it is wanted again. When the graphics are handed back the first program is made again, and the second is
  // made late again, as on a first visit (prepare). No frame is drawn while the graphics are gone, and the first
  // program is made again before the next, so nothing is drawn with a program of the graphics that are gone. If the
  // first cannot be made again, the second is not wanted.
  const lost = (e: Event) => {
    if (!handheld()) e.preventDefault();
    U = first; T = null; making = null; par = null; shown = 0; want = wanted;
  };
  const back = () => {
    if (gone) return;
    try { U = first = build(); size(); par = want ? gl.getExtension('KHR_parallel_shader_compile') : null; } catch { want = null; /* the page keeps its own ground */ }
  };
  canvas.addEventListener('webglcontextlost', lost);
  canvas.addEventListener('webglcontextrestored', back);
  let hid = false;
  const off = clock.onFrame((t, dt) => {
    if (gone) return;
    hid = hideLost(gl, hid);
    if (hid || document.hidden) return;
    if (steady && (w !== clock.view.w || h !== clock.view.visible)) size();
    const light = steady ?? lamp.get();
    const to = quiet && film?.isConnected && !film.paused && !film.ended && !film.error ? quiet.film : 1;
    house = still || clock.isFrozen() ? to : to + (house - to) * Math.exp(-HOUSE * dt);
    // n counts the things at rest, from the front of the lists, and m the things turned or grown, from the far end.
    let n = 0, m = 0;
    stirred = false;
    for (const el of cards()) {
      // A card made ready out of sight (his number 144) has no place on the wall yet, and has arrived when it is shown.
      if (el.closest('[data-waits]')) {
        if (el.querySelector<HTMLElement>('[data-kind="card"]')?.dataset.state === 'ready') since.set(el, -Infinity);
        continue;
      }
      if (n + m >= MOST) continue;
      const r = el.getBoundingClientRect();
      if (r.bottom < -400 || r.top > h + 400 || r.width < 2) continue;
      const plate = el.querySelector<HTMLElement>('[data-kind="card"]');
      let k = 1;
      if (plate) {
        if (plate.dataset.state !== 'ready') k = 0;
        else { if (!since.has(el)) since.set(el, performance.now()); k = still ? 1 : Math.min(1, (performance.now() - since.get(el)!) / 1000 / ARRIVE); }
      }
      const row = lean(el, plate, m * 6) ? MOST - 1 - m++ : n++;
      boxes.set([r.left, r.top, r.width, r.height], row * 4);
      // A card the page itself is bringing or taking away throws as much shadow as there is of it (./standing.ts).
      on[row] = (standing.get(el) ?? 1) * k * k * (3 - 2 * k);
      round[row] = corner(el, r.width);
    }
    for (const el of type()) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > h + 200) continue;
      const dx = (r.left + r.width / 2 - light.px) * TYPE.share, dy = (r.top + r.height / 2 - light.py) * TYPE.share, far = Math.hypot(dx, dy) || 1, k = Math.min(1, TYPE.most / far);
      const sx = `${(dx * k).toFixed(1)}px`, sy = `${(dy * k).toFixed(1)}px`;
      if (el.style.getPropertyValue('--sx') !== sx) el.style.setProperty('--sx', sx);
      if (el.style.getPropertyValue('--sy') !== sy) el.style.setProperty('--sy', sy);
    }
    const now = m ? T! : first;
    if (now !== U) gl.useProgram((U = now).prog);
    gl.uniform2f(U.res, w, h);
    gl.uniform1f(U.dpr, dpr);
    gl.uniform1f(U.scroll, steady ? 0 : scrollY);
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
    // The rows of the things turned or grown, and how many there are: sent to the second program alone.
    if (m) { gl.uniform3fv(T!.lean, leans, 0, m * 6); gl.uniform1i(T!.leanN, m); }
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    if (want) prepare(want);
  });

  return {
    dispose() {
      gone = true;
      off();
      host.removeEventListener('play', played, true);
      removeEventListener('resize', size);
      canvas.removeEventListener('webglcontextlost', lost);
      canvas.removeEventListener('webglcontextrestored', back);
      sweep(gl);
      canvas.remove();
    },
  };
}
