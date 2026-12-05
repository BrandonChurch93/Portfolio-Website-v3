import { BRIGHT, CUTS, DEEP, FAINT, FIND, FIND_TONE, FINDS, GAS, GAS_HAZE, GATHER, STARS, gasRamp } from './deep';

// The sky's shaders. Everything is worked out in linear light in device pixels, y down, and turned into the
// palette's tones only at the end (TONE): what is too bright goes to pale gold, never to white.

const HEAD = /* glsl */ `#version 300 es
precision highp float;
precision highp int;
`;

const MIXU = /* glsl */ `
uint mixu(uint x) { x ^= x >> 16; x *= 0x7feb352du; x ^= x >> 15; x *= 0x846ca68bu; x ^= x >> 16; return x; }
`;

const COMMON = /* glsl */ `
uniform vec2 uSize;
vec2 P() { return vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y); }
float erf1(float x) { float x2 = x * x; float t = x2 * (1.2732395 + 0.147 * x2) / (1.0 + 0.147 * x2); return sign(x) * sqrt(1.0 - exp(-t)); }
// A gaussian's light over the whole of one pixel, so a star smaller than a pixel is spread, never point sampled.
float pix(float c, float s) { float k = 0.70710678 / s; return 0.5 * (erf1((c + 0.5) * k) - erf1((c - 0.5) * k)); }
${MIXU}
float h2(vec2 p) { uvec2 q = uvec2(ivec2(floor(p)) + 1048576); return float(mixu(q.x ^ mixu(q.y + 0x9e3779b9u))) / 4294967296.0; }
float h3(vec3 p) { uvec3 q = uvec3(ivec3(floor(p)) + 1048576); return float(mixu(q.x ^ mixu(q.y ^ mixu(q.z + 0x632be5abu)))) / 4294967296.0; }
vec2 g2(vec2 i) { float a = 6.2831853 * h2(i); return vec2(cos(a), sin(a)); }
float gnoise(vec2 p) {
  vec2 i = floor(p), f = p - i, u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = dot(g2(i), f), b = dot(g2(i + vec2(1, 0)), f - vec2(1, 0));
  float c = dot(g2(i + vec2(0, 1)), f - vec2(0, 1)), d = dot(g2(i + vec2(1, 1)), f - vec2(1, 1));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
// Octaves whose wavelength is under about three pixels are left out: nothing finer than a pixel.
float fbm(vec2 p, int n, float px) {
  float s = 0.0, a = 0.5, w = 0.0;
  mat2 r = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 9; i++) {
    if (i >= n) break;
    s += a * clamp(px / 3.0 - 1.0, 0.0, 1.0) * gnoise(p);
    w += a;
    p = r * p * 2.03 + 17.3;
    a *= 0.53;
    px *= 0.4926;
  }
  return s / w;
}
vec3 g3(vec3 i) { float z = h3(i) * 2.0 - 1.0, a = 6.2831853 * h3(i + 31.0), r = sqrt(1.0 - z * z); return vec3(r * cos(a), r * sin(a), z); }
float gnoise3(vec3 p) {
  vec3 i = floor(p), f = p - i, u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = dot(g3(i), f), b = dot(g3(i + vec3(1, 0, 0)), f - vec3(1, 0, 0));
  float c = dot(g3(i + vec3(0, 1, 0)), f - vec3(0, 1, 0)), d = dot(g3(i + vec3(1, 1, 0)), f - vec3(1, 1, 0));
  float e = dot(g3(i + vec3(0, 0, 1)), f - vec3(0, 0, 1)), g = dot(g3(i + vec3(1, 0, 1)), f - vec3(1, 0, 1));
  float h = dot(g3(i + vec3(0, 1, 1)), f - vec3(0, 1, 1)), k = dot(g3(i + vec3(1, 1, 1)), f - vec3(1, 1, 1));
  return mix(mix(mix(a, b, u.x), mix(c, d, u.x), u.y), mix(mix(e, g, u.x), mix(h, k, u.x), u.y), u.z);
}
float fbm3(vec3 p, int n, float px) {
  float s = 0.0, a = 0.5, w = 0.0;
  for (int i = 0; i < 8; i++) {
    if (i >= n) break;
    s += a * clamp(px / 3.0 - 1.0, 0.0, 1.0) * gnoise3(p);
    w += a;
    p = p.yzx * 2.07 + vec3(11.3, 5.7, 3.1);
    a *= 0.52;
    px *= 0.483;
  }
  return s / w;
}
`;

// The sky's own value noise as the CPU has it (clump in field.ts, cloud in deep.ts), in octaves spread to fill 0 to 1.
const CLUMP = /* glsl */ `
float lat(ivec2 c) { return float(mixu(uint(c.x + 4099) * 73856093u ^ uint(c.y + 7919) * 19349663u ^ 584449537u)) / 4294967296.0; }
float clump(vec2 p) {
  vec2 i = floor(p), f = p - i, u = f * f * (3.0 - 2.0 * f);
  ivec2 c = ivec2(i);
  float a = lat(c), b = lat(c + ivec2(1, 0)), d = lat(c + ivec2(0, 1)), e = lat(c + ivec2(1, 1));
  return a + (b - a) * u.x + (d - a) * u.y + (a - b - d + e) * u.x * u.y;
}
float octaves(vec2 p, float cell, int count, float gain, float seed, bool ridge) {
  float sum = 0.0, amp = 1.0, total = 0.0, power = 0.0;
  vec2 from = vec2(seed * 37.13, -seed * 19.31);
  for (int i = 0; i < 9; i++) {
    if (i >= count) break;
    float v = clump(p / cell + from + float(i) * vec2(11.7, 5.3));
    sum += amp * (ridge ? 1.0 - abs(2.0 * v - 1.0) : v);
    total += amp;
    power += amp * amp;
    amp *= gain;
    cell *= 0.5;
  }
  return ridge ? sum / total : clamp(0.5 + (sum / total - 0.5) * total / (0.97 * sqrt(power)), 0.0, 1.0);
}
`;

const TONE = /* glsl */ `
uniform vec3 uWhite;
vec3 tone(vec3 x) { return uWhite * (1.0 - exp(-max(x, 0.0) / uWhite)); }
vec3 srgb(vec3 c) { return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
`;

export const RECT_VS = HEAD + /* glsl */ `
layout(location = 0) in vec2 aCorner;
uniform vec2 uSize;
uniform vec4 uRect;
void main() {
  vec2 p = mix(uRect.xy, uRect.zw, aCorner * 0.5 + 0.5);
  gl_Position = vec4(p.x / uSize.x * 2.0 - 1.0, 1.0 - p.y / uSize.y * 2.0, 0.0, 1.0);
}`;

export const SPLAT_VS = HEAD + /* glsl */ `
layout(location = 0) in vec2 aCorner;
layout(location = 1) in vec2 aPos;
layout(location = 2) in vec3 aCol;
layout(location = 3) in vec3 aShape;
uniform vec2 uSize;
uniform float uS;
flat out vec2 vPos;
flat out vec3 vCol;
flat out vec3 vShape;
void main() {
  float ext = ceil(3.5 * aShape.x + 1.0);
  if (aShape.y > 0.0) ext = max(ext, max(ceil(1.3 * uS * 7.0), aShape.z + 2.0));
  vec2 p = aPos + aCorner * ext;
  vPos = aPos; vCol = aCol; vShape = aShape;
  gl_Position = vec4(p.x / uSize.x * 2.0 - 1.0, 1.0 - p.y / uSize.y * 2.0, 0.0, 1.0);
}`;

export const SPLAT_FS = HEAD + COMMON + /* glsl */ `
flat in vec2 vPos;
flat in vec3 vCol;
flat in vec3 vShape;
uniform float uS;
uniform vec2 uTilt;
out vec4 o;
void main() {
  vec2 c = P() - vPos;
  float I = pix(c.x, vShape.x) * pix(c.y, vShape.x) * (1.0 - vShape.y);
  if (vShape.y > 0.0) {
    float r0 = 1.3 * uS, R = r0 * 7.0, q = dot(c, c);
    float m = pow(1.0 + q / (r0 * r0), -2.5) / (3.14159265 * r0 * r0 / 1.5);
    float t = clamp(1.0 - q / (R * R), 0.0, 1.0);
    I += vShape.y * m * t * t;
    // The same lens's spikes, short and faint on these.
    vec2 d = vec2(dot(c, uTilt), dot(c, vec2(-uTilt.y, uTilt.x)));
    float L = vShape.z, w = max(0.36, 0.28 * uS);
    float sx = pix(d.y, w) * pow(clamp(1.0 - abs(d.x) / L, 0.0, 1.0), 3.0);
    float sy = pix(d.x, w) * pow(clamp(1.0 - abs(d.y) / L, 0.0, 1.0), 3.0);
    I += 0.6 * vShape.y * (sx + sy) / L;
  }
  o = vec4(vCol * I, 0.0);
}`;

