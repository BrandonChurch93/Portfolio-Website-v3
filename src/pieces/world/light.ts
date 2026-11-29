import * as THREE from 'three';
import { hex, type PaletteName } from '../../config/palette';
import { CORE, LIGHT, SCALE, isNewLook } from './layout';

// The world's light, which every part shares so that the world is lit as one thing.
//
// The moon is a light of the stage's own, with a shadow map drawn once. The core never moves either, and what
// reaches each vertex from it (the share of it that is seen), with the light that has bounced and how shut in the
// place is, is worked out ahead by scripts/world/lib/bake.mjs and stored with the mesh as two attributes:
//   light:  the share of the core seen, the share of the moon seen, how open the place is, and one number the
//           part may use for itself
//   bounce: the irradiance that reaches the place after bouncing, as the square root of its share of LIGHT.bounce
// lit() joins that to a standard or physical material: the core's light with its own falloff and soft edge, by
// the stored share, the stored bounce, and the stored openness on what the night gives. So a part's own detail (a
// normal worked out per pixel, its roughness, its metal) is lit by the same lights as everything else, and the
// formulas here are the ones the baker lit the bounce by.

export const color = (name: PaletteName, power = 1): THREE.Color => new THREE.Color(hex(name)).multiplyScalar(power);
// The world's metals, so that every gold in it is one gold, at the palette's hue and never yellow, and every
// bronze one bronze. Each is the color of a polished face of it.
// Gold is the palette's hot light eased toward its pale: lighter and less saturated than copper, which is what
// lets it read as gold and not as copper. By the rule ("Gold is at the palette's hue, never yellow") that is where
// it stops, and there every reviewer read it as copper or peach. Under his standing permission of Nov 15 the
// world's gold is turned GOLD.turn degrees toward true gold, well short of yellow. ?gold=spec puts it back at the
// palette's hue, so he can choose.
// In the new look whole (isNewLook in ./layout.ts) the city's gold, the towers' and the spire's, is richer: beside
// picture 10's it read a little grey (the list's 16, built by the plan of Nov 28 on his word of that day on the list
// as a whole; the amount was set by measure against picture 10, not by him). `deeper.rich` is how many times as far
// from grey it is there, as the screen shows it, its hue and its brightest channel left alone (`richer` below).
// METAL.gold itself is as it was, and so are the pyramid's gold and the watch's, which read it.
export const GOLD = { ease: 0.45, turn: 6, deeper: { rich: 1.2 } } as const;
const spec = typeof location !== 'undefined' && new URLSearchParams(location.search).get('gold') === 'spec';
const gold = color('hot').lerp(color('pale'), GOLD.ease);
if (!spec) gold.offsetHSL(GOLD.turn / 360, 0, 0);
export const METAL = { gold, bronze: color('bronze'), copper: color('copper') } as const;
// For a gold's shader. In the new look whole, which is read from the page's address as ?gold=spec is above, `pars()`
// is a function, goldRicher, that gives a color GOLD.deeper.rich times as far from its own brightest channel in each
// of the others; `of(c)` passes the color `c` through it and `key()` names the shader apart. In every other look
// `pars()` and `key()` are empty and `of(c)` is `c` itself, so there a gold's shader is letter for letter what it
// was. goldRicher works in the screen's encoding (a power of 2.2), so the saturation is lifted as the screen shows it
// while the hue and the brightest channel stay, and it stops at a whole saturation, where more would turn the hue.
const deeper = (): boolean => typeof location !== 'undefined' && isNewLook(new URLSearchParams(location.search));
export const richer = {
  pars: (): string => (deeper() ? /* glsl */ `
vec3 goldRicher( vec3 c ) {
	float top = max( c.r, max( c.g, c.b ) );
	if ( top <= 1e-6 ) return c;
	vec3 s = pow( max( c, vec3( 0.0 ) ) / top, vec3( 1.0 / 2.2 ) );
	float k = min( ${GOLD.deeper.rich.toFixed(5)}, 1.0 / max( 1.0 - min( s.r, min( s.g, s.b ) ), 1e-4 ) );
	return top * pow( max( 1.0 - k * ( 1.0 - s ), vec3( 0.0 ) ), vec3( 2.2 ) );
}
` : ''),
  of: (c: string): string => (deeper() ? `goldRicher( ${c} )` : c),
  key: (): string => (deeper() ? '-deeper' : ''),
};
// The planet's stone under white light (LIGHT.stone): what the torn rock and everything that broke away are made of.
export const stone = (): THREE.Color => color(LIGHT.stone.of[0]).lerp(color(LIGHT.stone.of[1]), LIGHT.stone.ease).multiplyScalar(LIGHT.stone.power);

// While the light is being set: ?corepower=, ?corefall=, ?fill= and ?filltint=1,0.6,0.4 try another of each without
// a change of code.
const asked = new URLSearchParams(typeof location !== 'undefined' ? location.search : '');
const tried = (name: string, usual: number): number => (asked.has(name) && Number.isFinite(Number(asked.get(name))) ? Number(asked.get(name)) : usual);
const POWER = tried('corepower', LIGHT.core.power), FILL = tried('fill', LIGHT.fill);
const TINT = asked.has('filltint') ? String(asked.get('filltint')).split(',').map(Number) : LIGHT.warm;
const KNEE = tried('bounceknee', LIGHT.bounced[2]);
const PALE = tried('corepale', LIGHT.core.pale[0]);

