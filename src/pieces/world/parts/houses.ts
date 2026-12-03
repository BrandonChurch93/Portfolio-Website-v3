import * as THREE from 'three';
import { unshown } from '../../../world/tone';
import { askPicture } from '../asked';
import { CORE, D2R, HOST, SCALE, VIEW, drawn, housed } from '../layout';
import { WARM } from '../light';
import type { PartFactory } from '../part';
import { stamped } from '../stamp';
import { HOUSES, type Face } from './houses/design';
import { GROUND, GROUNDED, LAMPED } from './rock/drawn';
import { MOST, picture, sheet as laid, texture } from './rock/sheet';
import { WAKE } from './towers/materials';
import { wakes } from './towers/wake';

// The neighbourhood across the city's front, as picture M has it (in ?look=d; which build of it: housed in
// ../layout.ts): M's own houses with their yard walls, their lamp posts and the trees between them, his court before
// the spire's door, and his tree and low planting on the strip in front of the pyramid's right face, cut from that
// picture by scripts/world/houses.mjs and standing where M drew them.
//
// They are drawn on one sheet behind the world, as the rock of that look is (./rock/drawn.ts). At rest the sheet is
// the picture. Each pixel writes how far off it stands, so the pyramid, the land's edge and a nearer tree cover a
// house, and a house covers the trees and the towers behind it. Over that the page moves the cursor's light: a wall
// and a roof take it as the city's stone does, the paving as the page's own ground beside it, a crown as a leaf of
// the belt, and M's few dark windows wake as the city's rooms do.
// The haze among the city's rows (MIST in ./towers/materials.ts) begins behind the spire and the air between the rows
// (DEPTH there) behind the front towers' feet: the houses stand in front of both and take neither, as the trees
// beside them take neither.

// Which way each face is turned, in degrees. M's houses stand cornerwise to the view: one wall is turned `left` of
// facing the visitor and the other `right`. A crown, a ball of leaves, is taken to lean `crown` from upright toward
// the visitor, and a post to face the visitor. A roof lies flat and is seen nearly edge on, as the ground is, so it
// is taken to be turned as the ground is (GROUND in ./rock/drawn.ts).
const TURN = { left: 40, right: 50, crown: 60 } as const;
const FACING: Record<Exclude<Face, 'ground'>, readonly number[]> = {
  roof: GROUND.facing,
  left: [-Math.sin(TURN.left * D2R), 0, Math.cos(TURN.left * D2R)],
  right: [Math.sin(TURN.right * D2R), 0, Math.cos(TURN.right * D2R)],
  crown: [0, Math.cos(TURN.crown * D2R), Math.sin(TURN.crown * D2R)],
  post: [0, 0, 1],
};
// How much of the cursor's light a crown turned to it takes, as a share of its own color: as a leaf of the belt does
// (CURSOR.share in ./trees/material.ts). A lit window, a doorway and a lamp take as much.
const SHARE = 0.6;
// What M's stone takes of it: his walls, roofs and posts. The city's stone beside them brightens by about half
// again within some 60 units of the cursor and not at all from about 100, and M's houses stand among it, so theirs
// does the same. A tower's stone is far paler than the night shows it, so the light finds more there than the
// screen has, which a picture cannot say: here it is `share` of the stone's color as the picture has it, where the
// cursor is as near as `near[1]` says (as the rooms' waking counts nearness: 1 on it, a half at WAKE.near units),
// none from `near[0]`, falling between as the power `falls` of the way.
const WALLS = { share: 2.5, near: [0.36, 0.8], falls: 1.5 } as const;
// A lit window, a doorway and a lamp grow brighter where the cursor's light is and where it has just been, as the
// city's rooms wake there (WAKE in ./towers/materials.ts), by the same marks and over the same reach: by `warm` of
// their own light at the nearest. They are what a wall and a post show brighter than `from[0]`, and wholly from
// `from[1]`. The screen's tone curve keeps a color's hue as it brightens, so they warm and never whiten. A pool of
// light on the paving is the paving's and takes only what the paving does: the page's own paving lies beside it,
// and a pool that woke would stand out from it along the sheet's edge. A pixel as bright as a picture may be (MOST
// in ./rock/sheet.ts) can take no more, and the cursor's light, which is redder than a pool's, would only pull its
// green and blue down: so no pixel is shown under what it is at rest.
const LIGHTS = { warm: 0.6, from: [185 / 255, 215 / 255] } as const;
const LIT: readonly Face[] = ['left', 'right', 'post'];
// M's dark windows (HOUSES.panes) wake as the city's rooms do: each whole at once, at a nearness of its own between
// WAKE.from and where the rooms' last wake, the first listed soonest, to the color M's lit windows have (HOUSES.lit).
// A pane's glass is what the picture shows darker than `glass[0]` there, none of it from `glass[1]`, so the bars
// across it stay.
const PANES = { glass: [0.42, 0.66] } as const;
// The picture is drawn smaller than it was made, about two and a half of its pixels to one of the screen's, so each
// pixel of the screen reads it in four places, each `spread` of a pixel from its middle and one level finer than
// the graphics card would pick for one reading. One reading alone came out soft. Four still left an edge wider
// than the picture holds it when it is resampled as well as it can be. So the pixel is then pushed `push` of its
// difference from four neighbours a pixel off, and kept between the least and the most of them: an edge steepens
// and nothing rings beside it.
const READ = { spread: 0.25, finer: -1, push: 0.5 } as const;
// Under this much cover a pixel is not drawn, so it leaves no depth behind it either.
const LEAST = 0.02;