// The band of far stars: a galaxy seen edge on. uMode 0 is its dust, laid over what is already drawn as a
// multiply, so the stars behind it are dimmed and reddened; uMode 1 is its light, with the dust already in it.
export const BAND_FS = HEAD + COMMON + /* glsl */ `
uniform vec2 uC;
uniform vec2 uAx;
uniform vec2 uR;
uniform vec4 uClear;
uniform float uEnd;
uniform float uFade;
uniform float uS;
uniform float uBright;
uniform int uMode;
uniform vec3 uBody;
uniform vec3 uCore;
out vec4 o;
float maskAt(vec2 p) {
  float e = length((p - uClear.xy) / uClear.zw);
  return smoothstep(1.0, 1.65, e) * smoothstep(uEnd, uEnd - uFade, p.y);
}
void main() {
  vec2 p = P(), d = p - uC;
  float a = dot(d, uAx) / uR.x, b = dot(d, vec2(-uAx.y, uAx.x)) / uR.y;
  float m = maskAt(p);
  if (m <= 0.0 || abs(b) > 4.0 || abs(a) > 2.0) { o = uMode == 0 ? vec4(1.0) : vec4(0.0); return; }
  vec2 q = vec2(a * uR.x / uR.y, b);
  float px = uR.y;
  float wave = 0.09 * sin(a * 2.3 + 0.7) + 0.5 * fbm(vec2(q.x * 0.22, 5.0), 3, px * 4.0);
  float bc = b - wave;
  float wid = 1.0 + 0.55 * fbm(vec2(q.x * 0.3, 11.0), 3, px * 3.0);
  float along = smoothstep(1.9, 0.9, abs(a));
  vec2 w = q + 0.7 * vec2(fbm(q * 0.45 + 3.1, 4, px * 2.2), fbm(q * 0.45 + 8.7, 4, px * 2.2));
  vec2 ws = vec2(w.x * 0.5, w.y);
  float cl = fbm(ws * 1.3, 8, px * 0.77);
  float fine = fbm(ws * 4.0 + 21.0, 6, px * 0.25);
  float z = bc / wid;
  float body = (exp(-2.4 * z * z) + 0.35 * exp(-0.45 * z * z)) * along;
  float bulge = exp(-pow((a - 0.05) / 0.24, 2.0) - pow(bc / 1.25, 2.0));
  float clouds = pow(clamp(0.45 + 2.2 * cl + 0.6 * fine, 0.0, 2.6), 1.35);

  float lane = 0.08 + 0.45 * fbm(vec2(q.x * 0.28, 2.0), 4, px * 3.5);
  float lw = 0.11 + 0.14 * (0.5 + fbm(vec2(q.x * 0.5, 7.0), 3, px * 2.0));
  float rift = exp(-pow((bc - lane) / lw, 2.0));
  float tex = fbm(ws * 2.6 + 40.0, 8, px * 0.38);
  float fil = 1.0 - abs(2.0 * fbm(vec2(ws.x * 0.8, ws.y) * 3.4 + 70.0, 7, px * 0.29));
  fil = pow(clamp(fil, 0.0, 1.0), 7.0);
  float env = exp(-pow(bc / 1.6, 2.0)) * along;
  float tau = env * (3.2 * rift * clamp(0.8 + 1.8 * tex, 0.25, 1.7) + 1.3 * smoothstep(0.08, 0.34, tex) * exp(-bc * bc) + 1.3 * fil * exp(-pow(bc / 1.1, 2.0)));
  vec3 T = exp(-tau * m * vec3(0.78, 1.0, 1.3));
  if (uMode == 0) { o = vec4(T, 1.0); return; }

  // Its grain: a star in each small cell, most of them very faint, spread over the pixels they fall on.
  float cs = 0.9 * uS, sig = max(0.45, 0.24 * uS), grain = 0.0;
  vec2 g = p / cs, i0 = floor(g);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 i = i0 + vec2(x, y);
    vec2 at = (i + vec2(h2(i + 5.3), h2(i + 77.1))) * cs;
    float f = min(12.0, pow(max(1.0 - h2(i + 913.0), 1e-4), -0.72)) * 0.27;
    vec2 c = p - at;
    grain += f * cs * cs * pix(c.x, sig) * pix(c.y, sig);
  }
  vec3 light = (body * uBody * 0.75 + 2.6 * bulge * uCore) * clouds;
  float fray = smoothstep(0.0, 1.0, m * (1.0 + 1.6 * fbm(q * 0.8 + 50.0, 6, px * 1.2) + 0.9 * cl));
  vec3 col = light * (0.72 + 0.28 * grain) * T * fray * uBright;
  o = vec4(col, 0.0);
}`;

// The light a far off city throws into the sky: brightest low behind it, gone to nothing well inside the canvas.
export const GLOW_FS = HEAD + COMMON + /* glsl */ `
uniform vec4 uGlow;
uniform float uDown;
uniform float uStrength;
uniform vec3 uHotC;
uniform vec3 uDeepC;
out vec4 o;
void main() {
  vec2 d = P() - uGlow.xy;
  d = vec2(d.x / uGlow.z, d.y / (d.y < 0.0 ? uGlow.w : uDown));
  float r2 = dot(d, d);
  if (r2 >= 1.0) { o = vec4(0.0); return; }
  float f = (1.0 - r2) * (1.0 - r2) * (0.28 + 0.72 * exp(-2.8 * r2));
  o = vec4(mix(uDeepC, uHotC, smoothstep(0.0, 0.9, f)) * f * uStrength, 0.0);
}`;

