import { catalog } from '../content/work';

// The rooms the page of all his work is tried in (Study 33, BRIEF.md, Open 33): each is one shader over the whole
// screen, behind the cards, that knows where the cards are, where the cursor's light is and how far the page is
// scrolled. Places are CSS pixels of the screen, y down. Colors are the palette's, and nothing goes to white or grey.

// The most things a room is told of at once. It is counted and not written down, so a project added to the page of
// all his work is counted here too: that page's bar and every card of its fullest category (catalog,
// src/content/work.ts), which is all it can stand on the wall at once. A project's page stands fewer: its large
// picture and the two at its foot. While this was a written 12, a card after the twelfth thing near a tall window
// threw no shadow (a new number, 209). The loops below still stop at the count they are given (uCount).
export const MOST = 1 + Math.max(...catalog.map((category) => category.items.length));

export const VERT = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

const HEAD = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uDpr, uScroll, uTime, uLed;
uniform vec2 uLamp;
uniform vec4 uCards[${MOST}];
uniform float uOn[${MOST}];
uniform int uCount;
uniform float uRound[${MOST}];
out vec4 frag;
const vec3 GROUND = vec3(0.027, 0.016, 0.012);
const vec3 EMBER = vec3(0.357, 0.184, 0.0);
const vec3 FLAME = vec3(0.969, 0.557, 0.118);
const vec3 HOT = vec3(1.0, 0.722, 0.4);
const vec3 PALE = vec3(1.0, 0.89, 0.76);
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) { float a = 0.5, v = 0.0; for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + 17.1; a *= 0.5; } return v; }
float sdBox(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
vec2 place() { return vec2(gl_FragCoord.x, uRes.y * uDpr - gl_FragCoord.y) / uDpr; }
float dither() { return (hash(gl_FragCoord.xy) + hash(gl_FragCoord.xy + 7.3) - 1.0) / 255.0; }
`;

// The wall's plaster (his number 70). It is nine layers of soft dice: eight make its relief, from blotches 91
// pixels across down to 2, and the ninth is its fine grain. All nine were worked out three times for every pixel on
// every frame, which was about half of a project's page's drawing. The eight are now carved once, when the wall is
// made, into three small pictures that repeat (CARVE), and a pixel reads them. The fine grain, which is most of what
// the raking light shows, is still worked out at every pixel by the sums it had, so it repeats nowhere and is the
// grain it was.
// A layer keeps the dice it had and the place it started from, and its cells are counted so that a whole number of
// them cross its picture and the picture's right side meets its left: [cells across, where it starts, how tall].
// The three repeat at distances that share no small measure: the nearest place where any two of them come round
// together is 18,000 pixels on, far past any screen's width.
export const PLASTER: { span: number; layers: [cells: number, start: number, tall: number][] }[] = [
  // 2000 pixels of the wall: the two largest layers, blotches 91 and 44 pixels across.
  { span: 2000, layers: [[22, 0, 0.31], [45, 17.1, 0.155]] },
  // 900 pixels: the four under them, 22 to 7 pixels across.
  { span: 900, layers: [[41, 51.813, 0.0775], [83, 122.28039, 0.03875], [63, 40, 0.13], [128, 98.3, 0.065]] },
  // 370 pixels: the two finest of the eight, 3.5 and 1.7 pixels across.
  { span: 370, layers: [[107, 216.649, 0.0325], [217, 456.89747, 0.01625]] },
];
// How many dots across each picture is, and how far apart the two points stand whose heights give a lean, in pixels.
export const DOTS = 500;
const STEP = 1.5;
// How tall a picture's layers stand together, and the most their height can change over STEP: what its dots are
// measured against, so each fills its 8 bits.
export const tall = (k: number): number => PLASTER[k].layers.reduce((sum, [, , t]) => sum + t, 0);
export const steep = (k: number): number => 1.02 * PLASTER[k].layers.reduce((sum, [cells, , t]) => sum + t * Math.min(1, (1.5 * STEP * cells) / PLASTER[k].span), 0);
const LAYERS = Math.max(...PLASTER.map((picture) => picture.layers.length));
// A number as a shader reads it, to seven places.
const f = (v: number): string => { const s = `${+v.toFixed(7)}`; return s.includes('.') ? s : `${s}.0`; };

// Carves one of the plaster's pictures: a dot's height in red, its lean across in green and down in blue.
// uPicture is how many pixels of the wall a dot is, how tall its layers stand and the most they lean.
export const CARVE = `${HEAD}
uniform vec3 uLayer[${LAYERS}];
uniform int uLayers;
uniform vec3 uPicture;
float soft(vec2 w) {
  float v = 0.0;
  for (int i = 0; i < ${LAYERS}; i++) {
    if (i >= uLayers) break;
    float cells = uLayer[i].x, base = floor(uLayer[i].y);
    vec2 q = w * (cells / (uPicture.x * ${f(DOTS)})) + uLayer[i].y, c = floor(q) - base, t = fract(q), u = t * t * (3.0 - 2.0 * t);
    // The dice it had, met again after a whole count of cells.
    vec2 c0 = base + c - cells * step(cells, c), c1 = base + c + 1.0 - cells * step(cells, c + 1.0);
    v += uLayer[i].z * mix(mix(hash(c0), hash(vec2(c1.x, c0.y)), u.x), mix(hash(vec2(c0.x, c1.y)), hash(c1), u.x), u.y);
  }
  return v;
}
void main() {
  vec2 w = gl_FragCoord.xy * uPicture.x;
  float h = soft(w);
  frag = vec4(h / uPicture.y, 0.5 + (h - vec2(soft(w + vec2(${f(STEP)}, 0.0)), soft(w + vec2(0.0, ${f(STEP)})))) / (2.0 * uPicture.z), 1.0);
}`;

// What the wall's second program has that its first does not (his number 270). A frame or a card that the pointer
// has turned and grown is drawn past its own box, and the line and the shadows laid round the box were covered on
// its sides away from the pointer. Such a thing is taken out of the things at rest and stands at the far end of the
// same lists, the last place first, and uLeanN says how many there are. Each has two rows of uLean: the first takes
// a place on the screen, measured from the thing's middle, back to the thing at rest, the second is the depth of
// that turn across and down, and how much larger the thing is drawn.
// says: how far a place s is from a turned thing as it is drawn. The place is taken back to the thing at rest,
// measured there, and the measure is brought out to the screen again by how large the thing is drawn at that place.
// does: the things turned and grown, gone through after the things at rest: the same line and the same two shadows,
// all three measured from the thing as it is drawn.
const TURNED = {
  says: `uniform vec3 uLean[${MOST * 2}];
uniform int uLeanN;
float drawn(vec2 s, vec2 b, float r, vec3 A, vec3 E) {
  float den = max(1.0 + dot(E.xy, s), 0.25);
  return sdBox(vec2(A.x * s.x, A.y * s.x + A.z * s.y) / den, b, r) * den * sqrt(den) * E.z;
}
`,
  does: `  for (int j = 0; j < uLeanN; j++) {
    int i = ${MOST - 1} - j;
    vec2 c = uCards[i].xy + uCards[i].zw * 0.5, b = uCards[i].zw * 0.5;
    float r = uRound[i];
    vec3 A = uLean[2 * j], E = uLean[2 * j + 1];
    float d = drawn(p - c, b, r, A, E);
    near = min(near, mix(1.0, smoothstep(-2.0, 14.0, d), uOn[i]));
    float thrown = drawn(p - c - off, b, r, A, E);
    shadeKey = min(shadeKey, mix(1.0, smoothstep(-14.0, 8.0 + 30.0 * smoothstep(0.0, 60.0, d), thrown), uOn[i]));
    vec2 cl = uLamp + (c - uLamp) * grow;
    shadeLamp = min(shadeLamp, mix(1.0, smoothstep(-8.0, 12.0 + 0.06 * length(c - uLamp), drawn((p - cl) / grow, b, r, A, E) * grow), uOn[i]));
  }
`,
};

// A · The wall. The page is a plastered wall in a dim room. One large soft light rakes it from the upper left, so
// its grain shows, and every card stands off it and throws a soft shadow down and to the right. The cursor's light
// is a second, warm light close to the wall: the cards' shadows swing away from it as it moves.
// uFall is how far down the page the raking light has died away, in pixels, and 0 says it never does: on a page a
// person reads, the wall is lit where the thing to look at stands and is nearly dark behind the words. uLampK is
// how much of the cursor's light the wall takes. uHouse is how much of both lights the room has: 1, and less
// while a film plays.
// The wall has two programs, both from this one text (his number 270). wall(false) is the wall with every thing at
// rest: its text is what it always was, and it is the only one the page draws with until the pointer turns a thing.
// wall(true) is the same text with TURNED put in at the two places marked, and the page draws with it only while a
// thing is turned or grown.
const wall = (turned: boolean) => `${HEAD}
uniform float uFall, uLampK, uHouse;
const vec3 KEY = normalize(vec3(-0.72, -0.5, 0.48));
const float LIFT = 24.0;
const float OVER = 210.0;
uniform sampler2D uLarge, uMiddle, uFine;
${turned ? TURNED.says : ''}void main() {
  vec2 p = place(), w = p + vec2(0.0, uScroll);
  // The plaster: its eight softer layers from the three carved pictures, its fine grain worked out here as it was.
  vec3 large = texture(uLarge, w / ${f(PLASTER[0].span)}).rgb, middle = texture(uMiddle, w / ${f(PLASTER[1].span)}).rgb, fine = texture(uFine, w / ${f(PLASTER[2].span)}).rgb;
  float e = ${f(STEP)}, g0 = noise(w * 0.55);
  float h0 = large.r * ${f(tall(0))} + middle.r * ${f(tall(1))} + fine.r * ${f(tall(2))} + g0 * 0.07;
  vec2 slope = (large.gb - 0.5) * ${f(2 * steep(0))} + (middle.gb - 0.5) * ${f(2 * steep(1))} + (fine.gb - 0.5) * ${f(2 * steep(2))}
    + (g0 - vec2(noise((w + vec2(e, 0.0)) * 0.55), noise((w + vec2(0.0, e)) * 0.55))) * 0.07;
  vec3 n = normalize(vec3(slope * 5.2, 1.0));
  float key = max(dot(n, KEY), 0.0);
  float reach = uHouse * (1.0 - smoothstep(0.15, 1.25, length((p - vec2(-0.08, -0.12) * uRes) / uRes.x)));
  if (uFall > 0.0) reach *= 1.0 - smoothstep(uFall * 0.3, uFall, w.y);
  vec2 lp = uLamp - p;
  vec3 L = normalize(vec3(lp, OVER));
  float lamp = uHouse * uLampK * max(dot(n, L), 0.0) / (1.0 + dot(lp, lp) / (380.0 * 380.0));
  float shadeKey = 1.0, shadeLamp = 1.0, near = 1.0;
  vec2 off = -KEY.xy / KEY.z * LIFT;
  float grow = OVER / (OVER - LIFT);
  for (int i = 0; i < ${MOST}; i++) {
    if (i >= uCount) break;
    vec2 c = uCards[i].xy + uCards[i].zw * 0.5, b = uCards[i].zw * 0.5;
    // Each stands on a corner of its own (uRound): the line and both shadows turn where the thing itself turns.
    float r = uRound[i], d = sdBox(p - c, b, r);
    // Where it meets the wall it is darkest, in a narrow line. Its shadow from the raking light lies down and to
    // the right of it, sharper by the card and softer at its far edge. Its shadow from the cursor's light lies
    // away from the cursor and grows with how far off the cursor is.
    // A card that is still arriving throws as much of a shadow as there is of it (uOn).
    near = min(near, mix(1.0, smoothstep(-2.0, 14.0, d), uOn[i]));
    float thrown = sdBox(p - c - off, b, r);
    shadeKey = min(shadeKey, mix(1.0, smoothstep(-14.0, 8.0 + 30.0 * smoothstep(0.0, 60.0, d), thrown), uOn[i]));
    vec2 cl = uLamp + (c - uLamp) * grow;
    shadeLamp = min(shadeLamp, mix(1.0, smoothstep(-8.0, 12.0 + 0.06 * length(c - uLamp), sdBox(p - cl, b * grow, r * grow)), uOn[i]));
  }
${turned ? TURNED.does : ''}  vec3 plaster = vec3(0.30, 0.185, 0.115) * (0.82 + 0.36 * h0);
  vec3 col = GROUND * 0.9;
  col += plaster * vec3(1.0, 0.84, 0.66) * key * reach * 1.05 * mix(0.16, 1.0, shadeKey);
  col += plaster * mix(HOT, PALE, 0.35) * lamp * 0.78 * mix(0.12, 1.0, shadeLamp);
  col *= mix(0.5, 1.0, near);
  // A little haze in the key light, and dust in it.
  float beam = reach * smoothstep(0.9, 0.0, abs(dot(p / uRes.x - vec2(0.1, 0.0), vec2(0.62, -0.78)) - 0.02) * 2.4);
  col += EMBER * beam * 0.11 * (0.55 + 0.45 * fbm(p * 0.004 + vec2(uTime * 0.012, 0.0)));
  vec2 g = p / 46.0 + vec2(uTime * 0.012, -uTime * 0.02), id = floor(g);
  vec2 at = fract(g) - 0.5 - (vec2(hash(id), hash(id + 3.1)) - 0.5) * 0.6;
  col += HOT * beam * 0.5 * smoothstep(0.028, 0.0, length(at)) * step(0.72, hash(id + 9.7)) * (0.5 + 0.5 * sin(uTime * 0.9 + hash(id) * 40.0));
  col *= 1.0 - 0.38 * smoothstep(0.35, 1.05, length((p - uRes * 0.5) / uRes));
  frag = vec4(max(col + dither(), 0.0), 1.0);
}`;
export const WALL = wall(false);
export const WALL_TURNED = wall(true);

// B · The shaft. The room is dark and full of haze, and light comes down through it in shafts from a high window
// at the upper right. Every card stands in that light and throws a shadow down through the haze behind it, and
// dust turns in the shafts. The cursor's light is a small warm glow in the haze.
export const SHAFT = `${HEAD}
const vec2 DOWN = normalize(vec2(-0.46, 0.89));
void main() {
  vec2 p = place();
  vec2 across = vec2(-DOWN.y, DOWN.x);
  float u = dot(p, across), v = dot(p - vec2(uRes.x * 1.05, -uRes.y * 0.1), DOWN);
  // The window's bars: a few shafts of uneven width, which drift a little.
  float bars = 0.0;
  bars += smoothstep(0.52, 0.2, abs(fract(u / 430.0 + 0.13 + 0.02 * sin(uTime * 0.05)) - 0.5));
  bars += 0.6 * smoothstep(0.5, 0.1, abs(fract(u / 173.0 + 0.61) - 0.5));
  bars *= 0.42 + 0.58 * noise(vec2(u / 90.0, 3.7));
  float far = smoothstep(uRes.y * 2.3, 0.0, v) * smoothstep(-120.0, 260.0, v);
  float haze = 0.55 + 0.45 * fbm(vec2(u, v) * 0.0032 + vec2(uTime * 0.01, -uTime * 0.016) + uScroll * 0.0006);
  float shade = 1.0;
  for (int i = 0; i < ${MOST}; i++) {
    if (i >= uCount) break;
    vec2 c = uCards[i].xy + uCards[i].zw * 0.5, b = uCards[i].zw * 0.5, q = p - c;
    float along = dot(q, DOWN), side = abs(dot(q, across)), wide = abs(b.x * across.x) + abs(b.y * across.y);
    float behind = smoothstep(-b.y * 0.6, b.y * 0.9, along);
    float edge = smoothstep(wide + 6.0 + along * 0.05, wide - 14.0 - along * 0.03, side);
    float fade = 1.0 - smoothstep(180.0, 980.0, along);
    shade *= 1.0 - 0.86 * behind * edge * fade * uOn[i];
  }
  float light = bars * far * haze;
  vec3 col = GROUND * 0.8;
  col += vec3(0.56, 0.255, 0.07) * light * 0.36 * shade;
  col += HOT * pow(light, 3.0) * 0.14 * shade;
  // Dust in the shafts, two depths of it.
  for (int k = 0; k < 2; k++) {
    float cell = k == 0 ? 54.0 : 31.0;
    vec2 g = p / cell + vec2(uTime * (0.016 + 0.01 * float(k)), -uTime * 0.03) + float(k) * 19.0, id = floor(g);
    vec2 at = fract(g) - 0.5 - (vec2(hash(id), hash(id + 3.1)) - 0.5) * 0.62;
    float on = step(0.66, hash(id + 9.7)) * (0.45 + 0.55 * sin(uTime * (0.7 + hash(id)) + hash(id) * 40.0));
    col += PALE * light * shade * (k == 0 ? 0.7 : 0.4) * smoothstep(k == 0 ? 0.034 : 0.05, 0.0, length(at)) * on;
  }
  vec2 lp = uLamp - p;
  col += mix(EMBER, FLAME, 0.5) * 0.2 * haze / (1.0 + dot(lp, lp) / (190.0 * 190.0));
  col *= 1.0 - 0.3 * smoothstep(0.4, 1.1, length((p - uRes * 0.5) / uRes));
  frag = vec4(max(col + dither(), 0.0), 1.0);
}`;

// C · The night. The page hangs in the same night as the hero: stars at three depths that pass at three speeds as
// the page is scrolled and lean a little against the cursor, a band of dust across them, pieces of the broken
// world far behind the cards, out of focus and lit from below, and the world's own glow rising from under the
// foot of the screen.
export const NIGHT = `${HEAD}
float stars(vec2 p, float cell, float few) {
  vec2 g = p / cell, id = floor(g), at = fract(g) - 0.5 - (vec2(hash(id), hash(id + 5.3)) - 0.5) * 0.7;
  float big = hash(id + 11.0);
  float r = (0.9 + 1.5 * big * big * big) / cell;
  return step(few, hash(id + 2.9)) * smoothstep(r, r * 0.25, length(at)) * (0.3 + 0.7 * big) * (0.78 + 0.22 * sin(uTime * (0.6 + big) + big * 50.0));
}
float shard(vec2 q, float turn, float size) {
  float c = cos(turn), s = sin(turn);
  q = mat2(c, -s, s, c) * q / size;
  float d = max(max(dot(q, vec2(0.86, 0.5)), dot(q, vec2(-0.92, 0.38))), max(dot(q, vec2(0.12, -0.99)), dot(q, vec2(0.5, 0.86)) - 0.25)) - 0.5;
  return d * size;
}
void main() {
  vec2 p = place(), lean = (uLamp / uRes - 0.5) * uLed;
  vec3 col = GROUND * 0.75;
  vec2 far = p + vec2(0.0, uScroll * 0.12) - lean * 14.0, mid = p + vec2(0.0, uScroll * 0.26) - lean * 30.0, near = p + vec2(0.0, uScroll * 0.44) - lean * 56.0;
  float dust = fbm(far * 0.0016 + 3.0) * smoothstep(0.62, 0.0, abs(dot(far / uRes.x - vec2(0.5, 0.3), normalize(vec2(0.42, 0.9))) - 0.05 * sin(far.x * 0.002)) * 1.9);
  col += vec3(0.2, 0.125, 0.085) * dust * dust * 0.85;
  col += PALE * (stars(far, 19.0, 0.5) * 0.55 + stars(mid + 71.0, 37.0, 0.6) * 0.8 + stars(near + 13.0, 79.0, 0.66) * 1.15) * (0.6 + 0.6 * dust);
  // The world's glow, from under the foot of the screen.
  float glow = smoothstep(1.25, 0.0, length((p - vec2(0.5, 1.28) * uRes) / vec2(uRes.x * 0.9, uRes.y)));
  col += mix(EMBER, FLAME, 0.3) * glow * glow * 0.42;
  // What broke away, far behind the cards: two depths, each piece soft at its edge and lit from below.
  for (int k = 0; k < 2; k++) {
    float cell = k == 0 ? 520.0 : 880.0, speed = k == 0 ? 0.58 : 0.84, soft = k == 0 ? 9.0 : 22.0;
    vec2 w = p + vec2(0.0, uScroll * speed) - lean * (k == 0 ? 80.0 : 150.0) + float(k) * 300.0;
    vec2 id = floor(w / cell), c = (id + 0.5 + (vec2(hash(id + 1.7), hash(id + 8.3)) - 0.5) * 0.6) * cell;
    if (hash(id + 4.4) < 0.62) continue;
    float size = cell * (0.1 + 0.16 * hash(id + 6.1)), d = shard(w - c, hash(id) * 6.28 + uTime * 0.02 * (hash(id + 2.0) - 0.5), size);
    float body = smoothstep(soft, -soft, d);
    float rim = smoothstep(soft * 2.4, 0.0, abs(d)) * smoothstep(-0.2, 0.9, (w.y - c.y) / size);
    col = mix(col, GROUND * (k == 0 ? 0.55 : 0.4), body * (k == 0 ? 0.8 : 0.92));
    col += mix(EMBER, FLAME, 0.35) * rim * (0.16 + 0.5 * glow) * (k == 0 ? 0.55 : 0.8);
  }
  vec2 lp = uLamp - p;
  col += EMBER * 0.1 / (1.0 + dot(lp, lp) / (240.0 * 240.0));
  frag = vec4(max(col + dither(), 0.0), 1.0);
}`;
