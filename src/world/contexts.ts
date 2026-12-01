// Safari does not give a WebGL context's memory back when the context is lost or its canvas is dropped, and it keeps
// a deleted vertex buffer to use again in that context only. What it held waits for a garbage collection that
// graphics memory does not bring on. On his iPad every piece let go by the scroll, and every page left for another
// in the same tab, kept what it held until Safari ended the page ("a problem repeatedly occurred"). One thing makes
// Safari throw a context away at once: restoring it after a loss, which makes a new, empty one in its place. So every
// context the site makes is known here with everything made in it, and sweep() deletes all of that, loses the
// context, restores it when the loss arrives, and loses the empty one again. Measured in WebKit: 314 MB of buffers
// came down to 50 that way, and stayed at 310 every other way tried.

type GL = WebGL2RenderingContext | WebGLRenderingContext;
type Made = { sets: Map<string, Set<object>>; shown: boolean };

const KINDS = ['Texture', 'Renderbuffer', 'Buffer', 'Framebuffer', 'VertexArray', 'Program', 'Shader', 'Sampler', 'Query', 'TransformFeedback'] as const;
const known = new Map<GL, Made>();
// The canvases whose contexts the site has let go itself. A loss on one of these is the site's own doing, and whoever
// makes a piece again when the browser takes its graphics away (src/components/PieceView.tsx) leaves it alone.
const done = new WeakSet<HTMLCanvasElement>();
export const letGo = (canvas: HTMLCanvasElement): boolean => done.has(canvas);

// Chrome paints a canvas whose graphics have been taken away white, with its mark for a broken picture, the next
// time it paints that canvas afresh: at once where a piece is still being made, and when the window changes size
// otherwise (both measured). It tells the page of the loss only afterwards: two seconds after, measured on a slow
// machine while the city was being made. So whoever owns a canvas asks here once a frame, and the canvas is hidden
// for as long as it has no graphics. was: what this answered the frame before.
export function hideLost(gl: GL, was: boolean): boolean {
  const lost = gl.isContextLost();
  if (lost !== was && typeof HTMLCanvasElement !== 'undefined' && gl.canvas instanceof HTMLCanvasElement) gl.canvas.style.visibility = lost ? 'hidden' : '';
  return lost;
}

// Chrome keeps only so many contexts live in one process: 16 on a computer, 8 on Android, a laptop or a desktop that
// runs Android among them. One more made takes the one drawn longest ago, and the rest of the page's stay live. A
// piece made again then takes the next: measured at 8 on a page laid out for a mouse, the world made again took the
// desk's, and so on down the page until the stream's went at Skills. When a graphics process ends, every context
// of the page goes together, and making the pieces again is right. So whoever would make a thing again asks here as
// it hears its loss, and a moment later asks the answer. true: one of the site's other contexts was live at the
// hearing, has heard no loss of its own since and is live at the answer, so the loss was a taking and nothing is to
// be made in its place. Both are wanted. A loss is told to each context in its own turn and may be told seconds
// after it happened, so the ones not yet told are asked again at the answer; and one that asks for its graphics
// back, as the sky's does, may have them again by then, so one that has been told does not count however it
// answers. null: no other was live. Nothing here runs until a loss is heard.
export function others(canvas: HTMLCanvasElement): (() => boolean) | null {
  const live = new Map<HTMLCanvasElement, GL>();
  const told = (e: Event) => { live.delete(e.target as HTMLCanvasElement); };
  for (const gl of known.keys()) {
    const c = gl.canvas;
    if (c === canvas || !(c instanceof HTMLCanvasElement) || gl.isContextLost()) continue;
    live.set(c, gl);
    c.addEventListener('webglcontextlost', told, true);
  }
  if (!live.size) return null;
  const all = [...live.keys()];
  return () => {
    for (const c of all) c.removeEventListener('webglcontextlost', told, true);
    for (const gl of live.values()) if (!gl.isContextLost()) return true;
    return false;
  };
}

