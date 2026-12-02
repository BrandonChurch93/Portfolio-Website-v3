// The check on how often one of the world's files is asked for (src/pieces/world/asked.ts, number 349): once when it
// arrives; again, twice at most a file, when its read fails, 600 ms after the failure and then 2,400 ms after the
// next; and never after that. A read of bytes already held that is refused is made again out of the same two. It runs asked.ts itself, turned into JavaScript by the project's own tsc in a folder
// of the system's that is removed at the end. The network, the clock and a picture's <img> are made up here, so
// each case says what failed and when, and the answer does not turn on a browser or on this machine's speed.
//
//   node scripts/world/lib/check-asked.mjs
//
// Prints PASS or FAIL for each case and exits with 1 on any failure.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as THREE from 'three';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');

let failures = 0;
const check = (name, ok, detail) => {
  if (!ok) failures++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`);
};

// asked.ts and the one file it reads beside three, as JavaScript.
const out = fs.mkdtempSync(path.join(os.tmpdir(), 'check-asked-'));
process.on('exit', () => fs.rmSync(out, { recursive: true, force: true }));
execFileSync(process.execPath, [path.join(root, 'node_modules/typescript/bin/tsc'), '--ignoreConfig', '--noCheck', '--target', 'es2022', '--module', 'commonjs', '--rootDir', 'src/pieces/world', '--outDir', out, 'src/pieces/world/asked.ts'], { cwd: root, stdio: 'inherit' });
const run = (file, needs) => { const m = { exports: {} }; new Function('require', 'module', 'exports', fs.readFileSync(path.join(out, file), 'utf8'))((id) => needs[id], m, m.exports); return m.exports; };
const stamp = run('stamp.js', {});
// A new copy for each case: the count of second asks is kept for as long as the page lives.
const page = () => run('asked.js', { three: THREE, './stamp': stamp });

// The clock, made up: time passes only where a case says so.
const real = setImmediate, settle = async () => { for (let i = 0; i < 20; i++) await new Promise((on) => real(on)); };
let now = 0, last = 0;
const timers = new Map();
const later = (f, ms, every) => { timers.set(++last, { f, at: now + (ms || 0), every }); return last; };
globalThis.setTimeout = (f, ms) => later(f, ms, 0);
globalThis.setInterval = (f, ms) => later(f, ms, ms);
globalThis.clearTimeout = globalThis.clearInterval = (id) => { timers.delete(id); };
Object.defineProperty(globalThis, 'performance', { value: { now: () => now }, configurable: true });
const pass = async (ms) => {
  const end = now + ms;
  for (;;) {
    await settle();
    const due = [...timers].filter(([, t]) => t.at <= end).sort((a, b) => a[1].at - b[1].at)[0];
    if (!due) break;
    const [id, t] = due;
    now = t.at;
    if (t.every) t.at += t.every; else timers.delete(id);
    t.f();
  }
  now = end;
  await settle();
};

// The network, made up: every fetch is written down with its time, and `answer` says what comes of it.
let asks = [], answer = () => Promise.reject(new TypeError('Load failed'));
globalThis.fetch = (at) => { asks.push({ at, t: now }); return answer(asks.length); };
const BYTES = new Uint8Array([3, 4, 9]);
const good = () => Promise.resolve(new Response(BYTES));
const bad = () => Promise.reject(new TypeError('Load failed'));
const absent = () => Promise.resolve(new Response('', { status: 404 }));
// An answer whose head comes and whose bytes break off part way.
const broken = () => Promise.resolve(new Response(new ReadableStream({ start(c) { c.enqueue(BYTES.slice(0, 1)); c.error(new TypeError('Load failed')); } })));

// A picture's <img>, made up: as a browser's while its load is on, `complete` is false.
let pictures = [];
class Picture {
  constructor() { this.heard = { load: [], error: [] }; this.complete = true; this.naturalWidth = 0; this.t = now; pictures.push(this); }
  addEventListener(kind, f) { this.heard[kind].push(f); }
  removeEventListener(kind, f) { this.heard[kind] = this.heard[kind].filter((g) => g !== f); }
  set src(at) { this.at = at; this.complete = false; }
  say(kind) { for (const f of [...this.heard[kind]]) f.call(this, new Event(kind)); }
  arrive() { this.complete = true; this.naturalWidth = 512; this.say('load'); }
  fail() { this.complete = true; this.say('error'); }
  // A read the browser stopped: Safari's engine and Firefox's say nothing to the <img>, which then reads so.
  stop() { this.complete = true; }
}
globalThis.document = { createElementNS: () => new Picture() };

const began = (list) => list.map((a) => a.t).join(', ');
const start = (what) => { now = 0; last = 0; timers.clear(); asks = []; pictures = []; answer = what; return page(); };
const outcome = (p) => { const o = { got: null, fault: null }; p.then((v) => { o.got = v; }, (e) => { o.fault = e; }); return o; };
const bytes = async (res) => [...new Uint8Array(await res.arrayBuffer())].join();

{
  const A = start(good), o = outcome(A.ask('a.bin'));
  await pass(60000);
  check('a file that arrives is asked for once', asks.length === 1 && asks[0].at.startsWith('/world/a.bin?v=') && o.got?.status === 200 && (await bytes(o.got)) === '3,4,9' && timers.size === 0, `${asks.length} ask, ${timers.size} waits left`);
}
{
  const A = start(bad), o = outcome(A.ask('a.bin'));
  await pass(2999);
  const before = asks.length;
  await pass(60000);
  check('a file whose read always fails is asked for three times and then no more', asks.length === 3 && began(asks) === '0, 600, 3000' && before === 2 && o.fault instanceof TypeError && timers.size === 0, `asked at ${began(asks)} ms; a minute on: ${asks.length} asks, ${timers.size} waits left`);
  // The part that asks again later in the page's life, as a world made a second time does: one ask, and no second.
  const again = outcome(A.ask('a.bin'));
  await pass(60000);
  check('its two second asks are not given back', asks.length === 4 && again.fault instanceof TypeError, `${asks.length} asks in all`);
}
{
  const A = start((n) => (n === 1 ? bad() : good())), o = outcome(A.ask('a.bin'));
  await pass(599);
  const before = asks.length;
  await pass(60000);
  check('a read that fails once is made again 600 ms on and the part has its bytes', before === 1 && began(asks) === '0, 600' && o.got?.ok === true && (await bytes(o.got)) === '3,4,9', `asked at ${began(asks)} ms`);
}
{
  const A = start(absent), o = outcome(A.ask('a.bin'));
  await pass(60000);
  check('an answer that says the file is not there is handed on, with no second ask', asks.length === 1 && o.got?.status === 404, `${asks.length} ask, answer ${o.got?.status}`);
}
{
  const A = start(bad);
  A.askAhead('a.bin');
  await pass(200);
  const o = outcome(A.ask('a.bin'));
  await pass(60000);
  check('asked for ahead and failed: the part\'s ask is one of the two, 600 ms from that failure', began(asks) === '0, 600, 3000' && o.fault instanceof TypeError, `asked at ${began(asks)} ms`);
}
{
  const A = start(bad);
  A.askAhead('a.bin');
  await pass(5000);
  answer = good;
  const o = outcome(A.ask('a.bin'));
  await pass(0);
  check('asked for ahead and failed long before the part asks: asked again at once', began(asks) === '0, 5000' && o.got?.ok === true, `asked at ${began(asks)} ms`);
}
{
  const A = start((n) => (n === 1 ? absent() : good()));
  A.askAhead('a.bin');
  await pass(100);
  const o = outcome(A.ask('a.bin'));
  await pass(60000);
  check('asked for ahead and not there: asked again at once, as it always was', began(asks) === '0, 100' && o.got?.ok === true, `asked at ${began(asks)} ms`);
}
{
  const A = start((n) => (n === 1 ? broken() : good())), o = outcome(A.ask('a.bin'));
  await pass(0);
  const read = outcome(o.got.arrayBuffer());
  await pass(60000);
  check('bytes that break off part way: the file is asked for again and the part reads it whole', began(asks) === '0, 600' && read.got && [...new Uint8Array(read.got)].join() === '3,4,9', `asked at ${began(asks)} ms`);
}
{
  const A = start(broken), o = outcome(A.ask('a.bin'));
  await pass(0);
  const read = outcome(o.got.blob());
  await pass(60000);
  check('bytes that always break off: three asks, and the part is told as it always was', began(asks) === '0, 600, 3000' && read.fault instanceof TypeError && timers.size === 0, `asked at ${began(asks)} ms`);
}
{
  const A = start(bad), one = outcome(A.ask('a.bin')), two = outcome(A.ask('a.bin')), other = outcome(A.ask('b.bin'));
  await pass(60000);
  const a = asks.filter((k) => k.at.includes('a.bin')), b = asks.filter((k) => k.at.includes('b.bin'));
  check('two readers of one file share its two second asks, and another file has its own', a.length === 4 && b.length === 3 && one.fault && two.fault && other.fault, `a.bin asked at ${began(a)} ms, b.bin at ${began(b)} ms`);
}
{
  const A = start(good), o = outcome(A.askPicture('/world/a.webp?v=1'));
  await pass(30000);
  const waiting = timers.size, still = o.got === null && pictures.length === 1;
  pictures[0].arrive();
  await pass(60000);
  check('a picture that is slow is never asked for again while it arrives', still && pictures.length === 1 && pictures[0].at === '/world/a.webp?v=1', `30 s on its way: ${pictures.length} <img>`);
  check('it is handed as a texture of its <img>, and the looking ends with the load', o.got?.isTexture === true && o.got.image === pictures[0] && o.got.version === 1 && waiting === 1 && timers.size === 0, `looks while it came ${waiting}, after it ${timers.size}`);
}
{
  const A = start(good), o = outcome(A.askPicture('/world/a.webp?v=1'));
  await pass(100);
  pictures[0].stop();
  await pass(149);
  const unheard = pictures.length === 1 && timers.size === 1;
  await pass(700);
  const at = pictures.map((p) => p.t).join(', ');
  pictures[1]?.arrive();
  await pass(60000);
  check('a picture whose read the browser stopped without a word is asked for again', unheard && at === '0, 850' && o.got?.image === pictures[1] && timers.size === 0, `stopped at 100 ms, heard at the next look; asked at ${at} ms`);
}
{
  const A = start(good), o = outcome(A.askPicture('/world/a.webp?v=1'));
  for (const wait of [600, 2400, 60000]) { pictures[pictures.length - 1].fail(); await pass(wait); }
  const at = pictures.map((p) => p.t).join(', ');
  check('a picture whose load always fails is asked for three times and then no more', pictures.length === 3 && at === '0, 600, 3000' && o.fault instanceof Event && timers.size === 0, `asked at ${at} ms; a minute on: ${pictures.length} <img>, ${timers.size} waits left`);
}

// A read of bytes the page holds already, as the leaves' picture is cut from its Blob: a browser can refuse it while
// the file is here. It is made again out of the file's own two, after the same waits, and makes no request.
const refused = () => Promise.reject(new DOMException('An error occured reading the Blob', 'InvalidStateError'));
{
  const A = start(good), reads = [], o = outcome(A.again('a.png', () => { reads.push(now); return Promise.resolve('cut'); }));
  await pass(60000);
  check('a read of held bytes that comes is made once, with no wait and no request', reads.join() === '0' && o.got === 'cut' && asks.length === 0 && timers.size === 0, `read at ${reads.join(', ')} ms, ${asks.length} requests`);
}
{
  const A = start(good), reads = [], o = outcome(A.again('a.png', () => { reads.push(now); return reads.length < 3 ? refused() : Promise.resolve('cut'); }));
  await pass(599);
  const before = reads.length;
  await pass(60000);
  check('a read of held bytes refused twice is made again 600 ms on and 2,400 ms after that, with no request', before === 1 && reads.join(', ') === '0, 600, 3000' && o.got === 'cut' && asks.length === 0 && timers.size === 0, `read at ${reads.join(', ')} ms, ${asks.length} requests`);
}
{
  const A = start(good), reads = [], o = outcome(A.again('a.png', () => { reads.push(now); return refused(); }));
  await pass(60000);
  check('a read of held bytes that is always refused is made three times and then no more', reads.join(', ') === '0, 600, 3000' && o.fault instanceof DOMException && asks.length === 0 && timers.size === 0, `read at ${reads.join(', ')} ms; a minute on: ${reads.length} reads, ${asks.length} requests, ${timers.size} waits left`);
}
{
  const A = start((n) => (n === 1 ? bad() : good())), file = outcome(A.ask('a.png'));
  await pass(1000);
  const reads = [], o = outcome(A.again('a.png', () => { reads.push(now); return refused(); }));
  await pass(60000);
  check('its second reads come out of the file\'s own two: one ask failed, so one read more and no other', file.got?.ok === true && began(asks) === '0, 600' && reads.join(', ') === '1000, 3400' && o.fault instanceof DOMException && timers.size === 0, `asked at ${began(asks)} ms, read at ${reads.join(', ')} ms`);
}
{
  const A = start(good), reads = [], o = outcome(A.again('a.png', () => { reads.push(now); if (reads.length === 1) throw new TypeError('thrown'); return Promise.resolve('cut'); }));
  await pass(60000);
  check('a read that throws where it stands is made again as a refused one is', reads.join(', ') === '0, 600' && o.got === 'cut' && asks.length === 0, `read at ${reads.join(', ')} ms`);
}

console.log(failures ? `${failures} FAILED` : 'ALL PASS');
process.exit(failures ? 1 : 0);
