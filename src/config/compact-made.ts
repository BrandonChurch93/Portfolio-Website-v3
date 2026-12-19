import { readFile } from 'node:fs/promises';
import { join, posix } from 'node:path';
import { transform } from 'esbuild';
import { MEASURE_PAGE } from './page-height';

// Build only. The film pages are independent documents: each small sheet is used by just one page.
// Put that sheet in the first response, in its original place in the cascade, without rewriting the
// project files. A new layout we don't recognise can still load its own sheet as usual.
async function compact(text: string, loader: 'css' | 'js') {
  const result = await transform(text, {
    loader, charset: 'utf8', legalComments: 'inline', minifyWhitespace: true,
    minifySyntax: loader === 'css', target: ['chrome95', 'firefox100', 'safari15'],
  });
  if (result.warnings.length) throw new Error(result.warnings[0].text);
  return result.code.trimEnd();
}

// The standalone documents have no app layout. Opt in only when the sheet uses a held length.
// A lightbox or a full-screen player still follows the visible viewport, not the printed page.
function withHeight(source: string) {
  if (!source.includes('var(--page-min,') && !source.includes('var(--page-max,')) return source;
  return source.replace('<body>', () => '<body><script>' + MEASURE_PAGE + '</script>');
}

export async function compactMakingOf(source: string, dir: string) {
  const sheet = source.match(/<link rel="stylesheet" href="(?:\.\/)?((?:[\w-]+\/)*[\w-]+\.css)"\s*\/?>/);
  if (sheet) {
    const css = await readFile(join(dir, sheet[1]), 'utf8');
    if (css.length > 64000 || /@import\b/i.test(css)) return source;
    const base = posix.dirname(sheet[1]);
    // When a sheet comes from a subdirectory, its font paths are relative to that directory.
    const packed = (await compact(css, 'css')).replace(/url\((['"]?)([.\w/-]+)\1\)/g, (match, quote, file) =>
      base === '.' || file.startsWith('/') ? match : 'url(' + quote + posix.join(base, file) + quote + ')');
    return withHeight(source.replace(sheet[0], () => '<style>' + packed + '</style>'));
  }
  // Two self-contained pages already carry both parts inline. No renaming and no script reordering.
  const style = source.match(/<style>([^]*?)<\/style>/);
  const script = source.match(/<script>([^]*?)<\/script>/);
  if (!style || !script) return source;
  const [css, js] = await Promise.all([compact(style[1], 'css'), compact(script[1], 'js')]);
  return withHeight(source.replace(style[0], () => '<style>' + css + '</style>')
    .replace(script[0], () => '<script>' + js + '</script>'));
}
