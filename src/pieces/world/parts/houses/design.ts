// The neighbourhood's plan, which the make script (scripts/world/houses.mjs), the part (../houses.ts) and the trees
// (../trees.ts) read alike. It imports nothing, so node can read it as it is.
//
// Picture M is the first screen with a neighbourhood drawn across the city's front
// (reference/concept/m-parts/README.md). It was lined up with the first screen, so each of its pixels is a place of
// the host: `at` is where its top left is, in units from the host's top left, and `unit` how many units one of its
// pixels is, across and down. `depth` is the furthest and the nearest their stored depth can say, in units toward
// the visitor from the plane the view is aimed at. `faces` are what a place of them can be, in the order their
// stored number counts them, from 1: a roof, a wall turned to the visitor's left, one turned to the right, a tree's
// crown, a lamp post, and the paving.
//
// It is built two ways, each with its own two pictures: `full` is M's neighbourhood whole, from his tall tree before
// the pyramid's dark face to the picture's own right edge, and `near` only what stands on the bare ground beside the
// pyramid (which of them the look draws: housed in ../../layout.ts). `frame` is the part of M a build draws, in M's
// pixels (across, down, wide, tall): a pixel of its pictures is one of M's, so nothing of M is drawn again at another
// size before the page does. The full build's frame ends a little past the picture's edge, so its last house ends
// inside the sheet.
//
// `cleared` is the ground a build's houses, yards and court take from today's belt of trees, in the plan's units:
// each row is from how far across to how far, and from how far toward the visitor. A tree of the belt that stands
// there is not drawn with that build (../trees.ts): it would show through a house or over the court. The second row
// begins further forward, since M kept the tree behind his last pair of houses, and ends before the picture's right
// edge does, so the belt's own trees stand round the last house's corner as they stand right of it. The third is one
// tree, whose crown showed above the back row's roofs where M has none. The bare ground has no trees.
//
// `panes` are M's windows that stand dark, each the glass alone, in M's pixels (from across and down, to across and
// down). The cursor's light wakes them as it wakes the city's rooms (../houses.ts), the first listed soonest, to
// `lit`: what the middle one of his lit windows' pixels shows, of 255.
export const HOUSES = {
  at: [263.611, 127.75] as const,
  unit: [0.206315, 0.207926] as const,
  depth: [40, 640] as const,
  faces: ['roof', 'left', 'right', 'crown', 'post', 'ground'] as const,
  builds: {
    full: { frame: [56, 896, 2704, 484] as const, files: { tone: 'houses-full-tone.webp', cut: 'houses-full-cut.png' }, cleared: [[-90, 70, 60], [70, 92, 105], [-234, -233.5, 100]] as const },
    near: { frame: [536, 896, 1424, 484] as const, files: { tone: 'houses-near-tone.webp', cut: 'houses-near-cut.png' }, cleared: [] as const },
  },
  lit: [252, 199, 136] as const,
  panes: [
    [1621.5, 981.5, 1639.5, 992], [1108.5, 1006, 1114.5, 1029.5], [1628, 1018.5, 1637, 1039.5], [1600.5, 986.5, 1607.5, 998.5],
    [1528.5, 1078, 1539.5, 1100], [1244.5, 1025, 1257, 1047], [1490, 1081.5, 1501, 1106.5], [1489.5, 1144.5, 1501.5, 1167.5],
  ] as const,
} as const;
export type Face = (typeof HOUSES.faces)[number];
