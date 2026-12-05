// The contact form (src/components/ContactForm.tsx), held to what it sends and where (Dec 4, when the form became a
// part of its own that more than one page stands). A message reaches him only while every one of these is as it is,
// and nothing on a page shows when one is not: the plate still says Message sent, or a visitor is told it did not
// send and no one knows why. So a change to any of them turns this red, and whoever makes one on purpose changes it
// here too:
//
//   the form holds four fields, by these names: _honey, name, email and message;
//   with scripts off it posts itself to his address at FormSubmit;
//   with scripts on, send (src/contact/send.ts) posts those fields to FormSubmit's address for him, with the
//   subject, _template and _captcha it has always sent;
//   a message with the honey field filled is not posted at all;
//   the policy every page is sent (the Content-Security-Policy in next.config.ts) lets both posts out: connect-src
//   and form-action each name https://formsubmit.co.
//
// The fields are read in the form's source. The post is read by running send itself with the post caught here,
// and the policy by asking next.config.ts for a built site's headers: nothing is sent anywhere.
//
//   node scripts/check-form.mjs
//
// Prints PASS or FAIL for each check and exits with 1 on any failure.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// What the form sends and where, written out here a second time on purpose.
const FORM = 'src/components/ContactForm.tsx';
const FIELDS = ['_honey', 'name', 'email', 'message'];
const HIS = 'brandonleochurch@gmail.com';
const POST = `https://formsubmit.co/ajax/${HIS}`, PLAIN = `https://formsubmit.co/${HIS}`;
const ADDED = { _subject: 'New Portfolio Contact!', _template: 'table', _captcha: 'false' };
const OUT = 'https://formsubmit.co';

let failed = 0;
const check = (name, ok, found) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `: ${found}`}`);
  if (!ok) failed += 1;
};

// send.ts, contact.ts and next.config.ts are TypeScript, and not every Node the site builds on runs TypeScript as
// it stands, so the repository's own TypeScript first writes them out as plain scripts, as scripts/check-way-on.mjs
// does. A built site's headers are asked for, so the config is read as a build reads it.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const plain = mkdtempSync(path.join(tmpdir(), 'check-form-'));
let send, contact, headers;
try {
  const tsc = path.join(root, 'node_modules/typescript/lib/tsc.js');
  execFileSync(process.execPath, [tsc, '--ignoreConfig', '--module', 'commonjs', '--target', 'es2022', '--skipLibCheck', '--types', 'node', '--rootDir', root, '--outDir', plain, path.join(root, 'src/contact/send.ts'), path.join(root, 'next.config.ts')], { stdio: 'inherit' });
  writeFileSync(path.join(plain, 'package.json'), '{ "type": "commonjs" }\n');
  const load = createRequire(path.join(plain, 'check.cjs'));
  ({ send } = load('./src/contact/send.js'));
  ({ contact } = load('./src/content/contact.js'));
  process.env.NODE_ENV = 'production';
  headers = await load('./next.config.js').default.headers();
} finally {
  rmSync(plain, { recursive: true, force: true });
}

// The form as its source has it. A tag's own text runs from its "<" to the ">" that ends it: braces are counted, so
// a ">" inside {...} is not taken for its end.
const source = readFileSync(path.join(root, FORM), 'utf8');
const tag = (from) => {
  let depth = 0;
  for (let i = from; i < source.length; i++) {
    if (source[i] === '{') depth += 1;
    else if (source[i] === '}') depth -= 1;
    else if (source[i] === '>' && depth === 0) return source.slice(from, i + 1);
  }
  return source.slice(from);
};
const starts = [...source.matchAll(/<form\b/g)].map((m) => m.index);
const from = starts[0] ?? -1, to = from < 0 ? -1 : source.indexOf('</form>', from);
check(`${FORM} holds one form`, starts.length === 1 && to > from, `found ${starts.length}`);
const own = from < 0 ? '' : tag(from), inside = to > from ? source.slice(from, to) : '';
const fields = [...inside.matchAll(/<(?:input|textarea|select)\b/g)].map((m) => tag(from + m.index));
const names = fields.map((t) => (t.match(/\bname="([^"]*)"/) ?? [])[1] ?? '(a name that is not written out)');
check(`the form's fields are ${FIELDS.join(', ')}, and no other`, names.length === FIELDS.length && FIELDS.every((n) => names.filter((m) => m === n).length === 1), `found ${names.join(', ') || 'none'}`);

