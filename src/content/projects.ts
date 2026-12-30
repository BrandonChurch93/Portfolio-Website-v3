import { catalog, stood, type WorkItem } from './work';

// A project's own page (BRIEF.md, Open 33). Two kinds. A case study, for software and games: a viewer with the
// video and the pictures at the top beside a summary, then the problem, what was built, the decisions, and what
// it is built with. A gallery, for a shoot and for a 3D piece: the pictures first, a short note, and a few facts.
// On the original 22 real project pages the line under the name and the words of why, what and how are his own, approved
// on Dec 16. Where a part has no words, a stand in's page says so
// with a stand in, and a real project's page leaves the part out until it is written (drawn, below, and
// ProjectView.tsx): never words made up in his voice. No page shows figures: the row of them came off every page
// by his word of Dec 15.

// One thing in a viewer. slot 'video' is a video's place: it plays `video` when there is one, and until then
// shows `src` as its picture and says it is a stand in.
// standIn: a place kept for a picture or a video that is not here yet. A real project's page does not draw it
// (drawn, below). It stays in the list, and comes back on the page when the real one is written in its place.
// thumb: the rail's copy. For a video this is the in-page cover too; the large view uses the original poster.
// playWidth and playAt: space for the sign, not the button. The whole poster takes a press.
// pale: warm a bright, frame-filling screen while it rests on the page, never in the film or the large view.
type Percent = `${number}%`;
export interface Shot {
  src: string;
  thumb?: string;
  alt: string;
  caption: string;
  slot?: 'video';
  video?: string;
  posterText?: { alt: string; caption: string };
  captions?: string;
  // Keep even metadata off the wire until play is pressed.
  waitForPlay?: boolean;
  playWidth?: Percent;
  playAt?: [left: Percent, top: Percent];
  pale?: boolean;
  standIn?: boolean;
}
export interface ProjectStep { title: string; text: string }
interface Base {
  slug: string;
  shareTitle?: string;
  // One line under the name.
  sub: string;
  shots: Shot[];
}

