// Writes the world's files again as ./lib/pack.mjs writes them now, from the files themselves. Nothing is made
// again: a file's numbers are read, kept in the ways that pack smallest, and written back. For a change to how
// files are kept, so that no part has to be baked again to gain by it.
//
//   node scripts/world/repack.mjs                          every world file in public/world
//   node scripts/world/repack.mjs public/world/land.bin    only the ones named
//   node scripts/world/repack.mjs --check                  writes nothing, and says what each would come to
//
// Before a file is replaced its new bytes are read back and held against the old ones: every block of numbers
// byte for byte, and the header but for its version. A file that differs is left as it was and the run fails.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import process from 'node:process';
import { packed, unpack } from './lib/pack.mjs';

const args = process.argv.slice(2), check = args.includes('--check'), named = args.filter((a) => !a.startsWith('--'));
const files = named.length ? named : readdirSync('public/world').filter((f) => f.endsWith('.bin')).sort().map((f) => `public/world/${f}`);
const count = (n) => n.toLocaleString('en-US');
// What a file holds, apart from how it is kept: its header without the version, and its blocks.
const held = (plain) => { const long = plain.readUInt32LE(8), header = JSON.parse(plain.subarray(12, 12 + long).toString()); return { header, said: JSON.stringify({ ...header, version: 0 }), body: plain.subarray(12 + long) }; };

let before = 0, after = 0, failed = 0;
for (const file of files) {
  const old = readFileSync(file), letters = old.subarray(0, 4).toString('latin1');
  if (letters !== 'WRLZ' && letters !== 'WRLD') { console.log(`repack: ${file} is not a world file, left as it is`); continue; }
  const was = held(unpack(old)), small = packed(was.header, was.body), is = held(unpack(small));
  if (is.said !== was.said || !is.body.equals(was.body)) { console.error(`repack: ${file} did not read back as it was, left as it is`); failed++; continue; }
  const ways = {};
  for (const m of was.header.meshes) for (const b of [m.position, ...Object.values(m.attributes), ...(m.index ? [m.index] : [])]) ways[b.kept ?? 'as it is'] = (ways[b.kept ?? 'as it is'] ?? 0) + 1;
  if (!check && !small.equals(old)) writeFileSync(file, small);
  before += old.length;
  after += small.length;
  console.log(`repack: ${file} · ${count(old.length)} to ${count(small.length)} bytes · ${Object.entries(ways).map(([way, n]) => `${n} ${way}`).join(', ')} · reads back the same`);
}
console.log(`repack: ${count(before)} to ${count(after)} bytes${check ? ', nothing written' : ''}${failed ? ` · ${failed} left as they were` : ''}`);
process.exitCode = failed ? 1 : 0;
