import { catalog, stood, type WorkItem } from './work';

// A project's own page (BRIEF.md, Open 33). Two kinds. A case study, for software and games: a viewer with the
// video and the pictures at the top beside a summary, then the problem, what was built, the decisions, and what
// it is built with. A gallery, for a shoot and for a 3D piece: the pictures first, a short note, and a few facts.
// The words are the live site's own wherever it has them. Where it has none, a stand in's page says so with a stand
// in, and a real project's page leaves the part out until it is written (drawn, below, and ProjectView.tsx): never
// words made up in his voice. All of it is his to rewrite.

// One thing in a viewer. slot 'video' is a video's place: it plays `video` when there is one, and until then
// shows `src` as its picture and says it is a stand in.
// standIn: a place kept for a picture or a video that is not here yet. A real project's page does not draw it
// (drawn, below). It stays in the list, and comes back on the page when the real one is written in its place.
export interface Shot { src: string; alt: string; caption: string; slot?: 'video'; video?: string; standIn?: boolean }
export interface ProjectFigure { value: string; label: string; href?: string }
export interface ProjectStep { title: string; text: string }
interface Base {
  slug: string;
  // One line under the name.
  sub: string;
  shots: Shot[];
}

export interface StudyPage extends Base {
  kind: 'study';
  proved: ProjectFigure[];
  // Empty until he has written it. A real project's page then has no such part, and gets it back when the words
  // are written here. A stand in's page says in its place that it is not written yet.
  why: string[];
  what: string[];
  how: ProjectStep[];
  built: [group: string, items: string[]][];
}

export interface GalleryPage extends Base {
  kind: 'gallery';
  // How wide the pictures are to how tall.
  aspect: number;
  note: string[];
  // What it was made with, where that is worth saying, as a 3D piece's tools are. standIn: the names are a guess.
  built?: { items: string[]; standIn?: boolean };
}

export type ProjectPage = StudyPage | GalleryPage;

const STAND_IN = 'Stand in';
const still = (set: string, n: number, caption: string): Shot => ({ src: `/media/work/stand-in-${set}-${((n - 1) % 4) + 1}.webp`, alt: 'A plain picture standing in for a real one', caption, standIn: true });
const video = (src: string, alt: string): Shot => ({ src, alt, caption: 'A video of the project plays here once there is one.', slot: 'video', standIn: true });