// A moon's surface as heights and colors, seen from straight in front: one texel for each point of its disk.
// The large craters are listed; the rest are a field of craters at every size down to a pixel, one in most cells
// of a grid at each size, as on a surface that has been struck for billions of years.
export const HEIGHT_FS = HEAD + COMMON + /* glsl */ `
uniform sampler2D uCr;
uniform int uCount;
uniform float uN;
uniform float uSpan;
uniform float uPx;
uniform vec4 uMare[4];
uniform float uSeed;
uniform float uMareDark;
uniform float uFlood;
out vec4 o;
float crater(float r, float kind, float peak) {
  float bowl = r < 1.0 ? r * r - 1.0 : 0.0;
  if (peak > 0.0) bowl = max(bowl, -0.62);
  float h = bowl + 0.27 * exp(-pow((r - 1.0) / 0.15, 2.0)) + 0.09 * exp(-max(r - 1.0, 0.0) * 2.3) + peak * exp(-pow(r / 0.16, 2.0));
  if (kind > 1.5) h += 0.1 * exp(-pow((r - 1.5) / 0.07, 2.0)) + 0.06 * exp(-pow((r - 2.05) / 0.09, 2.0));
  return h;
}
void field(vec3 p, float cell, float seed, float flood, float keep, inout float h, inout float alb) {
  if (cell * 0.5 * uPx < 1.2) return;
  vec3 g = p / cell, i0 = floor(g);
  for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec3 i = i0 + vec3(x, y, z);
    if (h3(i + seed) > keep * (0.4 + 1.2 * clamp(0.5 + 1.4 * gnoise3(i * cell * 3.0 + seed), 0.0, 1.0))) continue;
    vec3 c = normalize((i + vec3(h3(i + seed + 1.7), h3(i + seed + 5.3), h3(i + seed + 9.1))) * cell);
    float R = cell * (0.16 + 0.36 * pow(h3(i + seed + 13.0), 2.2));
    float vis = smoothstep(0.8, 1.6, R * uPx);
    if (vis <= 0.0) continue;
    float r = length(p - c) / R;
    if (r > 2.6) continue;
    float age = h3(i + seed + 21.0);
    h += vis * flood * R * (0.03 + 0.17 * age * age) * crater(r, 0.0, 0.0);
    float fresh = smoothstep(0.985, 0.998, h3(i + seed + 33.0)) * step(cell, 0.05);
    alb += vis * flood * (0.07 * exp(-pow((r - 1.0) / 0.22, 2.0)) * (1.0 - age) - 0.03 * step(r, 0.9));
    alb += vis * fresh * (0.22 * exp(-pow(r / 1.2, 4.0)) + 0.08 * exp(-max(r - 1.0, 0.0) * 1.2));
  }
}
void main() {
  vec2 xy = ((gl_FragCoord.xy / uN) * 2.0 - 1.0) * uSpan;
  float r2 = dot(xy, xy);
  if (r2 > 0.9995) xy *= 0.99975 / sqrt(r2);
  vec3 p = vec3(xy, sqrt(max(0.0, 1.0 - dot(xy, xy))));
  float px = uPx;
  vec3 pw = p + 0.22 * vec3(fbm3(p * 2.6 + uSeed, 5, px * 0.38), fbm3(p * 2.6 + uSeed + 5.0, 5, px * 0.38), fbm3(p * 2.6 + uSeed + 9.0, 5, px * 0.38));
  float mf = 0.0;
  for (int i = 0; i < 4; i++) {
    if (uMare[i].w <= 0.0) continue;
    float c = length(pw - uMare[i].xyz) / uMare[i].w;
    mf += exp(-c * c * 1.3);
  }
  float edge = 0.75 * mf + 0.85 * fbm3(pw * 3.4 + uSeed, 6, px * 0.29) + 0.25 * fbm3(pw * 11.0 + uSeed, 5, px * 0.09);
  float mare = smoothstep(0.36, 0.66, edge);
  float flood = 1.0 - uFlood * mare;
  float h = -0.006 * mare + 0.005 * (1.0 - 0.8 * mare) * fbm3(p * 9.0 + uSeed, 7, px * 0.11);
  float alb = 0.84 + 0.16 * fbm3(pw * 4.0 + 3.0 + uSeed, 6, px * 0.25) + 0.1 * fbm3(p * 19.0 + uSeed, 6, px * 0.053);
  float low = uMareDark * (1.0 + 0.9 * fbm3(pw * 4.0 + 9.0 + uSeed, 6, px * 0.25) + 0.7 * fbm3(p * 13.0 + uSeed, 6, px * 0.077) + 0.35 * fbm3(p * 31.0 + uSeed, 5, px * 0.032));
  alb = mix(alb, low, mare);
  field(p, 0.15, uSeed + 1.0, flood, 0.6, h, alb);
  field(p, 0.08, uSeed + 2.0, flood, 0.5, h, alb);
  field(p, 0.043, uSeed + 3.0, mix(flood, 1.0, 0.4), 0.42, h, alb);
  field(p, 0.023, uSeed + 4.0, mix(flood, 1.0, 0.6), 0.36, h, alb);
  field(p, 0.0125, uSeed + 5.0, 1.0, 0.3, h, alb);
  for (int i = 0; i < 256; i++) {
    if (i >= uCount) break;
    vec4 c0 = texelFetch(uCr, ivec2(i, 0), 0), c1 = texelFetch(uCr, ivec2(i, 1), 0);
    vec3 dv = p - c0.xyz;
    float wob = 1.0 + 0.05 * gnoise3(p * 31.0 + c1.w * 40.0);
    float r = length(dv) / c0.w * wob;
    float reach = c1.y > 1.5 ? 2.4 : c1.y > 0.5 ? 6.0 : 3.0;
    if (r > reach) continue;
    float fl = c1.y < 0.5 && c0.w < 0.09 ? flood : 1.0;
    h += c0.w * c1.x * crater(r, c1.y, c1.z) * fl;
    if (c1.y > 1.5) alb = mix(alb, low * 1.1, smoothstep(0.9, 0.5, r) * clamp(0.35 + 0.8 * fbm3(p * 14.0 + 3.0, 5, uPx * 0.07), 0.0, 0.7));
    else alb += 0.06 * exp(-pow((r - 1.0) / 0.2, 2.0)) * fl;
    if (c1.y > 0.5 && c1.y < 1.5) {
      vec3 u = normalize(cross(c0.xyz, vec3(0.31, 0.95, 0.0))), v = cross(c0.xyz, u);
      float th = atan(dot(dv, v), dot(dv, u));
      vec2 ring = vec2(cos(th), sin(th));
      float ray = gnoise(ring * 2.6 + c1.w * 50.0) + 0.5 * gnoise(ring * 6.0 + c1.w * 90.0);
      ray = smoothstep(-0.1, 0.6, ray) * exp(-max(r - 1.0, 0.0) / 2.2) * smoothstep(0.9, 1.6, r);
      alb += 0.14 * ray + 0.22 * exp(-pow(r / 1.05, 6.0));
    }
  }
  o = vec4(h, clamp(alb, 0.05, 1.4), mare, 1.0);
}`;

// A moon lit by its sun: its surface from the heights, shadows cast across it, the light of the planet on its night
// side, and a thin ring when it has one.
export const MOON_FS = HEAD + COMMON + /* glsl */ `
uniform sampler2D uHt;
uniform vec2 uCen;
uniform float uRad;
uniform float uSpan;
uniform float uTexN;
uniform vec3 uSun;
uniform vec3 uEarth;
uniform float uSunI;
uniform float uEarthI;
uniform float uExag;
uniform vec3 uHigh;
uniform vec3 uMareC;
uniform vec3 uEarthC;
uniform vec3 uHaloC;
uniform float uHaloI;
uniform int uRing;
uniform vec3 uRingN;
uniform vec2 uRingR;
uniform vec3 uRingC;
out vec4 o;
vec2 toTex(vec2 xy) { return (xy / uSpan) * 0.5 + 0.5; }
float H(vec2 xy) { return texture(uHt, toTex(xy)).x; }
vec3 surf(vec2 xy) {
  float r2 = dot(xy, xy);
  vec2 q = r2 > 0.998 ? xy * 0.999 / sqrt(r2) : xy;
  float z = sqrt(1.0 - dot(q, q));
  return vec3(q, z) * (1.0 + uExag * smoothstep(0.0, 0.4, z) * H(q));
}
float ringO(float rr) {
  if (rr < uRingR.x || rr > uRingR.y) return 0.0;
  float k = (rr - uRingR.x) / (uRingR.y - uRingR.x);
  float lets = 0.55 + 0.3 * gnoise(vec2(rr * uRad / 7.0, 1.7)) + 0.2 * gnoise(vec2(rr * uRad / 3.5, 8.2));
  float gap = 1.0 - 0.85 * exp(-pow((k - 0.63) / 0.035, 2.0));
  return clamp(lets, 0.0, 1.0) * gap * smoothstep(0.0, 0.08, k) * smoothstep(1.0, 0.85, k) * mix(0.85, 0.5, k);
}
float ringShadow(vec3 s) {
  if (uRing == 0) return 1.0;
  float dl = dot(uSun, uRingN);
  if (abs(dl) < 1e-3) return 1.0;
  float t = -dot(s, uRingN) / dl;
  if (t <= 0.0) return 1.0;
  return 1.0 - 0.8 * ringO(length(s + uSun * t));
}
vec3 disk(vec2 xy) {
  vec3 n0 = vec3(xy, sqrt(max(0.0, 1.0 - dot(xy, xy))));
  float e = 1.0 / uTexN * 2.0 * uSpan;
  vec3 dx = surf(xy + vec2(e, 0.0)) - surf(xy - vec2(e, 0.0));
  vec3 dy = surf(xy + vec2(0.0, e)) - surf(xy - vec2(0.0, e));
  vec3 n = normalize(cross(dx, dy));
  if (dot(n, n0) < 0.0) n = -n;
  vec4 s = texture(uHt, toTex(xy));
  float mu0 = dot(n, uSun), mu = max(n.z, 0.05);
  float sinE = dot(n0, uSun);
  float sh = 0.0;
  if (mu0 > 0.0 && sinE > -0.2) {
    sh = 1.0;
    vec3 T = uSun - n0 * sinE;
    float tl = length(T);
    if (tl > 1e-3) {
      T /= tl;
      float tanE = sinE / tl, h0 = uExag * smoothstep(0.0, 0.4, n0.z) * s.x, st = 1.25 / uRad;
      for (int k = 1; k <= 32; k++) {
        float dd = float(k) * st;
        vec3 q = normalize(n0 + T * dd);
        if (q.z < 0.02) break;
        float hr = h0 + dd * tanE + 0.5 * dd * dd, hq = uExag * smoothstep(0.0, 0.4, q.z) * H(q.xy);
        float soft = 0.02 * dd + 0.0025;
        sh = min(sh, smoothstep(-soft, soft, hr - hq));
      }
    }
    sh *= ringShadow(n0);
  }
  float refl = s.y * (0.78 * 2.0 * max(mu0, 0.0) / (max(mu0, 0.0) + mu) + 0.22 * max(mu0, 0.0)) * sh;
  vec3 col = refl * uSunI * mix(uHigh, uMareC, s.z);
  col += s.y * max(dot(n, uEarth), 0.0) * uEarthI * uEarthC;
  return col;
}
vec4 over(vec4 top, vec4 under) { return top + under * (1.0 - top.a); }
void main() {
  vec4 acc = vec4(0.0);
  for (int k = 0; k < 4; k++) {
    vec2 off = vec2(float(k & 1), float(k >> 1)) * 0.5 - 0.25;
    vec2 p = P() + off, xy = (p - uCen) / uRad;
    xy.y = -xy.y;
    float r = length(xy);
    float cov = clamp((1.0 - r) * uRad * 2.0 + 0.5, 0.0, 1.0);
    vec4 d = vec4(0.0);
    if (cov > 0.0) {
      vec2 q = r > 0.999 ? xy * 0.999 / r : xy;
      d = vec4(disk(q) * cov, cov);
    }
    vec4 back = vec4(0.0), front = vec4(0.0);
    if (uRing == 1) {
      float z = -(uRingN.x * xy.x + uRingN.y * xy.y) / uRingN.z;
      vec3 Q = vec3(xy, z);
      float op = ringO(length(Q));
      if (op > 0.0) {
        float b = dot(Q, uSun), c = dot(Q, Q) - b * b;
        float lit = b < 0.0 ? smoothstep(0.96, 1.04, sqrt(max(c, 0.0))) : 1.0;
        vec3 rc = uRingC * uSunI * (0.3 + 0.7 * abs(dot(uRingN, uSun))) * lit * op;
        vec4 ring = vec4(rc, op);
        if (z >= 0.0) front = ring * min(1.0, 1.0 + 0.6 * (1.0 - r)); else back = ring;
      }
    }
    acc += over(front, over(d, back));
  }
  acc *= 0.25;
  vec2 xy = (P() - uCen) / uRad;
  float r = length(xy);
  float rr = max(r - 1.0, 0.0);
  vec2 toward = vec2(xy.x, -xy.y) / max(r, 1e-3);
  float side = 0.04 + 0.96 * smoothstep(-0.3, 0.75, dot(toward, normalize(uSun.xy)));
  float halo = uHaloI * side * (exp(-rr * 14.0) * 3.0 + exp(-rr * 2.6)) * smoothstep(2.6, 1.5, r) * smoothstep(0.97, 1.0, r);
  // Light on the page's own ground, as the sky is: the night side shows the ground with the planet's light on it.
  o = vec4(acc.rgb + uHaloC * halo * (1.0 - acc.a), 0.0);
}`;