export interface StudyPage extends Base {
  kind: 'study';
  credits?: { label: string; href: string };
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
const firstPersonFilms = 'NVIDIA and Perplexity work closely together, and Perplexity’s agents run on NVIDIA GPUs. I build the showcase work on Perplexity’s marketing team, and these two films were my part of the work for NVIDIA. The test was simple to say and hard to pass: take a real ride, and get a scene built in Blender to look like it.';
const still = (set: string, n: number, caption: string): Shot => ({ src: `/media/work/stand-in-${set}-${((n - 1) % 4) + 1}.webp`, alt: 'A plain picture standing in for a real one', caption, standIn: true });

// The seven earlier software entries now have their own films. The descriptions of their pictures come from
// their portfolio entries; the words of the studies are his approved copy.
export const projects: ProjectPage[] = [
  {
    kind: 'study',
    slug: 'weather-app',
    shareTitle: 'Weather App',
    sub: 'A weather app with photorealistic 3D models rendered in real time in your browser.',
    shots: [
      {
        src: '/media/work/weather-app-poster.webp',
        thumb: '/media/work/weather-app-cover.avif',
        posterText: {
          caption: 'Film poster: The 3D models for rain and the weekly forecast.',
          alt: 'A rainbow extends from a large rain cloud to the right. Below it, seven smaller models show rain, sun, partly cloudy skies and a thunderstorm.',
        },
        alt: 'The demo shows the hourly and weekly forecasts, moon phase and weather map, followed by close-ups of the 3D models.',
        caption: 'Weather App on desktop, tablet and phone.',
        slot: 'video',
        video: '/media/work/weather-app-video.mp4',
        captions: '/media/work/weather-app.en.vtt',
        waitForPlay: true,
      },
      { src: '/media/work/weather-app-1.webp', thumb: '/media/work/weather-app-1-thumb.webp', alt: 'The app shows 46° and light rain beside a 3D glass cloud over water. Hourly temperatures appear on the right, with seven daily forecasts below.', caption: 'Current conditions, hourly temperatures and the week ahead on one screen.' },
      { src: '/media/work/weather-app-2.webp', thumb: '/media/work/weather-app-2-thumb.webp', alt: 'Seven glass columns show a weather model for each day. Wednesday is selected, with a high of 36° and a low of 29°. Friday is the warmest day at 44°.', caption: 'The week’s highs, lows and forecast conditions.' },
      { src: '/media/work/weather-app-3.webp', thumb: '/media/work/weather-app-3-thumb.webp', alt: 'The timeline is set to Now. Blue marks colder temperatures in the north, while yellow shows warmer areas in the Southwest and South.', caption: 'Current temperatures across the lower 48 states.' },
      { src: '/media/work/weather-app-4.webp', thumb: '/media/work/weather-app-4-thumb.webp', alt: 'The wind is from the southeast at 6 mph, dropping to 3 mph by 4 p.m. An hourly chart sits beside a compass with a glass wind symbol and a needle.', caption: 'Current wind direction and hourly wind speeds.' },
      { src: '/media/work/weather-app-5.webp', thumb: '/media/work/weather-app-5-thumb.webp', alt: 'The selected hour, 6 p.m., shows 35° and mostly clear skies. A line tracks temperatures down to 30° at 5 a.m., with 3D weather icons above it.', caption: 'Hourly temperatures and conditions overnight.' },
      { src: '/media/work/weather-app-6.webp', thumb: '/media/work/weather-app-6-thumb.webp', alt: 'The app shows 21° and clear skies. A crescent moon appears in front of the northern lights. The hourly forecast drops to 14° by 4 a.m.', caption: 'The northern lights in the desktop app’s showcase mode.' },
      { src: '/media/work/weather-app-7.webp', thumb: '/media/work/weather-app-7-thumb.webp', alt: 'A 3D rain cloud marks the Rockies on a nighttime map of the lower 48 states. The selected location shows 72° and thunderstorms.', caption: 'The rain layer at 10 p.m.' },
      { src: '/media/work/weather-app-8.webp', thumb: '/media/work/weather-app-8-thumb.webp', alt: 'All three screens show 21° and clear skies, with a crescent moon in front of the northern lights.', caption: 'Film still: The same forecast on a tablet, desktop monitor and phone.' },
      { src: '/media/work/weather-app-9.webp', thumb: '/media/work/weather-app-9-thumb.webp', alt: 'Icicles hang from the underside of a glass cloud. The longest one points toward the center of a ripple in the water below.', caption: 'Film still: A close-up of the 3D ice model.' },
    ],
    why: [],
    what: [
      'I built 3D models for 25 different weather conditions, from a clear night to a hurricane. Your browser renders them in real time using three.js.',
      'You can look up a U.S. city, check the forecast hour by hour or see the week ahead. The map lets you play through the next 24 hours and switch between rain, wind, temperature and cloud cover across the lower 48 states.',
    ],
    how: [
      { title: 'Connecting the forecast to the models', text: 'I use the National Weather Service API to get current conditions and forecasts for each location. When it’s raining, the app takes the wind speed and direction and uses them to calculate how far each drop travels sideways. Smaller drops get pushed farther than larger ones.' },
      { title: 'Running in a browser', text: 'I built the forecast and the 3D graphics separately. The app can show the forecast while the models load, and you can still use it if your device can’t render the full scene.' },
      { title: 'Recording the demo', text: 'For the video, I used a set of weather conditions I could replay. That let me record a thunderstorm, a blizzard and the northern lights without waiting for them to happen.' },
    ],
    built: [
      ['App', ['TypeScript', 'React']],
      ['3D graphics', ['three.js']],
      ['Forecasts', ['National Weather Service API']],
      ['Sun and moon calculations', ['Astronomy Engine']],
    ],
  },
  {
    kind: 'study',
    slug: 'city-compare',
    shareTitle: 'City Compare',
    sub: 'Compare places you might move to with the U.S. cities and towns you know best.',
    shots: [
      {
        src: '/media/work/city-compare-poster.webp',
        thumb: '/media/work/city-compare-cover.avif',
        posterText: {
          caption: 'What would change if you moved from Boston to New York?',
          alt: 'Boston is marked as the baseline and New York is in focus. Below the six photos, New York’s estimated two-bedroom rent is $421 less per month than Boston’s.',
        },
        alt: 'San Jose and New York join four familiar cities. The comparison switches from Boston to Chicago, then moves through the housing map, population charts, monthly humidity and a Pittsburgh profile.',
        caption: 'A minute with City Compare, from picking cities to checking a rent budget.',
        slot: 'video',
        video: '/media/work/city-compare-video.mp4',
        captions: '/media/work/city-compare.en.vtt',
        waitForPlay: true, playWidth: '10.5%', playAt: ['54%', '12%'], pale: true,
      },
      { src: '/media/work/city-compare-1.webp', thumb: '/media/work/city-compare-1-thumb.webp', alt: 'The search for San Jose shows six results. San Jose, California, is highlighted above matches in New Mexico, Illinois and Arizona.', caption: 'There’s more than one San Jose.', pale: true },
      { src: '/media/work/city-compare-2.webp', thumb: '/media/work/city-compare-2-thumb.webp', alt: 'A U.S. map shows estimated median two-bedroom rents of $1,827 in New York and $2,732 in San Jose. The list shows New York $173 under the limit and San Jose $732 over.', caption: 'Only one of the two rent estimates falls under $2,000 a month.', pale: true },
      { src: '/media/work/city-compare-3.webp', thumb: '/media/work/city-compare-3-thumb.webp', alt: 'Six line charts run from July 2020 to July 2025. Seattle grew 6%, Denver 3.2% and Boston 0.5%. Chicago, San Jose and New York ended below their starting populations.', caption: 'Five years of population change on one scale.', pale: true },
      { src: '/media/work/city-compare-4.webp', thumb: '/media/work/city-compare-4-thumb.webp', alt: 'July is selected in a chart of monthly dew points. The average near New York is 64.1°F, compared with 54.1°F near San Jose.', caption: 'By July, the humidity comparison has flipped.', pale: true },
      { src: '/media/work/city-compare-5.webp', thumb: '/media/work/city-compare-5-thumb.webp', alt: 'A photo of downtown Pittsburgh and a yellow bridge sits above the housing tab. The estimated monthly rent for a two-bedroom is $1,345, with a $45 margin of error.', caption: 'A closer look at Pittsburgh before adding it to the list.', pale: true },
    ],
    why: [
      'I travel a lot, and I’m always looking for the next place I might want to live. Crime is a big one for me. A crime rate on its own doesn’t tell me much, so I’d look up the same few cities every time just to put it in perspective. I built City Compare so I could leave those cities up and change the one I’m curious about.',
    ],
    what: [
      'City Compare is a web app with a mobile companion. Pick a place you’re considering and see how it compares with places you already know.',
      'Take New York. The estimated median rent for a two-bedroom was $1,827 a month. If you’re coming from Boston, that’s $421 less. If you’re coming from Chicago, it’s $360 more.',
      'Those estimates come from the 2020–24 American Community Survey. They include utilities and reflect what tenants paid, not what a landlord is asking for an apartment today.',
    ],
    how: [
      { title: 'A different starting point for each question', text: 'You can change either side of the comparison. Keep New York in view and switch your starting point, or start with Boston and see how several possible moves stack up.' },
      { title: 'A budget on the map', text: 'Pick a bedroom count and a monthly rent limit. The map and the list use the same estimates. You can narrow the search by state, population or distance to an airport, and check the margin of error when a number falls close to your limit.' },
      { title: 'The same scale for every city', text: 'New York lost more residents than San Jose from July 2020 to July 2025. San Jose lost a slightly larger share of its population. I plotted the percentage change on the same scale for every city so you can see both sides of that comparison.' },
      { title: 'A month at a time', text: 'Which city feels more humid depends on when you move. The average dew point near New York is lower than San Jose’s in January and higher in July. You can move through the year month by month to see when that changes.' },
      { title: 'What stays private', text: 'You can keep notes and quotes with the places on your shortlist. I left them out of the basic file you can send someone else. A separate backup includes them, so anyone with that file can read them.' },
    ],
    built: [
      ['Web', ['TypeScript', 'React']],
      ['Mobile', ['React Native']],
      ['Maps', ['D3 Geo', 'TopoJSON', 'Natural Earth']],
      ['Housing and population', ['American Community Survey', 'Census population estimates']],
      ['Climate', ['PRISM monthly climate estimates']],
    ],
    credits: { label: 'Screen credits and data', href: '/media/work/city-compare-credits.html' },
  },
  {
    kind: 'study',
    slug: 'christmas-tree-builder',
    sub: 'Decorate a Christmas tree in 3D in your browser, with a short film drawn from the same scene.',
    shots: [
      { src: '/media/work/christmas-tree-builder-poster.webp', alt: 'A film of 68 seconds with music: it opens close on two lit bulbs in fir needles, then a bare tree gets its lights, ornaments, garland and star. Every light goes out at once, and the finished tree comes back in a living room with a fire.', caption: 'The film: 68 seconds, drawn frame by frame, set to music.', slot: 'video', video: '/media/work/christmas-tree-builder-video.mp4', waitForPlay: true },
      { src: '/media/work/christmas-tree-builder-1.webp', thumb: '/media/work/christmas-tree-builder-1-thumb.webp', alt: 'A very close view of fir needles on brown stems, with two lit warm white bulbs in green sockets on a green wire.', caption: 'The film’s first shot: two bulbs deep in the needles.' },
      { src: '/media/work/christmas-tree-builder-2.webp', thumb: '/media/work/christmas-tree-builder-2-thumb.webp', alt: 'Four small bulbs on a twisted green wire among dark fir needles, two glowing red and two glowing white.', caption: 'One strand close up: bulbs, sockets and twisted wire.' },
      { src: '/media/work/christmas-tree-builder-3.webp', thumb: '/media/work/christmas-tree-builder-3-thumb.webp', alt: 'A low view up at the decorated tree, with wrapped gifts at its foot, a stone fireplace at the left and a window and armchair at the right.', caption: 'The finished tree, seen from low in the room.' },
      { src: '/media/work/christmas-tree-builder-4.webp', thumb: '/media/work/christmas-tree-builder-4-thumb.webp', alt: 'The middle of the tree up close: blue, green, red and orange lights, red and gold ornaments and strings of white beads.', caption: 'Multicolored lights, glass ornaments and bead garland.' },
      { src: '/media/work/christmas-tree-builder-5.webp', thumb: '/media/work/christmas-tree-builder-5-thumb.webp', alt: 'The tree seen from the floor, rising to a gold star, with a stone chimney at the left and a window with falling snow at the right.', caption: 'Looking up from the floor to the gold star.' },
    ],
    why: [
      'I had already made a PC builder and wanted another project where you put the thing together yourself. Decorating a Christmas tree sounded like a good time. The goal was a tree that still looks real with the camera right in the needles, running in a web browser like my snow globe, and a film to show it off.',
    ],
    what: [
      'It is a living room in 3D with a 7.5 foot Fraser fir in it, and the tree is yours to decorate. You go in six steps: lights, ornaments, garland, topper, base and room. Drag to turn the tree, zoom in until single needles fill the screen, and tap a branch to hang an ornament right there.',
      'The lights go from 50 to 800, in six colors, and they can hold steady, twinkle, fade, chase or sparkle. Hang up to 160 ornaments yourself, or let the app fill the tree. Add a bead garland, a gold star and wrapped gifts. Then turn off the room lamps, so only the tree and the fire light the room, and save a photo or copy a link that opens the same tree.',
      'The film is 68 seconds and uses that same room and tree. It is not a screen recording: code draws each frame on its own, in time with the music. It starts close on two bulbs in the needles, adds the lights, ornaments, garland and star, cuts every light on one beat, and brings the finished tree back on the next. There is no image or video generation in the app or the film.',
    ],
    how: [
      { title: 'A tree grown in code', text: 'The fir is not a downloaded model. Code grows it from the trunk out: tiers of limbs, then twigs, then needles, at the size of a real 7.5 foot tree. The lights, ornaments, garland and star are built the same way, so there is real detail to find when you zoom in.' },
      { title: 'The bulbs light the tree', text: 'Each bulb lights the needles, wood and wire around it, so the tree is lit by its own lights and not by a glow painted over it. That is why the room still looks right with the lamps off, when the tree and the fire are the only light left.' },
      { title: 'One scene, an app and a film', text: 'The app and the film share one scene. For the film, the same code draws 4,080 frames one at a time in 4K, each placed on the beat of the music. So the tree in the film is the same one you can decorate yourself.' },
    ],
    built: [
      ['3D', ['TypeScript', 'three.js', 'WebGL', 'custom shaders']],
      ['Interface', ['Boska and Satoshi typefaces', 'Lucide and Tabler icons']],
      ['Room surfaces', ['Free-license photo textures from Poly Haven and ambientCG', 'a rug and book spines drawn by code']],
      ['Film', ['Frames drawn one at a time in 4K at 60 frames a second', 'H.264', 'AAC']],
      ['Build and tests', ['Vite', 'Vitest', 'Playwright']],
      ['Sound', ['One music track at 120 beats a minute, matched to the cut']],
    ],
  },
  // From the project's own chat, Nov 29 (Fantasy Weapon Pack 1 - Portfolio Entry.md, in its handoff). Its line under
  // the name and its why, what and how are his own words of Dec 16. The entry's other words are kept. The film's
  // place carries the film's own alt text and caption, as on the other films' pages. What it is built with is given
  // there as sentences, not as names, so each group shows its sentences whole.
  {
    kind: 'study',
    slug: 'fantasy-weapon-pack-1',
    sub: 'Nineteen fantasy weapons in three sets, built in Blender for use in a game.',
    shots: [
      { src: '/media/work/fantasy-weapon-pack-1-poster.webp', alt: 'The film: a build time-lapse of the weapons, then each set revealed on a dark stage, cut to music.', caption: 'The film, 89.8 seconds, with its music.', slot: 'video', video: '/media/work/fantasy-weapon-pack-1-video.mp4' },
      { src: '/media/work/fantasy-weapon-pack-1-1.webp', alt: 'The Primeval great sword at the end of the build time-lapse with its materials on and a step label in the lower left corner.', caption: 'The last step of the build time-lapse: materials.' },
      { src: '/media/work/fantasy-weapon-pack-1-2.webp', alt: 'The Starfall battle axe on the dark stage with blue lights behind it.', caption: 'The Starfall battle axe in its reveal.' },
      { src: '/media/work/fantasy-weapon-pack-1-3.webp', alt: 'The seven Sanctum weapons stand in a line on the dark stage.', caption: 'The Sanctum set in a line.' },
      { src: '/media/work/fantasy-weapon-pack-1-4.webp', alt: 'The Primeval great sword on the dark stage with ember and green lights behind it.', caption: 'The Primeval great sword in its reveal.' },
      { src: '/media/work/fantasy-weapon-pack-1-5.webp', alt: 'All nineteen weapons fanned out on the dark stage above the pack name and a line of facts.', caption: 'The end card: the whole pack fanned out.' },
    ],
    why: [
      'These are weapons made for a game to use: each one is a full model at true scale, with its origin at the grip, where a hand holds it. The three sets come from three ideas of mine: a blade with a cosmos inside it, weapons that give off their own light, and bone and rootwood cracked with green poison.',
    ],
    what: [
      'The three sets are Starfall, Sanctum and Primeval. Starfall is dark meteoric iron holding crystal with a nebula inside. Sanctum is white steel and pale gold, and every weapon in it gives off light. Primeval is bone, antler, rootwood and obsidian, with venom glowing green in the cracks. Each set has a sword, a great sword, a battle axe, a hammer, a bow and a staff, and Sanctum has a second staff.',
      'I built every one in Blender from a script. Each weapon is a Blender file with FBX and GLB exports, 4K textures and three levels of detail. One unit is one meter, and the bows carry bones so the string can be drawn.',
      'I directed the film. It shows how the weapons were made, then puts all nineteen on one dark stage. The pack isn’t available to download yet.',
    ],
    how: [
      { title: 'Built from plain boxes', text: 'The film opens by building three weapons in front of you. Each goes through five labeled steps: blockout, where plain boxes snap in on the beat, then form, detail, materials and light. Each stage is the actual build, stopped partway.' },
      { title: 'Three sets, three lights', text: 'The reveals all happen on the same dark stage, and each set brings its own light: blue and violet for Starfall, warm gold for Sanctum, ember and green for Primeval. The Sanctum great sword arrives on the strongest hit of the track, in the brightest frame of the film.' },
      { title: 'The glow is separate', text: 'At one point the workshop lights fall to black and the glows come on one per bar. On each weapon the glowing part is its own material, so its glow can be adjusted without touching the rest.' },
    ],
    built: [
      ['Modeling, baking and export', ['Blender 5.3.0, driven by one Python build script and one written recipe per weapon. Exports are FBX and GLB, checked with the glTF validator.']],
      ['Film', ['Cycles, each frame rendered alone with a fixed seed at 1920 by 1080, 30 frames a second. ffmpeg assembles the frames and the sound.']],
      ['Review page', ['Plain HTML, CSS and JavaScript.']],
    ],
  },
  // From the project's own portfolio entry (Fantasy RPG Weapon Pack 2 - Portfolio Entry.md in the portfolio folder of
  // its repository, as it came to this site on Dec 7). Its line under the name and its why, what and how are his own
  // words of Dec 16. The entry's other words are kept, in the spelling the rest of this site uses; a weapon's name
  // stays as the pack names it. The film's place carries the film's own alt text and caption, as on the other films'
  // pages. What it is built with is given there as rows of words, not as names, so each group shows its row whole.
  {
    kind: 'study',
    slug: 'fantasy-weapon-pack-2',
    sub: 'Eighteen fantasy weapons in three sets of six, built in Blender, with a film cut to music.',
    shots: [
      { src: '/media/work/fantasy-weapon-pack-2-poster.webp', alt: 'A film of the pack. The main weapon of each set is built step by step, each set is shown weapon by weapon and then together, and all 18 weapons stand together under the pack’s name at the end.', caption: 'The film of the pack, cut to its music.', slot: 'video', video: '/media/work/fantasy-weapon-pack-2-video.mp4?v=e46e4fb8b5cd' },
      { src: '/media/work/fantasy-weapon-pack-2-1.webp', alt: 'The 6 Sweetheart weapons in a row above a mirroring floor, in pink and rose gold, with pink shooting stars across a dark sky behind them and the word SWEETHEART below.', caption: 'The Sweetheart set.' },
      { src: '/media/work/fantasy-weapon-pack-2-2.webp', alt: 'The 6 Bardic weapons in a row above a mirroring floor, in brass and dark wood, under a green and violet aurora crossed by lines of glowing notes, with the word BARDIC below.', caption: 'The Bardic set.' },
      { src: '/media/work/fantasy-weapon-pack-2-3.webp', alt: 'The 6 Trickster weapons in black, gold and harlequin checks above purple cloud, under spotlights and hanging gold stars and moons, with the word TRICKSTER below.', caption: 'The Trickster set.' },
      { src: '/media/work/fantasy-weapon-pack-2-4.webp', alt: 'The Archangel scythe under a glowing ring and a soft column of light, with white feathers falling around it.', caption: 'The Sweetheart set’s main weapon.' },
      { src: '/media/work/fantasy-weapon-pack-2-5.webp', alt: 'The Eclipse staff in front of a black disc ringed by a bright corona with long gold rays, mirrored in the floor.', caption: 'The Bardic set’s main weapon.' },
    ],
    why: [
      'The second pack is three new sets of game weapons, Sweetheart, Bardic and Trickster, and no two of them look related. The film had to be more cinematic than the first one, so each lead weapon gets a scene of its own.',
    ],
    what: [
      'Sweetheart is pink enamel, rose gold and heart gems, with feathered wings and ribbons. Bardic is gilded brass, dark steel and polished wood, shaped from lions, bells and strings. Trickster is black and gold with purple velvet, harlequin checks, grinning masks and moon faces.',
      'Every weapon is a full model built in Blender: a Blender file with FBX and GLB exports, 4K textures and three levels of detail, at true scale with the origin at the grip.',
      'I directed the film. It builds each lead weapon in two bars of music, and its feathers, eclipse and smoke are effects of the film, not part of the models. Like the first pack, it isn’t available to download yet.',
    ],
    how: [
      { title: 'The three lead scenes', text: 'The Archangel scythe stands under a halo while white feathers fall. The Eclipse staff stands before a black disc that slides into a total eclipse, mirrored in the floor. The Harvest moon sabre waits in purple smoke as four lights come down one by one.' },
      { title: 'A sky for each set', text: 'Each set is revealed under its own sky: shooting stars behind Sweetheart, a green and violet aurora with glowing notes over Bardic, and five spotlights with gold stars and moons over Trickster.' },
      { title: 'Only the grin is left', text: 'When the music cuts off, every light goes with it. For a moment all that remains of the sabre is its amber eye and its grin, glowing in the dark.' },
    ],
    built: [
      ['Modeling and rendering', ['Blender 5.3.0']],
      ['Formats', ['FBX · GLB · BLEND']],
      ['Textures', ['BaseColor, Normal, ORM, Emissive (Emissive for 17 of the 18 weapons), as PNG files at 4,096 px; the copies inside each GLB are 2,048 px']],
      ['Build and checks', ['Python scripts in the pack’s own repository']],
      ['Review page', ['Plain HTML, one style sheet, one small script; type set in Cinzel and Alegreya Sans']],
    ],
  },
  // From the project's own portfolio entry (Cultist Leader - Portfolio Entry.md, as it came to this site on Dec 9).
  // Its line under the name and its why, what and how are his own words of Dec 16. The entry's other words are kept,
  // in the spelling the rest of this site uses; where a picture's alt text quotes the film's lettering, it is as the
  // film letters it. The film's place carries the film's own alt text and caption, as on the other films' pages. What
  // it is built with is given there as rows of words, not as names, so each group shows its row whole.
  {
    kind: 'study',
    slug: 'cultist-leader',
    sub: 'A 30 second film that introduces a 3D game character the way a game introduces its boss.',
    shots: [
      { src: '/media/work/cultist-leader-poster.webp', alt: 'The 30 second film: glimpses of the figure in the dark, the temple lighting on the drop, the model shown as sculpt, wireframe, normals, base color and glow, then the temple in flames and her name.', caption: 'The full film, 30 seconds, cut to its score.', slot: 'video', video: '/media/work/cultist-leader-video.mp4' },
      { src: '/media/work/cultist-leader-1.webp', alt: 'A three-quarter view of the Cultist Leader with a flame above her open hand and a burning staff, the furnace gate glowing behind her.', caption: 'The Revelation at 8.0 seconds, the hall after the drop.' },
      { src: '/media/work/cultist-leader-2.webp', alt: 'A close view of her face and spiked crown with its eye emblem, a thin gold ring behind her head and dagger blades fanned around it.', caption: 'The crown close-up at 10.5 seconds, fires out of focus.' },
      { src: '/media/work/cultist-leader-3.webp', alt: 'The model in the blue, violet and pink of its surface directions on a black stage, one ring of light behind it, labeled NORMALS.', caption: 'The normals look at 16.5 seconds, third of the six.' },
      { src: '/media/work/cultist-leader-4.webp', alt: 'The model in its flat painted color with no lighting on a black stage, a gold ring of light behind it, labeled BASE COLOUR.', caption: 'Base color at 17.5 seconds, the paint with no light.' },
      { src: '/media/work/cultist-leader-5.webp', alt: 'The Cultist Leader seen from the front in the middle of the temple with tall flames rising from the bowls and the floor around her.', caption: 'The Inferno at 25.5 seconds, the whole hall burning.' },
    ],
    why: [
      'Cultist Leader is a 3D character built as a game asset, the kind of figure you’d meet as a boss. So I directed her film as that first encounter, in a temple that lights up around her, with a stretch in the middle that shows the people who build games what the model is made of.',
    ],
    what: [
      'The Cultist Leader wears a crimson cape with a burning hem and a tall crown of spikes. A thin gold ring floats behind her head with eleven dagger blades fanned around it, a flame hangs above her open hand, and her staff carries a burning bowl.',
      'The film opens in a dark stone hall with four fast glimpses of her. At six seconds every fire in the temple lights at once, and you see her whole, floating before a round gate full of fire. Midway, the film leaves the temple to take the model apart. It ends with the whole hall burning and her name across the screen.',
      'Code draws every frame of the film in 3D. None of it is filmed, and none of it is generated video. The model isn’t available to download.',
    ],
    how: [
      { title: 'Everything moves but her', text: 'The model has no skeleton, so she can’t walk, turn her head or raise an arm. She hovers. Every other motion in the film comes from the camera, the light, the fire, the embers and the eight parts that are separate from her body.' },
      { title: 'The paint comes off', text: 'For about seven seconds the temple is gone. On a black stage, one look replaces another on each shout of the choir: bare sculpt, wireframe, surface normals, flat color, then only the parts that glow. Then the model comes apart into its nine pieces, body included, and slams back together.' },
      { title: 'Cut on the drum', text: 'The score is choir and drums. Each of the film’s 28 shots starts on a drum hit. The cut comes a fraction of a second early, so the new shot is already on screen when the drum lands.' },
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
  // repository, at its commit `aa33b04` of Dec 4). Its line under the name and its why, what and how are his own
  // words of Dec 16. The entry's other words are kept. The film's place carries the film's own alt text and caption,
  // as on the other films' pages. What it is built with is the entry's four lines, each split at its commas into its
  // names.
  {
    kind: 'study',
    slug: 'snow-globe-seasons',
    sub: 'A glass snow globe you can shake in your browser. Every shake turns it to the next season.',
    shots: [
      { src: '/media/work/snow-globe-seasons-poster.webp', alt: 'A film of 76.8 seconds that moves through winter, spring, summer and fall inside a glass snow globe and ends on four globes in a row.', caption: 'The film: four seasons, seven shakes, cut on the beat.', slot: 'video', video: '/media/work/snow-globe-seasons-video.mp4' },
      { src: '/media/work/snow-globe-seasons-1.webp', alt: 'Close on a snow covered stone cottage with a wreath on its wooden door, a lit street lamp beside it and snow falling.', caption: 'Winter, close on the cottage door and its lit lamp.' },
      { src: '/media/work/snow-globe-seasons-2.webp', alt: 'The stone cottage under a tree in pink blossom, with petals in the air, tulips in the grass and rings on the pond in front.', caption: 'Spring from inside the glass, petals drifting over the pond.' },
      { src: '/media/work/snow-globe-seasons-3.webp', alt: 'The cottage at dusk with a string of glowing paper lanterns running to the tree, sunflowers by a wooden fence and the pond below.', caption: 'Summer in the yard, paper lanterns strung from gable to tree.' },
      { src: '/media/work/snow-globe-seasons-4.webp', alt: 'Three carved pumpkin faces glow orange in a base of dark woven twigs, their light reflected on the table.', caption: 'Fall, close on the carved faces lit inside the base.' },
      { src: '/media/work/snow-globe-seasons-5.webp', alt: 'Three snow globes on a dark table, winter at the left, spring in the middle and summer nearest at the right, with soft lights behind.', caption: 'Three globes in one picture: winter, spring and summer.' },
    ],
    why: [
      'This was a test of how real an object can look in a browser and still be something you play with. A snow globe is a hard test: curved glass, water, and tens of thousands of flakes that have to move as if they’re suspended in it. It looks filmed, but none of it is video. It’s a live 3D scene, built in code, and your browser draws it while you watch.',
    ],
    what: [
      'The globe sits on a dark table. Under the dome are a stone cottage, a street lamp, one tree and a small pond. Shake it and the globe lifts, the dome fills with the weather of its season, and it sets back down in the next season.',
      'Winter is snow and frost, with a wreath on the cottage door. Spring brings pink blossom, tulips in the grass and rings spreading on the pond. Summer is dusk, with paper lanterns strung from the gable to the tree and fireflies in the air. Fall has drifting leaves, bats, and pumpkin faces carved into the globe’s base, glowing orange.',
      'Shake it with the button, the space bar, or by shaking your phone, or jump straight to any season. Drag to look around the globe, move in close, and turn the sound on to hear each season’s own music.',
    ],
    how: [
      { title: 'Glass and water bend the view', text: 'Look through the dome and the cottage bends the way it would through glass and water. The room behind the globe shows small and upside down in the glass.' },
      { title: 'The weather settles', text: 'Snow, petals and leaves drift down through the water and lie where they land until the next shake lifts them again. A fast drag stirs the water without a shake. In winter, up to 90,000 flakes are in the dome at once.' },
      { title: 'Four seasons, one scene', text: 'The cottage, the lamp, the tree and the pond never move. Everything around them changes with the season, down to the carved base under the globe and what lies scattered on the table beside it.' },
    ],
    built: [
      ['Rendering', ['three 0.187.0 on WebGL, with shaders written for the glass, the frost and the weather']],
      ['Language and build', ['TypeScript 7.0.2', 'Vite 8.3.8']],
      ['Tests', ['Vitest 4.1.12']],
      ['Film and stills', ['playwright-core 1.59.0 for capture frame by frame', 'sharp 0.35.5 for pictures and their checks', 'meshoptimizer 1.3.0 for packed geometry', 'FFmpeg for the H.264 and AAC encode']],
    ],
  },
  // His approved words of Dec 16, including the film and five pictures' captions. The alt text stays.
  {
    kind: 'study',
    slug: 'crypto-dex-app',
    sub: 'A working crypto swap app in 3D: seven test coins trade through smart contracts on a public blockchain.',
    shots: [
      { src: '/media/work/crypto-dex-app-poster.webp', alt: 'The whole film: 64 seconds, from a flight down an avenue of data towers to the glass display, through free test coins and a swap of Bitcoin for Ethereum, to the block that holds the swap, a second swap of Solana for Dogecoin and the title Crypto DEX.', caption: 'The film: 64 seconds, following one real visit to the app.', slot: 'video', video: '/media/work/crypto-dex-app-video.mp4' },
      { src: '/media/work/crypto-dex-app-1.webp', alt: 'A flight down an avenue of data towers toward the glass display, still small in the distance, with gold streams of light on the left, blue on the right and loose cubes of data rushing past.', caption: 'The fly-in, down an avenue of data towers to the swap screen.' },
      { src: '/media/work/crypto-dex-app-2.webp', alt: 'The Bitcoin test coin up close in antique gold: a polished mark, rings of fine circuit lines and a beaded border, beside the words 01 / 07, Bitcoin, Test coin.', caption: 'The Bitcoin test coin up close. Each coin’s face is made from the logo its project publishes.' },
      { src: '/media/work/crypto-dex-app-3.webp', alt: 'Blue cubes pour out of the ring into the Ethereum coin under the number 15.896, beside the words In block 70,561,540.', caption: 'A coin lands only when the network confirms the block.' },
      { src: '/media/work/crypto-dex-app-4.webp', alt: 'A gold glass block with its lid open, on a chain of clear blocks, holds the two coins above a card that reads 0.50 BTC for 15.90 ETH, Block 70,561,540, View on explorer.', caption: 'The block that holds the swap, open for anyone to look up.' },
      { src: '/media/work/crypto-dex-app-5.webp', alt: 'The coin chooser on the glass display: seven metal coins in a row, Bitcoin, Ethereum, Solana, Dogecoin, Cardano, Litecoin and Test Dollar, each above its balance in the wallet, with Dogecoin ticked as the coin to receive, beside the words All 42 pairs swapped and verified.', caption: 'The coin chooser: seven coins, and any one trades for any other.' },
    ],
    why: [
      'I wanted to see how good a crypto swap app could look if it were a 3D world instead of a flat screen. But a design that only looks like it swaps coins wasn’t the goal. It had to work for real, with smart contracts on a public blockchain, where anyone can check every swap.',
    ],
    what: [
      'Crypto DEX App is a decentralized exchange, or DEX: an app for swapping one crypto coin for another with no company in the middle. It has seven coins, and any of them trades for any other. The swap screen is a curved sheet of glass in a 3D city made of moving data.',
      'It isn’t a mock-up. The app runs on four smart contracts, programs that live on the blockchain itself. They were written for this app, tested, and deployed on Base Sepolia, a public blockchain made for testing. The coins are test coins, so nothing here is worth money. Every swap is still a real transaction that anyone can look up.',
      'The film follows one real visit: test coins arrive, test Bitcoin is swapped for test Ethereum, and the block that holds the swap opens up. Every transaction in it is real, and the How it’s made page links to each one on the public record.',
    ],
    how: [
      { title: 'One pool for all seven coins', text: 'A single smart contract holds every coin and prices any two from how much of each it holds. That makes any swap a single step. It keeps 0.30% of every swap, and it refuses a swap that would pay out less than the limit you set.' },
      { title: 'Nothing on screen is scripted', text: 'The picture follows the network, not a script. A coin lands only when the block that holds the swap is confirmed, so a slow block means a longer wait, and a swap the pool refuses is shown as refused.' },
      { title: 'Tested, then proven in public', text: 'The smart contracts pass 15 automated checks, three of which run 2,000 random cases each. After that, every coin was swapped for every other on the public blockchain, 42 swaps in all, and all 42 were then found on the public record, exactly as the app recorded them.' },
    ],
    built: [
      ['3D', ['three.js', 'custom WebGL shaders']],
      ['Blockchain', ['Solidity', 'viem', 'Base Sepolia']],
      ['Site', ['Vite', 'plain JavaScript and CSS']],
      ['Testing', ['Foundry', 'Playwright']],
    ],
  },
  // From the project's own portfolio entry (the-carcass-portfolio-entry.md, as it came to this site on Dec 2). Its
  // line under the name and its why, what and how are his own words of Dec 16. The entry's other words are kept less
  // one sentence, the one that says who supplied the music. The film's place carries the film's own alt text and
  // caption, as on the other films' pages. The entry has a row for the poster and none for the film, so those two are
  // put together from its words. The film here is the copy at 1920 by 1080 and 30 frames a second: the entry's sizes
  // are the master's.
  {
    kind: 'study',
    slug: 'the-carcass',
    sub: 'A narrated three minute film through a land that should not exist, drawn frame by frame in code.',
    shots: [
      { src: '/media/work/the-carcass-poster.webp', alt: 'The whole film: about three minutes through six places, then one rise from the last lake through the cloud to orbit, with a voice, music and every spoken line on screen as it is said.', caption: 'The film, about three minutes, with its sound and its words on screen.', slot: 'video', video: '/media/work/the-carcass-video.mp4' },
      { src: '/media/work/the-carcass-1.webp', alt: 'Low over wet sand and shallow water at low tide, with huge curved stone ribs arching overhead into haze.', caption: 'Low tide in the strait, under the ribs.' },
      { src: '/media/work/the-carcass-2.webp', alt: 'Lava pours from a wide dark opening in a rock wall and runs down in a bright orange stream to a lake of fire.', caption: 'The vessel mouth and its lava fall.' },
      { src: '/media/work/the-carcass-3.webp', alt: 'Pale, long necked animals bend to drink in a shallow channel in warm haze, with rocks in the foreground.', caption: 'The pale herds feeding in the channel.' },
      { src: '/media/work/the-carcass-4.webp', alt: 'Heavy, pale animals lie in red and white salt flats among thin red stalks under a flat gray sky.', caption: 'The heavy ones in the red salt flats.' },
      { src: '/media/work/the-carcass-5.webp', alt: 'From orbit, a vast skeleton lies across a blue and green planet, with cloud, a storm and a small moon.', caption: 'From orbit, the land is a body.' },
    ],
    why: [
      'The concept is mine: a fantasy world that is alien and alive, the opposite of a barren wasteland. Every place in it has its own animals and its own weather, and a narrator reports on them like a grim nature film from somewhere no one has been. I designed that world and directed the film, the voice included.',
    ],
    what: [
      'A low, cold voice takes you through six places in one land: a strait between stone blades, a lake of fire under a black skin, a shelf of pale rock where the ground breathes, red salt flats, a ridge above the clouds where lightning walks from spire to spire, and a still lake, gold at the edge and black at the center.',
      'Winged animals crowd the ledges above the strait. Tall animals walk the crust of the lava lake and drink from its cracks. Heavy ones wallow in red brine. Then the camera lifts off the last lake and climbs all the way to orbit.',
      'I directed it, and code draws every frame in 3D. None of it is filmed, and none of it is generated video.',
    ],
    how: [
      { title: 'The narrator only reports', text: 'The narrator never sells the place and never explains it. He names each one, “The strait,” “The fire,” “The red flats,” says what is there, and moves on. Each word appears on screen as he speaks it.' },
      { title: 'No two places alike', text: 'Each place has one color, one kind of weather and animals that live nowhere else in the film: a slate green sea at the strait, ember orange over the fire, ivory rock and teal water on the shelf, oxblood on the flats, violet lightning on the ridge, gold around the last lake.' },
      { title: 'One shot to orbit', text: 'The ending is a single shot. The camera leaves the middle of the lake, rises through the quiet in the music and keeps climbing. The whole land comes into frame on the heaviest strike of the track, and the title explains itself.' },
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
  // repository, as it came to this site on Dec 2). Its line under the name and its why, what and how are his own
  // words of Dec 16. The entry's other words are kept. The film's place carries the film's own alt text and caption,
  // as on the other films' pages. What it is built with is given there as rows of words, not as names, so each group
  // shows its row whole. The film here is the copy at 1920 by 1080.
  {
    kind: 'study',
    slug: 'galactic-war',
    sub: 'A wordless film, drawn in code, of two alien fleets facing off across a dying star.',
    shots: [
      { src: '/media/work/galactic-war-poster.webp', alt: 'The whole film with its music, from the first view of the star to the wreck field.', caption: 'The finished film, 2 minutes 17 seconds, at 60 frames a second.', slot: 'video', video: '/media/work/galactic-war-video.mp4' },
      { src: '/media/work/galactic-war-1.webp', alt: 'A green dish on a long boom gathers streams of light from the face of a white star.', caption: 'The collector drinks the light of the last star in reach.' },
      { src: '/media/work/galactic-war-2.webp', alt: 'Dark angular warships with green engines pass in formation, seen from astern.', caption: 'The Builders’ fleet under way, armor dark and engines green.' },
      { src: '/media/work/galactic-war-3.webp', alt: 'Bright bladed ships with violet light sweep past the white star and its shield bands.', caption: 'The Arrivals come in, all blades, mirrors and violet light.' },
      { src: '/media/work/galactic-war-4.webp', alt: 'The Builders’ guns in the foreground point at the Arrivals flagship across open space under the star.', caption: 'Two fleets hold their fire across a narrow stretch of space.' },
      { src: '/media/work/galactic-war-5.webp', alt: 'Two dark wrecked flagships drift among debris in front of a pale band of stars.', caption: 'After the star goes out, only the wrecks are left.' },
    ],
    why: [
      'The title says war, but the idea I had was a standoff: two alien civilizations holding their fire across a dying star, then a single deliberate shot, and tension that climbs from there. The music came first, and I directed the whole film to it.',
    ],
    what: [
      'The star is dying because it is being drained: bands of shields orbit it and draw off its plasma. The fleet that built them waits beside it, dark angular warships lit green. A second fleet has come for what is left, all mirror-bright blades lit violet.',
      'For nearly twenty five seconds nobody fires. Then one green bolt destroys one small ship. The answer comes back, the two flagships close on each other, and the fight ends when a stroke meant for a ship cuts a shield in two. The star convulses, falls to a red ember and goes out. What follows takes both fleets with it.',
      'I directed it, and code draws every frame in 3D. None of it is filmed, and none of it is generated video. It runs two minutes and seventeen seconds.',
    ],
    how: [
      { title: 'Every cut is on the music', text: 'Every cut lands on a beat. The first bolt fires the instant the full track comes in, and the star detonates on the biggest hit of the piece, straight out of silence. Each of the last four strikes cuts to a piece of wreckage.' },
      { title: 'The star sets the color', text: 'The star is the main light of the film until it dies, so its color is the color of the picture. It opens blinding white, cools through gold and orange to a red ember, and goes dark. It never warms back up.' },
      { title: 'You always know who fired', text: 'The two fleets share no shape and no color, and each keeps to its own side of the frame through the standoff and the duel. In any shot you can tell who is firing at whom.' },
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
  // its repository). Its line under the name and its why, what and how are his own words of Dec 16. The entry's other
  // words are kept.
  {
    kind: 'study',
    slug: 'solar-system-fly-through',
    sub: 'A three minute film that flies from the Sun to Neptune in one unbroken shot, every frame drawn by code.',
    shots: [
      { src: '/media/work/solar-system-fly-through-poster.webp', alt: 'The whole film: a three minute flight past nine worlds, from the surface of the Sun to the far side of Neptune, with narration, music and each word on screen as it is spoken.', caption: 'The film, three minutes, with its sound and its subtitles.', slot: 'video', video: '/media/work/solar-system-fly-through-video.mp4' },
      { src: '/media/work/solar-system-fly-through-1.webp', alt: 'The whole Sun as a granulated orange sphere with dark spots, a ragged corona and loops of plasma at its edge.', caption: 'The Sun, whole, as the flight begins to pull away.' },
      { src: '/media/work/solar-system-fly-through-2.webp', alt: 'Earth from space with the Americas under swirls of cloud, a green aurora on its upper edge and the Moon small beyond it.', caption: 'Earth, whole, with its aurora and the Moon beyond.' },
      { src: '/media/work/solar-system-fly-through-3.webp', alt: 'A low flight over a canyon system on Mars, with layered cliffs in rust and shadow under a dusty horizon.', caption: 'Mars from just above its canyons, in dusty light.' },
      { src: '/media/work/solar-system-fly-through-4.webp', alt: 'Jupiter with cream and rust bands and its great red storm, a small moon and its shadow beside it, the Milky Way behind.', caption: 'Jupiter, whole, with one moon and its shadow crossing.' },
      { src: '/media/work/solar-system-fly-through-5.webp', alt: 'Neptune as a deep blue world with white streaks of cloud, a pale moon to its left and the Sun as a small bright star.', caption: 'Neptune, whole, with the Sun reduced to a star.' },
    ],
    why: [
      'Directing a film was the point. The script is mine, and code draws everything the camera flies past: nine worlds, each made to look real twice, once from far away and once from just above its surface. The one standard was that it had to be beautiful.',
    ],
    what: [
      'The film opens low over the surface of the Sun, under arcs of plasma, and never cuts. The camera arrives at a world, holds on it, dives to its surface, climbs back out and leaves for the next, nine in all from the Sun to Neptune.',
      'The dives take you to a terraced crater on Mercury, a canyon on Mars at dawn with mist on its floor, the Great Red Spot from just above the cloud tops, and Saturn’s rings racing under the lens. After Neptune the camera keeps going, then turns to look back. From out there the Sun is one bright star among thousands.',
      'The narration runs over one piece of music, and each word appears on screen as it is spoken. I directed the film, and code draws every frame of it in 3D. None of it is filmed, and none of it is generated video.',
    ],
    how: [
      { title: 'No cut on the way down', text: 'The camera never lands, and the move from a whole world down to its surface is never hidden. The place you are diving toward stays in view all the way down.' },
      { title: 'Nothing holds still', text: 'Every world turns while you look at it. Io throws its shadow onto Jupiter’s clouds, Phobos hangs in front of Mars, and Earth carries a hurricane, a green aurora at its pole and city lights past the edge of night.' },
      { title: 'Drawn one frame at a time', text: 'Each frame is drawn many times across the instant a camera’s shutter would be open, and the results are averaged. That is where the motion blur comes from. It also means the film can be drawn again at a higher resolution without changing anything in it.' },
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
  // its repository). Its line under the name and its why, what and how are his own words of Dec 16. The film is the
  // cut without the prompt (BRIEF.md, Open 33: no project says an AI agent built it). The entry's other words are
  // kept.
  {
    kind: 'study',
    slug: 'cyberpunk-car-showcase',
    sub: 'A 46 second film of a supercar in the rain on a neon rooftop, with every frame drawn by code.',
    shots: [
      { src: '/media/work/cyberpunk-car-showcase-poster.webp', alt: 'A film of 46 seconds with music: a dark supercar on a rain soaked neon rooftop wakes its lamps, the camera moves in close over the paint, a wheel, the deck water and a headlamp, the engine starts and stops, and the camera pulls back to the opening view.', caption: 'The film, 46 seconds, with its music and the engine.', slot: 'video', video: '/media/work/cyberpunk-car-showcase-video.mp4' },
      { src: '/media/work/cyberpunk-car-showcase-1.webp', alt: 'Close on a curved body panel lit pink and violet by the billboard, covered in rain beads, with a sharp reflected edge across it.', caption: 'Rain beads on the paint under the billboard’s light.' },
      { src: '/media/work/cyberpunk-car-showcase-2.webp', alt: 'Close on a front wheel with dark spokes and a red caliper, rain on the tire and water spraying off the wet deck beside it.', caption: 'The front wheel, wet, with water on the deck.' },
      { src: '/media/work/cyberpunk-car-showcase-3.webp', alt: 'Low across the wet deck, the billboard’s pink and violet reflection breaks up in rings and ripples as the bass hits.', caption: 'The deck water breaks up on a bass drop.' },
      { src: '/media/work/cyberpunk-car-showcase-4.webp', alt: 'Close on a headlamp: two round projectors behind wet glass and a bright white running light bending across the front.', caption: 'Inside the headlamp, rain beads on the glass.' },
      { src: '/media/work/cyberpunk-car-showcase-5.webp', alt: 'The car from low behind, red tail lamps lit, exhaust steam rising into the rain against neon towers and the billboard.', caption: 'Engine running, the exhaust plume rising into the rain.' },
    ],
    why: [
      'The idea was a mood: the world of Cyberpunk 2077, a supercar made to look as real as I could get it, and an engine you feel when it starts. I directed it with no plot at all, only rain, neon and that engine. Atmosphere is the whole point.',
    ],
    what: [
      'A black supercar sits dark on the top deck of a parking structure, in heavy rain, with a neon city rising on all sides. Its lights wake in sequence. Then the camera moves in close: a rivulet running through the beads of water on the paint, a drip falling from the wheel arch, rain crossing the headlamp glass.',
      'At thirty seconds the engine fires, and three revs build to one long pull before the key turns off. The camera draws back to where it began, so the film loops.',
      'I directed it, and code draws every frame. There is no image or video generation in it. The car is built in code as well, from about 1.24 million triangles, with no downloaded model.',
    ],
    how: [
      { title: 'The water follows the music', text: 'The music in this film is coming from the car, so the water around its tires jumps on the bass hits: rings spread across the deck, and small drops leap and fall back. In the wide shots the signs brighten on the same hits.' },
      { title: 'The engine moves the picture', text: 'When the engine fires you see it as well as hear it. The body rocks, steam pours from the exhaust, and the rain behind the car is dragged into the jet.' },
      { title: 'Lit by a billboard', text: 'The main light is one giant animated billboard, magenta to violet. You find it in the paint, in every bead of water, and in the wet deck, where its reflection breaks apart when the bass drops.' },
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
  // From its own repository, Nov 24: README.md, kit/02A-PRODUCT.md, kit/02B-WORLD.md and config/showcase.json. Its
  // line under the name and its why, what and how are his own words of Dec 16. The film is the cut without the
  // prompt, which opened on a tool's prompt box (BRIEF.md, Open 33: no project says an AI agent built it).
  {
    kind: 'study',
    slug: 'kestrel',
    sub: 'Fleet control software for warehouse robots, built around a live 3D floor that runs in your browser.',
    shots: [
      { src: '/media/work/kestrel-poster.webp', alt: 'A film of the product cut to music: the robots on the floor, the fleet overview, a fault dispatched to a technician, an aisle closed on the map, the analytics, the site and the phone, ending on the Kestrel name over the floor.', caption: 'The product film, cut bar by bar to its music.', slot: 'video', video: '/media/work/kestrel-video.mp4' },
      { src: '/media/work/kestrel-1.webp', alt: 'The Kestrel home page: the headline “Keep every robot moving.” beside a 3D warehouse floor with an obstruction flagged in aisle 05, and a row of customer marks under it.', caption: 'The site that sells it, with the live floor as its hero.' },
      { src: '/media/work/kestrel-2.webp', alt: 'The fleet overview: figures for robots online, tasks per hour, on-time delivery and battery across the top, the 3D floor in the middle, a queue of what needs attention and the fleet list at the right.', caption: 'The overview: the floor, the queue and the fleet.' },
      { src: '/media/work/kestrel-3.webp', alt: 'The page of one robot, T-09, at 13 percent battery: a close view of it on the floor, its status, charts of its battery, speed and tasks over the shift, its task history and event log.', caption: 'One robot’s page, from its status to its event log.' },
      { src: '/media/work/kestrel-4.webp', alt: 'The map with aisle 05 south closed by an obstruction: the closed aisle hatched in red on the floor, and a table of every aisle with its traffic, its robots and a control to close it.', caption: 'An aisle closed on the map. Robots route around it.' },
      { src: '/media/work/kestrel-5.webp', alt: 'The analytics screen: tasks per hour, battery levels now, the share of the fleet in each state, alerts by kind, on-time delivery against its target and the five busiest aisles.', caption: 'Analytics for the shift, all from the simulation.' },
    ],
    why: [
      'Warehouses already run on robots, and their numbers will keep multiplying. I don’t accept that new technology has to arrive with the same drab, awkward interfaces industrial software has always had. So I designed the alternative: an interface that carries far more complexity than the old tools and still reads at a glance. It feels a few years ahead of the software it would replace, and all of it runs today, in an ordinary browser.',
    ],
    what: [
      'Warehouse Robot Manager is the control room for a fleet of warehouse robots, and its main screen is the warehouse itself: a live 3D floor at night, with 38 robots at work among the racks. Each robot wears a band of light in the color of its state, and the light spills onto the floor beneath it. One look tells you where the fleet is and which robots need a person.',
      'You run the fleet from that floor. Close an aisle and the robots find another way around within about a second. Around the floor are full screens for robots, tasks, alerts, a map, analytics and settings.',
      'I designed what a real company would ship around it: a marketing site, and layouts that reshape the whole platform for a tablet or a phone. It’s my concept: the product is named Kestrel, the company and its customers are invented, and the fleet is simulated in your browser.',
    ],
    how: [
      { title: 'The floor is the interface', text: 'Select a robot and its route lights up along the floor, with a marker where the robot is headed. A closed aisle is marked off on the floor itself, and the robots route around any no-go zone you draw on the map.' },
      { title: 'Color is reserved for meaning', text: 'The accent color means working or selected. Amber and red appear only when a robot needs attention. No state depends on color alone: each one has its own icon and a label.' },
      { title: 'Only what needs a person', text: 'Nobody can watch 38 robots at once. A queue beside the floor holds only what needs someone, and each item offers the one action that answers it. Press “Dispatch technician” and it reads “Technician on the way.”' },
    ],
    built: [
      ['3D', ['three.js', 'WebGL', 'Maps and textures generated for it']],
      ['Interface', ['React 19', 'TypeScript', 'GSAP', 'One design system in dark and light']],
      ['Build and hosting', ['Vite', 'Static files on Vercel']],
      ['Film and loop', ['Playwright', 'Headless Chromium', 'ffmpeg']],
      ['Testing', ['Vitest', 'axe-core']],
    ],
  },
  // From the project's own session (portfolio/SUNFLOWER-ENTRY.md in its repository, Nov 23). Its line under the name
  // and its why, what and how are his own words of Dec 16. The video is his newer one since Nov 25, the cut with the
  // wind in its last shot, and no newer one exists (checked against its repository, Dec 4).
  {
    kind: 'study',
    slug: 'sunflower',
    sub: 'A two minute film in code: one sunflower grows from bare soil to full bloom, through frost and storm.',
    shots: [
      { src: '/media/work/sunflower-poster.webp', alt: 'A film of 2 minutes 7 seconds in which one sunflower grows from bare soil to an open flower, through frost and a storm, and ends above a field at sunset, with music.', caption: 'The whole film with its music, from soil to field.', slot: 'video', video: '/media/work/sunflower-video.mp4' },
      { src: '/media/work/sunflower-1.webp', alt: 'A sunflower seedling with two seed leaves stands beside its split seed husk on dark, crumbly soil under a low sun.', caption: 'The seedling at sunrise, beside the husk it left behind.' },
      { src: '/media/work/sunflower-2.webp', alt: 'Frost crystals cover the tip and the leaves of the young plant, seen close against a pale sun in the mist.', caption: 'The frost hold: ice on the growing tip, sun behind.' },
      { src: '/media/work/sunflower-3.webp', alt: 'The young sunflower stands in a puddle on wet soil while heavy rain falls from a dark sky, lit for a moment by lightning.', caption: 'The storm hold: the plant stands still in the rain.' },
      { src: '/media/work/sunflower-4.webp', alt: 'The sunflower is fully open and faces the camera, its petals lit from behind by a low sun, with a field of sunflowers out of focus behind it.', caption: 'The flower fully open in the light of the evening.' },
      { src: '/media/work/sunflower-5.webp', alt: 'Seen from above, a field of sunflowers runs to a ridge on the horizon where the sun is setting, with the film’s own plant in front.', caption: 'The field at sunset as the camera rises over it.' },
    ],
    why: [
      'This film matters to me. It’s about hardship. Frost comes, then a storm, and each time the plant stops growing, but it doesn’t die. The weather passes and it carries on, the way people do. I directed it to be beautiful, and every choice in it was deliberate.',
    ],
    what: [
      'The film stays in one place for one plant’s whole life. It opens on bare soil in the blue light before dawn. A seedling breaks the surface, and fifteen days cross the sky while it climbs.',
      'Twice the weather stops it. Frost closes over the seedling, and the film cuts in close to stay with it. Later a storm comes through with wind, rain and lightning. Then the sun breaks out, the plant climbs to its full height, and the bud opens in evening light: 1,500 florets placed by the golden angle, the turn that gives a sunflower its spiral, ringed by 34 petals. The camera lifts away over a whole field of sunflowers.',
      'I directed it, and code draws every frame in 3D. None of it is filmed, and none of it is generated video. A live version lets you drag the camera around the plant yourself.',
    ],
    how: [
      { title: 'Growth stops for the weather', text: 'The plant keeps its own clock, separate from the film’s. In the frost and in the storm that clock stands still, so the film can stay with the flower under ice and under rain. When the weather clears, the growing starts again.' },
      { title: 'Timed to the bar', text: 'The sun rises fifteen times, each time at the start of a bar of the music. The only cuts in the film are four hard cuts around the frozen seedling, each one on a bar. The bud opens on the loudest bar of the track.' },
      { title: 'Frost, needle by needle', text: 'The frost has shape: needles of ice along every leaf edge and a white spike on each hair of the stem. It melts first where the sun lands, draws back into beads of water, and lets one drop fall.' },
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
  {
    kind: 'study',
    slug: 'slow-motion-film',
    sub: 'A 64 second film of glass, water and sparks in slow motion, with every frame drawn by code.',
    shots: [
      { src: '/media/work/slow-motion-film-poster.webp', alt: 'A film of 64 seconds with music: in one continuous take along a dark stone slab, a glass of water breaks, a bullet goes through a red glass ornament and a copper wire bursts into sparks, and the camera ends on a wide view of all three.', caption: 'The film, 64 seconds, with its piano and strings score.', slot: 'video', video: '/media/work/slow-motion-film-video.mp4', playAt: ['13%', '78%'] },
      { src: '/media/work/slow-motion-film-1.webp', thumb: '/media/work/slow-motion-film-1-thumb.webp', alt: 'The thick base of a tumbler sits on dark stone while its walls fly outward in large curved shards, with drops of water between them.', caption: 'The glass opens from the base up, like a crown.' },
      { src: '/media/work/slow-motion-film-2.webp', thumb: '/media/work/slow-motion-film-2-thumb.webp', alt: 'Clear drops of water hang against black, with warm points of light blurred behind them and the curved edges of two glass shards below.', caption: 'The close look: drops of water, with a shard passing below.' },
      { src: '/media/work/slow-motion-film-3.webp', thumb: '/media/work/slow-motion-film-3-thumb.webp', alt: 'The torn edge of a red ornament at the left, red flakes and silver dust across black, and the back of a copper bullet at the right edge.', caption: 'Red and silver flakes follow the bullet out.' },
      { src: '/media/work/slow-motion-film-4.webp', thumb: '/media/work/slow-motion-film-4-thumb.webp', alt: 'Two brass posts on white ceramic bases with a white and violet line of light between them, orange sparks flying outward, and violet smoke.', caption: 'The wire bursts between its two brass posts.' },
      { src: '/media/work/slow-motion-film-5.webp', thumb: '/media/work/slow-motion-film-5-thumb.webp', alt: 'The stone slab seen wide: the base of the glass in a puddle among shards, red and silver pieces of the ornament, and two smoking brass posts.', caption: 'All three wrecks at rest on the slab.' },
    ],
    why: [
      'I kept this one short so I could push the quality as far as it would go. Slow motion fit that: three small things coming apart, seen from close enough to follow a single drop of water, and real enough that you believe it is happening. I picked the three and directed the whole film.',
    ],
    what: [
      'It is one continuous take along a slab of dark stone. A glass of water drops onto it and breaks open from the base up. A bullet goes through a red glass Christmas ornament. A copper wire as thin as a hair glows, then bursts into sparks. Nothing is cleared away in between, so the last wide view holds all three wrecks.',
      'Time never runs at full speed. It slows as the camera moves in: 600 times slower than real time with the water in the air, 20,000 times slower with the finest pieces of the ornament. Then it picks up enough for you to watch everything fall and settle. In all, 6.4 seconds of real time fill 64 seconds of film.',
      'I directed it, and code draws every frame in 3D. Nothing was filmed, and there is no image or video generation in it. The glass, the water, the ornament and the stone are built in code as well, with no downloaded models. The score is piano and strings, made to fit the picture.',
    ],
    how: [
      { title: 'One take, and nothing resets', text: 'The camera moves along one slab from the glass to the ornament to the wire and never cuts. Whatever breaks stays where it landed. The closing wide view shows all of it at once: the puddle and the shards, the red and silver flakes, the two posts still smoking.' },
      { title: 'Closer means slower', text: 'Speed follows the camera. As it closes in on an event, time slows, and at the slowest point the camera travels with a single piece: one drop of water, one shard of glass, one molten bead. Then it pulls back and time picks up, without ever returning to full speed.' },
      { title: 'One motion, played slower', text: 'Each event has a single motion, worked out at its true speed: where every drop, shard and spark is at each instant. The film only changes how fast it plays. So when time picks up again, every piece carries on from exactly where the close look left it.' },
    ],
    built: [
      ['Scene', ['JavaScript', 'three.js', 'WebGL 2', 'GLSL shaders']],
      ['Drawing the frames', ['Node.js', 'Playwright', 'Chrome on a desktop graphics card']],
      ['Film and pictures', ['ffmpeg', 'H.264', 'AAC', 'WebP']],
      ['Build and tests', ['esbuild', 'The Node.js test runner']],
      ['Sound', ['One piano and strings score, fitted to the picture']],
    ],
  },
  {
    kind: 'study',
    slug: 'worst-job-application-ever',
    sub: 'A four minute comedy in which a mouse cursor applies for a job and the application fights back.',
    shots: [
      { src: '/media/work/worst-job-application-ever-poster.webp', alt: 'The whole film with sound. A mouse cursor applies for a job through a four-step form that shoots at it, shreds its resume, plays pinball with it and ends in a fight with the Submit button.', caption: 'Just under four minutes. Sound on.', slot: 'video', video: '/media/work/worst-job-application-ever-video.mp4', waitForPlay: true, playAt: ['13%', '78%'] },
      { src: '/media/work/worst-job-application-ever-1.webp', thumb: '/media/work/worst-job-application-ever-1-thumb.webp', alt: 'The careers page of Mandatory Optional Overtime: a white page with a large headline, an orange Apply for a Job button, a row of five award badges and a strip of perks along the bottom. The mouse cursor sits at the left edge.', caption: 'The careers page. It looks friendly.' },
      { src: '/media/work/worst-job-application-ever-2.webp', thumb: '/media/work/worst-job-application-ever-2-thumb.webp', alt: 'Step 1 of the form, About You. An email address is half typed in the field. Below it a keyboard is set into the page with a turret at each end. Loose keys are in the air, a bolt of fire crosses the keys, and the cursor stands on the bottom row.', caption: 'Step 1: typing an email address under fire.' },
      { src: '/media/work/worst-job-application-ever-3.webp', thumb: '/media/work/worst-job-application-ever-3-thumb.webp', alt: 'A pinball table seen from above, laid out like a city block: a building marked You’re Fired with a red lamp, a Student Loans sign, a wire ramp, round bumpers and two orange flippers. The cursor is sealed in a clear ball near the middle.', caption: 'Step 2: the skills assessment.' },
      { src: '/media/work/worst-job-application-ever-4.webp', thumb: '/media/work/worst-job-application-ever-4-thumb.webp', alt: 'The orange Submit button, seen close, set in the middle of black jointed steel. Orange light glows along the seams, small flames burn at its edges and spikes point outward all around it.', caption: 'Step 3: the Submit button, no longer part of the form.' },
      { src: '/media/work/worst-job-application-ever-5.webp', thumb: '/media/work/worst-job-application-ever-5-thumb.webp', alt: 'The white cursor, at the left, pushes a ball of blue-white light forward with both black hands. An orange beam from the machine meets it in the middle, with sparks and lightning where the two hit.', caption: 'Everything it has left, against the machine’s beam.' },
    ],
    why: [],
    what: [
      'It is a short comedy set on a careers page. A company called Mandatory Optional Overtime is hiring, and the applicant is a mouse cursor. It clicks Apply for a Job and works through the form: About You, a skills assessment, Submit, and the decision.',
      'Each step goes wrong in a bigger way than the one before. Turrets rise at both ends of a keyboard built into the form and fire while the cursor types on it. A shredder takes its resume, and the cursor grows arms to pull it back. The skills assessment turns out to be a pinball table, with the cursor sealed inside the ball. Then the Submit button unfolds into a four-legged machine, and the longest stretch of the film is the fight to click it.',
      'A narrator follows the applicant the way a nature film follows an animal, with each line on screen as it is spoken. The page never breaks character. It stays polite and corporate from the first headline to the decision at the end.',
    ],
    how: [
      { title: 'A form made of real parts', text: 'Every page starts as an ordinary web form: a header, a progress bar, labeled fields, one orange button. Each of those is built as a solid object with real height, in ceramic and glass. So when keys get shot off the keyboard or the page cracks open, things break the way objects do.' },
      { title: 'One character, no face', text: 'The cursor is the only character, and it has no face. What it feels shows in how it moves and in the damage it takes: scorched, flattened, cracked, then back in shape a moment later. Arms and legs show up only when it needs them, for the tug of war over the resume and for the fight.' },
      { title: 'Who the joke is on', text: 'The narrator is slow, dry and a little bored, and he speaks only at chosen moments. The rest is left to the picture and the sound. The joke is on the job hunt and on the company. The applicant is the one you are meant to root for.' },
    ],
    built: [
      ['Scene', ['TypeScript', 'three.js', 'WebGL 2']],
      ['Motion and physics', ['GSAP', 'Rapier']],
      ['Drawing the frames', ['Node.js', 'Playwright', 'Chrome']],
      ['Film', ['ffmpeg', 'H.264', 'AAC']],
      ['Build and tests', ['Vite', 'Vitest']],
      ['Sound', ['Narration with its words on screen, music and sound effects']],
    ],
  },
  {
    kind: 'study',
    slug: 'neon-night-drive',
    sub: 'Thirty seconds through a windshield on a neon street at night, in the rain, built in Blender.',
    shots: [
      { src: '/media/work/neon-night-drive-poster.webp', alt: 'Through a wet windshield at night: a car with red tail lights ahead, a rider in a teal poncho on a scooter to the right, green traffic lights over the crossing and pink shop signs on the left. The navigation screen on the dash reads 200 m.', caption: '30 seconds. Sound on.', slot: 'video', video: '/media/work/neon-night-drive-video.mp4', waitForPlay: true, playAt: ['13%', '78%'] },
      { src: '/media/work/neon-night-drive-1.webp', thumb: '/media/work/neon-night-drive-1-thumb.webp', alt: 'View through a rain-beaded windshield from the driver’s seat at night. A shop with a bright blue and yellow sign stands on the right, headlights approach on the left, and the wet road reflects red and white light. A gloved hand rests on the steering wheel and the navigation screen on the dash reads 510 m.', caption: 'The opening second, with a lit shopfront on the right and headlights coming the other way.' },
      { src: '/media/work/neon-night-drive-2.webp', thumb: '/media/work/neon-night-drive-2-thumb.webp', alt: 'A darker stretch of the same street through the wet windshield. Headlights approach beyond a planted median on the left, a red sign glows in the distance, and a rider in a poncho passes the shops on the right. The navigation screen reads 410 m.', caption: 'A quieter stretch, with one rider far ahead on the right.' },
      { src: '/media/work/neon-night-drive-3.webp', thumb: '/media/work/neon-night-drive-3-thumb.webp', alt: 'Through the wet windshield, a long shopfront lit yellow fills the left side and a purple neon sign glows on the right. Riders on scooters and a car with red tail lights are ahead under green traffic lights. The wipers lie at the bottom of the glass and the navigation screen reads 270 m.', caption: 'A shop lit yellow on the left, a purple sign on the right, and scooters ahead at the green light.' },
      { src: '/media/work/neon-night-drive-4.webp', thumb: '/media/work/neon-night-drive-4-thumb.webp', alt: 'The wiper blades cross the left half of the windshield. Behind them a pink building with a lit sign stands on the left corner and red and pink neon covers the right. A rider in a teal poncho is ahead on the right, and the navigation screen reads 160 m.', caption: 'The wiper partway through its sweep at the junction.' },
      { src: '/media/work/neon-night-drive-5.webp', thumb: '/media/work/neon-night-drive-5-thumb.webp', alt: 'Beads of water on the windshield blur the street lights into soft discs. Close on the right, a rider in a teal striped poncho and a light helmet rides beside the car, with red tail lights ahead. The navigation screen reads 120 m and its clock shows 21:38.', caption: 'Passing the rider in the teal poncho.' },
    ],
    why: [firstPersonFilms],
    what: [
      'It is a thirty second drive down a city street at night, in the rain. You sit inside the car and look out through the windshield. The wipers sweep, the drops catch the neon from the shop signs, and riders in rain ponchos pass on scooters.',
      'Nothing happens beyond the drive. The navigation screen on the dash counts down the meters as the car moves, and its clock turns over from 21:37 to 21:38. In that time the car covers 457 meters of street, all of it built for this one shot.',
    ],
    how: [
      { title: 'The water on the glass', text: 'The street is rendered in Blender. The rain on the windshield is a separate pass over each frame, made for this film. It bends the signs and headlights behind it, gathers between sweeps and leaves streaks where the blade has passed. The wipers follow the real clip closely: all 22 turns land within a tenth of a second of the original.' },
      { title: 'A cabin that is doing something', text: 'Early on, the inside of the car was a dark wheel and gauges that looked painted on. Now there is a gloved hand on the wheel, the needles move, the navigation screen draws its own map, and headlights follow in the mirror. The shop signs are made up, with lettering done for the scene.' },
      { title: 'A street with people in it', text: 'The first whole cut drove through an empty crossing. The final one has scooters, riders in rain gear and a reason to slow down. Late in the shot the rider in teal turns to look left.' },
      { title: 'Three cards, 600 frames each', text: 'The 1,800 frames were split across three RTX 4090 cards in the cloud, 600 each. The final pass took just under nineteen minutes from its first test frame to its last, gaps included.' },
      { title: 'Sound', text: 'Rain on the glass and the roof, wet tires, the motor, a car passing, the city in the distance, and a quiet piece of music under it. The wipers make no sound.' },
    ],
    built: [
      ['Scene', ['Blender 4.5.4']],
      ['Rendering', ['Cycles', 'OptiX', 'three RTX 4090 cards']],
      ['Glass and lens', ['A separate pass in code, outside Blender']],
      ['Film', ['1080p', '60 fps', 'H.264']],
      ['Sound', ['Six source sounds, including music']],
      ['Reference', ['A drive filmed by Chó Và Mèo, from Pexels']],
    ],
  },
  {
    kind: 'study',
    slug: 'autumn-forest-ride',
    sub: 'Thirty-two seconds over the handlebars on a leaf-covered forest road in autumn, built in Blender.',
    shots: [
      { src: '/media/work/autumn-forest-ride-poster.webp', alt: 'Over the handlebars of a motorcycle on a long straight road through dark trunks and gold leaves, with fallen leaves along both edges, two round mirrors and a phone mounted between the grips.', caption: '32 seconds. Sound on.', slot: 'video', video: '/media/work/autumn-forest-ride-video.mp4', waitForPlay: true, playAt: ['13%', '78%'] },
      { src: '/media/work/autumn-forest-ride-1.webp', thumb: '/media/work/autumn-forest-ride-1-thumb.webp', alt: 'View over the handlebars of a motorcycle on a narrow paved road. Tall trees with yellow leaves arch overhead, fallen leaves line both edges of the road, two round mirrors reflect the trees, and a phone is mounted between the grips.', caption: 'Under the gold canopy, with the road running straight ahead.' },
      { src: '/media/work/autumn-forest-ride-2.webp', thumb: '/media/work/autumn-forest-ride-2-thumb.webp', alt: 'Over the handlebars on a darker stretch of the forest road. Copper and orange leaves cover the ground on the left and are scattered across the damp pavement, with green undergrowth on the right and the bike low in the frame.', caption: 'Copper leaves along the damp road, under darker trees.' },
      { src: '/media/work/autumn-forest-ride-3.webp', thumb: '/media/work/autumn-forest-ride-3-thumb.webp', alt: 'Dark gloved hands hold both grips. The phone mounted between them shows the rider’s helmet with a red recording mark, and the two round mirrors reflect the trees behind. Ahead, the road runs straight between leaf-covered banks.', caption: 'The phone on the bars is filming the rider, and the mirrors show the forest behind.' },
      { src: '/media/work/autumn-forest-ride-4.webp', thumb: '/media/work/autumn-forest-ride-4-thumb.webp', alt: 'The forest opens out and the wet road turns pale gray in the light. Green leaves fill the right side, fallen leaves cover the bank on the left, and a single trunk leans in at the left edge.', caption: 'The first clearing, where the road turns pale in the light.' },
      { src: '/media/work/autumn-forest-ride-5.webp', thumb: '/media/work/autumn-forest-ride-5-thumb.webp', alt: 'Dark wet pavement with a pale sheen runs ahead through thinner woods. A grass verge and a side track lie to the right, red and copper leaves cover the left bank, and the handlebars, mirrors and phone sit at the bottom of the frame.', caption: 'Wet pavement near the end, with a side track leaving to the right.' },
    ],
    why: [firstPersonFilms],
    what: [
      'It is a thirty-two second ride down a narrow paved road through a forest in autumn. You look over the handlebars, with a gloved hand on each grip. Fallen leaves line the road and lie scattered across it, and the trees show in both round mirrors.',
      'A phone clipped to the bars is recording the ride, with a red timer counting the seconds on its screen. There is no story and no cut. It is one ride from start to finish, with its own sound.',
    ],
    how: [
      { title: 'Less road time than the real ride', text: 'The real clip takes 48 seconds to cover this stretch of road. The film covers it in 32, on a path of its own.' },
      { title: 'Scanned surfaces on built shapes', text: 'The asphalt, the bark, the forest floor and the leaves are scanned materials, free to use, wrapped onto shapes built in Blender. The sky and the light are made by the scene itself. The phone on the bars shows the rider through its front camera, and that rider is a model as well.' },
      { title: 'Six cards at once', text: 'The final was rendered in 4K on six RTX 4090 cards working at the same time, 320 frames each. From the first card starting to the last frame checked took an hour and a quarter, setup and file transfers included.' },
      { title: 'Sound in nine layers', text: 'There is no music. The sound is nine separate layers of effects: the engine cruising, opening up, under load and braking, the wind and the tires, and the trees and leaves going by.' },
    ],
    built: [
      ['Scene', ['Blender 4.5.4']],
      ['Rendering', ['Cycles', 'OptiX', 'six RTX 4090 cards']],
      ['Materials', ['Poly Haven', 'ambientCG']],
      ['Film', ['4K and 1080p', '60 fps', 'H.264']],
      ['Sound', ['Nine layers of sound effects, no music']],
      ['Reference', ['A ride filmed by Tom Jurman, from Pexels']],
    ],
  },
  // From its repository, Nov 26: README.md, kit/ and kit/PROGRESS.md. Its line under the name and its why, what and
  // how are his own words of Dec 16. The film is the cut with no opening, which began on a tool's prompt box
  // (BRIEF.md, Open 33).
  {
    kind: 'study',
    slug: 'halation-v2',
    sub: 'My twin-stick arena shooter for the browser, rebuilt from flat neon lines into a 3D world.',
    shots: [
      { src: '/media/work/halation-v2-poster.webp', alt: 'The ship, ringed in blue light on the wet deck, in the middle of a crowd of orange box machines and purple chevrons, with sparks flying off the far wall.', caption: 'The film: one run of the game, cut on the beats of its music.', slot: 'video', video: '/media/work/halation-v2-video.mp4' },
      { src: '/media/work/halation-v2-1.webp', alt: 'Close beside the ship as it skims the deck, firing yellow shots past a round gray machine, its plumes and hull reflected in the wet metal.', caption: 'The ship as a machine, with a dormant well beside it.' },
      { src: '/media/work/halation-v2-2.webp', alt: 'The game from its own tilted camera, with the score and the multiplier at the top: the ship fires into purple chevrons as two bursts of purple and green sparks go off.', caption: 'The game as it is played, from its own camera.' },
      { src: '/media/work/halation-v2-3.webp', alt: 'A swarm of orange box machines bursting into sparks around the ship, which fans yellow shots into them, the multiplier at x120.', caption: 'A crowd of drifters coming apart.' },
      { src: '/media/work/halation-v2-4.webp', alt: 'Low on the deck, a green serpent’s armored head and the links of its tail beside a purple burst, as the ship flies past firing.', caption: 'A serpent, seen from the deck.' },
      { src: '/media/work/halation-v2-5.webp', alt: 'The game on a tablet, held sideways, with a thumb stick at each lower corner and a pause button at the top right.', caption: 'On a tablet, with its touch controls.' },
    ],
    why: [
      'The first Halation already played the way I wanted. This version pushes its look as far as I could take it. The goal was the best-looking game of its kind that runs in a browser tab, and it had to stay just as much fun to play. So the rules stayed exactly as they were, and everything you see was rebuilt.',
    ],
    what: [
      'Halation 2 is a twin-stick shooter: one hand flies the ship and the other aims. You get one ship and a walled arena, and ten kinds of enemy warp in without end, first alone and then in surges. Enemies you shoot drop shards, which raise your multiplier and upgrade your weapon, and a bomb clears the arena but scores nothing. It plays with a mouse and keyboard, a keyboard alone, a gamepad or touch.',
      'Where the first game was flat neon lines, this one is a deck of dark steel plates under a film of water, with light in the seams and every enemy a solid machine hovering over its own reflection. Nothing lights the scene except what’s in it: the seams, the shots, the sparks and the blasts.',
      'The film at the top of this page is a single run of the game, drawn by the game itself and cut on the beats of the music. At its peak, 379 enemies are on screen at once.',
    ],
    how: [
      { title: 'The deck is a mirror', text: 'The wet steel reflects every light above it. Each enemy throws a pool of its own color onto the deck, sparks rise, fall and bounce on it, and one enemy, the well, drags the deck itself down into a dark funnel.' },
      { title: 'A tilted camera', text: 'Seen from straight above, the new world still looked like the old game. Tilting the camera 30 degrees shows that the machines have height, while the fight still reads like a map.' },
      { title: 'The same game underneath', text: 'Recorded runs of the first game play out exactly the same in this one. Each enemy keeps the outline and the single color it had, so anyone who knows the first game already knows how to read this one.' },
    ],
    built: [
      ['Game', ['TypeScript', 'three.js on WebGL2', 'GSAP for interface easing', 'Web Audio API']],
      ['Build', ['Vite']],
      ['Films', ['Playwright', 'ffmpeg', 'mediabunny for the in-browser export page']],
      ['Testing', ['Vitest', 'Replays against the first version', 'Determinism checks between Node and the browser']],
    ],
  },
  // From the project's own session (HALATION-ENTRY.md, Nov 23). Its line under the name and its why, what and how are
  // his own words of Dec 16. Nothing on it says an agent or a tool built it, by his word of Nov 23 (BRIEF.md, Open
  // 33).
  {
    kind: 'study',
    slug: 'halation',
    sub: 'The first Halation: a neon twin-stick shooter for the browser, with every shape and sound made in code.',
    shots: [
      { src: '/media/work/halation-poster.webp', alt: 'The title draws itself over the grid, then the ship fights growing swarms, fires a bomb, loses its last ship and reaches a new best score.', caption: 'One unbroken run, flown by the game’s own bot pilot.', slot: 'video', video: '/media/work/halation-video.mp4' },
      { src: '/media/work/halation-1.webp', alt: 'The Halation title in blue line type over a dimmed arena, with “Click or press any key to start” beneath it.', caption: 'The title screen, with a bot playing behind it.' },
      { src: '/media/work/halation-2.webp', alt: 'A pink burst flares at the center of the grid as purple chevrons circle and the ship fires from the right.', caption: 'A well wakes and drags the field toward it.' },
      { src: '/media/work/halation-3.webp', alt: 'Hundreds of orange squares and purple chevrons close in on the ship as it fans yellow shots into them.', caption: 'The surge before the bomb, multiplier at x291.' },
      { src: '/media/work/halation-4.webp', alt: 'A cyan shockwave ring leaves the ship in the middle of a dense crowd of orange and purple enemies.', caption: 'The bomb’s shockwave leaves the ship.' },
      { src: '/media/work/halation-5.webp', alt: 'The game over screen: 16,153,995 points, marked new best, 2:08 survived, 1,630 kills, best multiplier x500.', caption: 'The run ends on a new best score.' },
    ],
    why: [
      'Geometry Wars is the reason this game exists. I set out to make that kind of arcade shooter feel like it was made today: fast, clean, and playable in a browser tab with nothing to install.',
    ],
    what: [
      'Halation is a twin-stick arena shooter: you steer with one hand and aim with the other. You fly one ship inside a walled arena while ten kinds of enemy warp in without end, alone at first and then in surges. Enemies you shoot drop shards that raise your multiplier and upgrade your weapon. There is one mode, and it only gets harder until you run out of ships.',
      'The whole game is drawn in thin bright lines on dark navy, with nothing filled in. The floor is a grid of light, and it moves with the fight. The part of your ship that can be hit is far smaller than the ship you see, so near misses are constant.',
      'Nothing is loaded from a file. Every shape, letter and sound is made in code while you play. The film at the top of this page is a run of the game, drawn by the game itself.',
    ],
    how: [
      { title: 'A grid that bends', text: 'The floor behaves like a sheet of springs. Anything with force moves it: a shot leaves a faint wake, a kill pulls it in and lets go, and the bomb sends a wave rolling out to the walls. Then it springs back.' },
      { title: 'A shape and a color each', text: 'Each of the ten enemies has a single outline and a single color, so you can tell them apart in a crowd of hundreds: an orange square that tumbles, a violet chevron that chases, a red needle that draws a warning line before it charges.' },
      { title: 'The music tracks the fight', text: 'The music is made by the game as you play. Layers come in as the arena fills and thin out when it clears, and kills in a quick chain climb in pitch.' },
    ],
    built: [
      ['Game', ['TypeScript', 'three.js (WebGL) with custom line and glow shaders', 'GSAP for interface easing', 'Web Audio API for live sound and music']],
      ['Build', ['Vite']],
      ['Films', ['Playwright driving headless Chromium', 'ffmpeg', 'WebCodecs for the in-browser export page']],
      ['Testing', ['Vitest', 'Node against browser determinism checks', 'Bot pilots for balance and fairness']],
    ],
  },
  // From the project's own session (pc-builder-entry.md, Nov 23). Its line under the name and its why, what and how
  // are his own words of Dec 16. No tool is named as its maker, by his word of Nov 23.
  {
    kind: 'study',
    slug: 'desktop-pc-builder',
    sub: 'A 3D builder for a gaming PC, with every case and part modeled in code.',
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
    why: [
      'Realism was the goal: PC parts with enough fine detail that you can zoom all the way in and they hold up. The cases, the fans, even the screws are modeled in code, with no model files and no image textures. Then you build the machine you want, all black with the lights off or behind glass with color running through the fans.',
    ],
    what: [
      'Desktop PC Builder puts a gaming PC on a desk in a dark room, lit by its own lights, and hands you the parts. Choose one of six cases, then install a motherboard, processor, cooler, memory, graphics card, drives, power supply and fans, or start from a finished build. Each part travels to its socket and seats there. If one doesn’t fit, the builder tells you why in a sentence.',
      'Press Power and the machine starts: the fans spin up and the lights come on. From there you can pull the build apart into a labeled exploded view, watch air move through the case, or let the camera tour what you made. When it’s finished, share it as a link that rebuilds the exact machine, or export it as a poster.',
    ],
    how: [
      { title: 'Parts know where they belong', text: 'Each part has its own motion into its socket. Take a part out and whatever depended on it comes out too, with undo if you change your mind.' },
      { title: 'Lighting, part by part', text: 'There are eight lighting effects, your own colors, and control over each lit part alone or all of them in sync. A rainbow can travel through every fan. One preset, Blackout, turns the whole machine dark.' },
      { title: 'Materials that catch light', text: 'Glass, brushed metal and lacquer each catch the light their own way, and the LEDs light the parts around them. On a desktop computer, the desk mirrors the whole machine.' },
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
    sub: 'Walk a city block through AI glasses that show you what you need, then get out of your way.',
    shots: [
      { src: '/media/work/proactive-ui-for-ai-glasses-poster.webp', thumb: '/media/work/proactive-ui-for-ai-glasses-cover.avif', alt: 'A first-person city walk follows a held gaze, lunch plans, a crossing and the decision that brings back a saved restaurant.', caption: 'Three simulated walks through the eyes of the wearer.', slot: 'video', video: '/media/work/proactive-ui-for-ai-glasses-video.mp4', playWidth: '17%', playAt: ['13%', '78%'] },
      { src: '/media/work/proactive-ui-for-ai-glasses-1.webp', thumb: '/media/work/proactive-ui-for-ai-glasses-1-thumb.webp', alt: 'A thin gold line pins a two-line label to the illuminated theater across the street.', caption: 'The first look leaves the view almost clear.' },
      { src: '/media/work/proactive-ui-for-ai-glasses-2.webp', thumb: '/media/work/proactive-ui-for-ai-glasses-2-thumb.webp', alt: 'The inspector beside the saved restaurant records why it resurfaced when the wearer stopped.', caption: 'The inspector explains why the restaurant came back.' },
      { src: '/media/work/proactive-ui-for-ai-glasses-3.webp', thumb: '/media/work/proactive-ui-for-ai-glasses-3-thumb.webp', alt: 'Pedestrians cross the striped roadway under a short note explaining why the display is paused.', caption: 'At the crossing, the glasses clear the view.' },
      { src: '/media/work/proactive-ui-for-ai-glasses-4.webp', thumb: '/media/work/proactive-ui-for-ai-glasses-4-thumb.webp', alt: 'A line of light runs along the sidewalk and the corner map shows the turn to the Big Bean.', caption: 'A reply changes the route under your feet.' },
    ],
    why: [
      'Glasses that can see what you see are nearly here, and this is what I think wearing them should be like. Glance at a restaurant and you learn what it serves and whether there’s a seat. Look away and it closes. The assistant I designed anticipates what you need, and it knows when to say nothing.',
    ],
    what: [
      'Proactive UI for AI Glasses puts you on a simulated city block, looking through the lenses. You walk the sidewalk, turn your head by dragging, and a small square marks where your eyes are. Hold them on a storefront and the glasses tell you about it. At Mega Burger that means four dishes with prices, a six minute wait, four seats open and a button to hold one.',
      'The glasses also act on their own: a place you saved for later comes back when you stop at a red light, and an Italian menu arrives already translated. When a friend texts about lunch, your reply changes your route. Order a coffee ahead and it’s ready when you get there, so you skip the line.',
      'Every decision the glasses make comes from written rules, not an AI model, so the same walk always plays out the same way.',
    ],
    how: [
      { title: 'Detail follows your eyes', text: 'Places in view carry only a small label. The longer you look at one, the more it shows: first a card, then the full view. Half a second after you look away it folds back down, so nothing stays in front of you that you aren’t looking at.' },
      { title: 'Quiet when you’re busy', text: 'In a crosswalk the display clears itself: “Overlay paused while you cross the street.” A message that arrives mid-crossing is held until you’re across. At a brisk walk, places stay as short labels and never open into cards.' },
      { title: 'Every decision has a reason', text: 'The glasses decide what to show ten times a second. The I key opens a panel that lists each decision with its reason, and any walk can be replayed to check them.' },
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
    sub: 'A RAG Chatbot that shows its search, cites its sources and admits what it doesn’t know.',
    shots: [
      { src: '/media/work/ask-the-claude-docs-poster.webp', thumb: '/media/work/ask-the-claude-docs-cover.avif', alt: 'A sample replay follows a formatter question from search to citation, then shows why the chatbot declines a pizza dough question.', caption: 'A sample replay of an answer and an honest refusal.', slot: 'video', video: '/media/work/ask-the-claude-docs-video.mp4', playWidth: '11%', playAt: ['51.5%', '57.3%'], pale: true },
      { src: '/media/work/ask-the-claude-docs-1.webp', thumb: '/media/work/ask-the-claude-docs-1-thumb.webp', alt: 'Each of the two lines about formatting after a file edit ends in a numbered citation.', caption: 'Each line points to the passage that supports it.', pale: true },
      { src: '/media/work/ask-the-claude-docs-2.webp', thumb: '/media/work/ask-the-claude-docs-2-thumb.webp', alt: 'A highlighted sentence in the open source card explains how an Edit or Write match limits the hook to file edits.', caption: 'The highlighted sentence explains when the hook will run.', pale: true },
      { src: '/media/work/ask-the-claude-docs-3.webp', thumb: '/media/work/ask-the-claude-docs-3-thumb.webp', alt: 'The chatbot declines a pizza dough question and shows three excluded sections and topics it does cover.', caption: 'Nothing cleared the cutoff, so no answer was generated.', pale: true },
    ],
    why: [
      'A RAG chatbot looks up passages in a set of documents before it answers. I designed this one so you never have to take its word for it. You watch the search happen, every answer points to its sources, and when the documentation doesn’t cover your question it says so instead of guessing.',
    ],
    what: [
      'It answers questions about the documentation for Claude Code, Anthropic’s coding tool. Ask one and you see the search before you see any answer. Then the answer streams in with numbered citations, and each number opens the passage it came from, with a link to the original page. Under every answer is a one-line receipt: the sources used, the time it took, the model and the cost.',
      'When the documentation doesn’t cover a question, it doesn’t improvise. It says “The Claude Code documentation doesn’t cover this,” shows the nearest sections it found, and offers topics it can answer. One of the four sample questions is there to show exactly that.',
    ],
    how: [
      { title: 'Evidence before the answer', text: 'Before the first word of an answer, the page lists what the search did: how many passages it went through, each match with its score, the cutoff, and the near misses marked “excluded.” The evidence is on screen before the claim it supports.' },
      { title: 'No answer beats a wrong one', text: 'If nothing in the documentation comes close enough to the question, no answer is written at all. If passages were found but don’t answer it, the reply has to open by saying so.' },
      { title: 'Graded in public', text: 'A set of test questions runs against the chatbot, and a separate, stronger model grades each answer on four points: grounded, cited, complete, nothing made up. The results page shows the latest run exactly as it came out, failures included.' },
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
    sub: 'Give it a website’s address and get back the design system behind it, components included.',
    shots: [
      { src: '/media/work/design-system-extractor-poster.webp', thumb: '/media/work/design-system-extractor-cover.avif', alt: 'A recorded Tidewater run goes from the source page through token discovery, a button preview and a drift report to two exports.', caption: 'From a website’s address to CSS and reusable design tokens.', slot: 'video', video: '/media/work/design-system-extractor-video.mp4', playWidth: '11%', playAt: ['50%', '25%'], pale: true },
      { src: '/media/work/design-system-extractor-1.webp', thumb: '/media/work/design-system-extractor-1-thumb.webp', alt: 'Twelve captured pages from the same site fill a grid.', caption: 'The pages behind a single set of results.', pale: true },
      { src: '/media/work/design-system-extractor-2.webp', thumb: '/media/work/design-system-extractor-2-thumb.webp', alt: 'The Start free button has a blue focus ring, with the Focus control selected and the outline width shown.', caption: 'The original button’s two-pixel focus outline, reproduced in isolation.', pale: true },
      { src: '/media/work/design-system-extractor-3.webp', thumb: '/media/work/design-system-extractor-3-thumb.webp', alt: 'Lines connect fourteen observed grays to nine proposed values, with a note that the source remains unchanged.', caption: 'Nine grays are a recommendation, not an automatic change.' },
      { src: '/media/work/design-system-extractor-4.webp', thumb: '/media/work/design-system-extractor-4-thumb.webp', alt: 'Paired code panels show the same color values as CSS variables and W3C design tokens.', caption: 'Two formats for the same set of proposed colors.' },
    ],
    why: [
      'I designed this tool to read a website and hand its design back in a form you can use: the colors, type, spacing and motion as named values, and the components rebuilt so you can hover them, press them and take them into your own work. It ran in public until it drew more use than I could afford to pay for, so I took it offline.',
    ],
    what: [
      'A browser opens the site at desktop and phone widths, then hovers, focuses and presses its controls to record every state. The results fill in while you watch: the palette, the type, the spacing, the motion, and then the components.',
      'Each component is rebuilt from the site’s own markup and CSS, and a rebuild that matches the original can be hovered and pressed like the original. Copy a component’s HTML and CSS, or download the whole system in formats that include CSS variables, a Tailwind config and W3C design tokens.',
      'It also reports where a site’s design has drifted, such as fourteen grays that could be nine. And it takes five accessibility measurements on every component: contrast, visible focus, tap target size, names for inputs and icon buttons, and reduced motion.',
    ],
    how: [
      { title: 'The only color is the site’s', text: 'The tool’s own interface is black, white and gray. The only color on the page belongs to the site you gave it, so the palette you’re looking at is never mixed up with the tool’s.' },
      { title: 'Every rebuild is checked', text: 'A rebuilt component is compared with a screenshot of the original, pixel by pixel, and shown live only when the two match. When they don’t, you get the screenshot and the reason. Each preview says which one it is.' },
      { title: 'How a site moves', text: 'The tool records motion as well as looks. Each easing curve is drawn and looped on one shared clock, and each duration is marked on one shared scale, with a dot that runs for exactly that long.' },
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
    sub: 'Ask about any public GitHub repository and the answer comes back as a screen built for your question.',
    shots: [
      { src: '/media/work/generative-ui-github-poster.webp', thumb: '/media/work/generative-ui-github-cover.avif', alt: 'The React sample answers questions about release blockers, contributors and work hours. A panel opens to show the components behind the last answer.', caption: 'Three questions about the same sample project, each answered with a different screen.', slot: 'video', video: '/media/work/generative-ui-github-video.mp4', playWidth: '18%', pale: true },
      { src: '/media/work/generative-ui-github-1.webp', thumb: '/media/work/generative-ui-github-1-thumb.webp', alt: 'Three status cards sit above a queue of pull requests and a chart of CI duration and failed runs.', caption: 'An answer composed for a repo: counts, a list and a chart.', pale: true },
      { src: '/media/work/generative-ui-github-2.webp', thumb: '/media/work/generative-ui-github-2-thumb.webp', alt: 'A ranked list of commit authors sits beside a comparison of merged pull requests and a smaller activity grid.', caption: 'See who contributed and how the split between core and community changed.', pale: true },
      { src: '/media/work/generative-ui-github-3.webp', thumb: '/media/work/generative-ui-github-3-thumb.webp', alt: 'The pointer highlights the darkest square at 08:00 on Wednesday, with a tooltip showing 353 commits.', caption: 'Wednesday at 08:00 MDT has the most commits of any single weekday and hour.', pale: true },
      { src: '/media/work/generative-ui-github-4.webp', thumb: '/media/work/generative-ui-github-4-thumb.webp', alt: 'The open panel lists an insight, two metrics, a heatmap and a person list beside the activity screen.', caption: 'See the components selected for this answer.', pale: true },
    ],
    why: [
      'Generative UI means the screen is put together for your question at the moment you ask it. An AI model works out what you’re after and chooses the layout that answers it. Mine also follows what you click: choose a person or a pull request in an answer, and that becomes your next question.',
    ],
    what: [
      'Pick one of five sample projects or paste any public repository, then ask something: what’s blocking the next release, who’s carrying the project, which issues have gone stale. What comes back is a screen, not a chat reply: one sentence that answers you, then the numbers, the list and the chart behind it.',
      'The model and my code split the work. The model reads the question, chooses the screen that answers it and writes the sentences. My code reads GitHub, computes every number and draws the components. If a sentence carries a number that doesn’t match the data, it is replaced with one my code writes.',
      'The test results are published on the site, including the one measure where a larger model working alone did better: speed.',
    ],
    how: [
      { title: 'The screen rebuilds around your click', text: 'The piece you click stays where it is. Everything else leaves, and the new answer arrives around it. A number that appears in both answers counts from the old value to the new one.' },
      { title: 'The answer comes first', text: 'Every screen builds from the top, so you have the answer before the detail: the sentence appears, the numbers count up, the rows slide in and the chart draws itself. Any chart can be flipped to a table of the same data.' },
      { title: 'It shows its work', text: 'Each answer carries a receipt: how long it took, which model composed it and how many components it used. A panel named “How this was built” opens the full record, including what the model chose.' },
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
    sub: 'The website for my software studio, with every component designed and built from scratch.',
    shots: [
      { src: '/media/work/modern-softworks-poster.webp', thumb: '/media/work/modern-softworks-cover.avif', alt: 'An emerald focus ring follows the keyboard through a service menu, a guide, the studio process, a case study and a consultation form.', caption: 'Follow keyboard focus from the homepage to a consultation.', slot: 'video', video: '/media/work/modern-softworks-video.mp4', playWidth: '17%', playAt: ['13%', '78%'] },
      { src: '/media/work/modern-softworks-1.webp', thumb: '/media/work/modern-softworks-1-thumb.webp', alt: 'Three emerald hexagons sit over the Modern Softworks name and the words Development Studio.', caption: 'Three layers form the studio’s mark on a dark ground.' },
      { src: '/media/work/modern-softworks-2.webp', thumb: '/media/work/modern-softworks-2-thumb.webp', alt: 'The consultation form includes an Accessibility Audits label, a calendar option and a message form.', caption: 'The form remembers which service brought the visitor here.' },
      { src: '/media/work/modern-softworks-3.webp', thumb: '/media/work/modern-softworks-3-thumb.webp', alt: 'An accessibility guide explains how to audit a website for WCAG 2.2 AA compliance.', caption: 'An audit guide from the studio’s MDX publishing system.' },
      { src: '/media/work/modern-softworks-4.webp', thumb: '/media/work/modern-softworks-4-thumb.webp', alt: 'The Genius case study describes a mortgage product and its design system overhaul.', caption: 'A case study introduces the brief and the work.' },
    ],
    why: [
      'Modern Softworks is the studio I founded in 2020 and led for six years as CEO. We built software for clients on one promise: beautiful and accessible, never one at the cost of the other. The studio’s own website had to meet the standard we sold.',
    ],
    what: [
      'The home page headline reads “Beautiful and accessible aren’t trade-offs. They’re our standard.” The site covers the studio’s six services and six case studies, with a blog and a set of guides. I designed and built it without a component library or a CSS framework, so every piece on it was made for this site.',
      'It’s near-black with a single emerald accent, and it moves. Numbers count up as you reach them, and the studio’s four-step way of working is a deck you step through over a field of stars. The writing is dry. The invitation to get in touch reads: “No sales pitch. No ‘discovery call’ that’s secretly a demo.”',
    ],
    how: [
      { title: 'The headline makes an entrance', text: 'Each word starts blurred and low, then sharpens and rises into place. After a short pause the background comes in behind it: a slow green aurora, particles that lean toward your cursor, and a soft glow that follows it.' },
      { title: 'Motion you can turn off', text: 'If your device asks for reduced motion, the site respects it. The headline appears at once, the particles and the glow stay off, and the animated deck becomes a plain stacked list. You lose the movement and nothing else.' },
      { title: 'Accessibility is enforced', text: 'The studio sold accessibility, so its own site is tested for it automatically. Every change is checked on four pages, and it fails if the accessibility score comes in under 90 out of 100. The standard doesn’t depend on anyone remembering to check.' },
    ],
    built: [
      ['Front end', ['Next.js', 'React', 'TypeScript']],
      ['Motion', ['GSAP']],
      ['Content', ['MDX']],
      ['Email', ['Resend']],
      ['Delivery', ['Vercel']],
    ],
  },
  {
    kind: 'study',
    slug: 'hero-animation-builder',
    sub: 'Design the animated arc of light at the top of a website, then see it on a finished sample site.',
    shots: [
      { src: '/media/work/hero-animation-builder-poster.webp', alt: 'A designer widens a glow, changes presets, copies the design and opens the matching sample site.', caption: 'The light moves from the editor to the sample site.', slot: 'video', video: '/media/work/hero-animation-builder-video.mp4', playWidth: '20%' },
      { src: '/media/work/hero-animation-builder-1.webp', thumb: '/media/work/hero-animation-builder-1-thumb.webp', alt: 'A blue arc and headline share the screen with an adjustable sidebar.', caption: 'A glowing arc beside the builder’s panel of controls.' },
      { src: '/media/work/hero-animation-builder-2.webp', thumb: '/media/work/hero-animation-builder-2-thumb.webp', alt: 'The sample card site uses the selected cyan accent for its main action.', caption: 'Try the color against a real heading and buttons.' },
      { src: '/media/work/hero-animation-builder-3.webp', thumb: '/media/work/hero-animation-builder-3-thumb.webp', alt: 'A measurement line shows the width of the Upper Near glow.', caption: 'One slider broadens the band of light around the line.' },
    ],
    why: [
      'A hero animation is the first thing a website shows you. I designed this tool so you can make your own: an arc of light where every color, glow and timing is a control, and the arc changes as you move each one. Then you open your design on a complete sample site, which picks up your accent color.',
    ],
    what: [
      'The builder opens by playing its own animation. A thin bright line draws itself across a dark screen as an arc, five layers of glow fade in around it, and the glow begins to breathe. Then the controls appear.',
      'Sliders and color pickers cover the line, each glow layer, the entrance and the breathing. Five presets give you a place to start, and Replay runs the entrance again.',
      'Press “See it live” and your design opens on a finished sample site, a landing page for a credit card that doesn’t exist. Your arc draws behind its headline, and your accent color runs through its buttons, links and labels. The whole design is stored in the page’s address, so you can share it as a link.',
    ],
    how: [
      { title: 'The builder recolors itself', text: 'Pick an accent color and the builder changes with it. Its own buttons and sliders take the color you chose, so you see it at work in an interface before you open the sample site.' },
      { title: 'Random colors that match', text: 'Randomize doesn’t roll each color separately. It picks one hue and builds the whole palette from it, so every result is a single color family and nothing clashes.' },
      { title: 'Readable in any color', text: 'The text stays legible whatever accent you choose. Button labels switch between white and dark to suit it, and an accent too dark to read on the page is lightened until it passes a contrast test.' },
    ],
    built: [
      ['Front end', ['Next.js', 'React', 'TypeScript']],
      ['Graphics', ['SVG', 'CSS 3D Transforms']],
      ['Color', ['react-colorful']],
      ['Delivery', ['Vercel']],
    ],
  },
  {
    kind: 'study',
    slug: 'meridian',
    sub: 'The inside of a mechanical watch, running live in your browser. Wind it, or watch it run down.',
    shots: [
      { src: '/media/work/meridian-poster.webp', alt: 'The Meridian watch at night in its rose finish, its open movement and tourbillon under a violet sky crossed by ribbons of gold light, a clockwork moth perched on the case', caption: 'The film: the movement is built, runs down, is wound by hand and runs through the night to noon, cut to its music.', slot: 'video', video: '/media/work/meridian-video.mp4' },
      { src: '/media/work/meridian.webp', alt: 'The Meridian movement in its gold case, with its gears, bridges and blue screws, a clockwork moth perched on it, beside a card about how it runs', caption: 'The movement in its case, with the clockwork moth on it.' },
      { src: '/media/work/meridian-1.webp', alt: 'The Dissected view at night: the movement taken apart into a rising stack of parts, each one labeled, beside the card that explains how the watch runs', caption: 'The Dissected view, with its labeled parts.' },
      { src: '/media/work/meridian-2.webp', alt: 'A low view across the movement at night, its chapter ring glowing in a spectrum of lume and a clockwork moth perched on the rim', caption: 'The movement at night.' },
      { src: '/media/work/meridian-3.webp', alt: 'A close view of the movement in its rose finish beside the card for the mainspring barrel, which stores the power; here one wind lasts forty seconds', caption: 'A part’s card, from the guided tour.' },
    ],
    why: [
      'Perplexity gave me a take-home assignment and 48 hours. What I turned in was the inside of a mechanical watch that runs: you wind it, it ticks, and it stops when the power is gone. It’s the work that got me hired.',
    ],
    what: [
      'A movement is the mechanism inside a watch, and this one runs while you look at it. The wheels turn, the balance swings eight times a second, and the tourbillon, a small cage that carries the balance, goes around once a minute. The hands start at your local time, then run at sixty times normal speed so you can see them move.',
      'A full wind lasts forty seconds. Then the balance slows, the readout says STOPPED, and nothing moves until you hold the crown and wind it again. You can pull the movement apart into labeled layers, take a guided tour, or click any part to read what it does. It comes in three finishes, in a daylight workshop or at night.',
      'Every part is built in code, with no model or image files. On its own site the piece is called Meridian.',
    ],
    how: [
      { title: 'Every part keeps the same beat', text: 'Each moving part takes its motion from a single count of beats, eight a second, and every gear turns at the rate its tooth count gives it. The balance and its cage run at true speed. Only the slow wheels and the hands are sped up.' },
      { title: 'It runs down on you', text: 'The power drains while you watch, so you get to see a watch stop. Winding is the only way back: hold the crown and the winding wheels turn, the power bar fills, and the balance starts swinging again.' },
      { title: 'A clockwork moth', text: 'The moth lives on the movement and carries a tiny gear train of its own on its back. It perches on the crown, takes off, and gets out of the way when a hand comes around.' },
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
    sub: 'Fifteen small interface animations for React, each with its code one click away.',
    shots: [
      { src: '/media/work/micro-interactions-library-poster.webp', thumb: '/media/work/micro-interactions-library-cover.avif', alt: 'A blue Send button becomes a spinner, the gallery opens, and the loading button\'s two source files are copied.', caption: 'Try the interaction, then take the component and its stylesheet.', slot: 'video', video: '/media/work/micro-interactions-library-video.mp4', playWidth: '17%', playAt: ['13%', '78%'] },
      { src: '/media/work/micro-interactions-library-1.webp', thumb: '/media/work/micro-interactions-library-1-thumb.webp', alt: 'The library shows interactive examples beneath the category filters and motion comparison.', caption: 'Try the examples right where you find them.', pale: true },
      { src: '/media/work/micro-interactions-library-2.webp', thumb: '/media/work/micro-interactions-library-2-thumb.webp', alt: 'The live Send button appears beside its highlighted TSX and a separate CSS tab.', caption: 'The button and the code that runs it, side by side.', pale: true },
      { src: '/media/work/micro-interactions-library-3.webp', thumb: '/media/work/micro-interactions-library-3-thumb.webp', alt: 'The search palette lists a loading button and a loading card for the query loading.', caption: 'Search from the keyboard and open a matching component.' },
    ],
    why: [
      'This is my own set of interface details: the loading button, the toast, the ripple under a click. I wanted each one written plainly enough that a developer can copy it into a React project and change it to fit, with no animation library to install first.',
    ],
    what: [
      'Micro-Interactions Library is fifteen animated interface pieces in four groups: state changes, click feedback, accessibility and navigation. A button moves through loading to success or error. A form field turns green or red when you leave it. A click throws confetti. A marker slides under the tab you choose and stretches to fit it.',
      'Every piece has its own page, with a demo you can operate and its code below, one press from your clipboard. You can search the whole set from the keyboard, and switch between dark and light from the header.',
    ],
    how: [
      { title: 'Nothing to install', text: 'Nearly all of the motion is plain CSS, and the confetti uses the browser’s built-in animation. What you copy depends only on React and its own stylesheet.' },
      { title: 'Accessibility has its own group', text: 'Three pieces exist to show accessible patterns: three styles of focus ring, a skip link that appears on the first press of Tab, and the same motion side by side at full and reduced strength.' },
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