const luma = (c: THREE.Color): number => 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
// The palette's pale at the brightness of the color given.
function paled(of: THREE.Color): THREE.Color {
  const pale = color('pale');
  return pale.multiplyScalar(luma(of) / luma(pale));
}

// The cursor's glint on polished metal: how far in front of the world the light stands, in scene units, how far it
// moves for the cursor crossing the host, as a share of the host's height, and its strength. A part reads it here
// (the stage, which sets it, also hands it on under the same name).
export const GLINT = { back: 2.2, range: 1.3, power: 1.4 };

// How much of the stage's white balance the world keeps. The balance was made for things seen in a warm room, to
// let a grey thing read grey. Here it took the warmth out of every dark: sand in shadow, rock out of the core's
// light and the shade of the trees all came out grey, where the picture's darks are a deep warm brown. A part whose
// own shader undoes the balance divides by this share of it.
export const WARM = 0.25;

// As far as the stream is ever taken to have run: past the lowest of what broke away.
export const STREAM_LONG = 4000;

const shared = {
  uCoreAt: { value: new THREE.Vector3(...CORE.at).multiplyScalar(SCALE) },
  uCoreR: { value: CORE.r * SCALE },
  uCoreColor: { value: color(LIGHT.core.color, POWER) },
  uCorePale: { value: paled(color(LIGHT.core.color, POWER)) },
  uCoreLevel: { value: 1 },
  uCoreFall: { value: tried('corefall', LIGHT.core.fall) },
  uBounceMost: { value: LIGHT.bounce * POWER / LIGHT.core.power },
  // The cursor's glint: where it stands, in the camera's own space, and its color and strength.
  uGlintAt: { value: new THREE.Vector3(0, 0, 1) },
  uGlint: { value: color('pale', 0) },
  // A light in the page's sky (a meteor, src/hero/sky): where it stands, in the camera's own space, and its color and
  // strength. There is none until the sky says so, and then polished metal glints by it as it does by the cursor's.
  uSkyAt: { value: new THREE.Vector3(0, 1, -1) },
  uSky: { value: color('pale', 0) },
  // The page's stream as a light on what is near it: how much of it is there, 0 to 1, and how far under the core's
  // foot its leading end has run, in units. Until a page says otherwise it is all there: the lab's plain line.
  uStream: { value: new THREE.Vector2(1, STREAM_LONG) },
  // Where the cursor is in the world's host, as shares of its width and height from its top left. A part that
  // places a highlight of its own by the cursor reads it here, and not back out of the glint's light.
  uPointer: { value: new THREE.Vector2(0.6, 0.3) },
};
// What the stage sets each frame: how bright the core burns, and where the cursor's glint is.
export const world = {
  setCore(level: number): void { shared.uCoreLevel.value = level; },
  setGlint(at: THREE.Vector3, power: number): void { shared.uGlintAt.value.copy(at); shared.uGlint.value.copy(color('pale', power)); },
  setSky(at: THREE.Vector3, power: number): void { shared.uSkyAt.value.copy(at); shared.uSky.value.copy(color('pale', power)); },
  setStream(on: number, long: number): void { shared.uStream.value.set(on, long); },
  setPointer(x: number, y: number): void { shared.uPointer.value.set(x, y); },
  uniforms: shared,
};

export interface Lit {
  // A name for the shader this makes, which must differ wherever a part's own changes to the shader differ.
  key: string;
  // The geometry carries stored light (the attributes `light` and `bounce`). Without it the core is taken as seen
  // in full and nothing has bounced: for something that moves, or a stand in.
  baked?: boolean;
  // The core lights it. Off for what stands on top of the world, which the core never reaches.
  core?: boolean;
  // The cursor's light glints on it: polished metal only.
  glint?: boolean;
}