// The static sky into the palette's tones, dithered so no gradient in it bands on an eight bit screen.
export const RESOLVE_FS = HEAD + COMMON + TONE + /* glsl */ `
uniform sampler2D uAcc;
uniform int uAdd;
out vec4 o;
void main() {
  vec4 a = texelFetch(uAcc, ivec2(gl_FragCoord.xy), 0);
  vec3 c = srgb(tone(a.rgb));
  vec2 f = gl_FragCoord.xy;
  float n = (h2(f) + h2(f + vec2(4171.0, 1931.0)) - 1.0) / 255.0;
  c = max(c + n * step(0.5 / 255.0, c), 0.0);
  o = uAdd == 1 ? vec4(c, 1.0) : vec4(c, max(a.a, max(c.r, max(c.g, c.b))));
}`;

export const BLIT_FS = HEAD + /* glsl */ `
uniform sampler2D uTex;
out vec4 o;
void main() { o = texelFetch(uTex, ivec2(gl_FragCoord.xy), 0); }`;

// The fine stars breathe. Once the sky's picture is copied to the canvas a small square is drawn over each of them
// (aPos, six times over: two triangles), and in it a point of light brightens a little and comes back, in the
// star's own time. uShim: how far a star may brighten, the time, and half the square's side in pixels. uRate: how
// many times a second a star brightens and comes back, from the slowest to the quickest, and the same for how
// often its swells come and go. uFar: how far to each side, in pixels, the sky is read that a point must stand
// above: a haze does not, so a haze takes no part. uTop: the sky's own ceiling, which no channel is taken over.
// Of what is there and what is drawn the greater is kept (index.ts), so nothing is ever dimmer than the picture.
export const BREATH_VS = HEAD + /* glsl */ `
layout(location = 0) in vec2 aPos;
uniform vec2 uSize;
uniform vec3 uShim;
uniform vec4 uRate;
flat out float vLift;
float breathHash(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main() {
  vec2 at = floor(aPos);
  float a = breathHash(at), b = breathHash(at + 37.0);
  float swell = 0.5 + 0.5 * sin(6.2831853 * (mix(uRate.x, uRate.y, a) * uShim.y + b));
  float spell = 0.5 + 0.5 * sin(6.2831853 * (mix(uRate.z, uRate.w, b) * uShim.y + a));
  vLift = uShim.x * swell * swell * spell;
  int k = gl_VertexID % 6;
  vec2 p = at + 0.5 + vec2(k == 1 || k == 2 || k == 4 ? 1.0 : -1.0, k == 2 || k == 4 || k == 5 ? 1.0 : -1.0) * (uShim.z + 0.5);
  gl_Position = vec4(p.x / uSize.x * 2.0 - 1.0, 1.0 - p.y / uSize.y * 2.0, 0.0, 1.0);
}`;

export const BREATH_FS = HEAD + /* glsl */ `
uniform sampler2D uTex;
uniform vec3 uTop;
uniform int uFar;
flat in float vLift;
out vec4 o;
float breathLight(ivec2 at) { vec3 c = texelFetch(uTex, clamp(at, ivec2(0), textureSize(uTex, 0) - 1), 0).rgb; return max(c.r, max(c.g, c.b)); }
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  vec4 c = texelFetch(uTex, at, 0);
  float l = max(c.r, max(c.g, c.b));
  if (l > 0.07) {
    float nearby = max(max(breathLight(at + ivec2(uFar, 0)), breathLight(at - ivec2(uFar, 0))), max(breathLight(at + ivec2(0, uFar)), breathLight(at - ivec2(0, uFar))));
    vec3 room = uTop / max(c.rgb, vec3(1e-4));
    float m = max(1.0, min(1.0 + vLift * smoothstep(0.03, 0.12, l - nearby), min(room.r, min(room.g, room.b))));
    c = vec4(c.rgb * m, max(c.a, l * m));
  }
  o = c;
}`;

// A hidden star of the deep sky (deep.ts), drawn once into its own picture in display levels: its light is added,
// and where it is plain the picture's fourth channel keeps how early the reveal shows it, the earliest of any there.
export const DEEP_STAR_FS = HEAD + COMMON + /* glsl */ `
flat in vec2 vPos;
flat in vec3 vCol;
flat in vec3 vShape;
uniform float uHalo;
out vec4 o;
void main() {
  vec2 c = P() - vPos;
  float I = pix(c.x, vShape.x) * pix(c.y, vShape.x);
  if (vShape.y > 0.0) I += vShape.y * exp(-dot(c, c) / (2.0 * uHalo * uHalo)) / (6.2831853 * uHalo * uHalo);
  vec3 col = vCol * I;
  float most = max(col.r, max(col.g, col.b)) * 255.0;
  if (most < 0.25) discard;
  o = vec4(col, most > 0.6 ? vShape.z : 0.0);
}`;

const n = (x: number) => (Number.isInteger(x) ? `${x}.0` : `${x}`);
const v3 = (c: readonly number[]) => `vec3(${c.map(n).join(', ')})`;
const sq = (x: number) => n(x * x);