// What a lost context held: Chrome's engine gives it back at the loss, and Firefox's does. Safari's keeps it until the
// context is collected, handed back or pushed out by its own limit of 16, among which the lost ones count. A piece
// made again there stands beside all its lost one held: with every context of the home page taken at once by a tool
// and asked back a second after, six pieces were made again and the browser went from 5.2 GB to 5.8 in 13 seconds on
// a machine of 8, where the tool's watch ended it. So a piece is made again by itself only where that was drawn and
// ended whole: in Chrome's engine, and in Firefox's, where the same taking three times running made the eight pieces
// again each time and left the browser at 2.6 GB, no more than before the first (all measured Nov 30). Chrome's
// engine is known by navigator.userAgentData, as src/metal/renderer.ts knows it, and Firefox's by
// window.mozInnerScreenX: each is in that engine alone, and no word of the user agent is read. A copy opened over
// plain http by another machine's address has no userAgentData in Chrome's engine either: there a lost piece stays
// away, as in Safari's.
export const remakes = (): boolean =>
  typeof navigator !== 'undefined' && ('userAgentData' in navigator || (typeof window !== 'undefined' && 'mozInnerScreenX' in window));

// For a piece that is let go at its loss and not made again (remakes): the loss is held open, so that the browser may
// hand the old context back, and when it does the context is made small and lost again, empty, as sweep() does with
// one the site lets go itself. That is the one thing that gives its memory back in Safari (the top of this file).
// e: the loss, as it is heard. The second loss is the site's own (letGo), and is not held open.
export function emptied(e: Event): void {
  const canvas = e.target;
  if (!(canvas instanceof HTMLCanvasElement)) return;
  let gl: GL | undefined;
  for (const k of known.keys()) if (k.canvas === canvas) gl = k;
  if (!gl) return;
  const own = gl;
  e.preventDefault();
  canvas.addEventListener('webglcontextrestored', (back) => {
    back.stopImmediatePropagation();
    done.add(canvas);
    canvas.width = 1;
    canvas.height = 1;
    own.getExtension('WEBGL_lose_context')?.loseContext();
  }, { once: true, capture: true });
}

function watch(gl: GL): void {
  if (known.has(gl)) return;
  const sets = new Map<string, Set<object>>();
  const own = gl as unknown as Record<string, ((...a: unknown[]) => unknown) | undefined>;
  for (const kind of KINDS) {
    const create = own[`create${kind}`], remove = own[`delete${kind}`];
    if (!create || !remove) continue;
    const set = new Set<object>();
    sets.set(kind, set);
    own[`create${kind}`] = function (this: GL, ...a: unknown[]) {
      const made = create.apply(this, a) as object | null;
      if (made) set.add(made);
      return made;
    };
    own[`delete${kind}`] = function (this: GL, ...a: unknown[]) {
      if (a[0]) set.delete(a[0] as object);
      return remove.apply(this, a);
    };
  }
  const made: Made = { sets, shown: false };
  known.set(gl, made);
  // What a context held goes with its graphics. The graphics a browser hands back are new and empty, and nothing made
  // in the old ones can be deleted in them: at a page's leaving the browser said "object does not belong to this
  // context" once for each such thing swept. Measured Nov 30 on a project page, the wall's graphics taken and handed
  // back once and the page then left by its own link: 8 such lines in Chrome's engine and 8 in Safari's, one for
  // each of the 8 things the wall had made before the taking. So a context's book is emptied as its loss is heard,
  // which is before anything can be made in its place. A context sweep() has let go is no longer in the books by
  // then: nothing is done for it.
  (gl.canvas as HTMLCanvasElement).addEventListener('webglcontextlost', () => { known.get(gl)?.sets.forEach((set) => set.clear()); }, true);
  // A canvas is put on the page a moment after its context is made.
  for (const ms of [0, 200, 1000]) setTimeout(() => { if ((gl.canvas as HTMLCanvasElement).isConnected) made.shown = true; }, ms);
}

