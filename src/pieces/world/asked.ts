import * as THREE from 'three';
import { stamped } from './stamp';

// One of the world's files, asked for. A part asks here in place of fetch(), and gets what fetch() would give. If
// the file was asked for ahead of its part (./ahead.ts) the part is handed that answer: the file is asked for once
// whoever came first. The hand over is the page's own, in every browser the same. Left to the browser (a link that
// asks ahead, matched to the part's fetch) it turned on how each one matches, and Chromium writes a warning in
// its console for every such link the page has not used within three seconds.
const early = new Map<string, Promise<Response>>();
// When an ask ahead failed, by the page's clock: its part's second ask waits from then.
const failed = new Map<string, number>();

// A file that fails to arrive is asked for again after a short wait (number 349). A read can fail while the file
// is there and the visitor still on the page: a connection that drops, or a pressed link whose answer turns out to
// be a file to keep. Measured for number 349 on such a link, Safari's engine as built for Linux and Firefox's
// stopped every read of the page's that was in the air, and Safari's refused each new one until that answer had
// come (a Mac's own Safari was not measured): the parts whose files those were stayed out for good. So a file has
// two second asks, counted from the page's opening whoever asks for it and whatever failed, the first WAITS[0] ms
// after a failure and the second WAITS[1] ms after the next. With none left the fault is handed on as it came, and
// the part is left out and said so as it always was (./index.ts). The first wait outlasts the load such a link
// makes when its file is served at once (over within 300 ms where measured). The second is for an answer that is
// up to 3 s in coming.
const WAITS = [600, 2400] as const;
const seconds = new Map<string, number>();

// One of a file's two second asks, taken: the wait it keeps, or -1 when none is left.
function take(what: string): number {
  const had = seconds.get(what) ?? 0;
  if (had >= WAITS.length) return -1;
  seconds.set(what, had + 1);
  return WAITS[had];
}

// A second ask, by `go`, once its wait from the failure is over. With none left the fault is handed on as it came.
function second<T>(what: string, fault: unknown, go: () => T | Promise<T>, since = performance.now()): Promise<T> {
  const wait = take(what);
  if (wait < 0) return Promise.reject(fault);
  return new Promise<void>((on) => { setTimeout(on, Math.max(0, since + wait - performance.now())); }).then(go);
}

// One ask, as the page has always made it.
const once = (file: string): Promise<Response> => fetch(stamped(`/world/${file}`));

// An ask, and after a read that failed the second asks the file has left.
const fresh = (file: string): Promise<Response> => once(file).then((res) => whole(file, res), (fault: unknown) => second(file, fault, () => fresh(file)));

// A read can also fail after the answer's head has come, part way through its bytes. The part is handed the answer
// fetch gave and reads the bytes by the answer's own arrayBuffer() or blob(), as it always did. Only where that
// read fails is the file asked for again, by the same count, and the part handed the bytes of the answer that came.
function whole(file: string, res: Response): Response {
  if (!res.ok) return res;
  const next = (fault: unknown): Promise<Response> => second(file, fault, () => fresh(file)).then((got) => (got.ok ? got : Promise.reject(fault)));
  const buffer = res.arrayBuffer.bind(res), blob = res.blob.bind(res);
  res.arrayBuffer = () => buffer().catch((fault: unknown) => next(fault).then((got) => got.arrayBuffer()));
  res.blob = () => blob().catch((fault: unknown) => next(fault).then((got) => got.blob()));
  return res;
}

// A read of bytes the page holds already can be refused as well. Measured for number 349, Safari's engine as built
// for Linux refused every read of a Blob for as long as it refused new requests. Such a read is made again as its
// file is asked for again, after the same waits and out of that file's own two, and makes no request.
export const again = <T>(file: string, read: () => Promise<T>): Promise<T> => new Promise<T>((got) => { got(read()); }).catch((fault: unknown) => second(file, fault, () => again(file, read)));

// Asks for a file before its part does. Its bytes are read as they come, so the whole of it is here, or on its
// way, when the part asks. They are held until the part takes them or forget() lets them go.
export function askAhead(file: string): void {
  if (early.has(file)) return;
  const answer = once(file).then(async (res) => new Response(await res.arrayBuffer(), { status: res.status, statusText: res.statusText }));
  // A fault is met when the part asks: ask() then asks again.
  answer.catch(() => { failed.set(file, performance.now()); });
  early.set(file, answer);
}

// The answer for a file: the one asked for ahead if there is one, taken once, and else a new ask. An answer asked
// for ahead that failed, or that says the file is not there, is asked for again as if nothing had been asked ahead:
// that is one of the file's second asks. After a failure it keeps the wait, from when the ask ahead failed. An
// answer that says the file is not there is asked for again at once, as it always was.
export function ask(file: string): Promise<Response> {
  const kept = early.get(file);
  if (!kept) return fresh(file);
  early.delete(file);
  return kept.then((res) => (res.ok || take(file) < 0 ? res : fresh(file)), (fault: unknown) => second(file, fault, () => fresh(file), failed.get(file)));
}

// How often a picture that is on its way is looked at, in ms (askPicture).
const LOOK = 250;

// One of the world's pictures, by its address: asked for as three's TextureLoader asks for one and handed as it
// hands one, the same texture of the same <img>, made in the same order. A picture whose load fails is asked for
// again as a file is, by the same count: an <img> does not say whether the read failed or the picture is not there,
// so either is asked for again. And a load the browser stopped is heard. Those two engines tell the <img> of a
// read they stopped nothing, neither load nor error, and three's loader then waits on it for ever, and the part
// and the first screen with it. Such an <img> says its load is over and holds no picture: that is looked for while
// the load is on. A picture still on its way says its load is not over, however slow it is, so it is never taken
// for a stopped one, and the looking ends when the load does.
export function askPicture(at: string): Promise<THREE.Texture> {
  const texture = new THREE.Texture();
  return new Promise<THREE.Texture>((made, lost) => {
    const load = (): void => {
      let over = false, look: ReturnType<typeof setInterval> | undefined;
      const end = (): boolean => { const first = !over; over = true; clearInterval(look); return first; };
      const fail = (fault: unknown): void => { if (end()) second(at, fault, load).catch(lost); };
      const image = new THREE.ImageLoader().load(at, (got) => {
        if (!end()) return;
        texture.image = got;
        texture.needsUpdate = true;
        made(texture);
      }, undefined, fail);
      look = setInterval(() => { if (image.complete && !image.naturalWidth) fail(new Event('error')); }, LOOK);
    };
    load();
  });
}

// Lets go of every answer no part took.
export function forget(): void { early.clear(); failed.clear(); }
