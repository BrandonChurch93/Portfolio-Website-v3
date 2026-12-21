// Check the distribution itself without opening a wallet or contacting a network.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { once } from 'node:events';
import { spawn } from 'node:child_process';

const site = new URL('../public/try/crypto-dex-app/', import.meta.url);
const read = file => readFileSync(new URL(file, site), 'utf8');
const files = readdirSync(site, { recursive: true, withFileTypes: true });
const html = read('index.html');
const descriptions = [...html.matchAll(/<meta (?:name|property)="(?:twitter:|og:)?description" content="([^"]+)"/g)].map(m => m[1]);
assert.equal(descriptions.length, 3);
assert.equal(new Set(descriptions).size, 1);
assert.match(descriptions[0], /test coins/);
assert.doesNotMatch(descriptions[0], /every swap is a real transaction/i);
const paths = [...html.matchAll(/(?:src|href|data-src-tall)="(\.\/[^"]+)"/g)].map(m => m[1]);
assert.ok(paths.some(s => s.endsWith('.js')) && paths.some(s => s.endsWith('.css')));
for (const file of paths) assert.ok(readFileSync(new URL(file, site)).length > 0, file);
for (const file of files) {
  assert.ok(!file.isSymbolicLink());
  if (!file.isFile()) continue;
  assert.match(file.name, /^(?:THIRD-PARTY-NOTICES\.txt|index\.html|meta\.json|favicon\.svg|[\w-]+\.(?:js|css|jpg|webp))$/);
}
// The entry script loads the scene and network code on demand. Catch a partial update
// even if index.html itself and the first script both exist.
const assets = readdirSync(new URL('assets/', site)).sort();
const pending = paths.filter(path => path.startsWith('./assets/')).map(path => path.slice('./assets/'.length));
const reached = new Set();
const scripts = [];
while (pending.length) {
  const name = pending.pop();
  if (reached.has(name)) continue;
  assert.ok(assets.includes(name), 'Missing exchange asset: ' + name);
  reached.add(name);
  if (!name.endsWith('.js')) continue;
  const script = read('assets/' + name);
  scripts.push(script);
  for (const match of script.matchAll(/["']\.\/([\w-]+\.(?:js|css))["']/g)) pending.push(match[1]);
}
assert.deepEqual([...reached].sort(), assets, 'Unused exchange files from an older build');
const bundles = scripts.join('\n');
assert.match(bundles, /\.\/api\/fee/);
assert.doesNotMatch(html + bundles, /CDX_FEE_KEY|BEGIN [A-Z ]*PRIVATE KEY|process\.env\.CDX_/);
assert.match(read('THIRD-PARTY-NOTICES.txt'), /viem [\d.]+ \(MIT\)/);
assert.equal(readFileSync(new URL('../src/server/THIRD-PARTY-NOTICES.txt', import.meta.url), 'utf8'), read('THIRD-PARTY-NOTICES.txt'));
console.log('PASS  Exchange distribution: local entry, pictures, notices and relative fee endpoint');

const coins = readdirSync(new URL('coins/', site)).sort();
assert.deepEqual(coins, ['ada', 'btc', 'doge', 'eth', 'ltc', 'sol', 'usd']);
for (const coin of coins) {
  const meta = JSON.parse(read(`coins/${coin}/meta.json`));
  assert.equal(meta.coin, coin);
  for (const kind of ['color', 'normal', 'height', 'orm']) {
    const name = `${kind}.webp`;
    assert.equal(meta.files[kind], name);
    const bytes = readFileSync(new URL(`coins/${coin}/${name}`, site));
    assert.equal(bytes.length, meta.bytes[name]);
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
  }
}
console.log('PASS  All seven coins have their four complete maps');

// Deliberately do not inherit the host environment. This check must never use a configured service.
const service = new URL('../src/server/dex-fee.mjs', import.meta.url);
const check = `
  import assert from 'node:assert/strict';
  import { web } from ${JSON.stringify(service.href)};
  globalThis.fetch = () => { throw Error('Unexpected network call'); };
  const res = await web(new Request('https://example.invalid/try/crypto-dex-app/api/fee'));
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('Cache-Control'), 'no-store');
  assert.deepEqual(await res.json(), { ok: false, why: 'no-fee-wallet', chain_id: 84532 });
`;
const child = spawn(process.execPath, ['--input-type=module', '--eval', check], { env: {}, stdio: 'inherit' });
const [code] = await once(child, 'exit');
assert.equal(code, 0);
console.log('PASS  Exchange service has no built-in account and reports the test network without caching');