// With scripts off: the form posts itself.
const action = (own.match(/\baction=\{([^}]*)\}/) ?? own.match(/\baction="([^"]*)"/) ?? [])[1] ?? '';
check('with scripts off the form posts itself, to the address its words keep for that', /\bmethod="post"/.test(own) && /(^|\.)plain$/.test(action.trim()), `method ${(own.match(/\bmethod="([^"]*)"/) ?? [])[1] ?? 'none'}, action ${action || 'none'}`);
check(`that address is his at FormSubmit, ${PLAIN}`, contact.form.plain === PLAIN, `it is ${contact.form.plain}`);

// With scripts on: send itself, run on a form's fields, with the post caught here.
const posts = [];
const typed = { _honey: '', name: 'A visitor', email: 'visitor@example.com', message: 'A line to see what is posted.' };
globalThis.FormData = class extends Map { constructor(form) { super(Object.entries(form)); } };
globalThis.fetch = async (url, init = {}) => {
  posts.push({ url: String(url), method: init.method, accept: init.headers?.Accept, body: Object.fromEntries(init.body ?? []) });
  return { ok: true, json: async () => ({ success: 'true' }) };
};
const went = await send({ ...typed });
const post = posts[0] ?? { body: {} };
check('send posts a message once, and says it went', posts.length === 1 && went === true, `${posts.length} posts, and it said ${went}`);
check(`the post goes to FormSubmit's address for him, ${POST}`, post.url === POST && post.method === 'POST', `${post.method} ${post.url}`);
check('the post asks for an answer it can read (Accept: application/json)', post.accept === 'application/json', `Accept ${post.accept}`);
check('the post carries the four fields as they were typed', FIELDS.every((n) => post.body[n] === typed[n]), JSON.stringify(Object.fromEntries(FIELDS.map((n) => [n, post.body[n]]))));
for (const [name, value] of Object.entries(ADDED)) check(`the post's ${name} is ${value}`, post.body[name] === value, `it is ${post.body[name]}`);
check('the post carries nothing else', Object.keys(post.body).sort().join() === [...FIELDS, ...Object.keys(ADDED)].sort().join(), Object.keys(post.body).join(', '));

// The honey field: no person fills it in, and a message with it filled goes nowhere.
posts.length = 0;
await send({ ...typed, _honey: 'filled by a machine' });
check('a message with the honey field filled is not posted', posts.length === 0, `${posts.length} posted`);

// What every page of a built site is sent: the policy has to let the page post to FormSubmit (connect-src, the
// post send makes) and let the form post itself there (form-action, with scripts off).
const policies = headers.filter((h) => h.source === '/:path*' && !h.has).flatMap((h) => h.headers).filter((h) => h.key === 'Content-Security-Policy').map((h) => h.value);
check('every page of a built site is sent one policy', policies.length === 1, `found ${policies.length}`);
const rules = Object.fromEntries((policies[0] ?? '').split(';').map((r) => r.trim().split(/\s+/)).filter((r) => r[0]).map(([name, ...rest]) => [name, rest]));
for (const name of ['connect-src', 'form-action']) check(`the policy's ${name} lets the post out to ${OUT}`, (rules[name] ?? []).includes(OUT), `${name} ${(rules[name] ?? ['is not there']).join(' ')}`);

console.log(failed ? `${failed} FAILED` : 'ALL PASS');
process.exit(failed ? 1 : 0);