// Deletes everything made in a context, shrinks its canvas and loses it. For whoever made the context, when it is
// done with it, in place of losing it.
export function sweep(gl: GL | null | undefined): void {
  if (!gl) return;
  const made = known.get(gl);
  known.delete(gl);
  if (typeof HTMLCanvasElement !== 'undefined' && gl.canvas instanceof HTMLCanvasElement) done.add(gl.canvas);
  try {
    if (made && !gl.isContextLost()) {
      const g = gl as WebGL2RenderingContext;
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.bindRenderbuffer(gl.RENDERBUFFER, null);
      gl.bindBuffer(gl.ARRAY_BUFFER, null);
      gl.useProgram(null);
      g.bindVertexArray?.(null);
      const units = gl.getParameter(gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS) as number;
      for (let i = 0; i < units; i++) {
        gl.activeTexture(gl.TEXTURE0 + i);
        gl.bindTexture(gl.TEXTURE_2D, null);
        gl.bindTexture(gl.TEXTURE_CUBE_MAP, null);
        if (g.TEXTURE_3D) { gl.bindTexture(g.TEXTURE_3D, null); gl.bindTexture(g.TEXTURE_2D_ARRAY, null); }
      }
      const own = gl as unknown as Record<string, (o: object) => void>;
      for (const [kind, set] of made.sets) {
        for (const o of set) own[`delete${kind}`](o);
        set.clear();
      }
      gl.flush();
    }
    const canvas = gl.canvas, ext = gl.getExtension('WEBGL_lose_context');
    if (!ext || typeof HTMLCanvasElement === 'undefined' || !(canvas instanceof HTMLCanvasElement)) { ext?.loseContext(); return; }
    // Heard first and by nobody else on the canvas but this file's own listeners, which are on it before this one
    // (watch's finds the context out of the books and does nothing; others()'s strikes the canvas from its list):
    // whoever made the context has finished with it and must not answer these.
    // Only the first loss is held open for a restore. Holding the last one open would keep the context waiting.
    const hear = (name: string, fn: (e: Event) => void) => canvas.addEventListener(name, (e) => { e.stopImmediatePropagation(); fn(e); }, { once: true, capture: true });
    const small = () => { canvas.width = 1; canvas.height = 1; };
    if (gl.isContextLost()) { small(); return; }
    hear('webglcontextlost', (e) => {
      e.preventDefault();
      hear('webglcontextrestored', () => {
        small();
        hear('webglcontextlost', () => undefined);
        ext.loseContext();
      });
      setTimeout(() => { try { ext.restoreContext(); } catch { small(); } }, 0);
    });
    ext.loseContext();
  } catch {
    // A context already gone has nothing left to free.
  }
}

// Sweeps every context whose canvas was on the page and no longer is: what a page that has been left never let go.
// A canvas that was never on the page, as the plates' is, is someone's own to sweep.
export function sweepGone(): void {
  for (const [gl, made] of [...known]) {
    const canvas = gl.canvas;
    if (!(canvas instanceof HTMLCanvasElement)) continue;
    if (canvas.isConnected) made.shown = true;
    else if (made.shown) sweep(gl);
  }
}

if (typeof HTMLCanvasElement !== 'undefined') {
  const proto = HTMLCanvasElement.prototype as unknown as { getContext(this: HTMLCanvasElement, ...a: unknown[]): unknown; __watched?: boolean };
  if (!proto.__watched) {
    proto.__watched = true;
    const real = proto.getContext;
    proto.getContext = function (this: HTMLCanvasElement, ...a: unknown[]) {
      const made = real.apply(this, a);
      if (made && (a[0] === 'webgl2' || a[0] === 'webgl' || a[0] === 'experimental-webgl')) watch(made as GL);
      return made;
    };
    // A page left by a full load runs no clean up of its own, and Safari may keep the whole page to come back to.
    // Everything is let go as it is hidden, and a page brought back that way is loaded again, since it has nothing
    // left to draw with.
    addEventListener('pagehide', () => { for (const gl of [...known.keys()]) sweep(gl); });
    addEventListener('pageshow', (e) => { if (e.persisted) location.reload(); });
  }
}
