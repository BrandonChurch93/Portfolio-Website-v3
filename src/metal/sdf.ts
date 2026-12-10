import { signedDistance } from './edt';
import { lineOf } from './line';

// Runs the distance transform in a worker when one can start, on the main thread otherwise.
// A job sent to a worker that then fails is finished on the main thread, so no plate waits forever.
// The worker is handed its jobs through the line (./line.ts) and nowhere else. A job that can be called off waits
// its turn there: the worker has one of those at a time, and never one whose plate no longer wants it. Every other
// job is the worker's as it comes.
const CLAMP = 24;
// How soon a job that stood aside is asked about again, in ms: under the third of a second a card takes to go.
const ASIDE = 100;
let worker: Worker | null = null;
let failed = false;

interface Job { a: Uint8ClampedArray; b: Uint8ClampedArray; w: number; h: number }
const line = lineOf<Job, Float32Array>((id, { a, b, w, h }) => {
  try {
    if (!worker) throw new Error('no worker');
    worker.postMessage({ id, w, h, a, b, clamp: CLAMP });
  } catch {
    fail();
  }
}, (look) => { setTimeout(look, ASIDE); });

function local(a: Uint8ClampedArray, b: Uint8ClampedArray, w: number, h: number): Float32Array {
  const r = signedDistance(a, w, h, 255);
  const g = signedDistance(b, w, h, 255);
  const out = new Float32Array(w * h * 2);
  for (let i = 0; i < w * h; i++) {
    out[i * 2] = Math.max(-CLAMP, Math.min(CLAMP, r[i]));
    out[i * 2 + 1] = Math.max(-CLAMP, Math.min(CLAMP, g[i]));
  }
  return out;
}

function fail(): void {
  failed = true;
  worker?.terminate();
  worker = null;
  for (const { work, wanted, done } of line.empty()) done(!wanted || wanted() ? local(work.a, work.b, work.w, work.h) : null);
}

function getWorker(): Worker | null {
  if (worker || failed || typeof Worker === 'undefined') return worker;
  try {
    worker = new Worker(new URL('./sdf.worker.ts', import.meta.url), { type: 'module' });
    worker.onmessage = (e: MessageEvent<{ id: number; rg: Float32Array }>) => line.answer(e.data.id, e.data.rg);
    worker.onerror = fail;
    worker.onmessageerror = fail;
  } catch {
    failed = true;
  }
  return worker;
}

// wanted: given for a job that can be called off, and asked as the job's turn comes. A job that is not wanted then
// is never given to the worker, and the answer is nothing. aside: asked then too. A job that stands aside keeps its
// place and is asked again (./line.ts). A job with no wanted has no turn to wait for.
export function distanceField(a: Uint8ClampedArray, b: Uint8ClampedArray, w: number, h: number): Promise<Float32Array>;
export function distanceField(a: Uint8ClampedArray, b: Uint8ClampedArray, w: number, h: number, wanted: () => boolean, aside?: () => boolean): Promise<Float32Array | null>;
export function distanceField(a: Uint8ClampedArray, b: Uint8ClampedArray, w: number, h: number, wanted?: () => boolean, aside?: () => boolean): Promise<Float32Array | null> {
  if (!getWorker()) return Promise.resolve(local(a, b, w, h));
  return new Promise((resolve) => line.add({ work: { a, b, w, h }, wanted, aside, done: resolve }));
}
