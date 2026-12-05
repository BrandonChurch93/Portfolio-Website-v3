import * as THREE from 'three';
import { hex } from '../../../../config/palette';
import { shade } from '../../../../world/surface';

// The mat's hide, worked out per pixel from the desk's millimetres: a pebbled grain, a soft mottle, the wear of
// wrists and the mouse, a mug's ring and a few scuffs, a binding folded over the edge with a saddle stitched seam in
// copper thread run through it, and the painted edge. No mark: he ruled that nothing on the desk carries one. Every fine thing is filtered over the pixel it
// falls in, so a stitch that is too small to see is a steady line of its own average, and nothing twinkles.

export interface MatShape { w: number; d: number; x: number; z: number; h: number; r: number }
// Where the seam runs in from the edge, how long a stitch is, the thread's width, and how wide the binding is.
export const SEAM = { inset: 6.5, pitch: 4, thread: 1.15, bind: 11 } as const;

const f = (v: number) => v.toFixed(3);
const lin = (h: number) => { const c = new THREE.Color(h); return `vec3(${f(c.r)}, ${f(c.g)}, ${f(c.b)})`; };

export function hide(m: MatShape): THREE.MeshPhysicalMaterial {
  const mat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.62, sheen: 0.05, sheenRoughness: 0.7, sheenColor: new THREE.Color(0x2b2b2b), specularIntensity: 0.3 });
  mat.name = 'mat-hide';
  const hw = m.w / 2, hd = m.d / 2;
  // The seam is the outline inset, its corners concentric with the mat's.
  const a = hw - m.r, b = hd - m.r, rr = m.r - SEAM.inset;
  const L = 4 * a + 4 * b + 2 * Math.PI * rr, n = Math.round(L / SEAM.pitch), pitch = L / n;
  shade(mat, 'mat-hide', {
    head: /* glsl */ `
float hEdge, hRough, hThread, hBind;
vec2 hGs;
vec3 hBump;
// Where a point is against a rounded outline inset by k: how far inside it (negative outside), how far round it
// from the back left, and which way is out, in the mat's x and z.
float seamAt(vec2 q, float k, out float s, out vec2 outw){
  const float A = ${f(a)}, B = ${f(b)};
  float R = ${f(m.r)} - k, qa = 1.5707963 * R, inside;
  vec2 d = q - clamp(q, vec2(-A, -B), vec2(A, B));
  if (abs(q.x) <= A && abs(q.y) <= B) {
    vec2 e = vec2(A, B) - abs(q);
    outw = e.x < e.y ? vec2(sign(q.x), 0.0) : vec2(0.0, sign(q.y));
    inside = R + min(e.x, e.y);
  } else { float dl = length(d); outw = d / dl; inside = R - dl; }
  if (abs(q.x) <= A) s = q.y < 0.0 ? q.x + A : 2.0 * A + 2.0 * qa + 2.0 * B + (A - q.x);
  else if (abs(q.y) <= B) s = q.x > 0.0 ? 2.0 * A + qa + (q.y + B) : 4.0 * A + 3.0 * qa + 2.0 * B + (B - q.y);
  else {
    float ang = atan(d.y, d.x);
    if (q.x > 0.0 && q.y < 0.0) s = 2.0 * A + R * (ang + 1.5707963);
    else if (q.x > 0.0) s = 2.0 * A + qa + 2.0 * B + R * ang;
    else if (q.y > 0.0) s = 4.0 * A + 2.0 * qa + 2.0 * B + R * (ang - 1.5707963);
    else { if (ang > 0.0) ang -= 6.2831853; s = 4.0 * A + 3.0 * qa + 4.0 * B + R * (ang + 3.1415927); }
  }
  return inside;
}
// How much of a pixel w wide, centred at v, falls inside a band from lo to hi.
float boxIn(float v, float w, float lo, float hi){ return clamp((min(v + 0.5 * w, hi) - max(v - 0.5 * w, lo)) / w, 0.0, 1.0); }
// The same for a train of pulses, each duty long in every period of 1.
float trainIn(float v, float w, float duty){
  float a = v - 0.5 * w, b = v + 0.5 * w;
  return ((floor(b) * duty + min(fract(b), duty)) - (floor(a) * duty + min(fract(a), duty))) / w;
}
// The cells of the hide's grain: how far a point is from the nearest cell's middle and from the next, each cell
// thrown a little off its square.
vec2 hCells(vec2 x){
  vec2 i = floor(x), f = fract(x);
  float d1 = 8.0, d2 = 8.0;
  for (int j = -1; j <= 1; j++) for (int k = -1; k <= 1; k++) {
    vec2 o = vec2(float(k), float(j));
    vec2 h = vec2(wHash(vec3(i + o, 1.7)), wHash(vec3(i + o, 5.3)));
    float d = length(o + 0.08 + 0.84 * h - f);
    if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d;
  }
  return vec2(d1, d2);
}
// How high the grain stands at a point: each cell a low dome, the creases between them. Larger cells in some places,
// smaller in others, each faded out before it is finer than the pixel.
float hGrain(vec2 q, float px){
  float big = smoothstep(0.0, 0.42, dot(hCells(q * 0.36), vec2(-1.0, 1.0))) * (1.0 - smoothstep(0.24, 0.42, px * 0.36));
  float small = smoothstep(0.0, 0.42, dot(hCells(q * 0.82 + 17.0), vec2(-1.0, 1.0))) * (1.0 - smoothstep(0.24, 0.42, px * 0.82));
  float m = smoothstep(0.35, 0.65, wNoise(vec3(q * 0.012, 3.0)));
  return mix(big, small, m);
}
`,
    color: /* glsl */ `
  {
    vec2 q = vObj.xz - vec2(${f(m.x)}, ${f(m.z)});
    vec3 nO = normalize(vObjN);
    float px = max(fwidth(vObj.x), fwidth(vObj.z));
    hEdge = 1.0 - smoothstep(0.55, 0.9, nO.y);
    float top = 1.0 - hEdge;
    // The hide: a deep warm brown, mottled softly, the pebble of the grain only up close.
    float mott = wFbm(vec3(q * 0.012, 3.0));
    // The grain, and its slope, worked out once here for the colour and the normal both.
    float g0 = hGrain(q, px), ge = 0.12;
    vec2 gslope = vec2(hGrain(q + vec2(ge, 0.0), px) - g0, hGrain(q + vec2(0.0, ge), px) - g0) / ge;
    float fine = g0;
    float near = 1.0 - smoothstep(0.24, 0.42, px * 0.36);
    vec3 col = mix(vec3(0.0054), vec3(0.0088), mott);
    col *= 1.0 - 0.35 * (1.0 - fine) * near;
    // Wrists in front of the keys, and the mouse, have rubbed it darker and smoother.
    float wrist = exp(-pow((q.x + 110.0) / 230.0, 2.0) - pow((q.y - 200.0) / 70.0, 2.0));
    float mouse = exp(-pow((q.x - 176.0) / 120.0, 2.0) - pow((q.y - 66.0) / 110.0, 2.0));
    float worn = 0.7 * wrist + 0.5 * mouse;
    // A ring where a mug stood once, and a few scuffs where the mouse has been pushed off its run.
    float ring = exp(-pow((length(q - vec2(330.0, -118.0)) - 41.0) / 1.6, 2.0)) * 0.8 + exp(-pow((length(q - vec2(338.0, -112.0)) - 41.5) / 3.5, 2.0)) * 0.25;
    float scuff = 0.0;
    for (int i = 0; i < 5; i++) {
      float fi = float(i);
      vec2 c = vec2(240.0 + 26.0 * fi, 20.0 + 31.0 * sin(fi * 2.3));
      vec2 dq = q - c; float ang = 0.4 + 0.5 * sin(fi * 1.7);
      vec2 r = vec2(cos(ang) * dq.x + sin(ang) * dq.y, -sin(ang) * dq.x + cos(ang) * dq.y);
      scuff += exp(-pow(r.y / 0.5, 2.0) - pow(r.x / (8.0 + 6.0 * fract(fi * 0.37)), 2.0));
    }
    float seenUse = 1.0 - smoothstep(0.5, 1.4, px);
    col *= (1.0 - 0.2 * worn) * (1.0 - 0.05 * ring) * (1.0 + 0.35 * scuff * seenUse);
    // The mottle is in how the hide takes the light, wide enough to be seen from where the desk is looked at: what
    // shows from there is its sheen, and one even sheen made the largest thing on the top a flat sheet.
    hRough = 0.62 - 0.22 * worn - 0.06 * ring + 0.2 * scuff * seenUse + 0.22 * (mott - 0.5) + 0.12 * (0.5 - fine) * near;
    // Where it has worn, the grain is pressed flat.
    hGs = gslope * 0.9 * (1.0 - 0.75 * clamp(worn, 0.0, 1.0));
    hBump = vec3(0.0);
    hThread = 0.0;
    hBind = 0.0;
    // The seam.
    float s; vec2 outw;
    float inside = seamAt(q, ${f(SEAM.inset)}, s, outw);
    vec2 along = vec2(-outw.y, outw.x);
    float sw = max(fwidth(s), 1e-4), vw = max(fwidth(inside), 1e-4);
    // Saddle stitches lean: each is set at a slant across the seam.
    float u = s / ${f(pitch)} + inside * 0.35 / ${f(pitch)};
    float duty = 0.74;
    float lane = boxIn(inside, vw, -${f(SEAM.thread / 2)}, ${f(SEAM.thread / 2)});
    float uw = sw / ${f(pitch)};
    float along1 = trainIn(u, uw, duty);
    float seen = 1.0 - smoothstep(0.25, 0.55, uw);
    float stitch = lane * mix(duty, along1, seen) * top;
    // Each stitch is a little round thread: raised in the middle of its run and across it.
    float k = fract(u) / duty, cross0 = inside / ${f(SEAM.thread / 2)};
    float hump = step(k, 1.0) * sqrt(max(0.0, 1.0 - cross0 * cross0)) * sin(3.1415927 * clamp(k, 0.0, 1.0));
    hThread = stitch;
    vec3 thread = ${lin(hex('copper'))} * 0.42 * (0.55 + 0.6 * hump * seen + 0.25 * (1.0 - seen));
    // The holes between stitches and the channel the seam is pressed into.
    float chan = boxIn(inside, vw, -1.6, 1.6) * top;
    col *= 1.0 - 0.28 * chan * (1.0 - stitch);
    // The binding: a strip of smoother hide folded over the edge, the seam run through it. Its inner edge is a
    // small step down onto the field.
    float binding = (1.0 - smoothstep(-0.4, 0.4, inside + ${f(SEAM.inset)} - ${f(SEAM.bind)})) * top;
    float lip = boxIn(inside + ${f(SEAM.inset)} - ${f(SEAM.bind)}, vw, -0.5, 0.5) * top;
    col *= mix(1.0, 0.82, binding) * (1.0 - 0.45 * lip);
    hRough = mix(hRough, 0.36, binding);
    hBind = binding;
    col = mix(col, thread, stitch);
    // The thread's roundness and the channel's walls, up close.
    float lean = (1.0 - smoothstep(0.12, 0.3, vw)) * top;
    float dh = -cross0 * hump * 0.9 * stitch;
    vec2 g = outw * (dh + 0.5 * (smoothstep(1.0, 1.6, abs(inside)) - smoothstep(1.6, 2.2, abs(inside))) * sign(inside) * (1.0 - stitch) - 0.9 * lip) * lean;
    hBump += vec3(g.x, 0.0, g.y);
    hRough = mix(hRough, 0.42, stitch);
    // The painted edge: smooth, darker, a little glossy.
    col = mix(col, vec3(0.0042), hEdge);
    hRough = mix(hRough, 0.3, hEdge);
    diffuseColor.rgb = col;
  }`,
    rough: 'roughnessFactor = clamp(hRough, 0.2, 0.95);',
    normal: /* glsl */ `
  {
    vec3 vAxZ = normalize(cross(vAxX, vAxY));
    vec3 b = vAxX * hBump.x + vAxZ * hBump.z;
    vec2 q = vObj.xz;
    float keep = (1.0 - hEdge) * (1.0 - hThread) * (1.0 - 0.7 * hBind);
    vec2 gq = hGs;
    // A hide never lies dead flat: a slow swell, seen only in what it reflects.
    float w0 = wFbm(vec3(q * 0.07, 2.0));
    gq += vec2(wFbm(vec3((q + vec2(3.0, 0.0)) * 0.07, 2.0)) - w0, wFbm(vec3((q + vec2(0.0, 3.0)) * 0.07, 2.0)) - w0) / 3.0 * 0.35;
    b -= (vAxX * gq.x + vAxZ * gq.y) * keep;
    normal = normalize(normal - b);
  }`,
  });
  return mat;
}

// The hairline of shadow the mat lays on the timber round its edge: a band from just under the edge out to a few
// millimetres, darkest where it meets the mat.
export function hairline(): THREE.ShaderMaterial {
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    vertexShader: 'varying float vT; void main(){ vT = uv.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'varying float vT; void main(){ float a = pow(1.0 - clamp(vT, 0.0, 1.0), 2.2) * 0.7; gl_FragColor = vec4(0.0, 0.0, 0.0, a); }',
  });
  m.name = 'mat-hairline';
  return m;
}