const VERT_PARS = `
#ifdef WORLD_BAKED
	attribute vec4 aLight;
	attribute vec4 aBounce;
	varying vec4 wLight;
	varying vec3 wBounce;
	uniform float uBounceMost;
#endif`;
const VERT = `
#ifdef WORLD_BAKED
	wLight = aLight;
	wBounce = aBounce.rgb * aBounce.rgb * uBounceMost;
	// Light that has bounced off red brown stone under an orange core comes back twice as orange, and every dark it
	// lit was rust. Picture 9's darks are a nearly neutral brown: the bounce keeps part of its color and is lifted,
	// so a face turned from the core is a deep brown and not black.
	float wLum = dot( wBounce, vec3( 0.2126, 0.7152, 0.0722 ) );
	wBounce = mix( vec3( wLum ), wBounce, ${LIGHT.bounced[0].toFixed(3)} ) * ${LIGHT.bounced[1].toFixed(3)};
	// Lifted evenly, the weakest bounce lay on the masses far from the core as a brown veil, where picture 9's are
	// near black. Under the knee it falls away fast, and over it it is left as it was. Only for what the core
	// lights: what stands on top is in the night's light, and its shade is not the hollow's.
	#ifdef WORLD_CORE
		wBounce *= wLum * wLum / ( wLum * wLum + ${(KNEE * KNEE).toFixed(5)} + 1e-6 );
	#endif
#endif`;
const FRAG_PARS = `
uniform vec3 uCoreAt;
uniform float uCoreR;
uniform vec3 uCoreColor;
uniform vec3 uCorePale;
uniform float uCoreLevel;
uniform float uCoreFall;
uniform vec3 uGlintAt;
uniform vec3 uGlint;
#ifdef WORLD_GLINT
	uniform vec3 uSkyAt;
	uniform vec3 uSky;
#endif
#ifdef WORLD_BAKED
	varying vec4 wLight;
	varying vec3 wBounce;
#endif
// The light of a ball on a face: its cosine, eased to nothing as the ball sets behind the face.
float worldIllum( float c, float s ) {
	return c >= s ? c : ( c <= - s ? 0.0 : ( c + s ) * ( c + s ) / max( 4.0 * s, 1e-5 ) );
}`;
const CORE_LIGHT = `
#ifdef WORLD_CORE
{
	vec3 wTo = ( viewMatrix * vec4( uCoreAt, 1.0 ) ).xyz - geometryPosition;
	float wD = max( length( wTo ), 1e-6 ), wS = min( 1.0, uCoreR / wD );
	vec3 wL = wTo / wD;
	float wC = dot( geometryNormal, wL );
	#ifdef WORLD_BAKED
		float wSeen = wLight.x;
	#else
		float wSeen = 1.0;
	#endif
	vec3 wE = mix( uCoreColor, uCorePale, ${PALE.toFixed(3)} * smoothstep( ${LIGHT.core.pale[1].toFixed(3)}, ${LIGHT.core.pale[2].toFixed(3)}, wS ) ) * ( uCoreLevel * wSeen * pow( wS, uCoreFall ) );
	vec3 wH = normalize( wL + geometryViewDir );
	vec3 wF = F_Schlick( material.specularColor, material.specularF90, saturate( dot( geometryViewDir, wH ) ) );
	reflectedLight.directDiffuse += wE * worldIllum( wC, wS ) * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - wF );
	reflectedLight.directSpecular += wE * saturate( wC ) * BRDF_GGX( wL, geometryViewDir, geometryNormal, material ) * material.multiScatteringCompensation;
}
#endif
#ifdef WORLD_GLINT
{
	vec3 wG = normalize( uGlintAt - geometryPosition );
	reflectedLight.directSpecular += uGlint * saturate( dot( geometryNormal, wG ) ) * BRDF_GGX( wG, geometryViewDir, geometryNormal, material );
	// A light in the sky, by the same rule and by a branch: with none, the sum is what it was.
	if ( uSky.r > 0.0 ) {
		vec3 wS = normalize( uSkyAt - geometryPosition );
		reflectedLight.directSpecular += uSky * saturate( dot( geometryNormal, wS ) ) * BRDF_GGX( wS, geometryViewDir, geometryNormal, material );
	}
}
#endif`;
const BOUNCE = `
#ifdef WORLD_CORE
	iblIrradiance *= ${FILL.toFixed(3)} * vec3( ${TINT.map((v) => v.toFixed(3)).join(', ')} );
	radiance *= ${FILL.toFixed(3)};
#else
	iblIrradiance *= ${LIGHT.top.toFixed(3)};
#endif
#ifdef WORLD_BAKED
	irradiance *= wLight.z;
	iblIrradiance *= wLight.z;
	radiance *= mix( 1.0, wLight.z, 0.7 );
	irradiance += wBounce;
#endif`;

// Joins the world's light to a material. Call it last, after the part's own onBeforeCompile is set: the part's
// changes are made first and this is laid over them. The part's changes must leave these lines of the standard
// shader where they are: <common>, <begin_vertex>, <lights_fragment_begin> and <lights_fragment_end>.
export function lit<T extends THREE.MeshStandardMaterial>(m: T, o: Lit): T {
  const own = m.onBeforeCompile;
  m.defines = { ...m.defines, ...(o.baked ? { WORLD_BAKED: '' } : {}), ...(o.core === false ? {} : { WORLD_CORE: '' }), ...(o.glint ? { WORLD_GLINT: '' } : {}) };
  m.onBeforeCompile = (sh, renderer) => {
    own.call(m, sh, renderer);
    Object.assign(sh.uniforms, shared);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>${VERT_PARS}`).replace('#include <begin_vertex>', `#include <begin_vertex>${VERT}`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>${FRAG_PARS}`)
      .replace('#include <lights_fragment_begin>', `#include <lights_fragment_begin>${CORE_LIGHT}`)
      .replace('#include <lights_fragment_end>', `${BOUNCE}\n#include <lights_fragment_end>`);
  };
  m.customProgramCacheKey = () => `world:${o.key}`;
  return m;
}