// The other seven are the live site's pages (brandonchurchportfolio.com/projects/<slug>) in its own words: the line
// under the name, its overview split into paragraphs, its key features each split at its lead phrase into a title and
// its text, its stack grouped here, and its figures. The opening paragraph above an overview is kept only where the
// overview does not already say it.
export const projects: ProjectPage[] = [
  // From the project's own chat, Nov 29 (Fantasy Weapon Pack 1 - Portfolio Entry.md, in its handoff), each figure with
  // its source there. A draft of his to rewrite. The entry's words are kept. The film's place carries the film's own
  // alt text and caption, as on the other films' pages. What it is built with is given there as sentences, not as
  // names, so each group shows its sentences whole.
  {
    kind: 'study',
    slug: 'fantasy-weapon-pack-1',
    sub: 'Nineteen game-ready fantasy weapons in three sets, and the film of how they were made.',
    shots: [
      { src: '/media/work/fantasy-weapon-pack-1-poster.webp', alt: 'The film: a build time-lapse of the weapons, then each set revealed on a dark stage, cut to music.', caption: 'The film, 89.8 seconds, with its music.', slot: 'video', video: '/media/work/fantasy-weapon-pack-1-video.mp4' },
      { src: '/media/work/fantasy-weapon-pack-1-1.webp', alt: 'The Primeval great sword at the end of the build time-lapse with its materials on and a step label in the lower left corner.', caption: 'The last step of the build time-lapse: materials.' },
      { src: '/media/work/fantasy-weapon-pack-1-2.webp', alt: 'The Starfall battle axe on the dark stage with blue lights behind it.', caption: 'The Starfall battle axe in its reveal.' },
      { src: '/media/work/fantasy-weapon-pack-1-3.webp', alt: 'The seven Sanctum weapons stand in a line on the dark stage.', caption: 'The Sanctum set in a line.' },
      { src: '/media/work/fantasy-weapon-pack-1-4.webp', alt: 'The Primeval great sword on the dark stage with ember and green lights behind it.', caption: 'The Primeval great sword in its reveal.' },
      { src: '/media/work/fantasy-weapon-pack-1-5.webp', alt: 'All nineteen weapons fanned out on the dark stage above the pack name and a line of facts.', caption: 'The end card: the whole pack fanned out.' },
    ],
    proved: [
      { value: '19', label: 'weapons in 3 sets' },
      { value: '3', label: 'levels of detail for every weapon' },
      { value: '4096 px', label: 'texture maps' },
      { value: '39', label: 'shots in 89.8 seconds, every cut on a beat' },
    ],
    why: [
      'A weapon pack for a role-playing game has to work twice. In a store picture it has to read as one designed world. In an engine it has to behave: the right scale, sensible triangle counts, clean maps, and a bow whose string can draw.',
      'The brief asked for three sets with different materials, the same six weapon types in each, and a film that shows how they were made, the way a commercial shows how a product is made.',
    ],
    what: [
      'Nineteen weapons in three sets. Starfall is dark meteoric iron holding cosmos crystal. Sanctum is white steel, pale gold and ivory, and gives off light. Primeval is bone, antler, rootwood and obsidian, with venom in the cracks. Each set has a sword, a great sword, a battle axe, a huge hammer, a bow with its arrow and a staff. Sanctum keeps two staff designs, which makes nineteen.',
      'Every weapon was drawn first as a design master, then built to its real length, with one unit as one meter and the origin at the grip. Each one comes as Blend, FBX and GLB files at three levels of detail, with 4096 px maps for base color, normal, a packed occlusion, roughness and metallic map, and emissive. The glowing part of each weapon sits in its own material slot. The three bows carry eight bones each so the string can draw.',
      'The film runs 89.8 seconds in 39 shots, and every cut sits on a beat of the music. The first half is a build time-lapse, from plain boxes to finished materials. The second half reveals each set on one dark stage with its own lights, then fans the whole pack out for the end card.',
    ],
    how: [
      { title: 'Real lengths first', text: 'Every weapon is built at a real length with one unit as one meter and the origin at the grip, so it drops into a hand without rescaling.' },
      { title: 'The master is the bar', text: 'Each build is judged beside its approved master in the same framing, not against a description.' },
      { title: 'One sample before nineteen', text: 'The Starfall battle axe was finished first. Its materials were locked and then spread to the other eighteen, which keeps the sets consistent.' },
      { title: 'Glow in its own slot', text: 'Cosmos crystal, light and venom each sit in a separate material slot, so the glow can be driven on its own in an engine.' },
      { title: 'Whole bars only', text: 'The music is cut on whole bars with no stretching, and every picture cut sits on a beat.' },
      { title: 'One stage, three lights', text: 'All reveals share one dark stage. Each set brings its own lights: blue and violet for Starfall, warm gold for Sanctum, ember and green for Primeval.' },
    ],
    built: [
      ['Modeling, baking and export', ['Blender 5.3.0, driven by one Python build script and one written recipe per weapon. Exports are FBX and GLB, checked with the glTF validator.']],
      ['Film', ['Cycles, each frame rendered alone with a fixed seed at 1920 by 1080, 30 frames a second. ffmpeg assembles the frames and the sound.']],
      ['Review page', ['Plain HTML, CSS and JavaScript.']],
    ],
  },
  // From the project's own portfolio entry (Fantasy RPG Weapon Pack 2 - Portfolio Entry.md in the portfolio folder
  // of its repository, as it came to this site on Dec 7), each figure with its source there. A draft of his to
  // rewrite. The entry's words are kept, in the spelling the rest of this site uses; a weapon's name stays as the
  // pack names it. The film's place carries the film's own alt text and caption, as on the other films' pages.
  // What it is built with is given there as rows of words, not as names, so each group shows its row whole.
  {
    kind: 'study',
    slug: 'fantasy-rpg-weapon-pack-2',
    sub: '18 weapons in 3 sets, each built from one picture and judged against it.',
    shots: [
      { src: '/media/work/fantasy-rpg-weapon-pack-2-poster.webp', alt: 'A film of the pack. The main weapon of each set is built step by step, each set is shown weapon by weapon and then together, and all 18 weapons stand together under the pack’s name at the end.', caption: 'The film of the pack, cut to its music.', slot: 'video', video: '/media/work/fantasy-rpg-weapon-pack-2-video.mp4' },
      { src: '/media/work/fantasy-rpg-weapon-pack-2-1.webp', alt: 'The 6 Sweetheart weapons in a row above a mirroring floor, in pink and rose gold, with pink shooting stars across a dark sky behind them and the word SWEETHEART below.', caption: 'The Sweetheart set.' },
      { src: '/media/work/fantasy-rpg-weapon-pack-2-2.webp', alt: 'The 6 Bardic weapons in a row above a mirroring floor, in brass and dark wood, under a green and violet aurora crossed by lines of glowing notes, with the word BARDIC below.', caption: 'The Bardic set.' },
      { src: '/media/work/fantasy-rpg-weapon-pack-2-3.webp', alt: 'The 6 Trickster weapons in black, gold and harlequin checks above purple cloud, under spotlights and hanging gold stars and moons, with the word TRICKSTER below.', caption: 'The Trickster set.' },
      { src: '/media/work/fantasy-rpg-weapon-pack-2-4.webp', alt: 'The Archangel scythe under a glowing ring and a soft column of light, with white feathers falling around it.', caption: 'The Sweetheart set’s main weapon.' },
      { src: '/media/work/fantasy-rpg-weapon-pack-2-5.webp', alt: 'The Eclipse staff in front of a black disc ringed by a bright corona with long gold rays, mirrored in the floor.', caption: 'The Bardic set’s main weapon.' },
    ],
    proved: [
      { value: '18', label: 'weapons' },
      { value: '3', label: 'sets' },
      { value: '275', label: 'judged rounds' },
      { value: '778', label: 'builds stored' },
    ],
    why: [
      'A painted weapon promises more than a model usually keeps: sculpted faces, engraved metal, gems that glow. Each of the 18 weapons exists first as one approved picture, seen from the front only.',
      'The pack had to turn every picture into a real mesh that still reads as that picture from the front, and that holds from the back, in a three-quarter view and through a full turn.',
    ],
    what: [
      '18 weapons in 3 sets. Each is a real mesh with 3 levels of detail, in the formats FBX · GLB · BLEND, with its textures as PNG files at 4,096 px (the copies inside each GLB are 2,048 px). The pack holds 18 Blender scenes, 54 GLB files, 54 FBX files and 89 texture files.',
      'Every weapon went through the same round: build, render on one judged stage, judge beside its approved picture, fix. The reviewers name each fault with its place in the frame, and a fault is closed only when a fresh reviewer has seen that one place before and after.',
      'The review page shows each approved picture beside the built front, what changed across the rounds, and the film.',
    ],
    how: [
      { title: 'Build the form, do not read it from reflections', text: 'On polished metal the picture’s light and dark are reflections, not shape. So every broad form there is built from outlines traced in the approved picture, and only fine engraved lines are read from the picture.' },
      { title: 'One stage and one rule for every weapon', text: 'The lights, the exposure and the tone of the judged stage are the same for every weapon. The one thing that differs, the level of the room a mirror sees, is read from each weapon’s own approved picture by a rule, not set by hand.' },
      { title: 'Judge early', text: 'A first round runs as soon as a full-size build shows nothing broken at a glance. The first weapon’s reviewers named far more faults than its builder had, and one of them touched every weapon.' },
      { title: 'Show the build in the film, on the beat', text: 'Each main weapon is built in front of the camera: its outline, its solid shape, its sculpted detail, then its materials. Each step lands on a beat of the music and the camera keeps traveling, so the build is part of the film and not a pause in it.' },
      { title: 'Cut the film to the music as measured', text: 'The track’s tempo and bar lines were measured on the file itself. The film’s parts were then laid on the music’s own phrases: each set’s full line-up arrives on a low hit, and a cut falls on the hit or just before it, never after.' },
    ],
    built: [
      ['Modeling and rendering', ['Blender 5.3.0']],
      ['Formats', ['FBX · GLB · BLEND']],
      ['Textures', ['BaseColor, Normal, ORM, Emissive (Emissive for 17 of the 18 weapons), as PNG files at 4,096 px; the copies inside each GLB are 2,048 px']],
      ['Build and checks', ['Python scripts in the pack’s own repository']],
      ['Review page', ['Plain HTML, one style sheet, one small script; type set in Cinzel and Alegreya Sans']],
    ],
  },
  // From the project's own portfolio entry (Cultist Leader - Portfolio Entry.md, as it came to this site on Dec 9),
  // each figure with its source there. A draft of his to rewrite. The entry's words are kept, in the spelling the
  // rest of this site uses; where a picture's alt text quotes the film's lettering, it is as the film letters it.
  // The film's place carries the film's own alt text and caption, as on the other films' pages. What it is built
  // with is given there as rows of words, not as names, so each group shows its row whole.
  {
    kind: 'study',
    slug: 'cultist-leader',
    sub: 'A painted boss rises in a burning temple, every cut locked to the score.',
    shots: [
      { src: '/media/work/cultist-leader-poster.webp', alt: 'The 30 second film: glimpses of the figure in the dark, the temple lighting on the drop, the model shown as sculpt, wireframe, normals, base color and glow, then the temple in flames and her name.', caption: 'The full film, 30 seconds, cut to its score.', slot: 'video', video: '/media/work/cultist-leader-video.mp4' },
      { src: '/media/work/cultist-leader-1.webp', alt: 'A three-quarter view of the Cultist Leader with a flame above her open hand and a burning staff, the furnace gate glowing behind her.', caption: 'The Revelation at 8.0 seconds, the hall after the drop.' },
      { src: '/media/work/cultist-leader-2.webp', alt: 'A close view of her face and spiked crown with its eye emblem, a thin gold ring behind her head and dagger blades fanned around it.', caption: 'The crown close-up at 10.5 seconds, fires out of focus.' },
      { src: '/media/work/cultist-leader-3.webp', alt: 'The model in the blue, violet and pink of its surface directions on a black stage, one ring of light behind it, labeled NORMALS.', caption: 'The normals look at 16.5 seconds, third of the six.' },
      { src: '/media/work/cultist-leader-4.webp', alt: 'The model in its flat painted color with no lighting on a black stage, a gold ring of light behind it, labeled BASE COLOUR.', caption: 'Base color at 17.5 seconds, the paint with no light.' },
      { src: '/media/work/cultist-leader-5.webp', alt: 'The Cultist Leader seen from the front in the middle of the temple with tall flames rising from the bowls and the floor around her.', caption: 'The Inferno at 25.5 seconds, the whole hall burning.' },
    ],
    proved: [
      { value: '28', label: 'shots in 30 seconds' },
      { value: '15', label: 'bars at 120 beats a minute' },
      { value: '38', label: 'cues on the cut list, 0 mismatches against the beat map' },
      { value: '151,704', label: 'triangles in the model’s rigging file' },
    ],
    why: [
      'The character arrived as a finished game model: nine objects, no skeleton and no animation. She cannot walk, turn her head or raise an arm. The brief was a boss introduction that feels packed for all of its 30 seconds, in a temple of fire, to a score of choir and drums.',
      'The film also had to show what the model is made of, for whoever rigs and lights it next, without stopping the music to do it.',
    ],
    what: [
      'A 30 second film in five scenes: Summoning, Revelation, Anatomy, Inferno and Name. It runs 15 bars at 120 beats a minute and holds 28 shots. The score was locked and measured first, and every shot starts at a bar and beat taken from that map, placed 24 ms ahead of the drum attack so the cut reads on the hit and not after it. The cut list holds 38 cues and was checked against the map with 0 mismatches.',
      'The temple is a long hall of heavy columns with a fire bowl on each, a round dais above a magic circle, two fire channels cut into the floor and a round furnace gate behind her. It was modeled with its light and shadow baked into textures. The fire, the embers, the haze and the light shafts are set from the frame number alone, so the same frame is always the same picture.',
      'In the middle scene the hall drops away and the model is shown six ways, one look on each shout of the score: sculpt, wireframe, normals, base color, glow, and then its nine parts pulled apart and slammed back together. The film is a web page that draws any frame on request, captured frame by frame, which let its 900 frames be drawn in ranges on eleven machines and joined into one.',
    ],
    how: [
      { title: 'Cut ahead of the drum', text: 'Every cut sits on an even frame 24 ms ahead of the measured drum attack. The tempo tracker put the beat 42 ms later, on the body of the drum, so the map was corrected before any shot was planned.' },
      { title: 'A still figure, a moving film', text: 'With no skeleton, the camera, the light, the fire and the eight separate parts carry all of the motion, and 28 shots in 30 seconds keep any one hold short.' },
      { title: 'One look per shout', text: 'The Anatomy scene changes the model’s look on each shout of the score, so the breakdown plays as part of the music and not as a pause in it.' },
      { title: 'Paint beside paint', text: 'Her textures are painted, so the temple was built to sit beside them: big simple shapes, rich color, and light and shadow baked into the stone.' },
      { title: 'One cold color', text: 'The palette is ember orange, molten gold, blood crimson and obsidian black, with a single dim blue from an opening high in the roof so the oranges have something to push against.' },
      { title: 'A page draws it, a recorder films it', text: 'Every frame depends only on its frame number, so any range of the film can be drawn on its own machine and the ranges joined afterwards.' },
    ],
    built: [
      ['Picture', ['three.js 0.187 on WebGL2, drawn frame by frame and captured by a frame-exact recorder']],
      ['Set', ['Blender, with light and shadow baked into textures']],
      ['Fire and smoke', ['Flame and smoke image sequences from Unity Labs, released under CC0']],
      ['Timing', ['A measured beat map of the score and a cue sheet']],
      ['Edit and sound', ['FFmpeg']],
      ['Lettering', ['Cinzel, used under the SIL Open Font License']],
    ],
  },
  // From the project's own portfolio entry (Snow Globe Seasons - Portfolio Entry.md in the portfolio folder of its
  // repository, at its commit `aa33b04` of Dec 4), each figure with its source there. A draft of his to rewrite. The
  // entry's words are kept. The film's place carries the film's own alt text and caption, as on the other films'
  // pages. What it is built with is the entry's four lines, each split at its commas into its names.
  {
    kind: 'study',
    slug: 'snow-globe-seasons',
    sub: 'One cottage under glass, four seasons, and a shake that turns each into the next.',
    shots: [
      { src: '/media/work/snow-globe-seasons-poster.webp', alt: 'A film of 76.8 seconds that moves through winter, spring, summer and fall inside a glass snow globe and ends on four globes in a row.', caption: 'The film: four seasons, seven shakes, cut on the beat.', slot: 'video', video: '/media/work/snow-globe-seasons-video.mp4' },
      { src: '/media/work/snow-globe-seasons-1.webp', alt: 'Close on a snow covered stone cottage with a wreath on its wooden door, a lit street lamp beside it and snow falling.', caption: 'Winter, close on the cottage door and its lit lamp.' },
      { src: '/media/work/snow-globe-seasons-2.webp', alt: 'The stone cottage under a tree in pink blossom, with petals in the air, tulips in the grass and rings on the pond in front.', caption: 'Spring from inside the glass, petals drifting over the pond.' },
      { src: '/media/work/snow-globe-seasons-3.webp', alt: 'The cottage at dusk with a string of glowing paper lanterns running to the tree, sunflowers by a wooden fence and the pond below.', caption: 'Summer in the yard, paper lanterns strung from gable to tree.' },
      { src: '/media/work/snow-globe-seasons-4.webp', alt: 'Three carved pumpkin faces glow orange in a base of dark woven twigs, their light reflected on the table.', caption: 'Fall, close on the carved faces lit inside the base.' },
      { src: '/media/work/snow-globe-seasons-5.webp', alt: 'Three snow globes on a dark table, winter at the left, spring in the middle and summer nearest at the right, with soft lights behind.', caption: 'Three globes in one picture: winter, spring and summer.' },
    ],
    proved: [
      { value: '4', label: 'seasons in one globe' },
      { value: '21', label: 'takes in the film' },
      { value: '7', label: 'shakes on screen' },
      { value: '4,608', label: 'frames, each drawn on its own' },
    ],
    why: [
      'A snow globe earns a second look only when it feels like an object: glass that bends the room behind it, weather that fills the dome and settles again, and a scene small enough to lean in to. The task was one globe that holds four seasons and turns from each to the next when it is shaken, in a browser, with nothing on screen but the globe and the controls needed to use it.',
      'The film had a problem of its own. A first cut kept its distance, and the detail built into each season never reached the viewer. It had to become a film that goes inside the glass.',
    ],
    what: [
      'The piece is a single glass globe on a dark table. Under the dome stand a stone cottage, a street lamp, one tree and a small pond on a carved base. Press Shake, or the space bar, and the globe lifts, the dome clouds over with the weather of its season, and the scene lands in the next one: snow and frost in winter, blossom and tulips in spring, paper lanterns and fireflies in summer, leaves, bats and carved faces glowing in the base in fall. Every season brings its own base, its own air and its own litter on the table around the globe.',
      'The film runs 76.8 seconds in 21 takes, cut on the beats of its own score at 100 beats a minute. It opens close on the cottage in winter and pulls back to the whole globe, then goes inside each season in turn: the cottage door, the blossom from below, the string of lanterns, the lit faces. After summer three globes share the picture, and the last take holds four, shaken in turn until all four seasons stand side by side.',
      'Each of the 4,608 frames is drawn on its own at 60 pictures a second, with 24 samples to a frame and up to 128 where the picture moves fast, behind a 180 degree shutter, so whatever moves blurs as it would in front of a camera. A loop of spring, 8 seconds long, closes on itself for the portfolio card.',
    ],
    how: [
      { title: 'One scene, four seasons', text: 'The cottage, the lamp, the tree and the pond never move. Only the season changes around them, so a viewer knows where to look and reads every change at once.' },
      { title: 'The storm is the transition', text: 'A shake fills the dome with the weather of the season, and the next season is set down behind it. No cut and no fade is needed.' },
      { title: 'Go inside the glass', text: 'The film leaves the whole globe for close takes in every season, at the door, under the blossom, along the lanterns and across the carved faces, and then comes back out.' },
      { title: 'Cut on the beat', text: 'All 17 cuts fall on beats of the score. Each single shake lifts on one bar line and lands on the next, so picture and sound arrive together.' },
      { title: 'End on the whole year', text: 'The film closes on four globes in one picture, each shaken into its next season, so it ends on all four seasons and not back where it began.' },
    ],
    built: [
      ['Rendering', ['three 0.187.0 on WebGL, with shaders written for the glass, the frost and the weather']],
      ['Language and build', ['TypeScript 7.0.2', 'Vite 8.3.8']],
      ['Tests', ['Vitest 4.1.12']],
      ['Film and stills', ['playwright-core 1.59.0 for capture frame by frame', 'sharp 0.35.5 for pictures and their checks', 'meshoptimizer 1.3.0 for packed geometry', 'FFmpeg for the H.264 and AAC encode']],
    ],
  },
  // From the project's own portfolio entry (Crypto DEX App - Portfolio Entry.md, as it came to this site from the
  // project's own build on Dec 14), each figure with its source there. A draft of his to rewrite. The entry's words
  // are kept. The entry has a row for the poster and none for the film, so the film's alt text and caption are put
  // together from its words and from the film as it plays, 64 seconds long. Each decision is split at its first
  // full stop into its title and its text. What it is built with is the entry's four lines, each split at its
  // commas into its names.
  {
    kind: 'study',
    slug: 'crypto-dex-app',
    sub: 'A swap app you can fly through, running on live smart contracts with test coins.',
    shots: [
      { src: '/media/work/crypto-dex-app-poster.webp', alt: 'The whole film: 64 seconds, from a flight down an avenue of data towers to the glass display, through free test coins and a swap of Bitcoin for Ethereum, to the block that holds the swap, a second swap of Solana for Dogecoin and the title Crypto DEX.', caption: 'The film, 64 seconds, drawn from one recorded visit to the network, one frame at a time.', slot: 'video', video: '/media/work/crypto-dex-app-video.mp4' },
      { src: '/media/work/crypto-dex-app-1.webp', alt: 'A flight down an avenue of data towers toward the glass display, still small in the distance, with gold streams of light on the left, blue on the right and loose cubes of data rushing past.', caption: 'The arrival: one flight down the avenue to the display.' },
      { src: '/media/work/crypto-dex-app-2.webp', alt: 'The Bitcoin test coin up close in antique gold: a polished mark, rings of fine circuit lines and a beaded border, beside the words 01 / 07, Bitcoin, Test coin.', caption: 'Each coin face is baked from the project\'s published outline.' },
      { src: '/media/work/crypto-dex-app-3.webp', alt: 'Blue cubes pour out of the ring into the Ethereum coin under the number 15.896, beside the words In block 70,561,540.', caption: 'The coin lands when the network seals the block.' },
      { src: '/media/work/crypto-dex-app-4.webp', alt: 'A gold glass block with its lid open, on a chain of clear blocks, holds the two coins above a card that reads 0.50 BTC for 15.90 ETH, Block 70,561,540, View on explorer.', caption: 'The block that holds the swap, open to anyone.' },
      { src: '/media/work/crypto-dex-app-5.webp', alt: 'The coin chooser on the glass display: seven metal coins in a row, Bitcoin, Ethereum, Solana, Dogecoin, Cardano, Litecoin and Test Dollar, each above its balance in the wallet, with Dogecoin ticked as the coin to receive, beside the words All 42 pairs swapped and verified.', caption: 'Seven coins, any pair, either direction: 42 pairs in all.' },
    ],
    proved: [
      { value: '7', label: 'test coins, each a solid 3D coin' },
      { value: '42', label: 'coin pairs swapped through the app, every one on the public record' },
      { value: '27', label: 'screens, wide and phone' },
      { value: '15', label: 'contract checks, three of them run 2,000 times each on random amounts' },
    ],
    why: [
      'Swap apps move real value, yet most of them look like a form: two boxes and a button. Nothing on the screen shows that a swap leaves your wallet, crosses a network and is sealed in a block. The few sites that do build a 3D world tend to be showpieces that cannot swap anything.',
      'The brief was to make both true at once: the best looking swap app that could be built in a browser, and proof that it really works.',
    ],
    what: [
      'A swap app that is a place. The screen is a curved sheet of glass standing in a city made of moving data. Two metal coins hang in front of it, with a frosted Swap key between them. Press the key and the coin pours into a ring of light, a transaction climbs to an arch of blocks overhead, and the block that seals it lights up and names its number.',
      'Under the picture are real contracts on the Base Sepolia public test network: one pool that holds all seven coins and prices any pair in a single step, a tap that hands a new visitor test coins once a day, and a reader that gives the app everything it shows in one call. A visitor needs no wallet and no sign-up. The app makes a guest wallet in the browser, pays the network fee for it, and links every receipt to the public record of that transaction.',
      'The showcase film is drawn from one recorded visit to that network, one frame at a time. Every swap in it happened, and every line of text that claims something was checked against the recording or the repository on the day.',
    ],
    how: [
      { title: 'One pool for seven coins', text: 'A single contract prices any coin against any other from one set of reserves, so all 42 directions work in one step and the pool screen can show every store at once.' },
      { title: 'The network decides the picture', text: 'Nothing on the display is scripted. The coin lands when the block is sealed, so a slow block is a long wait and a refused swap is shown as refused.' },
      { title: 'A guest wallet by default', text: 'The first swap takes under a minute in a brand-new browser, with a wallet of your own as an option for people who have one.' },
      { title: 'Logos from their sources', text: 'Each coin face is baked from the project\'s own published outline, and coins owned by companies were left out.' },
      { title: 'Practice mode says so', text: 'If the network does not answer, the app runs on its own practice chain, labels itself in every place that names the mode, and shows no link to a public record.' },
      { title: 'A film that cannot drift from the app', text: 'The film replays the recorded visit through the app\'s own code, and the render stops if a frame differs from what the recording says happened.' },
    ],
    built: [
      ['Picture', ['three.js', 'WebGL shaders written for this build', 'a baking tool for the coin faces']],
      ['Network', ['Solidity contracts built and checked with Foundry', 'viem in the page', 'Base Sepolia', 'a public block explorer']],
      ['Site', ['Vite', 'plain JavaScript and CSS', 'no interface framework']],
      ['Checks', ['a gate per build phase that drives the built site in a headless browser', 'a pixel-for-pixel repeat test', 'an acceptance list run by keyboard alone']],
    ],
  },
  // From the project's own portfolio entry (the-carcass-portfolio-entry.md, as it came to this site on Dec 2), each
  // figure with its source there. A draft of his to rewrite. The entry's words are kept less one sentence, the one
  // that says who supplied the music. The film's place carries the film's own alt text and caption, as on the other
  // films' pages. The entry has a row for the poster and none for the film, so those two are put together from its
  // words. The film here is the copy at 1920 by 1080 and 30 frames a second: the entry's sizes are the master's.
  {
    kind: 'study',
    slug: 'the-carcass',
    sub: 'Six places in a land that should not exist, and one rise that shows what it is.',
    shots: [
      { src: '/media/work/the-carcass-poster.webp', alt: 'The whole film: about three minutes through six places, then one rise from the last lake through the cloud to orbit, with a voice, music and every spoken line on screen as it is said.', caption: 'The film, about three minutes, with its sound and its words on screen.', slot: 'video', video: '/media/work/the-carcass-video.mp4' },
      { src: '/media/work/the-carcass-1.webp', alt: 'Low over wet sand and shallow water at low tide, with huge curved stone ribs arching overhead into haze.', caption: 'Low tide in the strait, under the ribs.' },
      { src: '/media/work/the-carcass-2.webp', alt: 'Lava pours from a wide dark opening in a rock wall and runs down in a bright orange stream to a lake of fire.', caption: 'The vessel mouth and its lava fall.' },
      { src: '/media/work/the-carcass-3.webp', alt: 'Pale, long necked animals bend to drink in a shallow channel in warm haze, with rocks in the foreground.', caption: 'The pale herds feeding in the channel.' },
      { src: '/media/work/the-carcass-4.webp', alt: 'Heavy, pale animals lie in red and white salt flats among thin red stalks under a flat gray sky.', caption: 'The heavy ones in the red salt flats.' },
      { src: '/media/work/the-carcass-5.webp', alt: 'From orbit, a vast skeleton lies across a blue and green planet, with cloud, a storm and a small moon.', caption: 'From orbit, the land is a body.' },
    ],
    proved: [
      { value: '3840×2160', label: 'the size of every frame of the master' },
      { value: '60', label: 'frames a second, each computed in code' },
      { value: '6', label: 'places, then one rise from the ground to orbit' },
      { value: '34', label: 'approved pictures the build was held to' },
    ],
    why: [
      'A film of a world like this is normally filmed, painted or made in a studio’s own tools. The aim here was to make it as a program: storm seas, a lake of lava, weather, herds of animals and a planet seen from orbit, all drawn in a web scene, and still have it read as a film and not as a demo.',
      'It also had to hold a viewer for about three minutes with a voice. That means the picture, the narration and the music have to arrive together, the spoken words have to be on screen for anyone watching without sound, and the last shot has to pay off everything before it.',
    ],
    what: [
      'The Carcass is a narrated film of about three minutes at 3840 by 2160 and 60 frames a second. It visits six places: a strait under stone ribs, a lake of fire under a black skin, a shelf of pits that breathe, red salt flats, a ridge above the storm and a lake with no bottom. Each has its own animals, weather and light. Then the camera rises from the last lake, without a cut, through the cloud and out to orbit.',
      'None of it is footage. A web scene draws every frame, one at a time: the land, the water, the lava, the animals, the lightning, the cloud and the planet. The shapes, the motion and the light are code. The build was held to 34 approved pictures, five for each place and four for the rise, and each place was judged against its pictures, round after round.',
      'A voice speaks over the film and its words appear on screen in time with it, on a background made for this film.',
    ],
    how: [
      { title: 'Every frame is computed', text: 'The film is a program. A frame is drawn from its time, so the film can be drawn in pieces and joined.' },
      { title: 'Held to approved pictures', text: 'Before anything was built, 34 pictures were approved: five for each of the six places and four for the rise. The build was judged against them, place by place.' },
      { title: 'A voice, and its words on screen', text: 'The narration is short and plain. Every spoken line is shown on screen as it is said, so the film works with the sound off.' },
      { title: 'One rise, no cut', text: 'The last shot starts at the surface of the lake and ends in orbit in a single move. Only then does the land show what it is.' },
    ],
    built: [
      ['Scene', ['TypeScript', 'three.js', 'WebGL', 'GLSL shaders']],
      ['Drawing the frames', ['Node.js', 'Playwright', 'A browser without a window']],
      ['Film and pictures', ['ffmpeg', 'H.264', 'AAC', 'WebP']],
      ['Site', ['Vite']],
      ['Checks', ['Vitest', 'The gates in tools/']],
    ],
  },
  // From the project's own portfolio entry (Galactic War - Portfolio Entry.md in the portfolio folder of its
  // repository, as it came to this site on Dec 2), each figure with its source there. A draft of his to rewrite. The
  // entry's words are kept. The film's place carries the film's own alt text and caption, as on the other films'
  // pages. What it is built with is given there as rows of words, not as names, so each group shows its row whole.
  // The film here is the copy at 1920 by 1080: the size among the figures is the master's, as its label says.
  {
    kind: 'study',
    slug: 'galactic-war',
    sub: 'Two fleets, one dying star, no words. A film cut to its music, bar by bar.',
    shots: [
      { src: '/media/work/galactic-war-poster.webp', alt: 'The whole film with its music, from the first view of the star to the wreck field.', caption: 'The finished film, 2 minutes 17 seconds, at 60 frames a second.', slot: 'video', video: '/media/work/galactic-war-video.mp4' },
      { src: '/media/work/galactic-war-1.webp', alt: 'A green dish on a long boom gathers streams of light from the face of a white star.', caption: 'The collector drinks the light of the last star in reach.' },
      { src: '/media/work/galactic-war-2.webp', alt: 'Dark angular warships with green engines pass in formation, seen from astern.', caption: 'The Builders’ fleet under way, armor dark and engines green.' },
      { src: '/media/work/galactic-war-3.webp', alt: 'Bright bladed ships with violet light sweep past the white star and its shield bands.', caption: 'The Arrivals come in, all blades, mirrors and violet light.' },
      { src: '/media/work/galactic-war-4.webp', alt: 'The Builders’ guns in the foreground point at the Arrivals flagship across open space under the star.', caption: 'Two fleets hold their fire across a narrow stretch of space.' },
      { src: '/media/work/galactic-war-5.webp', alt: 'Two dark wrecked flagships drift among debris in front of a pale band of stars.', caption: 'After the star goes out, only the wrecks are left.' },
    ],
    proved: [
      { value: '8,222', label: 'frames, each drawn offline' },
      { value: '39', label: 'shots in seven scenes' },
      { value: '3840×2160', label: 'master frame size, at 60 frames a second' },
      { value: '2:17', label: 'running time' },
    ],
    why: [
      'A battle between two fleets is easy to make loud and hard to make clear. With no narration and no text on screen, the picture alone has to say who is who, what is at stake and why the first shot matters. Both sides also had to be original designs that owe nothing to any existing ship or setting.',
      'The film also had to hold up at 3840 by 2160 and 60 frames a second, where every thin line, every bolt and every flying plate is seen at full size. A scene this heavy cannot be played and recorded live at that size, so it had to be drawn one frame at a time and come out the same on every run.',
    ],
    what: [
      'One 3D world holds everything: a star ringed by shield bands and a collector that drinks its light, the Builders’ fleet in dark angular armor with green light, the Arrivals’ fleet in mirror-bright blades with violet light, and the debris of older wars around them. Seven scenes are staged in that world: the star, the fleets, the standoff, the escalation, the duel, the ember and the aftermath.',
      'The music was measured first. Its tempo and bars were mapped, and each of the 39 shots was given a place on that grid, so cuts and blows land on the music without any later retiming. The film uses 2 minutes 17 seconds of the track, with one join in the music at the start of the duel.',
      'Every frame is a function of its frame number. Camera moves, bolts, blasts, fire and wreckage are all computed from the frame count, never from a running clock, so any frame can be drawn alone and drawn again with the same result. The whole film was drawn that way on a desktop graphics card, frame by frame, and joined to the final mix.',
    ],
    how: [
      { title: 'Music before picture', text: 'Shot lengths came from the bar grid of the track. The cut was timed against the music with the approved design pictures before any scene was built.' },
      { title: 'One scene before seven', text: 'The standoff was built first and in full. Light, color, lens and camera were settled there, and the other six scenes inherited that world.' },
      { title: 'Two fleets a viewer can tell apart in one glance', text: 'Green and hard edges for the Builders, violet and blades for the Arrivals, white for the star. Any object in any frame belongs plainly to one of the three.' },
      { title: 'Restraint, then release', text: 'The film holds on a standoff, spends one shot and lets the tension build. The duel is the only stretch where it lets go.' },
      { title: 'Frames from the frame number', text: 'Nothing in the picture depends on real time. That made an offline render possible, and it made any single frame repeatable for checking.' },
      { title: 'Judged at the size it ships', text: 'Every shot was inspected at 3840 by 2160, pixel for pixel, and the last round of fixes was made there, not on a small preview.' },
    ],
    built: [
      ['3D and picture', ['three 0.187.0, custom shaders, one grade and lens pass for the whole film']],
      ['Motion and timing', ['gsap 3.15.1, a cut list generated from the music map']],
      ['Language and build', ['TypeScript 7.0.2, Vite 8.3.8']],
      ['Rendering', ['frame capture with playwright-core 1.59.1, sharp 0.35.5 for stills and checks, ffmpeg for the encode, an offline render at 3840 by 2160 and 60 frames a second on a desktop graphics card']],
      ['Sound', ['a supplied music track, measured for tempo, bars and hits']],
    ],
  },
  // From the project's own session, Nov 28 (Solar System Fly-Through - Portfolio Entry.md in the portfolio folder of
  // its repository), each figure with its source there. A draft of his to rewrite. The entry's words are kept.
  {
    kind: 'study',
    slug: 'solar-system-fly-through',
    sub: 'One unbroken flight from the Sun to Neptune, drawn frame by frame in a browser.',
    shots: [
      { src: '/media/work/solar-system-fly-through-poster.webp', alt: 'The whole film: a three minute flight past nine worlds, from the surface of the Sun to the far side of Neptune, with narration, music and each word on screen as it is spoken.', caption: 'The film, three minutes, with its sound and its subtitles.', slot: 'video', video: '/media/work/solar-system-fly-through-video.mp4' },
      { src: '/media/work/solar-system-fly-through-1.webp', alt: 'The whole Sun as a granulated orange sphere with dark spots, a ragged corona and loops of plasma at its edge.', caption: 'The Sun, whole, as the flight begins to pull away.' },
      { src: '/media/work/solar-system-fly-through-2.webp', alt: 'Earth from space with the Americas under swirls of cloud, a green aurora on its upper edge and the Moon small beyond it.', caption: 'Earth, whole, with its aurora and the Moon beyond.' },
      { src: '/media/work/solar-system-fly-through-3.webp', alt: 'A low flight over a canyon system on Mars, with layered cliffs in rust and shadow under a dusty horizon.', caption: 'Mars from just above its canyons, in dusty light.' },
      { src: '/media/work/solar-system-fly-through-4.webp', alt: 'Jupiter with cream and rust bands and its great red storm, a small moon and its shadow beside it, the Milky Way behind.', caption: 'Jupiter, whole, with one moon and its shadow crossing.' },
      { src: '/media/work/solar-system-fly-through-5.webp', alt: 'Neptune as a deep blue world with white streaks of cloud, a pale moon to its left and the Sun as a small bright star.', caption: 'Neptune, whole, with the Sun reduced to a star.' },
    ],
    proved: [
      { value: '9', label: 'worlds, each seen whole and from just above its surface' },
      { value: '5,400', label: 'frames in the three minute film, thirty for each second' },
      { value: '19', label: 'spoken lines, each word shown at the moment it is said' },
      { value: '60', label: 'scored review rounds' },
    ],
    why: [
      'A flight through the solar system is usually cut together from separate shots. This one had to be a single flight with no cut between worlds: nine very different worlds, each matching a picture that was approved before any code was written, all drawn by one program that runs in a web browser.',
      'Each world also had to hold up twice in the same shot. First whole, from far away. Then from just above its surface.',
    ],
    what: [
      'A program that draws the solar system as one continuous flight. The camera comes to a world, holds, dives to the surface, rises and leaves for the next. It does that nine times, from the Sun to Neptune, then keeps going and looks back. The worlds, their weather and their light are written as shader code. Nothing is filmed.',
      'The film is not a recording of a screen. Every frame is drawn on its own, as the average of many samples spread across each pixel and across the time the shutter is open. That gives real motion blur, and it means any frame can be drawn again, exactly the same, at any size. The film was made at 1920 by 1080 and thirty frames a second, and the same program draws it again at 3840 by 2160 and sixty frames a second.',
      'A narration of nineteen lines runs over one piece of music. Each word comes onto the screen at the moment it is spoken, on a haze of violet, with no box around the words.',
    ],
    how: [
      { title: 'Pictures first', text: 'Every world had two approved pictures before any code: one of the whole world, one from just above its surface. The code was written to match them, and the review rounds judged the film beside them.' },
      { title: 'One flight, no cuts', text: 'The camera never lands and there is no cut between worlds. The change from the whole world to its surface happens at the peak of each dive, with nothing covering it, while the place stays in view.' },
      { title: 'Every frame drawn on its own', text: 'The film is drawn one frame at a time and is not captured from a running screen. The same frame comes out the same every time, so the film can be drawn again at a larger size without changing the cut.' },
      { title: 'Motion blur from the shutter', text: 'A frame is the average of its samples, each placed at its own moment while the shutter is open. The sky is drawn at the middle of the shutter, so stars stay points while the camera turns.' },
      { title: 'Words without a box', text: 'The subtitles sit on a soft violet haze and each word appears as it is spoken, so the picture stays whole under them.' },
    ],
    built: [
      ['Picture', ['Three.js', 'WebGL', 'GLSL shaders', 'TypeScript']],
      ['Motion', ['GSAP for the camera rig', 'A fixed seed for every random value']],
      ['Film', ['Frame by frame capture in the browser with WebCodecs', 'FFmpeg for the joins']],
      ['Build and tests', ['Vite', 'Vitest', 'Playwright']],
      ['Sound', ['Narration', 'One music track', 'Subtitles timed to each spoken word']],
    ],
  },
  // From the project's own session, Nov 26 (Cyberpunk Car Showcase - Portfolio Entry.md in the portfolio folder of
  // its repository), each figure with its source there. A draft of his to rewrite. The film is the cut without the
  // prompt (BRIEF.md, Open 33: no project says an AI agent built it). The entry's words are kept, but for one phrase:
  // where it says the loop and the screenshot are "in this folder", the page says they are on the project's card.
  {
    kind: 'study',
    slug: 'cyberpunk-car-showcase',
    sub: 'A supercar in the rain on a neon rooftop, drawn frame by frame to its own score.',
    shots: [
      { src: '/media/work/cyberpunk-car-showcase-poster.webp', alt: 'A film of 46 seconds with music: a dark supercar on a rain soaked neon rooftop wakes its lamps, the camera moves in close over the paint, a wheel, the deck water and a headlamp, the engine starts and stops, and the camera pulls back to the opening view.', caption: 'The film, 46 seconds, with its music and the engine.', slot: 'video', video: '/media/work/cyberpunk-car-showcase-video.mp4' },
      { src: '/media/work/cyberpunk-car-showcase-1.webp', alt: 'Close on a curved body panel lit pink and violet by the billboard, covered in rain beads, with a sharp reflected edge across it.', caption: 'Rain beads on the paint under the billboard’s light.' },
      { src: '/media/work/cyberpunk-car-showcase-2.webp', alt: 'Close on a front wheel with dark spokes and a red caliper, rain on the tire and water spraying off the wet deck beside it.', caption: 'The front wheel, wet, with water on the deck.' },
      { src: '/media/work/cyberpunk-car-showcase-3.webp', alt: 'Low across the wet deck, the billboard’s pink and violet reflection breaks up in rings and ripples as the bass hits.', caption: 'The deck water breaks up on a bass drop.' },
      { src: '/media/work/cyberpunk-car-showcase-4.webp', alt: 'Close on a headlamp: two round projectors behind wet glass and a bright white running light bending across the front.', caption: 'Inside the headlamp, rain beads on the glass.' },
      { src: '/media/work/cyberpunk-car-showcase-5.webp', alt: 'The car from low behind, red tail lamps lit, exhaust steam rising into the rain against neon towers and the billboard.', caption: 'Engine running, the exhaust plume rising into the rain.' },
    ],
    proved: [
      { value: '46', label: 'seconds of film, opening and closing on one picture' },
      { value: '2,760', label: 'frames at 60 a second, each computed in code' },
      { value: '23', label: 'bars of music at 120 beats a minute, the film’s clock' },
      { value: '175', label: 'measured bass hits that the water on the deck follows' },
    ],
    why: [
      'The film is meant to stop someone who has scrolled past a thousand slick car videos, and to hold up when they replay it to work out whether it is real. The setting can be impossible, a city with more signs and more layers than any city has, but the rain, the wet concrete, the paint and the light have to behave the way they do on camera.',
      'It also has to work as one piece. It plays muted at first and loops, so the last frame must lead back into the first with no seam. The music, the engine and the picture have to agree to the frame: a cut on a downbeat, the water answering each bass hit, the exhaust answering each rev. And rain, grain and dark gradients are the first things a video upload destroys, so the picture has to survive being compressed.',
    ],
    what: [
      'Cyberpunk Car Showcase is a film of 46 seconds at 1920 by 1080 and 60 frames a second, with music. A mid-engine supercar is parked across the bay lines on the open top deck of a multistory parking garage, at night, in heavy rain, among towers of neon signs and a large animated billboard. The car sits dark, its lamps wake in stages, and the camera moves in close over beads on the paint, a front wheel, the water on the deck, a headlamp and a grille. The engine starts, the exhaust plume sweeps the rain aside, the engine stops, and the camera pulls back to the opening picture so the film loops.',
      'None of it is footage. A web scene draws every frame: the car, built in code; the deck with its puddles, drains, rails and light poles; the city, its signs and billboard; layered rain with splashes, ripples, beads and run-off; ray marched haze and beams; and a lens with depth of field, oval bokeh, glare, grain and a grade. Apart from three free texture sets and three open fonts, everything in the picture is made in the repository, and no sign carries a real brand.',
      'The music sets the time. The score, with the engine recording mixed in, is mapped to bars and beats, and two tables measured from it drive the picture: one of bass hits for the water and one of engine speed and level for the car and the air behind it. Nothing in the scene keeps a clock of its own. In the opening and closing wide shots the billboard, the signs and two light strips on the parapet brighten on bass hits of the score; in the close-ups and the loop they hold steady. The same scene also gives the separate 9 second loop and the screenshot on this project’s card, both starting from the film’s hero pose.',
    ],
    how: [
      { title: 'The score is the clock', text: 'The picture is built to the score, never the other way around: 23 bars at 120 beats a minute, scenes changing on phrase boundaries and shots on downbeats. Every cue is written as a bar and a beat, compiled to frames and checked against the map of the music.' },
      { title: 'The water follows the bass', text: '175 hits measured from the score, five of them large sub bass drops, send rings out from the tires and throw small drops off the deck. The biggest picture in the film goes to the strongest drop, at 36.005 seconds.' },
      { title: 'The engine is read, not animated', text: 'Engine speed comes from the firing frequency of the recorded take, from the start at 30 seconds to the stop at 37. It drives the exhaust jet, the plume, the rain swept through it and the beads shaken loose. The true body roll on start is about 0.05 degrees, under a pixel, so it is one of only two numbers allowed to go past physics, and it is declared as such.' },
      { title: 'A lens that behaves like a lens', text: 'Focal lengths come only from 24, 35, 50, 85 and 100 mm, with an anamorphic oval aperture. Depth of field comes from sampling the aperture, not from a blur filter, and focus is pulled, never snapped.' },
      { title: 'One pose opens, closes and starts the loop', text: 'The hero pose at 6.5 seconds is the frame the screenshot and the 9 second loop start from. The film opens and closes on one composition, and the loop’s camera passes through that exact pose at both ends with matching speed and acceleration, so it joins with no dissolve.' },
      { title: 'A frame is a function of its time', text: 'No randomness and no wall clock touch a pixel: every system runs from one seed and is periodic over the film. For a given build of the scene and render setting, any frame drawn alone gives the same image as the same frame drawn in sequence, so the film could be drawn in parts and joined.' },
    ],
    built: [
      ['Scene', ['TypeScript', 'three.js', 'WebGL 2', 'GLSL shaders', 'GSAP for easing']],
      ['Time and music', ['A map of the score in bars and beats', 'Measured tables of bass hits and engine speed', 'Python with NumPy and SciPy']],
      ['Drawing the frames', ['Node.js', 'Playwright', 'A browser without a window', 'Software WebGL']],
      ['Film and pictures', ['ffmpeg', 'H.264', 'AAC', 'WebP', 'An MP4 muxer in the page for export']],
      ['Site', ['Vite', 'Plain HTML and CSS Modules']],
      ['Checks', ['Vitest', 'The harness gates in tools/']],
    ],
  },
  // From its own repository, Nov 24: README.md, kit/02A-PRODUCT.md, kit/02B-WORLD.md and config/showcase.json, each
  // figure from there. A draft of his to rewrite. The film is the cut without the prompt, which opened on a tool's
  // prompt box (BRIEF.md, Open 33: no project says an AI agent built it).
  {
    kind: 'study',
    slug: 'kestrel',
    sub: 'Fleet control for warehouse robots: a live 3D floor, the platform around it and the site that sells it.',
    shots: [
      { src: '/media/work/kestrel-poster.webp', alt: 'A film of the product cut to music: the robots on the floor, the fleet overview, a fault dispatched to a technician, an aisle closed on the map, the analytics, the site and the phone, ending on the Kestrel name over the floor.', caption: 'The product film, cut bar by bar to its music.', slot: 'video', video: '/media/work/kestrel-video.mp4' },
      { src: '/media/work/kestrel-1.webp', alt: 'The Kestrel home page: the headline “Keep every robot moving.” beside a 3D warehouse floor with an obstruction flagged in aisle 05, and a row of customer marks under it.', caption: 'The site that sells it, with the live floor as its hero.' },
      { src: '/media/work/kestrel-2.webp', alt: 'The fleet overview: figures for robots online, tasks per hour, on-time delivery and battery across the top, the 3D floor in the middle, a queue of what needs attention and the fleet list at the right.', caption: 'The overview: the floor, the queue and the fleet.' },
      { src: '/media/work/kestrel-3.webp', alt: 'The page of one robot, T-09, at 13 percent battery: a close view of it on the floor, its status, charts of its battery, speed and tasks over the shift, its task history and event log.', caption: 'One robot’s page, from its status to its event log.' },
      { src: '/media/work/kestrel-4.webp', alt: 'The map with aisle 05 south closed by an obstruction: the closed aisle hatched in red on the floor, and a table of every aisle with its traffic, its robots and a control to close it.', caption: 'An aisle closed on the map. Robots route around it.' },
      { src: '/media/work/kestrel-5.webp', alt: 'The analytics screen: tasks per hour, battery levels now, the share of the fleet in each state, alerts by kind, on-time delivery against its target and the five busiest aisles.', caption: 'Analytics for the shift, all from the simulation.' },
    ],
    proved: [
      { value: '38', label: 'robots on one simulated floor' },
      { value: '15', label: 'pages, seven of the site and eight of the platform' },
      { value: '106', label: 'cues placed on the music' },
      { value: '3,255', label: 'frames of film, drawn by the product’s own code' },
    ],
    why: [
      'A warehouse that runs robots needs one place that shows the whole floor and says plainly what needs a person. The bar was a product that reads as a real company’s: the platform and the site that sells it, on one design system and one simulated fleet, finished down to type, spacing, motion, empty states and small screens.',
      'Kestrel is a portfolio concept. The company, its customers and every figure it shows are made up, and the site says so in its footer.',
    ],
    what: [
      'The platform is a live 3D floor of a warehouse at night, with 38 robots at work on it: 28 tote carriers and 10 pallet movers, between racks, charging docks, dock doors and pack-out stations. Beside it are a queue of what needs attention and screens for robots, tasks, alerts, maps, analytics and settings. A fault can be sent to a technician, an aisle closed so that robots take another route, and a robot followed from the queue to its own page.',
      'The site sells it, with pages for the product, customers, pricing, a changelog, a live demo and its design system. Its hero is the same live floor.',
      'The fleet is simulated in the browser from a fixed seed, so nothing talks to a server and every number on screen comes from the simulation. The product film and the card’s loop are drawn by the product’s own code, frame by frame at 3840 by 2160, and the loop’s frame after its last is its first frame exactly.',
    ],
    how: [
      { title: 'One world, drawn everywhere', text: 'One class draws the floor in the site’s hero, in the platform, in the film and in the loop, so all four show the same warehouse, lit the same way.' },
      { title: 'A fleet from a fixed seed', text: 'The simulation runs from one seed with no server behind it. The film and the loop come out the same picture on every capture, and any frame can be drawn alone.' },
      { title: 'Color means the robot’s state', text: 'The accent means working, selected or the main action. Amber and red appear only when something needs a person. No state is shown by color alone: each has its own icon and a label.' },
      { title: 'Hover set in code, not in CSS', text: 'Hover and pressed styles come from state the components set from pointer events, so the cursor in the film gets the same answer a visitor’s does.' },
      { title: 'Cut to the music by numbers', text: 'The track is mapped to bars and beats, and every cut, press and camera move is a cue on that map. A check fails on any cue that names a hit the music does not have there.' },
    ],
    built: [
      ['3D', ['three.js', 'WebGL', 'Maps and textures generated for it']],
      ['Interface', ['React 19', 'TypeScript', 'GSAP', 'One design system in dark and light']],
      ['Build and hosting', ['Vite', 'Static files on Vercel']],
      ['Film and loop', ['Playwright', 'Headless Chromium', 'ffmpeg']],
      ['Testing', ['Vitest', 'axe-core']],
    ],
  },
  // From the project's own session (portfolio/SUNFLOWER-ENTRY.md in its repository, Nov 23), each figure with its
  // source there. A draft of his to rewrite. The video is his newer one since Nov 25, the cut with the wind in its
  // last shot, and no newer one exists (checked against its repository, Dec 4).
  {
    kind: 'study',
    slug: 'sunflower',
    sub: 'One sunflower and fifteen days of sky, drawn frame by frame to one piece of music.',
    shots: [
      { src: '/media/work/sunflower-poster.webp', alt: 'A film of 2 minutes 7 seconds in which one sunflower grows from bare soil to an open flower, through frost and a storm, and ends above a field at sunset, with music.', caption: 'The whole film with its music, from soil to field.', slot: 'video', video: '/media/work/sunflower-video.mp4' },
      { src: '/media/work/sunflower-1.webp', alt: 'A sunflower seedling with two seed leaves stands beside its split seed husk on dark, crumbly soil under a low sun.', caption: 'The seedling at sunrise, beside the husk it left behind.' },
      { src: '/media/work/sunflower-2.webp', alt: 'Frost crystals cover the tip and the leaves of the young plant, seen close against a pale sun in the mist.', caption: 'The frost hold: ice on the growing tip, sun behind.' },
      { src: '/media/work/sunflower-3.webp', alt: 'The young sunflower stands in a puddle on wet soil while heavy rain falls from a dark sky, lit for a moment by lightning.', caption: 'The storm hold: the plant stands still in the rain.' },
      { src: '/media/work/sunflower-4.webp', alt: 'The sunflower is fully open and faces the camera, its petals lit from behind by a low sun, with a field of sunflowers out of focus behind it.', caption: 'The flower fully open in the light of the evening.' },
      { src: '/media/work/sunflower-5.webp', alt: 'Seen from above, a field of sunflowers runs to a ridge on the horizon where the sun is setting, with the film’s own plant in front.', caption: 'The field at sunset as the camera rises over it.' },
    ],
    proved: [
      { value: '3,810', label: 'frames, each computed from its number' },
      { value: '15', label: 'days of sky over one plant' },
      { value: '47', label: 'cues placed on the music' },
      { value: '1,500', label: 'disc florets in the flower head' },
    ],
    why: [
      'A time lapse and a piece of music keep different time. A sunflower needs a season and the film has two minutes, yet the picture only works when its events land where the music does: a sunrise on a bar line, the bud opening on the loudest bar. No camera in a field can be asked for that.',
      'The film also has to stop. When the frost comes and when the storm breaks, the time lapse gives way to real time and the plant must not grow at all, then carry on as if nothing had paused. All of it has to hold without a cut between the days, without nights long enough to lose the picture, and with each frame coming out the same every time it is drawn.',
    ],
    what: [
      'Sunflower is a film of 2 minutes 7 seconds at 1920 by 1080 and 30 frames a second. One sunflower grows from bare soil to an open flower while the sky runs through fifteen days. Twice the time lapse stops and the plant stands still in real time, once under frost and once in a storm, and the film ends above a field at sunset.',
      'None of it is footage. A web scene draws every frame: a plant grown along a skeleton, with its stem, 24 leaves, hairs, a bud, 34 ray florets and 1,500 disc florets set out by the golden angle; soil, a field of sunflowers and the far land; a sky whose sun, moon, stars and clouds all follow one clock; rain, mist and frost; and a lens with focus, glare and a grade. Apart from one soil scan, everything in the picture is drawn by the code or read from maps made for the film.',
      'The music sets the time. The track is mapped to bars and beats, and each event of the film is written as a bar and a beat in a cue sheet that is compiled against that map. The plant has a clock of its own, which stands still in the two holds while the sky runs on. The frames are drawn one by one in a browser without a window, joined into the film and set to the track. The same scene also plays live on a web page, where the camera can be swung around the plant.',
    ],
    how: [
      { title: 'Bars and beats, not seconds', text: 'Every event is placed as a bar and a beat of the track, at 140 beats a minute, and compiled to frames. All 15 sunrises cross the horizon on a bar line, and the bud begins to open on bar 57, the loudest bar of the track.' },
      { title: 'Growth stops in the weather', text: 'In the frost and in the storm, 8 bars each, the plant’s clock stands still to the frame. Frost and rain arrive and leave inside their holds, so the time lapse never shows them.' },
      { title: 'One camera move, four cuts', text: 'The film cuts four times, on the downbeats of bars 19, 21, 23 and 25, to three close shots of the frozen seedling and back. Everywhere else the camera is one unbroken move, from the soil to above the field.' },
      { title: 'Nights shorter than a second', text: 'Each of the 14 nights lasts 0.86 to 0.96 seconds and the sun goes no deeper than 14 degrees, so a glow always stays on the horizon.' },
      { title: 'A frame is a function of its number', text: 'Any frame can be drawn alone and gives the same pixels, so the film was drawn in parts on 12 machines side by side and joined. Nothing is made after loading: every program, texture and buffer exists before frame 0.' },
      { title: 'Rules as commands', text: 'Each rule of the film is a command that measures the film and fails when the rule is broken: nothing grows in a hold, no night runs long, every sunrise sits on its bar line, the film cuts only on its four frames.' },
    ],
    built: [
      ['Scene', ['TypeScript', 'three.js', 'WebGL 2', 'GLSL shaders']],
      ['Time and music', ['A map of the track in bars and beats', 'A cue sheet compiled against it', 'Python with NumPy and SciPy']],
      ['Drawing the frames', ['Node.js', 'Playwright', 'Chromium without a window', 'A software renderer in place of a graphics card']],
      ['Film and pictures', ['ffmpeg', 'H.264', 'AAC', 'WebP']],
      ['Site', ['Vite', 'Plain HTML and CSS']],
      ['Checks', ['Vitest', 'The film’s own rule checks']],
    ],
  },
  // From its repository, Nov 26: README.md, kit/ and kit/PROGRESS.md, each figure from there. A draft of his to rewrite.
  // The film is the cut with no opening, which began on a tool's prompt box (BRIEF.md, Open 33).
  {
    kind: 'study',
    slug: 'halation-v2',
    sub: 'The same game, rule for rule, drawn as a real 3D world.',
    shots: [
      { src: '/media/work/halation-v2-poster.webp', alt: 'The ship, ringed in blue light on the wet deck, in the middle of a crowd of orange box machines and purple chevrons, with sparks flying off the far wall.', caption: 'The film: one run of the game, cut on the beats of its music.', slot: 'video', video: '/media/work/halation-v2-video.mp4' },
      { src: '/media/work/halation-v2-1.webp', alt: 'Close beside the ship as it skims the deck, firing yellow shots past a round gray machine, its plumes and hull reflected in the wet metal.', caption: 'The ship as a machine, with a dormant well beside it.' },
      { src: '/media/work/halation-v2-2.webp', alt: 'The game from its own tilted camera, with the score and the multiplier at the top: the ship fires into purple chevrons as two bursts of purple and green sparks go off.', caption: 'The game as it is played, from its own camera.' },
      { src: '/media/work/halation-v2-3.webp', alt: 'A swarm of orange box machines bursting into sparks around the ship, which fans yellow shots into them, the multiplier at x120.', caption: 'A crowd of drifters coming apart.' },
      { src: '/media/work/halation-v2-4.webp', alt: 'Low on the deck, a green serpent’s armored head and the links of its tail beside a purple burst, as the ship flies past firing.', caption: 'A serpent, seen from the deck.' },
      { src: '/media/work/halation-v2-5.webp', alt: 'The game on a tablet, held sideways, with a thumb stick at each lower corner and a pause button at the top right.', caption: 'On a tablet, with its touch controls.' },
    ],
    proved: [
      { value: '48 of 48', label: 'test runs play exactly as the first version' },
      { value: '993', label: 'tests, all passing' },
      { value: '584,589', label: 'spawns checked for fairness, 0 breaches' },
      { value: '10', label: 'kinds of enemy, each a machine of its own' },
    ],
    why: [],
    what: [
      'Halation is a twin-stick arena shooter for the browser. One ship, a walled arena, and enemies that warp in without end, alone at first and then in surges. Shards raise the multiplier and the weapon through its five tiers, and a bomb clears the arena but scores nothing. It plays with a mouse and keyboard, a keyboard alone, a gamepad or touch.',
      'Version two keeps every rule and every number of the first and changes the picture. The flat neon lines became a real 3D world: dark machined plates under a film of water, channels of light in the seams, a wall of light at the far edge, and every enemy a solid machine that hovers over its own reflection. The camera is tilted, so the fight still reads like a map and now shows height.',
      'The film is made from the real game. One run of the game’s own simulation from a fixed seed is drawn frame by frame by the game’s renderer, at 1920 by 1080 and 60 frames a second, and cut on the beats of a music track.',
    ],
    how: [
      { title: 'The same game, proven', text: 'The rules are frozen. Recorded runs of the first version, 3 pilots on 4 seeds, each run four ways, are played through the new code and compared at 8,688 points over 145 minutes of play. All 48 runs match.' },
      { title: 'A picture that is a function of the state', text: 'The renderer reads a state and writes pixels and keeps nothing between frames. Motion blur is drawn from several states inside one frame, never from the frame before, so any frame can be drawn again on any machine and match.' },
      { title: 'Solid machines, not outlines', text: 'Each enemy keeps the silhouette and the color it had from above, now as a hull with beveled edges, seams of light in its own hue and a glass core, throwing its light onto the wet deck.' },
      { title: 'A deck that moves', text: 'The grid of the first version became the seams between the plates. A woken well drags the deck down into a funnel, and a burst sends a ring rolling outward.' },
      { title: 'A loop that closes', text: 'The card’s loop is the game’s own state running in a circle: the frame after the last is the first again, measured at 82.1 dB.' },
    ],
    built: [
      ['Game', ['TypeScript', 'three.js on WebGL2', 'GSAP for interface easing', 'Web Audio API']],
      ['Build', ['Vite']],
      ['Films', ['Playwright', 'ffmpeg', 'mediabunny for the in-browser export page']],
      ['Testing', ['Vitest', 'Replays against the first version', 'Determinism checks between Node and the browser']],
    ],
  },
  // From the project's own session (HALATION-ENTRY.md, Nov 23), each figure with its source there. A draft of his
  // to rewrite. Nothing on it says an agent or a tool built it, by his word of Nov 23 (BRIEF.md, Open 33).
  {
    kind: 'study',
    slug: 'halation',
    sub: 'A neon twin-stick shooter for the browser, with films made from the real game.',
    shots: [
      { src: '/media/work/halation-poster.webp', alt: 'The title draws itself over the grid, then the ship fights growing swarms, fires a bomb, loses its last ship and reaches a new best score.', caption: 'One unbroken run, flown by the game’s own bot pilot.', slot: 'video', video: '/media/work/halation-video.mp4' },
      { src: '/media/work/halation-1.webp', alt: 'The Halation title in blue line type over a dimmed arena, with “Click or press any key to start” beneath it.', caption: 'The title screen, with a bot playing behind it.' },
      { src: '/media/work/halation-2.webp', alt: 'A pink burst flares at the center of the grid as purple chevrons circle and the ship fires from the right.', caption: 'A well wakes and drags the field toward it.' },
      { src: '/media/work/halation-3.webp', alt: 'Hundreds of orange squares and purple chevrons close in on the ship as it fans yellow shots into them.', caption: 'The surge before the bomb, multiplier at x291.' },
      { src: '/media/work/halation-4.webp', alt: 'A cyan shockwave ring leaves the ship in the middle of a dense crowd of orange and purple enemies.', caption: 'The bomb’s shockwave leaves the ship.' },
      { src: '/media/work/halation-5.webp', alt: 'The game over screen: 16,153,995 points, marked new best, 2:08 survived, 1,630 kills, best multiplier x500.', caption: 'The run ends on a new best score.' },
    ],
    proved: [
      { value: '10', label: 'enemy kinds, each with its own behavior' },
      { value: '584,589', label: 'spawns checked for fairness, 0 breaches' },
      { value: '473', label: 'unit tests, all passing' },
      { value: '30,000', label: 'sparks on screen at once' },
    ],
    why: [
      'The bar was a twin-stick shooter as good to look at and to play as the best released games of the genre, but entirely original: every name, shape, sound and screen made from scratch. Alongside the game the same codebase had to produce two videos: a showcase film and a silent loop for the portfolio card.',
    ],
    what: [
      'The game: one ship in a walled arena whose floor is a grid of light that bends under every blast. Ten kinds of enemy warp in without end, alone at first and then in surges of seven formations. The weapon climbs five tiers, power cores give four timed overdrives, and every shard collected raises the multiplier. The game makes its shapes, its letters and its sound in code, with no image or audio files. It plays with keyboard and mouse, keyboard only, gamepad or touch, and steps its own quality down to hold 60 fps.',
      'The films: both are recordings of the real game. The expert bot pilot plays from a fixed seed, and a headless browser draws each frame with the game’s own renderer. The loop closes exactly: the game’s state repeats, so frame 480 is identical to frame 0. An export page renders the same films at full speed on a computer with a GPU.',
      'The harness: 46 scripts that run the game in Node, render stills and films, measure the pictures and sound, and gate each of the eight build phases. Three bot pilots tune the balance.',
    ],
    how: [
      { title: 'Everything in code', text: 'No sprite, font or sound file ships with the game. Shapes, line type, music and effects are generated live, so the look can be tuned from numbers in one config file.' },
      { title: 'A deterministic sim, separate from drawing', text: 'The rules run on a fixed step with no browser in them, so a seed and the input of each tick replay the same game. 61 state snapshots match between Node and the browser.' },
      { title: 'Films made from the real game', text: 'Nothing is screen-captured or faked: a bot plays, and each frame is rendered from the sim’s state. That is what lets the loop end on its own first frame.' },
      { title: 'Tune the game to the bots, not the bots to the game', text: 'Three pilots were frozen early, then the config was tuned until each pilot’s median survival sat in its band: novice 56.7 s, average 295.3 s, expert 600 s.' },
      { title: 'Fairness checked by machine', text: 'Six rules (no spawn near the ship, no hit before a warp completes, a warning line before every lancer charge, and so on) are checked across 50 seeds of 5 minutes each.' },
      { title: 'Match the look by measuring it', text: 'The approved concept image was measured (line profiles, glow rings, saturation) and those numbers became checks. Enemies blend with max, not addition, so crossing lines never burn to white.' },
    ],
    built: [
      ['Game', ['TypeScript', 'three.js (WebGL) with custom line and glow shaders', 'GSAP for interface easing', 'Web Audio API for live sound and music']],
      ['Build', ['Vite']],
      ['Films', ['Playwright driving headless Chromium', 'ffmpeg', 'WebCodecs for the in-browser export page']],
      ['Testing', ['Vitest', 'Node against browser determinism checks', 'Bot pilots for balance and fairness']],
    ],
  },
  // From the project's own session (pc-builder-entry.md, Nov 23), each fact with its source there. A draft of his
  // to rewrite. No tool is named as its maker, by his word of Nov 23.
  {
    kind: 'study',
    slug: 'desktop-pc-builder',
    sub: 'Build a gaming PC in 3D, part by part, in the browser. No AI, no accounts.',
    shots: [
      // The film's file has a name of its own since its last picture was changed on Dec 4: a browser that held the
      // older file under the old name would have gone on showing the old end, once more even after an hour.
      { src: '/media/work/pc-builder-poster.webp', alt: 'A tour of the app. A white PC lights up and the lighting panel recolors it live. Single parts turn in the Inspector, and a graphics card is refused for being too thick. Then come the cable colors, the exploded view with labels, airflow at load with the spec sheet, and the cases in turn, ending on the title.', caption: 'A tour: lighting, parts, fit checks, cables, exploded view and airflow.', slot: 'video', video: '/media/work/pc-builder-video-1080p.mp4' },
      { src: '/media/work/pc-builder-1.webp', alt: 'The Prism build in Build mode, a black case with rainbow lighting, with the lighting panel on the left, the spec sheet on the right and the builds tray below.', caption: 'The whole bench: lighting, spec sheet and the builds tray.' },
      { src: '/media/work/pc-builder-2.webp', alt: 'The Prism build in exploded view, its radiator, glass and fans pulled away from the case, with a label naming each part.', caption: 'Exploded view, every part pulled out and labeled.' },
      { src: '/media/work/pc-builder-3.webp', alt: 'The Foundry build in an amber-lit case with the airflow view on, streams of air running from the intake fans to the exhaust at 80 percent load.', caption: 'Airflow at 80 percent load, with simulated temperatures.' },
      { src: '/media/work/pc-builder-4.webp', alt: 'A close view inside the case of a liquid cooler pump with a green ring, beside four blue memory sticks and a yellow fan.', caption: 'Up close on the pump, memory and fans.' },
      { src: '/media/work/pc-builder-5.webp', alt: 'A white three-fan graphics card on a purple turntable in the Inspector, with a panel listing its length, thickness, power and draw.', caption: 'A single part on the Inspector turntable, with its specs.' },
    ],
    proved: [
      { value: '43', label: 'parts, each modeled in code' },
      { value: '6', label: 'cases in twelve finishes' },
      { value: '400', label: 'automated tests' },
      { value: '360', label: 'screenshots, each with a recorded verdict' },
    ],
    why: [
      'A PC configurator usually means a list of parts with a compatibility checker beside it. You never see the machine take shape, and when a part is refused you rarely learn why. The project set out to make building a PC physical: pick up a part, see where it can go, watch it seat, and be told the real reason when it does not fit.',
      'It is also a portfolio piece. It exists to show design engineering, cinematic web animation, interaction craft and systems thinking. The bar was a top-tier real-time product configurator, with every part modeled with real geometry and physically based materials.',
    ],
    what: [
      'A static web app. You choose a case and drag parts into it by mouse, touch or keyboard. Sockets appear where each part can really go, and every install has its own motion: memory latches close, card bracket screws turn, fans drop onto their mounts. A rules engine knows what fits. It says why in one sentence with the numbers, for example “Too long. This card is 322 mm and the case has 310 mm free.” When a part is removed, the parts that depend on it go with it, and undo brings everything back.',
      'The lighting system works per LED, with eight effects, a gradient editor, per-part overrides and nine presets. A power-on sequence spins the fans up and brings the light up part by part. A load control drives simulated temperatures, and an airflow view draws air from intake to exhaust. Showcase mode adds a camera tour, and an exploded view separates the build with labels. Builds are kept as share links that rebuild exactly, saved in the browser, or exported as posters. The app has desktop, tablet and phone layouts, three quality tiers, and screen reader support.',
      'It runs entirely in the browser from static files, with no server, database, account or API key. Every brand and part in it is invented.',
    ],
    how: [
      { title: 'Every part is generated in code', text: 'There are no downloaded models. Each board, card, cooler and fan is built from geometry with physically based materials, so all 43 parts and 6 cases share one look and one level of detail.' },
      { title: 'The rules engine is separate from the 3D', text: 'It is pure TypeScript with no Three.js and no DOM, and it reproduces a fixed set of known inputs and outputs exactly. The same engine drives the socket highlights, the refusal messages and the spec sheet.' },
      { title: 'Glass that reads as glass', text: 'A reflected environment map made the side panel look either open or milky in early reviews. The glass shader now ray-traces soft studio light cards at real distances, the way product photographers light glass.' },
      { title: 'No stutter after loading', text: 'The app warms every shader program up front and keeps the light count fixed with dark spare lights, so changing builds never compiles anything. It measured 530 programs at the end of the warm-up and 530 after cycling through every preset and part.' },
      { title: 'Demo reels inside the app', text: 'The marketing video is not edited footage. The app plays scripted reels with hard cuts, and anything it needs is generated before play. That cut the pause at each cut from 270–590 ms to 50–80 ms.' },
    ],
    built: [
      ['3D', ['Three.js', 'WebGL 2', 'Custom shaders for glass, perforated metal and LEDs', 'Ambient occlusion, bloom and outline passes']],
      ['Interface', ['React 19', 'CSS Modules', 'Zustand', 'GSAP']],
      ['Language and build', ['TypeScript (strict)', 'Vite']],
      ['Testing', ['Vitest', 'Playwright', 'A screenshot harness with a verdict ledger']],
      ['Hosting', ['Static files on Vercel']],
    ],
  },
  {
    kind: 'study',
    slug: 'proactive-ui-for-ai-glasses',
    sub: 'A UX study in when an assistant should speak, and when it should stay quiet',
    shots: [
      video('/media/work/glasses.webp', 'A still from a video of Proactive UI for AI Glasses'),
      { src: '/media/work/glasses.webp', alt: 'The view through the glasses on a city street: a card for the Grace Theater pinned at its storefront, with a label for Trattoria da Lia beside it', caption: 'A theater’s card and a restaurant’s label on a city street.' },
      still('photo', 1, 'A screenshot goes here: the inspector, a decision with its reason.'),
      still('art', 2, 'A screenshot goes here: a crossing, with the glass stepped back.'),
      still('game', 3, 'A screenshot goes here: the eval report.'),
    ],
    proved: [
      { value: '13', label: 'walking rules' },
      { value: '0', label: 'LLM calls, same decisions every run' },
      { value: '1,000+', label: 'eval checks across 44 suites' },
      { value: 'Live', label: 'walk the block yourself', href: 'https://proactive-ui-for-ai-glasses.vercel.app' },
    ],
    why: [],
    what: [
      'An assistant on a screen waits to be asked. Glasses have to decide when to speak at all, to someone who is walking, watching for traffic and can’t afford to read. This project is a study of that decision.',
      'One looping city block renders in real time in Three.js. The wearer walks it on rails and looks where they like, with a viewfinder standing in for eye tracking. Ten times a second a rules engine reads a snapshot of the walk (pace, gaze and dwell, the crossing and its signal, nearby cars and people, messages and the goal) and returns decisions, each with a level, a timing, a placement and a reason. Gates beat everything: in a crossing the glass steps back and the safety text shows. A settled view lights the labels of the places in sight, a held look grows one into its card and then its expanded view, and turning away plays it back down a level at a time.',
      'The brain is a rules policy, not a model: no LLM, no keys, no server, and a seeded simulation, so the same inputs make the same decisions every run. That is what keeps the proof exact. The inspector replays every decision with its reason, and the eval suite runs two recorded walks and 41 focused cases through the engine headless, scoring them against hand-written expectations.',
    ],
    how: [
      { title: 'Thirteen walking rules', text: 'The clear center of view grows with pace, unread labels fold themselves in 2.5 seconds at a walk, and a brisk pace gets one captioned line in place of a pane.' },
      { title: 'Deterministic decision engine', text: 'A 10 Hz tick in a fixed order of pace band, gates, scored candidates and the attention ladder, with no Math.random and no wall clock.' },
      { title: 'Attention climbs with the look', text: 'A held look grows a label to its card in half a second and to its expanded view two seconds later, pinned where the look landed. Turn away and it plays back down.' },
      { title: 'The world has right of way', text: 'Crossings and nearby vehicles step the glass back, content yields to a head check at the curb, and a pane over a person or car dims and moves aside. A face is never covered.' },
      { title: 'The pocket and the budget', text: 'A pinch while walking opens nothing, it saves the place for the next red light. Seven proactive shows per walk, earned back by 40 seconds of quiet.' },
      { title: 'An inspector as proof', text: 'Every decision with its reason, a scrubbable timeline, live signals, overrides, the eval report and an export that replays through a fresh engine and must match exactly.' },
      { title: 'Evals as the real test suite', text: '44 suites and over 1,000 checks, with invariants on every run. Every crossing decision is a hold, no reason cites the wearer’s body or habits, and two runs produce identical logs.' },
      { title: 'Measured in a real browser', text: 'Scripted laps aim with real drags and judge every landing for jumps, every one of fourteen doors is walked and chosen, and thirteen screens from a 390 px phone to 4K are rendered.' },
    ],
    built: [
      ['Front end', ['TypeScript', 'GSAP', 'CSS Modules', 'Vite']],
      ['3D', ['Three.js', 'WebGL 2']],
      ['Delivery', ['Vitest', 'Playwright', 'Vercel']],
    ],
  },
  {
    kind: 'study',
    slug: 'ask-the-claude-docs',
    sub: 'An evaluated RAG chatbot with honest refusals',
    shots: [
      { src: '/media/work/claude-docs-full.webp', alt: 'A still from a video of Ask the Claude Docs', caption: 'A video of the project plays here once there is one.', slot: 'video', standIn: true },
      { src: '/media/work/claude-docs-full.webp', alt: 'The Ask the Claude Docs type specimen: an answer set in a serif with a citation, a question set in a sans, and a receipt set in a mono', caption: 'The design language: one typeface for the answer, one for the interface, one for the receipt.' },
      still('art', 1, 'A screenshot goes here: an answer with its citations.'),
      still('art', 3, 'A screenshot goes here: a refusal, with its receipt.'),
      still('photo', 2, 'A screenshot goes here: the public eval scoreboard.'),
    ],
    proved: [
      { value: '0', label: 'LLM calls when it refuses' },
      { value: '26 s', label: 'to re-sync an unchanged corpus' },
      { value: '30x', label: 'less for a decline than an answer' },
      { value: 'Live', label: 'CI-scored eval scoreboard', href: 'https://ask-the-claude-docs.vercel.app/evals' },
    ],
    why: [],
    what: [
      'A production RAG pipeline end to end: a nightly GitHub Action ingests the live Claude Code docs, chunks them along heading boundaries, and embeds only what changed (an unchanged corpus re-syncs in 26 seconds with zero embedding calls). Questions are answered by Claude Haiku from retrieved passages only, streamed with the sources arriving before the first token, with real cost printed on every receipt.',
      'The distinctive part is what happens when it can’t answer: a server-side gate calibrated from measured score distributions refuses before the model is ever called, and a public /evals page shows retrieval accuracy, LLM-judged answer quality with a noise margin, and the refusal tests, all re-run by CI so a regression cannot merge.',
      'Hand-built editorial design system in three typefaces, no UI framework, with accessibility gated in CI.',
    ],
    how: [
      { title: 'A refusal gate on the server', text: 'Below the calibrated similarity threshold the model is never called; a decline costs 30x less than an answer and says so on its receipt.' },
      { title: 'Citations to the passage', text: 'Passage-level citations streamed sources-first over SSE; every [n] marker deep-links to the exact heading on code.claude.com.' },
      { title: 'A public eval scoreboard', text: 'Retrieval hit@5 and MRR plus a four-check LLM judge with a measured noise margin, re-run by CI on every change; regressions cannot merge.' },
      { title: 'A corpus that keeps itself', text: 'A daily Action hash-diffs the live docs and embeds only deltas; first ingest 8 minutes, unchanged re-sync 26 seconds.' },
      { title: 'Spend defenses', text: 'Asymmetric failure postures: per-IP rate limiting fails open, the global daily spend cap fails closed; every receipt computes cost from real API usage.' },
      { title: 'A hand-built design system', text: 'Three typefaces as three voices, token palette with measured WCAG contrast, no UI framework.' },
      { title: 'Hardened CI', text: 'Playwright e2e with axe, Lighthouse budgets, payload assertions, secret greps and CVE gates that caught three real advisories mid-build.' },
    ],
    built: [
      ['Front end', ['Next.js 16', 'React 19', 'TypeScript']],
      ['Data', ['PostgreSQL + pgvector', 'Upstash Redis']],
      ['AI', ['Anthropic API', 'OpenAI Embeddings']],
      ['Delivery', ['GitHub Actions', 'Playwright', 'Vercel']],
    ],
  },
  {
    kind: 'study',
    slug: 'design-system-extractor',
    sub: 'A website’s design system, extracted as measured data',
    shots: [
      video('/media/work/dse.webp', 'A still from a video of the Design System Extractor'),
      { src: '/media/work/dse.webp', alt: 'A Design System Extractor run: the counts of colors, type styles and components it found, the palette it extracted, and three of the components', caption: 'A run’s counts, its palette and three of its components.' },
      still('art', 4, 'A screenshot goes here: a component in every state, with its pixel check.'),
      still('photo', 3, 'A screenshot goes here: the drift report.'),
      still('game', 1, 'A screenshot goes here: the MCP server answering in an editor.'),
    ],
    proved: [
      { value: 'Under 1¢', label: 'model cost per run' },
      { value: '0', label: 'scripts run in any preview' },
      { value: '801', label: 'tests on every release' },
      { value: '72–83%', label: 'live preview rate, from near 30%' },
    ],
    why: [],
    what: [
      'A product that treats a website’s design system as data. Paste a URL and a headless crawler visits its key pages, captures every component in every state it can reach, clusters raw values into tokens, runs five measured checks per component and reports where the system is drifting. It’s free to try, with paid plans through Stripe, and everything exports to Tailwind, W3C tokens and an MCP server.',
      'Reading stylesheets isn’t enough, so this watches the page. A Playwright crawler picks the pages that matter, walks the real Tab order for focus, holds the mouse down for active states and reads motion from the running page, including GSAP. Values cluster into tokens in OKLCH, and components are grouped by structure, not selectors. Every preview is rebuilt as sanitized HTML and CSS, then pixel-diffed against the real page before it’s shown live. Real sites fought back. stripe.com first took 773 seconds against a six-minute limit, and live preview rates started near 30%. Four measured rounds of cause-by-cause fixes brought them to between 72% and 83%.',
      'The model only names and narrates. Every call has a deterministic fallback, and every number in a narrative is checked against the facts. Free runs sit behind a daily budget that fails closed, per-visitor caps and a worst-case reservation. Paid plans through Stripe lift those limits, and a typical run costs under a cent in model spend.',
    ],
    how: [
      { title: 'Previews checked by pixels', text: 'Each component is rebuilt as sanitized HTML and CSS and pixel-diffed against the real page. Within 2.5% it renders live; otherwise the crop shows with the measured reason.' },
      { title: 'Every state, replayed without scripts', text: 'Hover, focus through a real Tab walk, active, open and disabled are captured with their timing and replayed inside a scriptless sandbox.' },
      { title: 'Motion read from the running page', text: 'Web Animations, CSS and an inline-style sampler that catches GSAP, classified into entrances, scroll reveals and loops, with every easing drawn on its real curve.' },
      { title: 'Components, not selectors', text: 'Clustered by structure and merged across pages into named variants, keeping the site’s own variable names, with a source crop that scrolls to every element.' },
      { title: 'Measured checks and a safe drift fix', text: 'Five checks per component, counted as measured, never claimed. The drift report proposes a smaller token set that keeps every passing contrast pair passing.' },
      { title: 'Built for AI reuse', text: 'Exports to CSS, JSON, Tailwind and W3C tokens, a prompt for any model, an MCP server with seven tools, and a CLI that can reach logged-in pages.' },
      { title: 'Free and paid tiers', text: 'Free runs are protected by a daily budget that fails closed, per-visitor caps and a worst-case reservation. Paid plans bill through Stripe and lift the caps.' },
    ],
    built: [
      ['Front end', ['Next.js 16', 'React 19', 'TypeScript']],
      ['Crawling', ['Playwright', 'BullMQ']],
      ['Data', ['Redis', 'PostgreSQL', 'Drizzle']],
      ['AI', ['Anthropic API', 'Model Context Protocol']],
      ['Billing', ['Stripe']],
      ['Delivery', ['Vercel']],
    ],
  },
  {
    kind: 'study',
    slug: 'generative-ui-github',
    sub: 'An agent that composes interfaces from GitHub repo data',
    shots: [
      video('/media/work/genui.webp', 'A still from a video of Generative UI for GitHub'),
      { src: '/media/work/genui.webp', alt: 'A composed answer about a GitHub repo: a sentence that sums it up, then open pull requests, pull requests awaiting review, failing checks, a list of the longest waiting and a chart of CI duration', caption: 'An answer composed for a repo: counts, a list and a chart.' },
      still('photo', 4, 'A screenshot goes here: the screen rewriting itself after a click.'),
      still('art', 1, 'A screenshot goes here: one component in its five states.'),
      still('game', 2, 'A screenshot goes here: the public eval results.'),
    ],
    proved: [
      { value: '41', label: 'components, five states each' },
      { value: '$0.002', label: 'per composed answer' },
      { value: '99', label: 'eval cases, run three times each' },
      { value: 'Live', label: 'eval results', href: 'https://generative-ui-github.vercel.app/evals' },
    ],
    why: [],
    what: [
      'Paste any public GitHub repo and ask it a question. A model classifies the question, picks from a hand-built catalog of 41 components, and the renderer streams the screen in. Click any card, row or chart point and the screen rewrites itself around it. Every number the model writes is checked against the data it cites, and a public eval harness scores the whole pipeline on every change.',
      'Most generative UI demos let a model write the page. This one doesn’t. The model emits a small JSON description, chosen from a Zod-validated registry, and never touches HTML, CSS or a pixel value; the system decides what everything looks like. Haiku classifies each question into one of fifteen layout templates and fills the slots; Sonnet composes only when no template fits, which keeps a typical answer around a fifth of a cent. Screens arrive as a stream of ops against stable component ids, so a follow-up click doesn’t reload anything: the pieces that no longer apply exit in reverse of how they entered, the survivors morph into their new positions, and the new ones draw in.',
      'Underneath is a design system I built in Claude Design and then audited to the number: 41 components, each with default, skeleton, empty, error and warming states at three densities, two tokens per status color so text and fills both pass contrast, and six motion moves with Motion owning presence and GSAP owning what happens inside a card.',
      'The eval harness runs 99 cases three times each on three model configurations and publishes everything, including the finding that Haiku alone matches production on routing and numbers at a third of the cost.',
    ],
    how: [
      { title: 'Model decides, code renders', text: 'The composer emits JSON against a Zod registry and never HTML, class names or colors. Unknown or malformed output renders the component’s error state instead of throwing.' },
      { title: 'Rewrites in place', text: 'Stable ids and a diff engine turn a follow-up click into exits, morphs and entrances rather than a page load. Exit is the strict reverse of enter.' },
      { title: 'Two-model routing', text: 'Haiku classifies into fifteen templates and fills them; Sonnet composes only off-template. Production answers cost about $0.002 and arrive in about six seconds.' },
      { title: 'Numbers are verified', text: 'Any figure the model writes into a sentence, delta or chart finding is checked against the data it cites. A mismatch is replaced by a system sentence, never rendered.' },
      { title: 'Five states, three densities, every component', text: 'Error is never styled as critical, a zero is data not empty, and the frame always renders so you can see what’s loading, missing or failed.' },
      { title: 'Cost controls that show on screen', text: 'Fifteen live compositions per visitor per day, precomputed answers for five sample repos, and a global daily cap that flips the site to cached-only mode and says so.' },
      { title: 'Public evals with the failures left in', text: '99 cases, three runs, three model configurations, scored on template, bindings, numbers, rules, latency and cost, with a regression gate before any composer change can land.' },
      { title: 'A design system built to be audited', text: 'Tokens generated from one JSON file, CSS modules with no framework, measured contrast on every status color, and Motion plus GSAP split so neither touches the other’s element.' },
    ],
    built: [
      ['Front end', ['Next.js', 'React', 'TypeScript', 'CSS Modules']],
      ['Motion', ['Motion', 'GSAP']],
      ['AI', ['Anthropic API', 'Zod']],
      ['Data', ['GitHub GraphQL + REST', 'Upstash Redis']],
      ['Delivery', ['Playwright', 'Vercel']],
    ],
  },
  {
    kind: 'study',
    slug: 'modern-softworks',
    sub: 'A full marketing site for my studio, Modern Softworks',
    shots: [
      video('/media/work/softworks.webp', 'A still from a video of the Modern Softworks site'),
      { src: '/media/work/softworks.webp', alt: 'The Modern Softworks mark, a green hexagon, over the studio’s name and the words Development Studio on a dark ground', caption: 'The studio’s mark and name on a dark ground.' },
      still('art', 3, 'A screenshot goes here: a service page with its consultation form.'),
      still('photo', 1, 'A screenshot goes here: a guide from the MDX pipeline.'),
      still('game', 4, 'A screenshot goes here: a case study page.'),
    ],
    proved: [
      { value: '48', label: 'hand-built components' },
      { value: '22', label: 'pages' },
      { value: '90%', label: 'accessibility floor in CI/CD' },
    ],
    why: [],
    what: [
      'The website for my development studio, Modern Softworks. A full marketing site with lead generation, blog, case studies, and service pages built for private-sector and federal clients.',
      'The entire design system is hand-built on CSS custom properties. No Tailwind, no UI framework. 48 components, a semantic color system, typography scale, and spacing tokens all from scratch. Lighthouse CI fails the build if accessibility drops below 90%. Enterprise-grade security headers and AVIF/WebP images.',
    ],
    how: [
      { title: 'Custom design system', text: '48 components, 10 section modules, full token system with no framework dependency.' },
      { title: 'MDX content pipeline', text: '8 blog posts, 6 guides, 3 case studies, reading time, table of contents, and RSS feeds.' },
      { title: 'Dynamic OG image generation per page', text: 'Using Next.js ImageResponse API.' },
      { title: 'Context-aware consultation modal', text: 'Pre-fills based on which service page the user is on.' },
      { title: 'Canvas 2D and GSAP', text: 'Canvas 2D particle field and GSAP scroll-triggered animations.' },
      { title: 'Lighthouse CI', text: 'Enforces accessibility and SEO as hard build failures on every push.' },
      { title: 'Enterprise security headers', text: 'Full CSP, HSTS with preload, X-Frame-Options DENY.' },
      { title: 'No tracking', text: 'No tracking pixels, no chat widgets.' },
    ],
    built: [
      ['Front end', ['Next.js 15', 'React 19', 'TypeScript']],
      ['Motion', ['GSAP']],
      ['Content', ['MDX']],
      ['Email', ['Resend']],
      ['Delivery', ['Vercel']],
    ],
  },
  {
    kind: 'study',
    slug: 'hero-animation-builder',
    sub: 'Design a hero animation, watch it ship itself',
    shots: [
      video('/media/work/hero-builder.webp', 'A still from a video of the Hero Animation Builder'),
      { src: '/media/work/hero-builder.webp', alt: 'The builder: a glowing violet arc under a headline, beside its panel of presets and sliders for the line', caption: 'A glowing arc beside the builder’s panel of controls.' },
      still('game', 1, 'A screenshot goes here: the staged fintech site, lit by a design.'),
      still('art', 2, 'A screenshot goes here: the five glow layers in the panel.'),
    ],
    proved: [
      { value: '36', label: 'live animation controls' },
      { value: '5', label: 'independent glow layers' },
      { value: '0', label: 'animation libraries' },
    ],
    why: [],
    what: [
      'A two-sided piece: a builder and a stage. The builder exposes the full anatomy of a hero arc animation (line thickness and brightness falloff, five named glow layers from Upper Far to Lower Far each with its own color, width, blur, opacity, and offset, a choreographed entrance draw, and a breathing loop) with five tuned presets and a randomizer. The stage is /live, a deliberately fictional fintech brand whose hero, feature grid, and CTA are all lit by whatever the user designed: the config travels as base64 JSON in the URL and is decoded during server-side rendering, no storage anywhere.',
      'Two craft decisions do the heavy lifting. The arc is imperatively built SVG, constructed once with attribute-only updates afterward, which is why 36 controls feel instant. And color legibility is guaranteed by an inline implementation of APCA-W3 (the SA98G algorithm): it picks button text color against any user accent and progressively lightens accent-colored text until it clears perceptual contrast thresholds, solving the saturated-hue-on-dark-UI problem that WCAG 2.x luminance math gets wrong.',
    ],
    how: [
      { title: 'Imperatively built SVG arc', text: 'Constructed once, then attribute-only updates, so every slider responds instantly with no re-render of the graphic.' },
      { title: 'Inline APCA-W3 (SA98G) contrast engine', text: 'Picks button text color for any accent and lightens accent text in 5% steps until perceptual legibility thresholds pass.' },
      { title: 'Every design is a URL', text: 'The full config encodes as base64 JSON into a query param and decodes during SSR on the staged site, no storage, instantly shareable.' },
      { title: 'Five independent glow layers', text: 'Upper Far, Upper Near, Inner, Lower Near, Lower Far, each with its own color, width, blur, opacity, and vertical offset.' },
      { title: 'Choreographed motion', text: 'A timed entrance draw with staged glow fade-in, then a continuous breathing loop with speed, intensity, and drift controls.' },
      { title: 'CSS-3D showcase card', text: 'Driven by a hand-written requestAnimationFrame lerp loop, perspective and preserve-3d only, no Three.js.' },
      { title: 'A deliberately fictional fintech brand stages the work', text: 'The user’s design lights the hero, the ambient card lighting, and the closing CTA.' },
      { title: 'Deliberately few runtime dependencies', text: 'The animation system, the contrast engine, and the 3D interaction are all hand-built.' },
    ],
    built: [
      ['Front end', ['Next.js 16', 'React 19', 'TypeScript']],
      ['Graphics', ['SVG', 'CSS 3D Transforms']],
      ['Color', ['react-colorful']],
      ['Delivery', ['Vercel']],
    ],
  },
  {
    kind: 'study',
    slug: 'meridian',
    sub: 'A working watch movement, built entirely in code',
    shots: [
      { src: '/media/work/meridian-poster.webp', alt: 'The Meridian watch at night in its rose finish, its open movement and tourbillon under a violet sky crossed by ribbons of gold light, a clockwork moth perched on the case', caption: 'The film: the movement is built, runs down, is wound by hand and runs through the night to noon, cut to its music.', slot: 'video', video: '/media/work/meridian-video.mp4' },
      { src: '/media/work/meridian.webp', alt: 'The Meridian movement in its gold case, with its gears, bridges and blue screws, a clockwork moth perched on it, beside a card about how it runs', caption: 'The movement in its case, with the clockwork moth on it.' },
      { src: '/media/work/meridian-1.webp', alt: 'The Dissected view at night: the movement taken apart into a rising stack of parts, each one labeled, beside the card that explains how the watch runs', caption: 'The Dissected view, with its labeled parts.' },
      { src: '/media/work/meridian-2.webp', alt: 'A low view across the movement at night, its chapter ring glowing in a spectrum of lume and a clockwork moth perched on the rim', caption: 'The movement at night.' },
      { src: '/media/work/meridian-3.webp', alt: 'A close view of the movement in its rose finish beside the card for the mainspring barrel, which stores the power; here one wind lasts forty seconds', caption: 'A part’s card, from the guided tour.' },
    ],
    proved: [
      { value: '0', label: 'imported models or textures' },
      { value: '60:1', label: 'gear train, center wheel to cage' },
      { value: '555', label: 'instances across 27 parts' },
      { value: 'Live', label: 'wind it yourself', href: 'https://meridian-calibre.vercel.app/' },
    ],
    why: [],
    what: [
      'A browser-native 3D specimen of a fictional hand-wound tourbillon, framed as a plate from a watchmaker’s reference folio. Nothing is imported. Every gear, jewel and texture, and the clockwork moth that lives on the bench, is generated in code. The mechanism runs on its own logic: real tooth counts, driven from a single beat counter. Visitors can wind it, take it apart, tour it part by part, and watch it run down.',
      'A deterministic kinematic model, not an animation. The escapement, tourbillon and gear train all derive from one integer beat counter at 8 beats per second, and the train is solved backward from the cage by real tooth counts: 60:1 from the center wheel to the cage, 12:1 between the hands.',
      'The whole scene is procedural: 27 parts, 555 instances and 51 PBR material families, with perlage, Geneva stripes and engravings baked to canvas at load, at about a million triangles per frame. Material changes happen per fragment in custom shaders. A re-plating wave sweeps a new finish across the movement from the crown, and a terminator dissolve turns day into night.',
      'The build was spec-driven. I wrote fifteen specification documents with a 41-item acceptance list, an eight-step review ritual that gated each of twelve phases, and an override order for when rules collide. I then added a hidden menu of 23 scripted camera takes, so the page can film its own commercials.',
    ],
    how: [
      { title: 'Mechanics from one beat counter', text: 'The escapement, tourbillon and gear train all follow an integer beat counter solved by real tooth counts, with no keyframes anywhere in the mechanism.' },
      { title: 'Wind it, watch it stop', text: 'Hold the crown or press W and the ratchet and click turn. The reserve drains with every beat, and at zero the balance winds down to a stop until it’s wound again.' },
      { title: 'Fully procedural', text: 'No imported models or texture images. Gears are generated from module and tooth count, and surface finishes and engravings are baked to canvas at load.' },
      { title: 'Shader-level transitions', text: 'A re-plating wave swaps Ice, Rhodium and Rose finishes per fragment across the whole movement, and day to night runs as a reversible terminator dissolve into a procedural night sky.' },
      { title: 'Take it apart', text: 'The Dissected view fans the movement out by layer with labeled leaders. Click any of 27 parts for its card, or take a six-stop guided tour.' },
      { title: 'A living companion', text: 'A procedurally modeled clockwork moth that perches on moving parts, flies, and reacts to the movement’s state, starring in a 12-second opening film where the watch assembles around it.' },
      { title: 'A page that films itself', text: 'A hidden reel menu of 23 scripted takes with a camera director, focus pulls and an on-page pointer that clicks the real controls, all frame-repeatable.' },
    ],
    built: [
      ['3D', ['three.js', 'Custom GLSL Shaders']],
      ['Front end', ['JavaScript ES Modules', 'GSAP']],
      ['Delivery', ['Vercel']],
    ],
  },
  {
    kind: 'study',
    slug: 'micro-interactions-library',
    sub: '15 components, zero animation libraries, built in a weekend',
    shots: [
      video('/media/work/micro-interactions-library.webp', 'A still from a video of the Micro-Interactions Library'),
      // The live site's own first screen (micro-interactions-library.vercel.app), taken on Dec 4 in a window 2048 by
      // 1152, where its three demos stand whole, with the three finished, and kept 1600 wide. It has no caption
      // until he writes one: its page's name stands beside it, and a caption in his voice is his to write.
      { src: '/media/work/micro-interactions-library.webp', alt: 'The Micro-Interactions Library’s own site: its heading, 15 Copy-Paste Micro-Interactions, over three of its demos, a button that reads Success, a progress bar at 100% and a card with its content loaded', caption: '' },
      still('photo', 3, 'A screenshot goes here: the library’s fifteen components.'),
      still('game', 2, 'A screenshot goes here: a demo beside its code, ready to copy.'),
      still('photo', 1, 'A screenshot goes here: the command palette search.'),
    ],
    proved: [
      { value: '15', label: 'components' },
      { value: '0', label: 'animation libraries' },
      { value: '6', label: 'total dependencies' },
    ],
    why: [],
    what: [
      'A collection of 15 production-ready micro-interaction components built as a copy-paste resource for frontend developers. Every animation runs on CSS transitions or the native Web Animations API. No Framer Motion, no GSAP, no animation libraries.',
      'Animations use predominantly transform and opacity for GPU-only rendering. The entire site is statically generated with only 6 production dependencies.',
    ],
    how: [
      { title: '15 interactive demos', text: 'Live preview, syntax-highlighted code, and one-click copy.' },
      { title: 'Command palette search (Cmd+K)', text: 'Fuzzy matching across all components.' },
      { title: 'Accessibility-first', text: 'WCAG 2.1 AA, prefers-reduced-motion respected globally, built on react-aria-components.' },
      { title: 'Hydration-safe dark/light theme toggle', text: 'No flash of wrong theme.' },
    ],
    built: [
      ['Front end', ['Next.js 14', 'TypeScript', 'CSS Modules']],
      ['Motion', ['Web Animations API']],
      ['Accessibility', ['react-aria-components']],
      ['Highlighting', ['Shiki']],
      ['Delivery', ['Vercel']],
    ],
  },
  // A shoot and a 3D piece, both stand ins, so the gallery page can be judged with one of each.
  {
    kind: 'gallery',
    slug: 'photo-stand-in-1',
    sub: 'A stand in for a shoot',
    aspect: 2,
    note: [],
    shots: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => still('photo', n, `Picture ${n} of the shoot, with a line about it.`)),
  },
  {
    kind: 'gallery',
    slug: 'art-stand-in-1',
    sub: 'A stand in for a 3D piece',
    aspect: 2,
    note: [],
    built: { items: ['Blender', 'Nomad Sculpt'], standIn: true },
    shots: [
      { ...still('art', 1, 'A turntable of the piece plays here once there is one.'), slot: 'video' },
      ...[2, 3, 4, 5, 6].map((n) => still('art', n, `View ${n - 1} of the piece, with a line about it.`)),
    ],
  },
];