// One point of a galaxy (FINDS in deep.ts), drawn as a point with no buffer behind it: where it is in its disc and
// its light come from its own number, so the same galaxy is made on every machine. An arm's point is thrown from a
// place on a wound arm, a disc's is anywhere round the middle, and the noise gathers the light into clumps.
const F = FINDS.noise;
export const DEEP_FIND_VS = HEAD + MIXU + CLUMP + /* glsl */ `
uniform uint uKey;
uniform int uKind;
uniform float uSeed;
uniform vec4 uArm;
uniform vec4 uThrow;
uniform vec3 uDisc;
uniform vec4 uView;
uniform vec3 uPic;
uniform float uLight;
flat out vec2 vAt;
flat out float vLight;
uint base;
float rnd(uint k) { return (float(mixu(base + k * 0x9e3779b9u) >> 8) + 0.5) / 16777216.0; }
float bell(uint k) { return sqrt(-2.0 * log(rnd(k))) * cos(6.2831853 * rnd(k + 1u)); }
float nz(float k, vec2 p) { return octaves(p, ${n(F.cell)}, ${F.octaves}, ${n(F.gain)}, uSeed + k, false); }
float fade(float r) { return 1.0 - smoothstep(0.7, 1.0, r); }
float grain(float u) { return clamp(pow(u, -0.3), 1.0, 5.0); }
void main() {
  base = mixu(uint(gl_VertexID) ^ uKey);
  float r = -uDisc.x * (log(rnd(0u)) + log(rnd(1u))), w, z;
  vec2 at;
  bool ok = r < 1.0;
  if (uKind == ${FIND.disc} || uKind == ${FIND.lane}) {
    float th = 6.2831853 * rnd(2u);
    at = r * vec2(cos(th), sin(th));
    z = bell(3u) * uDisc.z;
    w = fade(r) * (uKind == ${FIND.disc} ? (0.45 + 1.1 * nz(4.0, at)) * grain(rnd(5u)) : 0.75 + 0.5 * nz(5.0, at));
  } else {
    float th0 = uArm.y * log(r / 0.05);
    float th = 6.2831853 * floor(rnd(2u) * uArm.x) / uArm.x + uArm.w + th0 + uArm.z * (nz(3.0, r * vec2(cos(th0), sin(th0))) - 0.5);
    vec2 arm = r * (1.0 - uThrow.w) * vec2(cos(th), sin(th));
    float far = (rnd(3u) < uThrow.z ? uThrow.x : uThrow.y) * (0.5 + r), m = sqrt(-2.0 * log(rnd(4u))), a = 6.2831853 * rnd(5u);
    at = arm + far * m * vec2(cos(a), sin(a));
    at.x += 0.06 * (nz(0.0, at) - 0.5);
    at.y += 0.06 * (nz(1.0, at) - 0.5);
    z = bell(6u) * uDisc.z;
    ok = ok && r > uDisc.y;
    if (uKind == ${FIND.arms}) w = (0.16 + 1.9 * pow(nz(2.0, arm), 2.2)) * (0.6 + 0.8 * nz(5.0, at)) * grain(rnd(8u)) * fade(r);
    else if (uKind == ${FIND.spurs}) w = (0.02 + 2.6 * pow(nz(5.0, arm), 3.0)) * (0.5 + nz(2.0, at.yx)) * grain(rnd(8u)) * fade(r);
    else if (uKind == ${FIND.knots}) w = (pow(rnd(9u), 2.8) + 0.06) * (0.1 + 1.8 * pow(nz(2.0, arm), 2.4)) * fade(r);
    else {
      float rd = length(at);
      w = (0.04 + 2.4 * pow(nz(4.0, arm), 2.0)) * (0.5 + nz(5.0, at.yx)) * smoothstep(0.05, 0.13, rd) * (1.0 - smoothstep(0.45, 0.9, rd));
    }
  }
  float up = at.y * uView.x - z * uView.y;
  vAt = 0.5 * uPic.x + vec2(at.x * uView.z - up * uView.w, at.x * uView.w + up * uView.z) * uPic.y;
  vLight = w * uLight;
  gl_PointSize = uPic.z;
  gl_Position = ok ? vec4(vAt / uPic.x * 2.0 - 1.0, 0.0, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`;

// The point's light over each pixel it covers, summed into one channel of the galaxy's own picture.
export const DEEP_FIND_FS = HEAD + /* glsl */ `
flat in vec2 vAt;
flat in float vLight;
uniform vec4 uGauss;
uniform vec4 uInto;
out vec4 o;
void main() {
  vec2 d = gl_FragCoord.xy - vAt;
  float q = dot(d, d);
  o = uInto * (vLight * (uGauss.x * exp(-q * uGauss.y) + uGauss.z * exp(-q * uGauss.w)));
}`;

// How early the reveal shows a place where a soft thing (a galaxy, the cluster's glow: its light c, its own
// earliness e) lies with stars (their light s, their earliness a). A place keeps one earliness for all of its light.
// Where a star was the earlier, the place had the star's over the whole of the star's round, so the soft thing's
// light came up inside that round before the rest of it: a disc with a hard rim round the star, at the edge of what
// the pointer shows. Here the place keeps the star's earliness where half of its light or more is the star's, so
// the star itself comes up as it did. Below a half it goes toward the soft thing's own in step with the star's
// share of the light, and it is the soft thing's own where none of the light is the star's, at the rim of the
// round. Where no star is the earlier the place is left as it was: the 0.002 is more than a float picture rounds an
// earliness by, which the cluster's glow is read back from. No light is changed, and no place is shown sooner than
// it was. In the cluster the star's light is one star's own, and the other stars' is the soft thing's with the glow
// (DEEP_LAY_FS): its stars stand on each other's light, and each made the same disc of that.
const EARLY = /* glsl */ `
float starEarly(vec3 s, float a, vec3 c, float e) {
  float ls = max(s.r, max(s.g, s.b)), lc = max(c.r, max(c.g, c.b));
  return e > 0.0 && a > e + 0.002 ? mix(e, a, min(1.0, 2.0 * ls / max(ls + lc, 1e-4))) : a;
}
`;

// A thing laid over the hidden stars is summed with what their picture held under its square (uUnder, a copy, with
// its first row at the square's foot). The sum is held at the most the picture keeps in the sum's own color: added a
// channel at a time, a bright star over a bright heart would go to white. How early the place shows is the thing's
// own, or the stars' under it where the light there is theirs (EARLY).
const OVER = EARLY + /* glsl */ `
uniform sampler2D uUnder;
vec4 over(vec3 c, float early, vec2 q, float size) {
  vec4 under = texelFetch(uUnder, ivec2(q.x, size - q.y), 0);
  vec3 sum = under.rgb + c;
  return vec4(sum * min(1.0, 1.0 / max(max(sum.r, max(sum.g, sum.b)), 1e-4)), max(starEarly(under.rgb, under.a, c, early), early));
}
`;

// A galaxy laid into the hidden stars' picture from its own: the heart, what its dust leaves of each part's light,
// the four tones, and a photograph's stretch so the faint arms show beside the heart. Its fourth channel is how
// early the reveal shows it, the brightest first, written as a hidden star's is so the square it is drawn in never
// shows.
export const DEEP_FOUND_FS = HEAD + COMMON + OVER + /* glsl */ `
uniform sampler2D uAcc;
uniform sampler2D uMask;
uniform vec3 uGrid;
uniform float uS;
uniform vec4 uPlace;
uniform vec3 uTurn;
uniform vec3 uLook;
uniform vec2 uShow;
out vec4 o;
void main() {
  vec2 t = P(), q = t - uPlace.xy, d = (q - 0.5 * uPlace.z) / uPlace.w;
  vec4 acc = texelFetch(uAcc, ivec2(q), 0);
  float rb = length(vec2(d.x * uTurn.x + d.y * uTurn.y, (d.y * uTurn.x - d.x * uTurn.y) / uTurn.z)), left = exp(-acc.a);
  float heart = uLook.x * (0.9 * exp(-pow(rb / 0.05, 0.85)) + 2.2 * exp(-rb / 0.013) + 0.05 * exp(-rb / 0.16));
  vec3 img = heart * (0.5 + 0.5 * left) * ${v3(FIND_TONE.heart)} + acc.g * (0.4 + 0.6 * left) * ${v3(FIND_TONE.disc)} + acc.r * left * ${v3(FIND_TONE.arms)} + acc.b * (0.3 + 0.7 * left) * ${v3(FIND_TONE.knots)};
  float lum = max(img.r, max(img.g, img.b)), lit = asinh(lum * uLook.y) / asinh(2.0 * uLook.y);
  vec3 c = min(img * (lit / max(lum, 1e-6)), 1.5) * uLook.z * texture(uMask, (t / uS / uGrid.z + 0.5) / uGrid.xy).r;
  float most = max(c.r, max(c.g, c.b)) * 255.0;
  if (most < 0.25) discard;
  float grain = (h2(t + vec2(4171.0, 1931.0)) + h2(t + vec2(977.0, 5527.0)) - 1.0) / 255.0;
  o = over(max(c + grain * step(0.5 / 255.0, c), 0.0), most > 0.6 ? 1.0 - mix(uShow.x, uShow.y, 1.0 - pow(clamp(lit, 0.0, 1.0), 0.45)) : 0.0, q, uPlace.z);
}`;

