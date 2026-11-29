import { stamped } from './stamp';

// One of the world's files, asked for. A part asks here in place of fetch(), and gets what fetch() would give. If
// the file was asked for ahead of its part (./ahead.ts) the part is handed that answer: the file is asked for once
// whoever came first. The hand over is the page's own, in every browser the same. Left to the browser (a link that
// asks ahead, matched to the part's fetch) it turned on how each one matches, and Chromium writes a warning in
// its console for every such link the page has not used within three seconds.
const early = new Map<string, Promise<Response>>();

const fresh = (file: string): Promise<Response> => fetch(stamped(`/world/${file}`));

// Asks for a file before its part does. Its bytes are read as they come, so the whole of it is here, or on its
// way, when the part asks. They are held until the part takes them or forget() lets them go.
export function askAhead(file: string): void {
  if (early.has(file)) return;
  const answer = fresh(file).then(async (res) => new Response(await res.arrayBuffer(), { status: res.status, statusText: res.statusText }));
  // A fault is met when the part asks: ask() then asks again.
  answer.catch(() => undefined);
  early.set(file, answer);
}

// The answer for a file: the one asked for ahead if there is one, taken once, and else a new ask. An answer asked
// for ahead that failed, or that says the file is not there, is asked for again as if nothing had been asked ahead.
export function ask(file: string): Promise<Response> {
  const kept = early.get(file);
  if (!kept) return fresh(file);
  early.delete(file);
  return kept.then((res) => (res.ok ? res : fresh(file)), () => fresh(file));
}

// Lets go of every answer no part took.
export function forget(): void { early.clear(); }