const f = (n: number): string => n.toFixed(4);
const v3 = (a: readonly number[]): string => `vec3( ${a.map(f).join(', ')} )`;
const kind = (face: Face): number => HOUSES.faces.indexOf(face) + 1;
// In the cut picture's third byte a face's number is under this, and a pane's counts in it (scripts/world/houses.mjs).
const PANED = 8;
const hostOf = (x: number, y: number): readonly number[] => [HOUSES.at[0] + x * HOUSES.unit[0], HOUSES.at[1] + y * HOUSES.unit[1]];

const VERT = /* glsl */ `
varying vec2 vUv;
void main() {
	vUv = uv;
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`;

// The sheet's shader, for a build whose pictures cover `box` of the host (across, down, wide, tall, in units from
// its top left) and are `size` pixels.
const frag = (box: readonly number[], size: readonly number[]): string => /* glsl */ `
uniform sampler2D uTone;
uniform sampler2D uCut;
uniform vec2 uProject;
uniform vec3 uWake[ ${WAKE.marks} ];
varying vec2 vUv;
const vec4 BOX = vec4( ${box.map(f).join(', ')} );
const vec2 SIZE = vec2( ${size.map(f).join(', ')} );
const vec2 PANE[ ${HOUSES.panes.length} ] = vec2[]( ${HOUSES.panes.map(([x0, y0, x1, y1]) => `vec2( ${hostOf((x0 + x1) / 2, (y0 + y1) / 2).map(f).join(', ')} )`).join(', ')} );
${unshown(WARM, MOST)}
${LAMPED}
${GROUNDED}
float nearLight( vec2 here ) {
	float near = 0.0;
	for ( int i = 0; i < ${WAKE.marks}; i ++ ) {
		vec2 off = ( here - uWake[ i ].xy ) / ${f(WAKE.near)};
		near = max( near, uWake[ i ].z / ( 1.0 + dot( off, off ) ) );
	}
	return near;
}
vec3 lit( vec3 own, int kind, vec2 here, float built ) {
	if ( kind == ${kind('ground')} ) return grounded( own, here, uWake[ 0 ] );${(Object.keys(FACING) as (keyof typeof FACING)[]).map((name) => `
	if ( kind == ${kind(name)} ) return ${name === 'crown' ? f(SHARE) : 'built'} * lamped( own, ${v3(FACING[name])}, here, uWake[ 0 ] );`).join('')}
	return vec3( 0.0 );
}
void main() {
	vec2 across = dFdx( vUv ), down = dFdy( vUv ), dx = across * ${f(READ.spread)}, dy = down * ${f(READ.spread)};
	vec3 shown = vec3( 0.0 );
	float cover = 0.0, lights = 0.0;
	int kinds[ 4 ], panes[ 4 ];
	for ( int i = 0; i < 4; i ++ ) {
		vec2 uv = vUv + ( i < 2 ? dx : - dx ) + ( i == 0 || i == 2 ? dy : - dy );
		vec4 cut = texture2D( uCut, uv, ${f(READ.finer)} );
		shown += texture2D( uTone, uv, ${f(READ.finer)} ).rgb;
		cover += cut.g;
		int both = int( texelFetch( uCut, ivec2( clamp( uv * SIZE, vec2( 0.0 ), SIZE - 1.0 ) ), 0 ).b * 255.0 + 0.5 );
		kinds[ i ] = both % ${PANED};
		panes[ i ] = both / ${PANED};
		if ( ${LIT.map((name) => `kinds[ i ] == ${kind(name)}`).join(' || ')} ) lights += 0.25;
	}
	cover *= 0.25;
	if ( cover < ${f(LEAST)} ) discard;
	float toward = mix( ${f(HOUSES.depth[0])}, ${f(HOUSES.depth[1])}, texelFetch( uCut, ivec2( clamp( vUv * SIZE, vec2( 0.0 ), SIZE - 1.0 ) ), 0 ).r );
	float zv = ( ${f(VIEW.back)} - toward ) * ${f(SCALE)};
	gl_FragDepth = ( ( uProject.x * - zv + uProject.y ) / zv ) * 0.5 + 0.5;

	shown *= 0.25;
	vec3 n0 = texture2D( uTone, vUv + across ).rgb, n1 = texture2D( uTone, vUv - across ).rgb, n2 = texture2D( uTone, vUv + down ).rgb, n3 = texture2D( uTone, vUv - down ).rgb;
	shown = clamp( shown + ${f(READ.push)} * ( shown - 0.25 * ( n0 + n1 + n2 + n3 ) ), min( shown, min( min( n0, n1 ), min( n2, n3 ) ) ), max( shown, max( max( n0, n1 ), max( n2, n3 ) ) ) );
	vec3 c = unshown( shown ), rest = c, add = vec3( 0.0 );
	vec2 at = BOX.xy + vUv * BOX.zw;
	lights *= smoothstep( ${f(LIGHTS.from[0])}, ${f(LIGHTS.from[1])}, shown.r );
	if ( uWake[ 0 ].z > 0.0 ) {
		vec2 off = ( at - uWake[ 0 ].xy ) / ${f(WAKE.near)};
		float by = clamp( ( 1.0 / ( 1.0 + dot( off, off ) ) - ${f(WALLS.near[0])} ) / ${f(WALLS.near[1] - WALLS.near[0])}, 0.0, 1.0 );
		float built = mix( ${f(WALLS.share)} * pow( by, ${f(WALLS.falls)} ), ${f(SHARE)}, lights );
		for ( int i = 0; i < 4; i ++ ) add += 0.25 * lit( c, kinds[ i ], at, built );
	}
	c *= 1.0 + ${f(LIGHTS.warm)} * nearLight( at ) * lights;
	float woken = 0.0;
	for ( int i = 0; i < 4; i ++ ) if ( panes[ i ] > 0 ) {
		float mine = mix( ${f(WAKE.from)}, ${f(1 - WAKE.soft)}, ( float( panes[ i ] ) - 0.5 ) / ${f(HOUSES.panes.length)} );
		woken += 0.25 * smoothstep( mine, mine + ${f(WAKE.soft)}, nearLight( PANE[ panes[ i ] - 1 ] ) );
	}
	woken *= 1.0 - smoothstep( ${f(PANES.glass[0])}, ${f(PANES.glass[1])}, shown.r );
	c = mix( c + add, unshown( ${v3(HOUSES.lit.map((v) => v / 255))} ), woken );
	gl_FragColor = vec4( max( rest, c * min( 1.0, ${f(MOST)} / max( max( c.r, c.g ), max( c.b, 1e-4 ) ) ) ), cover );
}`;