// A soft oval of light (Smudge in deep.ts): the cluster's glow, summed into the cluster's own picture, and each far
// galaxy, added to the hidden stars' picture. This is its light at a place of the hidden stars' picture. Its grain is
// the same from one pixel to the next but one, so it reads as stars too far to be points. Its fourth channel is
// written as a galaxy's is, and is -1 where the oval is too faint to be drawn at all.
const SMUDGE = /* glsl */ `
uniform sampler2D uMask;
uniform vec3 uGrid;
uniform float uS;
uniform vec4 uAt;
uniform vec2 uLong;
uniform vec3 uTone;
uniform vec4 uFalls;
uniform vec4 uWide;
uniform float uGrain;
vec4 smudge(vec2 t) {
  vec2 d = t - uAt.xy;
  float rr = length(vec2(d.x * uAt.z + d.y * uAt.w, (d.y * uAt.z - d.x * uAt.w) / uLong.y)) / uLong.x;
  float lum = uFalls.x * exp(-pow(rr / uWide.x, uFalls.y)) + uFalls.z * exp(-pow(rr / uWide.y, uFalls.w));
  lum *= 1.0 + uGrain * (0.5 * (h2(t) + h2(t + vec2(1.0, 0.0)) + h2(t + vec2(0.0, 1.0)) + h2(t + vec2(1.0, 1.0))) - 1.0);
  vec3 c = uTone * lum * texture(uMask, (t / uS / uGrid.z + 0.5) / uGrid.xy).r;
  float most = max(c.r, max(c.g, c.b)) * 255.0;
  if (most < 0.25) return vec4(0.0, 0.0, 0.0, -1.0);
  float grain = (h2(t + vec2(4171.0, 1931.0)) + h2(t + vec2(977.0, 5527.0)) - 1.0) / 255.0;
  return vec4(max(c + grain * step(0.5 / 255.0, c), 0.0), most > 0.6 ? 1.0 - mix(uWide.z, uWide.w, 1.0 - pow(clamp(lum, 0.0, 1.0), 0.45)) : 0.0);
}
`;

// The oval drawn. uOff is where the picture it is drawn into begins in the hidden stars'. Told a square of the hidden
// stars' picture (uUnder, a copy as OVER has it, the square's corner and size in uPlace), its fourth channel is how
// early the stars under it show beside its light (EARLY): a far galaxy's first pass, which writes that channel
// alone (index.ts). Told none, a size of 0, it is the oval as it always was.
export const DEEP_SMUDGE_FS = HEAD + COMMON + SMUDGE + EARLY + /* glsl */ `
uniform sampler2D uUnder;
uniform vec3 uPlace;
uniform vec2 uOff;
out vec4 o;
void main() {
  vec2 t = P() + uOff, q = t - uPlace.xy;
  o = smudge(t);
  if (o.a < 0.0) discard;
  if (uPlace.z > 0.0) {
    vec4 under = texelFetch(uUnder, ivec2(q.x, uPlace.z - q.y), 0);
    o.a = starEarly(under.rgb, under.a, o.rgb, o.a);
  }
}`;

// The cluster laid into the hidden stars' picture from its own, where its stars and its glow were summed and no
// channel was cut short. Its stars lie on each other's light as well as on its glow, so here the star's light at a
// place is the most that any one of them gives there (uOne, index.ts), and the soft thing is all the rest: the glow
// and the crowd of the other stars (EARLY). The glow is worked out once more for its own earliness.
export const DEEP_LAY_FS = HEAD + COMMON + SMUDGE + OVER + /* glsl */ `
uniform sampler2D uAcc;
uniform sampler2D uOne;
uniform vec3 uPlace;
out vec4 o;
void main() {
  vec2 t = P(), q = t - uPlace.xy;
  ivec2 at = ivec2(q.x, uPlace.z - q.y);
  vec4 acc = texelFetch(uAcc, at, 0);
  if (max(acc.r, max(acc.g, acc.b)) * 255.0 < 0.25) discard;
  vec3 one = texelFetch(uOne, at, 0).rgb;
  o = over(acc.rgb, starEarly(one, acc.a, max(acc.rgb - one, 0.0), smudge(t).a), q, uPlace.z);
}`;

