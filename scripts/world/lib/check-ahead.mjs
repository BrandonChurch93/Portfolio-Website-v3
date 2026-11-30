// The check on what the page asks for ahead of the world's second helping (UNDER in src/pieces/world/ahead.ts):
// every file named there is one a part of the world asks for, read from the parts' own sources, and is a file in
// public/world. A name that no part asks for would be fetched for nothing on every first visit, and nothing on the
// page would show it: this is where a file that was renamed in a part and not there turns red.
//
//   node scripts/world/lib/check-ahead.mjs
//
// Prints PASS or FAIL for each name and exits with 1 on any failure.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const WORLD = 'src/pieces/world', PARTS = `${WORLD}/parts`, FILES = 'public/world';
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const sources = (dir) => fs.readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? sources(`${dir}/${e.name}`) : e.name.endsWith('.ts') ? [`${dir}/${e.name}`] : []));

let failures = 0;
const check = (name, ok, detail) => {
  if (!ok) failures++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`);
};

// A name that is read from a constant and not written out, as the rock's light map is: `LIGHTMAP.file`, with the
// file of the parts that holds the constant.
const HELD = { 'LIGHTMAP.file': `${PARTS}/rock/light-map.ts` };
const held = (what) => {
  const [constant, field] = what.split('.');
  const body = new RegExp(`export const ${constant}\\s*=\\s*\\{([\\s\\S]*?)\\n\\}`).exec(read(HELD[what]));
  return body ? new RegExp(`\\b${field}:\\s*'([^']+)'`).exec(body[1])?.[1] ?? null : null;
};

// The names in UNDER: each written out between quotes, or read from one of the constants above.
const under = /const UNDER\s*=\s*\{([\s\S]*?)\}\s*as const;/.exec(read(`${WORLD}/ahead.ts`));
const names = [];
if (under) {
  for (const [, value] of under[1].matchAll(/[a-z]+:\s*(\[[^\]]*\]|[^,}]+)/g)) {
    for (const one of value.replace(/[[\]]/g, '').split(',').map((v) => v.trim()).filter(Boolean)) {
      const written = /^'([^']+)'$/.exec(one);
      if (written) names.push({ name: written[1], as: one });
      else if (HELD[one]) names.push({ name: held(one), as: one });
      else names.push({ name: null, as: one });
    }
  }
}
check('UNDER is read from ahead.ts', names.length > 0, `${names.length} names`);

// What the parts ask for. A world file by load('name'), the skin's map by readMap('name'), either straight from
// ask('name'), and a picture by its address, stamped(`/world/name`). A name with a piece that is worked out when
// the page runs (`rock-${which}.bin`) is kept as a pattern, and a constant above is read where it is named.
const asks = [];
for (const file of sources(PARTS)) {
  const text = read(file);
  for (const [, , inner] of text.matchAll(/\b(?:load|readMap|ask)\(\s*(['`])([^'`]+)\1/g)) asks.push({ file, inner });
  for (const [, inner] of text.matchAll(/stamped\(`\/world\/([^`]+)`\)/g)) asks.push({ file, inner });
}
const matches = (inner, name) => {
  const whole = /^\$\{([A-Za-z_.]+)\}$/.exec(inner);
  if (whole) return HELD[whole[1]] ? held(whole[1]) === name : false;
  if (!inner.includes('${')) return inner === name;
  const pattern = inner.split(/\$\{[^}]*\}/).map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('.+');
  return new RegExp(`^${pattern}$`).test(name);
};
check('the parts\' sources are read', asks.length > 0, `${asks.length} asks in ${sources(PARTS).length} files`);

for (const { name, as } of names) {
  if (!name) { check(`${as} is a name this check can read`, false, 'written neither between quotes nor as a constant this check knows'); continue; }
  const by = asks.filter((a) => matches(a.inner, name));
  check(`${name} is asked for by a part`, by.length > 0, by.length ? [...new Set(by.map((a) => path.basename(a.file)))].join(', ') : `no load(), readMap(), ask() or stamped() in ${PARTS} names it`);
  check(`${name} is a file in ${FILES}`, fs.existsSync(path.join(root, FILES, name)));
}

console.log(failures ? `${failures} FAILED` : 'ALL PASS');
process.exit(failures ? 1 : 0);
