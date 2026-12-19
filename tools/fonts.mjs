// Self-host the decorator's six faces on the site, not in the repository.
// The app and its making-of page use the same files, byte for byte.
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';

const directory = new URL('../public/try/christmas-tree-builder/fonts/', import.meta.url);
const { files } = JSON.parse(await readFile(new URL('fonts.lock.json', directory), 'utf8'));
for (const { file, url, bytes, sha256 } of files) {
  if (!/^(Satoshi|Boska)-[0-9]{3}\.woff2$/.test(file) || new URL(url).origin !== 'https://cdn.fontshare.com') {
    throw Error('Unexpected font in the tree manifest');
  }
  const target = new URL(file, directory);
  const matches = (data) => data.length === bytes && createHash('sha256').update(data).digest('hex') === sha256;
  try {
    if (!matches(await readFile(target))) throw Error(file + ': the local copy differs from the manifest');
  } catch (err) {
    if (err.code !== 'ENOENT') throw err;
    const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(20000) });
    if (!response.ok) throw Error(file + ': Fontshare returned ' + response.status);
    const data = Buffer.from(await response.arrayBuffer());
    if (!matches(data)) throw Error(file + ': Fontshare returned a different file');
    await writeFile(target, data, { flag: 'wx' });
  }
}