// The deep sky's warm gas (GAS in deep.ts), drawn once into its own picture in display levels, a texel for each CSS
// pixel at most. The noise is the sky's own on the CPU (clump in field.ts), so the lanes here are the lanes the
// hidden stars thin by. The fourth channel keeps how early the reveal shows the gas there.
const RAMP = [{ at: 0, tone: [0, 0, 0] }, ...gasRamp()];
const CLOUD_TURN = (GATHER.cloud.turn * Math.PI) / 180;
export const DEEP_GAS_FS = HEAD + COMMON + CLUMP + /* glsl */ `
uniform sampler2D uMask;
uniform vec3 uGrid;
uniform float uG;
uniform float uU;
uniform vec4 uWords;
uniform vec4 uBand;
uniform vec2 uAxis;
uniform vec4 uLight;
out vec4 o;
vec2 warp(vec2 q, float seed, out vec2 fine) {
  fine = (vec2(octaves(q, ${n(GAS.fine.cell)}, ${GAS.fine.octaves}, ${n(GAS.fine.gain)}, seed + 4.0, false), octaves(q, ${n(GAS.fine.cell)}, ${GAS.fine.octaves}, ${n(GAS.fine.gain)}, seed + 5.0, false)) - 0.5) * ${n(GAS.fine.far)};
  vec2 at = q + fine;
  return (vec2(octaves(at, ${n(GAS.wide.cell)}, ${GAS.wide.octaves}, ${n(GAS.wide.gain)}, seed + 2.0, false), octaves(at, ${n(GAS.wide.cell)}, ${GAS.wide.octaves}, ${n(GAS.wide.gain)}, seed + 3.0, false)) - 0.5) * ${n(GAS.wide.far)};
}
float body(vec2 at, float seed, int count) {
  return clamp((octaves(at, ${n(GAS.body.cell)}, count, ${n(GAS.body.gain)}, seed + 1.0, false) - ${n(GAS.body.floor)}) / ${n(1 - GAS.body.floor)}, 0.0, 1.0);
}
float warped(vec2 q, float seed) {
  vec2 fine;
  vec2 wide = warp(q, seed, fine);
  return body(q + fine + wide, seed, ${GAS.rim.octaves});
}
// The dark lanes at a place of a sheet, folded as the sheet is: how much of the gas's light they leave.
float lanes(vec2 q, vec2 fine, vec2 wide, float seed, float lane) {
  return smoothstep(lane, lane + ${n(GAS.lanes.over)}, octaves(q + fine + ${n(GAS.lanes.wide)} * wide, ${n(GAS.lanes.cell)}, ${GAS.lanes.octaves}, ${n(GAS.lanes.gain)}, seed, false));
}
// One sheet of gas at a place of its own frame: its light before the lanes, and how it is folded there.
float sheet(vec2 q, float seed, vec2 light, out vec2 fine, out vec2 wide) {
  wide = warp(q, seed, fine);
  float m = body(q + fine + wide, seed, ${GAS.body.octaves});
  float thread = octaves(q + ${n(GAS.threads.fine)} * fine + ${n(GAS.threads.wide)} * wide, ${n(GAS.threads.cell)}, ${GAS.threads.octaves}, ${n(GAS.threads.gain)}, seed + 6.0, true);
  thread = pow(clamp((thread - ${n(GAS.threads.span[0])}) / ${n(GAS.threads.span[1] - GAS.threads.span[0])}, 0.0, 1.0), ${n(GAS.threads.curve)});
  float thick = pow(smoothstep(${n(GAS.body.cloud[0])}, ${n(GAS.body.cloud[1])}, m), ${n(GAS.body.curve)});
  float rim = clamp((warped(q + ${n(GAS.rim.step)} * light, seed) - warped(q - ${n(GAS.rim.step)} * light, seed)) * ${n(GAS.rim.gain / (2 * GAS.rim.step))}, -1.0, 1.0);
  float lit = thick * (${n(GAS.rim.flat)} + ${n(GAS.rim.lit)} * max(rim, 0.0) - ${n(GAS.rim.shade)} * max(-rim, 0.0));
  return lit + ${n(GAS.threads.light)} * thread * smoothstep(${n(GAS.threads.body[0])}, ${n(GAS.threads.body[1])}, m) * (${n(GAS.threads.bare)} + ${n(1 - GAS.threads.bare)} * thick);
}
vec3 ramp(float v) {
  const float at[${RAMP.length}] = float[${RAMP.length}](${RAMP.map((k) => n(k.at)).join(', ')});
  const vec3 tone[${RAMP.length}] = vec3[${RAMP.length}](${RAMP.map((k) => v3(k.tone)).join(', ')});
  for (int i = 1; i < ${RAMP.length}; i++) if (v <= at[i]) return mix(tone[i - 1], tone[i], (v - at[i - 1]) / (at[i] - at[i - 1]));
  return tone[${RAMP.length - 1}];
}
void main() {
  vec2 t = P(), css = t / uG, X = css / uU, d = css - uBand.xy, off = css - uWords.xy;
  float may = texture(uMask, (css / uGrid.z + 0.5) / uGrid.xy).r;
  vec2 fr = vec2(dot(d, uAxis), dot(d, vec2(-uAxis.y, uAxis.x))) / uBand.zw;
  float a = fr.x - ${n(GATHER.band.a)}, b = fr.y - ${n(GATHER.band.b)}, top = smoothstep(0.0, ${n(GATHER.band.top)}, X.y);
  float band = exp(-0.5 * (a * a / ${sq(GATHER.band.along)} + b * b / ${sq(GATHER.band.across)})) * top;
  vec2 dc = X - vec2(${n(GATHER.cloud.x)}, ${n(GATHER.cloud.y)});
  vec2 cu = vec2(dot(dc, vec2(${n(Math.cos(CLOUD_TURN))}, ${n(Math.sin(CLOUD_TURN))})) / ${n(GATHER.cloud.rx)}, dot(dc, vec2(${n(-Math.sin(CLOUD_TURN))}, ${n(Math.cos(CLOUD_TURN))})) / ${n(GATHER.cloud.ry)});
  float low = exp(-0.5 * dot(cu, cu));
  float past = ${STARS.rows.map(([half, up, down]) => `length(max(vec2(abs(off.x) - ${n(half)} * uWords.z, max(${n(up)} * uWords.w - off.y, off.y - ${n(down)} * uWords.w)), 0.0))`).reduce((x, y) => `min(${x}, ${y})`)};
  ${CUTS.length ? `const vec2 cuts[${CUTS.length}] = vec2[${CUTS.length}](${CUTS.map(([half, at]) => `vec2(${n(half)}, ${n(at)})`).join(', ')});
  for (int i = 0; i < ${CUTS.length}; i++) past = min(past, length(vec2(max(abs(off.x) - cuts[i].x * uWords.z, 0.0), off.y - cuts[i].y * uWords.w)));` : ''}
  float bay = clamp((octaves(off / uU, ${n(STARS.wander.cell)}, ${STARS.wander.octaves}, ${n(STARS.wander.gain)}, ${n(STARS.wander.seed)}, false) + ${n(STARS.wander.fine.share)} * (octaves(off / uU, ${n(STARS.wander.fine.cell)}, 1, 1.0, ${n(STARS.wander.fine.seed)}, false) - 0.5) - ${n(STARS.wander.reach[0])}) / ${n(STARS.wander.reach[1] - STARS.wander.reach[0])}, 0.0, 1.0);
  float lean = smoothstep(${n(STARS.wander.side[0])} * uWords.z, ${n(STARS.wander.side[1])} * uWords.z, off.x) * smoothstep(${n(STARS.wander.under[0])} * uWords.w, ${n(STARS.wander.under[1])} * uWords.w, off.y);
  float near = ${n(GAS.clear[0])} + ${n(GAS.wander[0])} * (${n(STARS.wander.out)} * bay + ${n(STARS.wander.lean)} * lean);
  float open = may * smoothstep(near * uU, (near + ${n(GAS.clear[1] - GAS.clear[0])} + ${n(GAS.wander[1])} * bay) * uU, past);
  float far = exp(-0.5 * (a * a / ${sq(GATHER.band.haze[0])} + b * b / ${sq(GATHER.band.haze[1])})) * smoothstep(1.0, 1.65, length(off / uWords.zw)) * top * may;
  vec2 q = fr * uBand.zw / (uU * vec2(${n(GATHER.band.stretch)}, 1.0));
  float gas = 0.0, dark = 0.0;
  vec2 fine, wide, other, others;
  if (band * open > ${n(FAINT)}) {
    float one = sheet(q, ${n(GAS.band.seed)}, uLight.xy, fine, wide), two = sheet(q, ${n(GAS.band.second)}, uLight.xy, other, others);
    float rich = ${n(GAS.band.patch.least)} + ${n(GAS.band.patch.more)} * octaves(X, ${n(GAS.band.patch.cell)}, ${GAS.band.patch.octaves}, ${n(GAS.band.patch.gain)}, ${n(GAS.band.patch.seed)}, false);
    dark = lanes(q, fine, wide, ${n(GAS.band.lanes)}, ${n(GAS.band.lane)});
    gas += (one + ${n(GAS.band.share)} * two) * (1.0 - ${n(GAS.lanes.dark)} * dark) * band * rich / ${n(GAS.band.full)};
  } else if (far > ${n(FAINT)}) {
    wide = warp(q, ${n(GAS.band.seed)}, fine);
    dark = lanes(q, fine, wide, ${n(GAS.band.lanes)}, ${n(GAS.band.lane)});
  }
  float core = pow(low, ${n(GAS.low.tight)});
  if (core * open > ${n(FAINT)}) {
    float one = sheet(X, ${n(GAS.low.seed)}, uLight.zw, fine, wide);
    gas += one * (1.0 - ${n(GAS.lanes.dark)} * lanes(X, fine, wide, ${n(GAS.low.lanes)}, ${n(GAS.low.lane)})) * core / ${n(GAS.low.full)};
  }
  gas = clamp(gas * open, 0.0, 1.0);
  float haze = far > ${n(FAINT)} ? far * (${n(GAS.haze.least)} + ${n(GAS.haze.more)} * octaves(X, ${n(GAS.haze.cell)}, ${GAS.haze.octaves}, ${n(GAS.haze.gain)}, ${n(GAS.haze.seed)}, false)) * (1.0 - ${n(GAS.haze.lanes)} * dark) : 0.0;
  vec3 c = ramp(pow(gas, ${n(GAS.curve)})) + haze * (1.0 + ${n(GAS.haze.grain)} * (2.0 * h2(t) - 1.0)) * ${v3(GAS_HAZE)};
  float early = sqrt(clamp(gas + ${n(GAS.haze.show)} * haze, 0.0, 1.0));
  vec2 grain = (vec2(h2(t + vec2(4171.0, 1931.0)) + h2(t + vec2(977.0, 5527.0)), h2(t + vec2(2749.0, 311.0)) + h2(t + vec2(6007.0, 8269.0))) - 1.0) / 255.0;
  o = vec4(max(c + grain.x * step(0.5 / 255.0, c), 0.0), clamp(early + grain.y * step(0.5 / 255.0, early), 0.0, 1.0));
}`;

// The reveal at a place, in device pixels: the most that any one of the pointer's pools gives it.
const POOLS = DEEP.pools + 1;
const REVEAL = /* glsl */ `
uniform vec3 uPool[${POOLS}];
uniform int uPools;
uniform float uReach;
float reveal(vec2 p) {
  float rho = 0.0;
  for (int i = 0; i < ${POOLS}; i++) {
    if (i >= uPools) break;
    vec2 v = p - uPool[i].xy;
    rho = max(rho, uPool[i].z * exp(-dot(v, v) / (uReach * uReach)));
  }
  return rho;
}
`;

// The deep sky shown over today's where the pointer and its pools reach. The reveal at a pixel is the most that any
// one pool gives it, and a thing shows once the reveal passes its own threshold. What is added keeps its color: it
// is held at uCap, and never under what today's sky has there. The gas is dithered as it is added, so it does not
// band on an eight bit screen. What is written is how far each channel goes from today's sky to uCap, and the blend
// takes that share from what is drawn there, so a bright star of today's is not carried past uCap either.
export const DEEP_FS = HEAD + COMMON + REVEAL + /* glsl */ `
uniform sampler2D uSky;
uniform sampler2D uDeep;
uniform sampler2D uGas;
uniform vec2 uGasInv;
uniform int uDrop;
uniform float uSoft;
uniform vec2 uCap;
uniform int uAdd;
out vec4 o;
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  vec4 base = texelFetch(uSky, at, 0), d = texelFetch(uDeep, at - ivec2(0, uDrop), 0);
  vec2 p = P();
  vec4 g = texture(uGas, vec2(p.x * uGasInv.x, 1.0 - p.y * uGasInv.y));
  float rho = reveal(p);
  float th = 1.0 - d.a, thg = ${n(GAS.show.first)} - ${n(GAS.show.less)} * g.a;
  vec3 gas = g.rgb * smoothstep(thg, thg + ${n(GAS.show.soft)}, rho);
  float grain = (h2(gl_FragCoord.xy) + h2(gl_FragCoord.xy + vec2(4171.0, 1931.0)) - 1.0) / 255.0;
  vec3 f = base.rgb + gas + grain * step(0.25 / 255.0, max(gas.r, max(gas.g, gas.b))) + d.rgb * smoothstep(th, th + uSoft, rho);
  float k = min(1.0, max(max(base.r, max(base.g, base.b)), uCap.x) / max(max(f.r, max(f.g, f.b)), 1e-3));
  k *= min(1.0, max(min(base.r, min(base.g, base.b)), uCap.y) / max(min(f.r, min(f.g, f.b)) * k, 1e-3));
  vec3 c = max(f * k, base.rgb), room = vec3(uCap.x, uCap.x, uCap.y) - base.rgb;
  float top = max(c.r, max(c.g, c.b));
  o = vec4(clamp((c - base.rgb) / max(room, vec3(1e-4)), 0.0, 1.0) * step(vec3(1e-4), room), uAdd == 1 ? 1.0 : clamp((top - base.a) / max(1.0 - base.a, 1e-4), 0.0, 1.0));
}`;

