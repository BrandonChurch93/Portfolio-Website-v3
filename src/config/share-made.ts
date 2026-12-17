import { pictureAt } from './share';
import { sharePicture, type WorkItem } from '../content/work';

// Each standalone page brings its own HTML, styles and player. Add the same share picture as on its project
// page at build time, not in the browser: text messages and social readers do not run the page's scripts.
function attribute(text: string) {
  return text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

export function sharedMakingOf(source: string, item: WorkItem, subtitle: string) {
  const split = source.indexOf('</head>');
  let head = source.slice(0, split);
  const body = source.slice(split);
  const picture = sharePicture(item);
  const title = head.match(/<meta property="og:title" content="([^"]+)"/)?.[1];
  const film = head.match(/<meta property="og:description" content="([^"]+)"/)?.[1];
  if (split < 0 || !title || !film || !picture) throw Error('Missing share details for ' + item.slug);

  const image = attribute(pictureAt(picture)), alt = attribute(item.picture.alt);
  // The warehouse film's old synopsis names the product by its previous title. For that and a synopsis too
  // long for a card, use the approved line from the project instead. The film's own text stays intact.
  const description = item.slug === 'kestrel' || film.length > 200 ? attribute(subtitle) : film;
  const extra = [
    '<meta property="og:image:alt" content="' + alt + '">',
    '<meta property="og:image:type" content="image/jpeg">',
    '<meta name="twitter:title" content="' + title + '">',
    '<meta name="twitter:description" content="' + description + '">',
    '<meta name="twitter:image" content="' + image + '">',
    '<meta name="twitter:image:alt" content="' + alt + '">',
  ].join('\n');
  head = head
    .replace(/<meta property="og:image" content="[^"]*"[^>]*>/, () => '<meta property="og:image" content="' + image + '">')
    .replace(/<meta property="og:description" content="[^"]*"[^>]*>/, () => '<meta property="og:description" content="' + description + '">')
    .replace(/<meta name="twitter:card"[^>]*>/, (card) => card + '\n' + extra);
  if (item.slug === 'kestrel') {
    head = head.replace(/<meta name="description" content="[^"]*"[^>]*>/, () => '<meta name="description" content="' + description + '">');
  }

  const action = '<button data-share-page type="button" aria-haspopup="dialog" ' +
    'onclick="import(\'/share-page.mjs\').then(m=>m.open(this)).catch(()=>prompt(\'Copy link\',location.origin+location.pathname))">Share</button>';
  const back = /<a [^>]*href="\/work\/[a-z0-9-]+"[^>]*>(?:\s*<[^>]+>)*\s*Back to the portfolio[^]*?<\/a>/;
  if (!back.test(body)) throw Error('Missing return link for ' + item.slug);
  const style = '<style>footer button[data-share-page]{display:inline-flex;align-items:center;justify-content:center;min-height:44px;min-width:44px;margin:0 0 0 .9em;padding:0;border:0;background:none;cursor:pointer;font:inherit;letter-spacing:inherit;text-transform:inherit;color:inherit;text-decoration:underline;text-underline-offset:.27em}footer button[data-share-page]:focus-visible{outline:2px solid currentColor;outline-offset:2px}footer.wrap>a[href^="/work/"]{white-space:nowrap}@media(scripting:none){footer button[data-share-page]{display:none}}</style>';
  return head + style + body.replace(back, (link) => link + ' ' + action);
}
