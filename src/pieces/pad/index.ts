import * as THREE from 'three';
import { hex } from '../../config/palette';
import type { Tier } from '../../config/site';
import { STILLS, STILLS_UNDER } from '../../config/stills';
import { driftAt } from '../../lamp/drift';
import { clock } from '../../world/clock';
import { handheld } from '../../world/device';
import { studioScene } from '../../world/env';
import type { Piece, PieceOptions } from '../../world/piece';
import { Stage } from '../../world/stage';
import type { Anchor, Struck } from '../../world/struck';
import { finish, trueDarks } from '../../world/tone';
import { SIDE, myTurn } from '../../world/turn';
import { HOST, ROCKET, SCALE, STONE, VIEW, burn, climbed } from './layout';
import { PARTS, type PadPart, type PartFactory, type PartName, type PartState } from './part';
import { MOTION } from './parts/debris/look';

// The launch pad in Contact, as one piece: the Sun stone laid flat, the table on it, the tower and the rocket. Each
// is a part (./part.ts), built in its own file in ./parts and driven from here. This file is the stage they stand
// on: the view, the lights, the cursor's light, and what the page tells the pad.
// It is drawn at one size, a unit to the same number of pixels whatever its host's height, with the stone at the
// foot of its host: a taller host shows more of the sky over the pad and nothing else changes. That is done by
// showing a part of a larger view whose middle is the stone, so the picture is the same picture at every height.
// ?only=rocket shows one part alone, ?fill=0.6 holds the stone that far lit, and ?launch=2.3 holds the launch that
// many seconds in.
// It draws on a clear ground. The floor under it is the page's own ground, which takes the pad's light and shadow
// close to it and is gone a little way out, so the piece never sits in a rectangle.

const D2R = Math.PI / 180, M = SCALE;
// A part seen alone: how much of the host's height it fills, and the field of view it is seen with.
const ALONE = { fill: 0.62, fov: 12 };
// The cursor's light: how far in front of the pad it stands, in metres, how far it ranges across and up as shares
// of what the host shows, and how strong it is.
const LAMP = { back: 1.5, across: 1.25, up: 1, power: 16 };
// The pad's kept picture (STILLS.pad, scripts/world/still.mjs) is taken on the pad's own page, which puts a host
// `wide` by `size` in the middle of the screen, with the clock held: the cursor's light stands where it drifts to
// at that time. Where that is over that host, as setLamp is told it; how tall that host is, in units; and how many
// seconds the light takes from there to its own place once a page lets it go (fromStill, toLamp).
const KEPT = (() => {
  const s = STILLS.pad, q = new URLSearchParams(s.route.split('?')[1]), wide = Number(q.get('wide')), tall = Number(q.get('size')), at = driftAt(s.t, null, 0);
  return { x: (at.x * s.screen[0] - (s.screen[0] - wide) / 2) / wide, y: (at.y * s.screen[1] - (s.screen[1] - tall) / 2) / tall, tall: (tall * HOST.wide) / wide, glide: 1.6 };
})();
// A handheld's making (see mount): how long the frame after the stone's making is waited for, in milliseconds,
// before the pad's making goes on without it.
const RIDE = { frame: 1000 };
// The floor: how far out along and toward the visitor it has gone to nothing, in units, and the share of that
// reach inside which it is whole.
const FLOOR = { reach: [392, 470] as [number, number], whole: 0.3, color: 0x060504 };
// The canvas fades to nothing over this share of its rim, so nothing can end at its edge.
const RIM = 0.05;
// The room the pad is seen by, as the desk's is: how strongly its things reflect it, and two wide pale lights in
// it, one behind and to the right and one in front and to the left. They are part of what is reflected and not
// lights of their own, which on a canvas this large cost more than a frame has.
const ROOM = {
  env: 0.3,
  lights: [
    { power: 9, size: [2.6, 0.6], at: [1.4, 1.6, -1.8], to: [0, 0.4, 0] },
    { power: 5, size: [2.6, 1.4], at: [-1.6, 1.3, 2.4], to: [0, 0.3, 0] },
  ] as { power: number; size: [number, number]; at: [number, number, number]; to: [number, number, number] }[],
};
// The stream's light on what stands on the pad. The stream comes straight down onto the stone at the pad's right, a
// lit line as tall as the tower, and what shows a lit line is its reflection: a long warm streak down the rocket's
// skin and on the steel that faces it. A light of the stage's cannot make that, being a point, and one more of them
// is paid for by every pixel of the pad on every frame. So the stream is put into the room the pad reflects, as the
// two pale lights are: its `line` and the lit `air` around it, each as bright as its first number and as wide as its
// second, in metres, `tall` and `away` to the right. That is a second picture of the room, made once as the pad is
// made and never drawn again. The pad reflects it from the first frame the stream touches the stone, whole, so a
// landing draws nothing it did not draw before; and reflects the room's own picture, as it did before this was
// here, once the stream has left and its warmth on the stone has fallen under `gone`.
const FALL = { line: [30, 0.15], air: [1.5, 1.2], tall: 3, away: 2.4, gone: 0.5 };
// The light the lit stone throws up onto the table, the tower and the rocket. It stands on the stone's middle and
// shines up in a wide cone, so it lights what stands on the stone and never the stone itself, which lights its own
// carving: a light close over a surface burns a white spot into it. How wide the cone is, in degrees, how far it
// reaches, in metres, and how strong it is with the stone full.
const GLOW = { cone: 72, reach: 1.8, power: 2.2 };
// The engine's light: how far over the engine's mouth it stands, in units, how strong it is at full thrust, and the
// share by which it wavers with the flame. It stands clear of the stone: any nearer, it burned a white spot into the
// stone's middle that the bloom spread into a dome over the whole pad.
// `more` and the waver are for while the rocket is near: they fall away over `near` units of climb, so the pad under
// the rocket that has gone is lit as it was.
// `sand` is the launch's count by which the sand blown off the stone is gone (DUST.thins in parts/rocket/fire.ts).
const FIRE = { over: 30, power: 0.3, more: 0.2, wavers: 0.14, near: 400, sand: 4.8 };