// The bright few: a small hot core, a soft halo and four thin rays that taper to nothing, as a lens shows a
// bright star. They are drawn every time the sky is, so they can twinkle.
const sparkVs = (more: [string, string] = ['', '']) => HEAD + /* glsl */ `
layout(location = 0) in vec2 aCorner;
layout(location = 1) in vec2 aPos;
layout(location = 2) in vec3 aCol;
layout(location = 3) in vec4 aB;
layout(location = 4) in vec2 aPh;
uniform vec2 uSize;
uniform float uT;
uniform float uAmp;
flat out vec2 vPos;
flat out vec3 vCol;
flat out float vE;
flat out float vL;${more[0]}
void main() {
  float tw = 1.0 + uAmp * (0.6 * sin(6.2831853 * aB.z * uT + aPh.x) + 0.4 * sin(6.2831853 * aB.w * uT + aPh.y));
  vE = aB.x * tw; vL = aB.y * (0.96 + 0.04 * tw); vPos = aPos; vCol = aCol;${more[1]}
  vec2 p = aPos + aCorner * (vL + 3.0);
  gl_Position = vec4(p.x / uSize.x * 2.0 - 1.0, 1.0 - p.y / uSize.y * 2.0, 0.0, 1.0);
}`;
export const SPARK_VS = sparkVs();

const sparkFs = (more: [string, string] = ['', '']) => HEAD + COMMON + TONE + /* glsl */ `
flat in vec2 vPos;
flat in vec3 vCol;
flat in float vE;
flat in float vL;
uniform float uS;
uniform vec3 uRayC;
uniform vec2 uTilt;
out vec4 o;${more[0]}
// One spike, as a lens's vanes spread a star's light: brightest where it leaves the core, falling as the square of
// the distance and widening as it fades, with the light's longer colors reaching further.
float ray(float along, float across, float L) {
  float k = clamp(along / L, 0.0, 1.0);
  float w = max(0.36, 0.28 * uS * (1.0 + 1.6 * k));
  float fall = 1.0 / (1.0 + pow(along / (0.045 * L), 2.0)) + 0.06 * pow(1.0 - k, 2.0);
  return pix(across, w) * w / max(0.36, 0.28 * uS) * fall * smoothstep(1.0, 0.7, k) * 9.0 / L;
}
void main() {
  vec2 d = P() - vPos;
  vec2 c = vec2(dot(d, uTilt), dot(d, vec2(-uTilt.y, uTilt.x)));
  float q = dot(d, d), L = vL;
  float sc = 0.75 * uS, sg = 2.6 * uS, r0 = 5.0 * uS;
  float core = pix(d.x, sc) * pix(d.y, sc);
  float glow = exp(-q / (2.0 * sg * sg)) / (6.2831853 * sg * sg);
  float halo = pow(1.0 + q / (r0 * r0), -1.8) / (3.14159265 * r0 * r0 * 1.25) * pow(clamp(1.0 - q / (L * L), 0.0, 1.0), 2.0);
  float ax = abs(c.x), ay = abs(c.y);
  float rx = ray(ax, c.y, L), ry = ray(ay, c.x, L);
  float along = max(ax, ay) / L;
  float bead = 0.5 + 0.5 * cos(along * 38.0);
  vec3 rc = mix(vCol, uRayC, clamp(along * along * 1.3, 0.0, 0.6) * (0.6 + 0.4 * bead));
  vec3 lin = vE * (vCol * (0.62 * core + 0.24 * glow + 0.16 * halo) + rc * 0.07 * (rx + ry));
  vec3 col = srgb(tone(lin));${more[1]}
  o = vec4(col, max(col.r, max(col.g, col.b)));
}`;
export const SPARK_FS = sparkFs();

// With the deep sky each of the bright few is given more of its own light where the pointer's reveal reaches it
// (BRIGHT in deep.ts), in display levels, so the whole flare grows and keeps its color. What it becomes is held at
// uCap with what is under it, and is never under what today's sky has there. With no reveal it is today's star.
export const DEEP_SPARK_VS = sparkVs([/* glsl */ `
layout(location = 5) in float aOpen;${REVEAL}flat out float vMore;`, /* glsl */ `
  vMore = ${n(BRIGHT.more)} * aOpen * smoothstep(${n(BRIGHT.from)}, ${n(BRIGHT.to)}, reveal(aPos));`]);
export const DEEP_SPARK_FS = sparkFs([/* glsl */ `
flat in float vMore;
uniform sampler2D uSky;
uniform vec2 uCap;`, /* glsl */ `
  if (vMore > 0.0) {
    float a = max(col.r, max(col.g, col.b)), b = min(1.0, a * (1.0 + vMore));
    vec3 under = texelFetch(uSky, ivec2(gl_FragCoord.xy), 0).rgb;
    vec3 was = col + (1.0 - a) * under, f = col * (1.0 + vMore) + (1.0 - b) * under;
    float k = min(1.0, max(max(was.r, max(was.g, was.b)), uCap.x) / max(max(f.r, max(f.g, f.b)), 1e-3));
    k *= min(1.0, max(min(was.r, min(was.g, was.b)), uCap.y) / max(min(f.r, min(f.g, f.b)) * k, 1e-3));
    o = vec4(max(f * k, was) - (1.0 - b) * under, b);
    return;
  }`]);

// The sky's two sides die away, where the page asks it (SkyPlan.sides): the last thing a frame draws, two rects at
// the canvas's sides that hold only a share, and what is there is multiplied by it (index.ts). Nought at the
// canvas's outermost pixel and whole uFade.y pixels in, in a straight line; uFade.x is how wide the canvas is.
export const FADE_FS = HEAD + /* glsl */ `
uniform vec2 uFade;
out vec4 o;
void main() {
  float x = floor(gl_FragCoord.x);
  o = vec4(0.0, 0.0, 0.0, clamp(min(x, uFade.x - 1.0 - x) / uFade.y, 0.0, 1.0));
}`;

// A meteor: a short fine streak with a bright head, the trail cooling behind it.
export const METEOR_FS = HEAD + COMMON + TONE + /* glsl */ `
uniform vec2 uA;
uniform vec2 uB;
uniform float uLight;
uniform float uSpark;
uniform float uS;
uniform vec3 uHeadC;
uniform vec3 uTrailC;
uniform vec3 uTailC;
out vec4 o;
void main() {
  vec2 ab = uB - uA;
  float len = max(length(ab), 1.0);
  vec2 dir = ab / len, nrm = vec2(-dir.y, dir.x), c = P() - uA;
  float along = dot(c, dir), across = dot(c, nrm), back = len - along;
  float inside = smoothstep(-1.5, 1.5, along) * smoothstep(-1.5, 1.5, back);
  float lam = uLight * exp(-back / (0.45 * len + 1.0)) * inside;
  float g = 2.4 * uS;
  float I = lam * (0.82 * pix(across, max(0.45, 0.42 * uS)) + 0.18 * exp(-across * across / (2.0 * g * g)) / (2.5066 * g));
  vec2 h = P() - uB;
  float head = uSpark * pix(h.x, 0.6 * uS) * pix(h.y, 0.6 * uS) * 5.0 * uS;
  vec3 tint = mix(uTailC, uTrailC, exp(-back / (0.55 * len)));
  tint = mix(tint, uHeadC, exp(-back / (0.08 * len)));
  vec3 lin = (tint * I + uHeadC * head) * 1.1;
  vec3 col = srgb(tone(lin));
  o = vec4(col, max(col.r, max(col.g, col.b)));
}`;