const MADE_BY = 'node scripts/world/houses.mjs';

async function shown(file: string): Promise<THREE.Texture> {
  const t = await askPicture(stamped(`/world/${file}`)).catch(() => { throw new Error(`The houses' picture ${file} is missing. Make it with: ${MADE_BY}`); });
  t.colorSpace = THREE.NoColorSpace;
  t.flipY = false;
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  return t;
}

export const build: PartFactory = async ({ query }) => {
  const which = housed(query), wake = wakes(query);
  if (!which || !wake) throw new Error('The houses stand in picture 10\'s look alone (housed in ../layout.ts).');
  const { frame: [fx, fy, wide, tall], files } = HOUSES.builds[which];
  const box = [HOUSES.at[0] + fx * HOUSES.unit[0], HOUSES.at[1] + fy * HOUSES.unit[1], wide * HOUSES.unit[0], tall * HOUSES.unit[1]] as const;
  const group = new THREE.Group();
  const [tone, cut] = await Promise.all([shown(files.tone), picture(files.cut, MADE_BY)]);
  const cutMap = texture(cut, true);
  const [across, down] = drawn(...CORE.at);
  const sheet = laid([box[0] - HOST.wide / 2 - across, box[1] - down, box[2], box[3]]);
  const uniforms = { uTone: { value: tone }, uCut: { value: cutMap }, uProject: { value: new THREE.Vector2() }, uWake: wake.uniform };
  const m = new THREE.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader: frag(box, [wide, tall]), transparent: true, depthFunc: THREE.LessEqualDepth });
  const face = new THREE.Mesh(sheet, m);
  face.frustumCulled = false;
  // Between the two passes the trees are drawn in (./trees.ts): after their leaves, which a house covers or is
  // covered by, pixel by pixel, and before their soft edges, which are drawn over whatever stands behind them.
  face.renderOrder = 0.5;
  face.onBeforeRender = (_r, _s, camera) => { const e = camera.projectionMatrix.elements; uniforms.uProject.value.set(e[10], e[14]); };
  group.add(face);

  return {
    group,
    update: wake.update,
    dispose() { for (const d of [tone, cutMap, sheet, m]) d.dispose(); },
  };
};