function room(): THREE.Scene {
  const s = studioScene();
  for (const l of ROOM.lights) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(...l.size), new THREE.MeshBasicMaterial({ color: new THREE.Color(hex('pale')).multiplyScalar(l.power / ROOM.env), side: THREE.DoubleSide }));
    m.position.set(...l.at);
    m.lookAt(...l.to);
    s.add(m);
  }
  return s;
}

// The room with the stream in it: what the pad reflects while the stream is on the stone. The stream's line and the
// lit air around it stand to the right, on the ground, and are added to the room: they hide nothing of it and
// nothing of it hides them. It is made the way the stage makes the room's own picture, and is the same kind.
function streamRoom(renderer: THREE.WebGLRenderer): THREE.WebGLRenderTarget {
  const s = room();
  [FALL.line, FALL.air].forEach(([power, wide]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(wide, FALL.tall), new THREE.MeshBasicMaterial({ color: new THREE.Color(hex('flame')).multiplyScalar(power / ROOM.env), side: THREE.DoubleSide, blending: THREE.AdditiveBlending, transparent: true, depthTest: false, depthWrite: false }));
    m.position.set(FALL.away, FALL.tall / 2, 0);
    m.lookAt(0, FALL.tall / 2, 0);
    s.add(m);
  });
  const pmrem = new THREE.PMREMGenerator(renderer), made = pmrem.fromScene(s, 0.04);
  s.traverse((x) => { if (x instanceof THREE.Mesh) { x.geometry.dispose(); (x.material as THREE.Material).dispose(); } });
  pmrem.dispose();
  return made;
}

