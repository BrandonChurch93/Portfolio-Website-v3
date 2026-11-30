import { PICTURE } from '../../hero/picture/plan';
import { askAhead, forget } from './asked';
import { holds } from './files';
import { HOST, LAND, dome, drawn, isDrawn, lip } from './layout';
import { LIGHTMAP } from './parts/rock/light-map';
import { stamped } from './stamp';

// What is under the first screen, asked for ahead and stood in for (the list's pick 12).
// The world is made in two helpings (./index.ts). The second was asked for only after the first screen was drawn,
// and until it was made and drawn a visitor who scrolled saw the city on a thin slab over empty dark. Two things
// mend that.
// The second helping's files are asked for as soon as the first screen's own parts are made, before its programs
// are compiled and its first frame drawn: the parts are then handed their files, here or on their way (./asked.ts).
// Not sooner: asked for beside the first screen's own files they would share its line and hold the first screen back.
// And in today's look the planet's own still lies under the canvas, below the land's front edge, from the first
// frame until the frame the live planet is drawn in. It is the picture an iPad laid out wide shows (PICTURE in
// src/hero/picture/plan.ts), taken from this piece, so it stands where the live planet will. It is asked for at
// the same moment, ahead of the files: it is a seventeenth of their bytes and is what shows first. In the look
// picture 10 draws the planet's picture is of the first screen already, so there only the files are asked for.
// ?ahead=0 is the page as it was, and so is ?was=1. ?ahead=files asks for the files and lays no still.

// What each part of the second helping asks for: parts/rock.ts (its sculpt, and its light map, a picture, by the
// name the part itself reads), parts/skin.ts (the skin and its map, or in picture 10's look what casts the moon's
// shadow in their place, shade in parts/rock/drawn.ts) and parts/debris.ts. Kept in step with them by hand, and
// held to it by npm test (scripts/world/lib/check-ahead.mjs reads the parts and fails on a name here that none of
// them asks for): such a name would cost a fetch for nothing and mend nothing.
const UNDER = { rock: 'rock-s.bin', light: LIGHTMAP.file, skin: ['skin.bin', 'skin-map.bin'], shade: 'shade.bin', debris: 'debris.bin' } as const;
// How far over the dome the line the still is cut along runs, in units. The land's front edge stands 0.1 to 4.6
// over the dome (its paving, or the desert's swell), so the line lies at the edge or a little over it, on the
// land's own pixels, and the land's turned down edge covers the still's first rows.
const OVER = 6;

export interface Ahead {
  // The first frame is on the canvas: the still may lie under it.
  lay(): void;
  // The live planet is on the canvas: the still goes, in the same frame.
  drawn(): void;
  dispose(): void;
}

// The part of the host that is below the land's front edge, as a polygon in shares of the still's own box: along
// the edge from the land's left end to its right, then round the host's sides and foot.
function below(): string {
  const xs: number[] = [];
  for (let x = -LAND.rim; x < LAND.rim; x += 8) xs.push(x);
  xs.push(LAND.rim);
  const at = xs.map((x) => {
    const z = Math.min(lip(x), Math.sqrt(Math.max(0, LAND.rim * LAND.rim - x * x))), [across, down] = drawn(x, dome(x, z) + OVER, z);
    return [(100 * (HOST.wide / 2 + across)) / HOST.wide, (100 * down) / HOST.tall];
  });
  const points = [[0, at[0][1]], ...at, [100, at[at.length - 1][1]], [100, 100], [0, 100]];
  return `polygon(${points.map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(',')})`;
}

export function ahead(canvas: HTMLCanvasElement, query: URLSearchParams): Ahead | null {
  const asked = query.get('ahead');
  if (asked === '0' || query.get('was') === '1') return null;
  const other = isDrawn(query), sculpt = !other && !query.has('rock');
  let over = false, shown = false, got = false, wrap: HTMLElement | null = null, img: HTMLImageElement | null = null, light: HTMLImageElement | null = null;

  const put = (): void => {
    if (over || !shown || !got || !img || wrap || !canvas.isConnected) return;
    wrap = document.createElement('div');
    wrap.setAttribute('aria-hidden', 'true');
    // For a tool that must know which planet it is looking at: this is in the page for as long as the still lies.
    wrap.dataset.ahead = 'planet';
    // Under the canvas, as the other pictures this piece lays under it are (./far.ts, ./sharp.ts), and placed by
    // the host's width alone, as the world's own view is.
    wrap.style.cssText = 'position:absolute;inset:0;overflow:hidden;z-index:-1;pointer-events:none';
    img.style.cssText = `position:absolute;left:0;top:0;width:100%;height:auto;display:block;clip-path:${below()}`;
    wrap.appendChild(img);
    canvas.before(wrap);
  };

  // The still, in today's look as a visitor has it: a switch that changes the rock asks for another planet than the
  // one the still was taken of. It is asked for first and as a thing wanted now, so that it comes before the files.
  if (sculpt && asked !== 'files' && query.get('stone') !== '0') {
    img = new Image();
    img.alt = '';
    img.decoding = 'async';
    img.fetchPriority = 'high';
    img.src = stamped(`${PICTURE.dir}/${PICTURE.planet}`);
    img.decode().then(() => { got = true; put(); }, () => undefined);
  }

  // The files, each asked for once here and handed to its part when the part asks (./asked.ts).
  if (sculpt) askAhead(UNDER.rock);
  if (other) askAhead(UNDER.shade);
  else for (const file of UNDER.skin) askAhead(file);
  // The debris is read by the launch pad too (load's `twice` in ./files.ts). On a page opened far down the pad is
  // made first and its copy is kept for this piece: asked for ahead as well, it would be fetched a second time
  // and that answer never taken.
  if (!holds(UNDER.debris)) askAhead(UNDER.debris);
  // The light map is a picture the part asks for as one (three's loader). A browser gives two askers of one picture
  // the one copy it has or is fetching, so it is asked for as the part will ask: the same address, and with no
  // name and password across origins.
  if (sculpt && query.get('stone') !== '0' && query.get('lightmap') !== '0') {
    light = new Image();
    light.crossOrigin = 'anonymous';
    light.src = stamped(`/world/${UNDER.light}`);
  }

  const end = (): void => {
    if (over) return;
    over = true;
    wrap?.remove();
    wrap = null;
    // A still that has not come by now is no longer wanted.
    if (img && !got) img.removeAttribute('src');
    img = null;
    light = null;
    // By now every part has asked for its file, or the world is leaving: what no part took is let go.
    forget();
  };
  return {
    lay() { shown = true; put(); },
    drawn: end,
    dispose: end,
  };
}
