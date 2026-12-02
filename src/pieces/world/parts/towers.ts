import * as THREE from 'three';
import { ground, isHazed, isNewLook } from '../layout';
import { askPicture } from '../asked';
import { load, mesh } from '../files';
import type { PartFactory } from '../part';
import { stamped } from '../stamp';
import { STEP, TOWERS } from '../placed';
import { materials } from './towers/materials';
import { wakes } from './towers/wake';
import { live } from './towers/live';

// The towers: the city, made ahead by scripts/world/parts/towers/city.mjs and shipped as one world file, one mesh for
// each of the three materials in ./towers/materials.ts, with a map of the state of every window. The file says which
// buildings it holds (meta.stands); the rest stay plain dark shapes of `rest`. ?towers=step shows the stepped tower
// alone, from its own make (step.mjs).

const FILES = { city: 'towers-city.bin', step: 'tower-step.bin' } as const;
// The file names its map of windows as its maker wrote it, a PNG. The page asks for the same numbers as a WebP
// without loss, which scripts/world/maps.mjs makes from it and is the smaller file.
const packed = (file: string): string => file.replace(/\.png$/, '.webp');

function windows(file: string): Promise<THREE.Texture> {
  return askPicture(stamped(`/world/${file}`)).then((t) => {
    t.colorSpace = THREE.NoColorSpace;
    t.magFilter = THREE.NearestFilter;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.flipY = false;
    t.needsUpdate = true;
    return t;
  });
}

export const build: PartFactory = async ({ query, renderer, tier }) => {
  const group = new THREE.Group(), made: { dispose(): void }[] = [];
  const which = query.get('towers') === 'step' ? 'step' : 'city';
  const file = await load(FILES[which]), map = await windows(packed(String(file.meta.windows)));
  const wake = wakes(query);
  const m = materials(map, wake?.uniform, isHazed(query), isNewLook(query));
  made.push(map, m);
  const lives = live({ renderer, query, tier }, m.bay);
  for (const [name, l] of file.meshes) {
    const part = mesh(l, m[name as 'stone' | 'bay' | 'gold']);
    part.castShadow = true;
    part.receiveShadow = name !== 'gold';
    group.add(part);
    made.push(l.geometry);
  }
  const stands = which === 'step' ? [STEP] : ((file.meta.stands as number[] | undefined) ?? []);
  // ?only=towers frames the stepped tower, or the building ?tower=<its place in TOWERS>, or its top with &top=1.
  const asked = Number(query.get('tower') ?? STEP), [x, z, , , tall] = TOWERS[asked] ?? TOWERS[STEP], foot = ground(x, z), top = query.get('top') === '1';
  const alone = top ? { at: [x, foot + tall * 0.82, z] as [number, number, number], r: tall * 0.24 } : { at: [x, foot + tall * 0.55, z] as [number, number, number], r: tall * 0.62 };
  return { group, stands, alone, update(s) { const opens = lives(s), woke = wake ? wake.update(s) : false; return opens || !!woke; }, dispose() { for (const d of made) d.dispose(); } };
};