function floorMaterial(): THREE.MeshStandardMaterial {
  const m = new THREE.MeshStandardMaterial({ color: FLOOR.color, roughness: 1, transparent: true, depthWrite: false });
  m.name = 'pad-floor';
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vFloor;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvFloor = position.xz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vFloor;').replace('#include <dithering_fragment>', `#include <dithering_fragment>
  gl_FragColor.a *= 1.0 - smoothstep(${FLOOR.whole.toFixed(2)}, 1.0, length(vFloor / vec2(${FLOOR.reach[0].toFixed(1)}, ${FLOOR.reach[1].toFixed(1)})));`);
  };
  m.customProgramCacheKey = () => 'pad-floor';
  return m;
}

const loaders: Record<PartName, () => Promise<PartFactory>> = {
  stone: () => import('./parts/stone').then((m) => m.build),
  table: () => import('./parts/table').then((m) => m.build),
  tower: () => import('./parts/tower').then((m) => m.build),
  rocket: () => import('./parts/rocket').then((m) => m.build),
  debris: () => import('./parts/debris').then((m) => m.build),
};

export interface PadExtras {
  // How far the stone is lit, from its rim (0) to its middle (1). The page runs it on the clock once the stream is on
  // the stone.
  setFill(k: number): void;
  // The seconds since the stone became full: the launch's own clock. At 0 or less the rocket stands on its table.
  setLaunch(age: number): void;
  // Where a point of the pad is drawn in its host, in units.
  where(x: number, y: number, z: number): Anchor;
  // What it cost: the milliseconds each part took to build, what the first frame took, what the last frame drew, and
  // how many shader programs it has had compiled.
  stats(): { built: Record<string, number>; first: number; calls: number; triangles: number; programs: number; passes: string[]; shade: ReturnType<Stage['occlusion']> };
  // The pad as its kept picture has it, for a page that shows the picture until the pad is made and then puts the
  // pad in its place (Contact's own page, src/components/lab/ContactLab.tsx). Its time goes on from the moment the
  // picture was taken at (MOTION.still), in place of the page's clock, so what broke away stands where the picture
  // has it and drifts on from there. And the cursor's light stands where the picture has it (KEPT), whatever the
  // page's lamp says, until toLamp: not with reduce motion, where nothing may glide and the light is the lamp's
  // from the first. It is drawn at once. Nothing on the home page calls it: there the pad's time is the page's
  // clock and its light the page's lamp, as before.
  fromStill(): void;
  // Lets the cursor's light go from where the kept picture has it to the page's lamp, over KEPT.glide seconds: for
  // when the picture has gone. Nothing, unless fromStill holds it.
  toLamp(): void;
}
export type PadPiece = Piece & Struck & PadExtras;

export function createPad(): PadPiece {
  let stage: Stage | null = null, canvas: HTMLCanvasElement | null = null;
  let parts: { name: PartName; part: PadPart }[] = [];
  let off: (() => void) | null = null, watch: ResizeObserver | null = null, near: IntersectionObserver | null = null;
  // Where the night ridge stands (src/config/ridge.ts) the pad stands on a shelf of rock, which the page lays under
  // this drawing. The box this is drawn in says so (data-far, 'on'), and the floor is not drawn there: watched, so
  // a window pulled narrower or wider is told at once.
  let marked: MutationObserver | null = null;
  // Whether the night ridge stands where this is drawn.
  let shelved = (): boolean => false;
  let seen = true, stale = true, moving = false, urgent = false, cast = true, hold: number | null = null, only: PartName | null = null;
  let lampUV = { x: 0.62, y: 0.3 }, fill = 0, launch = 0;
  // How far the pad's time stands from the page's clock, in seconds: nothing, unless a page asks (fromStill).
  let shift = 0;
  // From its kept picture (fromStill): how far the cursor's light has come from where the picture has it to the
  // page's lamp, 0 to 1, and the time on the page's clock it was let go at (null while it is held, and once it is
  // there).
  let come = 1, freed: number | null = null;
  const lampWas = new THREE.Vector3(), midWas = new THREE.Vector3();
  let glow: THREE.SpotLight | null = null, fire: THREE.PointLight | null = null;
  // The room's own picture and the one with the stream in it, whether the pad reflects the second, and how much the
  // stream was on the stone at the last frame.
  let own: THREE.Texture | null = null, fall: THREE.WebGLRenderTarget | null = null, shone = false, was = 0;
  const built: Record<string, number> = {};
  let first = 0;
  const stream = { on: 0, since: 60 };
  const aim = new THREE.Vector3(), right = new THREE.Vector3(), up = new THREE.Vector3(), back = new THREE.Vector3(), mid = new THREE.Vector3(), cursor = new THREE.Vector3();
  let reach = 1, shows = 1;
  const reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  const place = () => {
    if (!stage) return;
    const cam = stage.camera, a = VIEW.az * D2R, e = VIEW.el * D2R;
    let d = VIEW.back * M, tall = 1;
    if (only) {
      cam.clearViewOffset();
      cam.fov = ALONE.fov;
      d = reach / Math.tan((ALONE.fov / 2) * D2R);
      cam.aspect = stage.width / stage.height;
      tall = 2 * reach;
    } else {
      // The whole view has the stone at its middle, and the host shows its upper part, down to a little under the
      // stone.
      const px = stage.width / HOST.wide, whole = Math.max(stage.height, 2 * (stage.height - HOST.up * px));
      cam.fov = (2 * Math.atan(((whole / px) * M) / (2 * d))) / D2R;
      cam.setViewOffset(stage.width, whole, 0, 0, stage.width, stage.height);
      tall = (stage.height / px) * M;
      shows = stage.height / px - HOST.up;
    }
    cam.position.set(aim.x + d * Math.cos(e) * Math.sin(a), aim.y + d * Math.sin(e), aim.z + d * Math.cos(e) * Math.cos(a));
    cam.lookAt(aim);
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld(true);
    cam.matrixWorld.extractBasis(right, up, back);
    // The middle of what the host shows, at the stone's distance.
    mid.copy(aim);
    if (!only) mid.addScaledVector(up, tall / 2 - HOST.up * M);
    const wide = tall * (stage.width / stage.height);
    stage.lamp.position.copy(mid).addScaledVector(right, (lampUV.x - 0.5) * wide * LAMP.across).addScaledVector(up, (0.5 - lampUV.y) * tall * LAMP.up).addScaledVector(back, LAMP.back);
    stage.lamp.target.position.copy(only ? aim : mid).multiplyScalar(only ? 1 : 0.6);
    // From its kept picture: the light and what it is aimed at are where the picture's host had them, and come
    // from there to their own places.
    if (come < 1 && !only) {
      const was = KEPT.tall * M;
      midWas.copy(aim).addScaledVector(up, was / 2 - HOST.up * M);
      lampWas.copy(midWas).addScaledVector(right, (KEPT.x - 0.5) * wide * LAMP.across).addScaledVector(up, (0.5 - KEPT.y) * was * LAMP.up).addScaledVector(back, LAMP.back);
      stage.lamp.position.lerpVectors(lampWas, stage.lamp.position, come);
      stage.lamp.target.position.lerpVectors(midWas.multiplyScalar(0.6), stage.lamp.target.position, come);
    }
    cursor.copy(stage.lamp.position).divideScalar(M);
  };

  const frame = () => {
    if (!stage || !seen) return;
    const frozen = clock.isFrozen() || hold !== null;
    if (!stale && !moving) return;
    if (!urgent && !frozen && !myTurn(SIDE.desk)) return;
    urgent = false;
    stale = false;
    // The light on its way from where the kept picture has it (toLamp): drawn again each frame until it is there.
    if (freed !== null && !frozen) {
      const k = Math.min(1, Math.max(0, (clock.now() - freed) / KEPT.glide));
      come = k * k * (3 - 2 * k);
      if (k >= 1) freed = null; else stale = true;
      cast = true;
    }
    place();
    if (fall) {
      // On with the stream's first touch. Off once it has left: its warmth on the stone only falls from then.
      if (stream.on <= 0) shone = false;
      else if (stream.on > was) shone = true;
      else if (stream.on < was && stream.on < FALL.gone) shone = false;
      was = stream.on;
      stage.scene.environment = shone ? fall.texture : own;
    }
    const now = hold ?? clock.now() + shift, b = burn(launch), climb = climbed(launch);
    const s: PartState = { t: now, fill, launch, burn: b, climb, stream, cursor, still: reduced || frozen || stage.tier === 'static' };
    if (glow) glow.intensity = GLOW.power * fill;
    if (fire) {
      const near = Math.exp(-climb / FIRE.near);
      fire.intensity = b * (FIRE.power + FIRE.more * near) * (s.still ? 1 : 1 + FIRE.wavers * near * Math.sin(now * 61) * Math.sin(now * 23.7));
      fire.position.y = (ROCKET.mouth + FIRE.over + climb) * M;
    }
    moving = false;
    for (const { name, part } of parts) {
      // What broke away is not drawn where the night ridge stands (mount, below), and asks for no frame there.
      if (name === 'debris' && !part.group.visible) continue;
      if (name === 'rocket') {
        part.group.position.y = climb;
        // Once it is over the top of what the host shows, with its fire, it is not drawn. Its fire reaches 316 units
        // under its mouth (PLUME.long in parts/rocket/fire.ts), and 30 are spare.
        // The sand it blew off the stone is drawn with it, so it is kept until the sand is gone.
        part.group.visible = only !== null || climb < shows + 346 || (launch > 0 && launch < FIRE.sand);
      }
      if (part.update?.(s) && !s.still) moving = true;
    }
    if (cast || frozen) stage.lamp.shadow.needsUpdate = true;
    cast = false;
    stage.render();
  };

  return {
    async mount(h: HTMLElement, opts: PieceOptions) {
      canvas = document.createElement('canvas');
      canvas.setAttribute('aria-hidden', 'true');
      canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';
      h.prepend(canvas);
      const q = new URLSearchParams(location.search), asked = q.get('only') as PartName | null;
      only = asked && PARTS.includes(asked) ? asked : null;
      shelved = () => false;
      if (q.get('fill')) fill = Math.min(1, Math.max(0, Number(q.get('fill'))));
      if (q.get('launch')) { launch = Number(q.get('launch')); fill = 1; }
      stage = new Stage(h, canvas, { tier: opts.tier, fov: ALONE.fov, near: 0.3, far: 40, bloom: { strength: 0.22, threshold: 2.2, radius: 0.3 }, ao: 0.02, aoIntensity: 1, aoSamples: 8, aoScale: 0.5, aoKeep: true, bloomScale: 0.5, envIntensity: ROOM.env, env: room, lampAngle: 0.9 });
      trueDarks(stage.renderer);
      finish(stage, RIM);
      const s = stage.scene;
      const root = new THREE.Group();
      root.scale.setScalar(M);
      s.add(root);
      // What broke away from the stone hangs round the pad. Where the night ridge stands nothing floats beside
      // the pad (he found on Dec 10 that loose rocks there took away from the pad), so there it is not made. A
      // window pulled narrower, where the pad stands on its own floor again, is given it then, and it is not drawn
      // while the ridge stands.
      let making = false;
      const strew = (): void => {
        const there = parts.find(({ name }) => name === 'debris');
        if (there) { there.part.group.visible = !shelved(); stale = true; return; }
        if (only || shelved() || making) return;
        making = true;
        void loaders.debris().then(async (make) => {
          if (!stage) return;
          const from = performance.now(), part = await make({ tier: opts.tier, renderer: stage.renderer });
          built.debris = Math.round(performance.now() - from);
          if (!stage) { part.dispose?.(); return; }
          part.group.visible = !shelved();
          parts.push({ name: 'debris', part });
          root.add(part.group);
          cast = true;
          stale = true;
          frame();
        }).catch(() => { making = false; });
      };
      if (!only) {
        const floor = new THREE.Mesh(new THREE.PlaneGeometry(2 * FLOOR.reach[0], 2 * FLOOR.reach[1]).rotateX(-Math.PI / 2), floorMaterial());
        floor.position.y = -STONE.edge;
        floor.renderOrder = -1;
        floor.receiveShadow = true;
        floor.userData.noWire = true;
        root.add(floor);
        // ?far=1 in the address takes the floor away wherever the pad is drawn, to look at it so.
        const box = h.closest<HTMLElement>('[data-far]'), asked = q.get('far') === '1';
        const ground = () => { floor.visible = !asked && box?.dataset.far !== 'on'; stale = true; };
        ground();
        shelved = () => asked || box?.dataset.far === 'on';
        if (box) {
          marked = new MutationObserver(() => { ground(); strew(); frame(); });
          marked.observe(box, { attributes: true, attributeFilter: ['data-far'] });
        }
      }
      const names = only ? [only] : PARTS.filter((name) => name !== 'debris' || !shelved());
      parts = [];
      const kept = !only && handheld() && matchMedia(`(max-width: ${STILLS_UNDER - 0.02}px)`).matches;
      if (!kept) {
        for (const name of names) {
          const make = await loaders[name](), from = performance.now(), part = await make({ tier: opts.tier, renderer: stage.renderer });
          built[name] = Math.round(performance.now() - from);
          parts.push({ name, part });
          root.add(part.group);
        }
      } else {
        // A handheld makes the pad while the page is being scrolled (HANDHELD.reach). The stone's carving is sixteen
        // tiles with a zero timer between them, and those timers came due before a frame could be drawn: the page
        // stood still until the tiles were done. So where a picture of the pad stands in its place until the pad is
        // on (components/Still, a handheld under STILLS_UNDER wide), the carving is begun first, as before, and from
        // its first tile on the table, the tower and the rocket are built while it goes on, one tile in each frame
        // that their building lets through. Once those three are built, what is left of the carving is drawn at
        // once, by the timer as before, and its wait for a frame is let go, so a hidden tab, which draws no frame,
        // holds nothing up. Then a frame is drawn before anything else is done: it is waited for (RIDE.frame at
        // most) unless one has been drawn since the stone was made. The debris is built after it, last as it was
        // before, so what is left of the carving and the pad's own first frame are two stops and never one. The
        // parts go into the scene in the order they had.
        // Every frame let through costs its own drawing, so where frames are slow the pad is on a little later than
        // it was, and the picture stands until it is. A handheld STILLS_UNDER wide or wider has no picture there,
        // only the bare place: it makes the pad as a computer does, by the loop above.
        const renderer = stage.renderer;
        let riding = true, wake = (): void => {}, begun = (): void => {};
        const started = new Promise<void>((r) => { begun = r; });
        const between = (): Promise<void> | undefined => {
          begun();
          return riding ? new Promise((r) => { wake = r; requestAnimationFrame(() => r()); }) : undefined;
        };
        const one = async (name: PartName): Promise<PadPart> => {
          const make = await loaders[name](), from = performance.now(), part = await make({ tier: opts.tier, renderer, between: name === 'stone' ? between : undefined });
          built[name] = Math.round(performance.now() - from);
          return part;
        };
        const made = new Map<PartName, PadPart>();
        let after: Promise<void> | undefined;
        const stone = one('stone').then((part) => {
          after = new Promise((r) => { requestAnimationFrame(() => r()); setTimeout(r, RIDE.frame); });
          return part;
        });
        // A failure of the carving is met at the await below, as it was, and is not left unheard until then.
        stone.catch(() => undefined);
        await Promise.race([started, stone]);
        const rest = names.filter((name) => name !== 'stone'), last = rest.pop();
        for (const name of rest) made.set(name, await one(name));
        riding = false;
        wake();
        made.set('stone', await stone);
        await after;
        if (last) made.set(last, await one(last));
        for (const name of names) {
          const part = made.get(name);
          if (!part) continue;
          parts.push({ name, part });
          root.add(part.group);
        }
      }

      // The window may have been pulled across the board's least width while the parts were made.
      strew();

      // The stone's light on what stands on it, and the engine's. Then the room. A light is turned down by its
      // strength and never hidden: hiding one makes every material compile again.
      glow = new THREE.SpotLight(hex('flame'), 0, GLOW.reach, GLOW.cone * D2R, 0.7, 2);
      glow.position.set(0, 0, 0);
      glow.target.position.set(0, 1, 0);
      fire = new THREE.PointLight(hex('hot'), 0, 0, 2);
      fire.position.set(0, (ROCKET.mouth + FIRE.over) * M, 0);
      const hemi = new THREE.HemisphereLight(0x3d3731, 0x100e0c, 0.55);
      s.add(glow, glow.target, fire, hemi);
      stage.lamp.intensity = LAMP.power;
      stage.lamp.shadow.autoUpdate = false;
      stage.lamp.shadow.needsUpdate = true;

      if (only && parts[0]) {
        root.updateMatrixWorld(true);
        const own = parts[0].part.alone, ball = own ? new THREE.Sphere(new THREE.Vector3(...own.at).multiplyScalar(M), own.r * M) : new THREE.Box3().setFromObject(parts[0].part.group).getBoundingSphere(new THREE.Sphere());
        aim.copy(ball.center);
        reach = ball.radius / ALONE.fill;
      }
      stage.resize();
      place();
      const from = performance.now();
      await stage.warm();
      first = Math.round(performance.now() - from);
      // The stream's light, made once here so that nothing is made or compiled in the frame the stream lands. It is
      // made after the pad's own first frame: made before it, the table's painted code was drawn a little softer.
      // An iPad and a phone do not make it and draw the pad as they did: what it adds to the memory they hold has
      // not been measured on one.
      own = s.environment;
      if (own && !only && !handheld()) {
        const at = performance.now();
        fall = streamRoom(stage.renderer);
        built.stream = Math.round(performance.now() - at);
      }
      watch = new ResizeObserver(() => { stage?.resize(); stale = true; frame(); });
      watch.observe(h);
      near = new IntersectionObserver((es) => { seen = es.some((e) => e.isIntersecting); if (seen) { stale = true; frame(); } });
      near.observe(h);
      off = clock.onFrame(frame);
      cast = true;
      stale = true;
      frame();
      opts.onReady?.();
    },
    setLamp(x: number, y: number) {
      if (Math.abs(x - lampUV.x) + Math.abs(y - lampUV.y) < 0.002) return;
      lampUV = { x, y };
      cast = true;
      stale = true;
    },
    setFill(k: number) {
      const v = Math.min(1, Math.max(0, k));
      if (v === fill) return;
      fill = v;
      stale = true;
    },
    setLaunch(age: number) {
      if (age === launch) return;
      // The engine lights in the frame the page asks for it, and does not wait for the pad's turn.
      if (age > 0 !== launch > 0) urgent = true;
      launch = age;
      cast = true;
      stale = true;
    },
    setStream(on: number, since: number) {
      if (on === stream.on && (since > 2 || since === stream.since)) return;
      if (since < stream.since || on > 0 !== stream.on > 0) urgent = true;
      stream.on = on;
      stream.since = since;
      stale = true;
    },
    where(x: number, y: number, z: number): Anchor {
      if (!stage) return [0, 0];
      place();
      const v = new THREE.Vector3(x * M, y * M, z * M).project(stage.camera);
      return [(v.x * stage.width) / (2 * stage.height), -v.y / 2];
    },
    stats() {
      const info = stage?.renderer.info.render;
      return { built, first, calls: info?.calls ?? 0, triangles: info?.triangles ?? 0, programs: stage?.renderer.info.programs?.length ?? 0, passes: stage?.composer.passes.map((x) => x.constructor.name + (x.enabled ? '' : ' off')) ?? [], shade: stage?.occlusion() ?? null };
    },
    setProgress() {},
    setWaterLight() {},
    setMaking(on: boolean) { if (stage) { stage.setMaking(on, stage.scene); stale = true; } },
    setTier(tier: Tier) { if (!stage) return; stage.setTier(tier); finish(stage, RIM); cast = true; stale = true; },
    freeze(t: number | null) { hold = t; stale = true; frame(); },
    fromStill() { shift = MOTION.still - clock.now(); come = reduced ? 1 : 0; freed = null; cast = true; urgent = true; stale = true; frame(); },
    toLamp() { if (come < 1 && freed === null) { freed = clock.now(); stale = true; } },
    view() {},
    dispose() {
      off?.();
      watch?.disconnect();
      near?.disconnect();
      marked?.disconnect();
      marked = null;
      for (const { part } of parts) part.dispose?.();
      parts = [];
      fall?.dispose();
      fall = null;
      own = null;
      shone = false;
      was = 0;
      stage?.dispose();
      stage = null;
      glow = fire = null;
      canvas?.remove();
      canvas = null;
    },
  };
}