export const STAND_IN_WORD = STAND_IN;

// What a page draws of its shots. A stand in's page is for judging the layout, and draws every place it has. A real
// project's page draws what is here and nothing that is waited for: a place kept for a picture or a video that is
// not here yet (standIn) is left out, so no plain shape and no word about a video to come stands on a real project.
// The places stay in the list above. One comes back on its page when its real picture, or its film, is written
// there in its stead. scripts/check-way-on.mjs holds every real project's page to at least one real picture.
export const drawn = (page: ProjectPage, item: Pick<WorkItem, 'standIn'>): Shot[] => (item.standIn ? page.shots : page.shots.filter((s) => !s.standIn));

// Whether a page is a stand in's (stood, src/content/work.ts): such a page is for judging the layout, and is kept
// out of the sitemap and away from search engines.
export const standsIn = (slug: string): boolean => stood.some((i) => i.slug === slug);

// A project's page with the card it belongs to, and the projects before and after it.
// The way on passes over stand ins (number 370: the yes of Dec 1 of the chat he keeps his projects in, given in his
// place and his to overturn). A stand in with no page of its own opens the page of all his work, which under a
// project's name is a dead end for a visitor. So on a real project's page the two are the nearest real projects in
// its own category, and where that holds fewer than three, the nearest real projects in the whole order of the page
// of all his work.
// A project shows under its home category, and may show under Featured, AI and Virtual & Augmented Reality as
// well (BAR in src/content/work.ts). Its own category is its home, and the whole order is the homes' one after
// another, which holds every project once.
// A stand in's page has no card on the site since Dec 4 (stood, src/content/work.ts), so nothing stands before or
// after it: it shows no way on.
// scripts/check-way-on.mjs holds every page to this in npm test.
export function projectOf(slug: string): { page: ProjectPage; item: WorkItem; prev: WorkItem | null; next: WorkItem | null } | null {
  const page = projects.find((p) => p.slug === slug);
  const alone = stood.find((i) => i.slug === slug);
  if (page && alone) return { page, item: alone, prev: null, next: null };
  const homes = catalog.filter((c) => c.kind === 'home');
  const own = homes.find((c) => c.items.some((i) => i.slug === slug))?.items ?? [];
  const real = (items: WorkItem[]) => items.filter((i) => !i.standIn);
  const among = real(own).length > 2 ? real(own) : real(homes.flatMap((c) => c.items));
  const at = among.findIndex((i) => i.slug === slug);
  if (!page || at < 0) return null;
  // The way on goes round, so three or more always have a project before and one after.
  const round = among.length > 2, n = among.length;
  return { page, item: among[at], prev: among[at - 1] ?? (round ? among[n - 1] : null), next: among[at + 1] ?? (round ? among[0] : null) };
}

// What the way on at the foot of a project's page draws of the project before and of the project after: where its
// link goes, its name, and its picture with the part of it that is kept and, where its card has one, the loop that
// plays in the picture's place under the pointer (ProjectView.tsx). A project's page is handed these and no more
// (number 416). Handed the two cards whole, the page's data carried each one's line, tags and links, with their
// addresses, and the page draws none of those.
export type WayOn = Pick<WorkItem, 'page' | 'name'> & { picture: Pick<WorkItem['picture'], 'src' | 'focus' | 'zoom' | 'flat' | 'loop'> };
export const wayOn = (to: WorkItem | null): WayOn | null => {
  if (!to) return null;
  const { src, focus, zoom, flat, loop } = to.picture;
  return { page: to.page, name: to.name, picture: { src, ...(focus ? { focus } : {}), ...(zoom === undefined ? {} : { zoom }), ...(flat ? { flat } : {}), ...(loop ? { loop } : {}) } };
};
