// The projects on the Work cards. A card with a loop opens on the same view as its first frame.
import { ALL_WORK } from './work-links';
export { ALL_WORK, cardLinks, mainLinks } from './work-links';

export interface WorkLink {
  // The first link says what it opens (his word, Nov 26: "Live is pretty ambiguous"). Play it: a game. View it live:
  // a marketing site or a working app. Try it out: an interactive 3D showcase, which the visitor handles in the
  // browser (his word, Nov 27: "We should change the link to try it out. I think that's better."). Today that is
  // Desktop PC Builder, Meridian and Snow Globe Seasons, and an interactive 3D project added later takes it too.
  // How it’s made: a film, whose link opens the page that shows its making (his words, Nov 26). It does not say
  // "Watch the film": the film already plays on its page here. No link reads "Live". 3D art and photography have
  // no word yet: he has not chosen one, so add it here when he does.
  // How it’s made is always a project's last link, after the ones that play or run it, and it opens a page of this
  // site: the project's own page about its making, kept whole with its own design (howMade, below). His words, Dec 4:
  // "we could just host everything on my portfolio site" and "I still want each site to have its own design matching
  // the project just like it does now". Before that the pages stood at an address that was not his, and every link
  // goes to his own sites on his own host. A project with no such page has no such link, as The Carcass has none.
  // App and Site: a project that is both a product and the site that sells it, each with its own address.
  // Code: only for a repository that is public and stays public.
  // Evals: a project's eval results, made public. On the project's page only, never on its card (work-links.ts).
  label: 'Play it' | 'View it live' | 'Try it out' | 'How it’s made' | 'App' | 'Site' | 'Evals' | 'Code';
  href: string;
}

export interface WorkItem {
  slug: string;
  name: string;
  kind: string;
  year: string;
  // A project credit leads the description, including on narrow cards.
  credit?: string;
  line: string;
  tags: string[];
  // focus: the part of the picture that stays in view when it is cropped, 0 to 1. zoom: how far it is cropped in.
  // loop: a short video of the same view, which plays while the card is awake. Its first frame is the picture.
  // onDemand: wait for interest in the category instead of fetching this picture on an idle Work page.
  // share: where the picture a shared link shows (sharePicture, below) differs from the card's view: another part
  // of the picture, or another of the project's own pictures (src).
  // beside: where the part kept differs on a card that lies on its side (a phone held sideways, WorkCard.tsx). Its
  // window is less wide there than upright, 1.57 to 1 at the card's full width and 2 to 1 upright, so it shows
  // less of a wide picture's width. What this names takes the place of the card's focus and zoom there.
  // panRight: in a loop that retraces its path, ease the crop to the right between these times in seconds.
  // flat: where the part kept differs when the picture is drawn with no wall over its edges, which is on the
  // upright card with no WebGL (Plate.tsx) and on the way on at the foot of a project's page (ProjectView.tsx).
  // The lit card's wall hides the picture's last few pixels at each side, so a part set for the lit card can end
  // on the first pixel of the next word, and a window with no wall then shows a speck of it at its edge. What
  // this names takes the place of the card's focus and zoom there. On its side a card keeps what beside names.
  picture: {
    src: string; alt: string; focus?: [number, number]; zoom?: number; loop?: string; onDemand?: boolean;
    caption?: string;
    loopText?: { alt: string; caption: string };
    share?: { src?: string; focus?: [number, number]; zoom?: number };
    beside?: { focus?: [number, number]; zoom?: number; panRight?: [from: number, to: number] };
    flat?: { focus?: [number, number]; zoom?: number };
  };
  page: string;
  links: WorkLink[];
  // Not a real project: a card that stands in until he has the work to show.
  standIn?: boolean;
}

// A category, as the bar names it, and the projects it shows: up to four on the home page.
export interface WorkCategory {
  // What the site keeps of a category and knows it by, never its name: the names are his to change (BAR, below).
  id: string;
  name: string;
  // pick: the few he picks by hand. home: where a project lives. across: a kind of work found in every home.
  kind: 'pick' | 'home' | 'across';
  items: WorkItem[];
  // How many projects it holds, on the home page as on the page of all his work. A pick has none: it is not a
  // kind of work, and the bar gives it no count.
  count?: number;
}

const GITHUB = 'https://github.com/BrandonChurch93';
// Where Snow Globe Seasons runs today: the address its Try it out opens. It is written here and nowhere else on the
// site, so that it is swapped in this one line when the globe is given another address.
const SNOW_GLOBE_LIVE = 'https://snow-globe-perplexity.vercel.app';
// A project's own How it’s made page. Its files are public/how-its-made/<slug>/, as the project's own build made
// them and fitted for this site by nothing but their film's address, their head and a way back, and the page is
// built at this address by the how-its-made route. `npm test` holds every folder to its link and the site's rules
// (scripts/check-made.mjs). A button knows such a page by the end of its address (MetalButton.tsx).
const howMade = (slug: string): WorkLink => ({ label: 'How it’s made', href: `${ALL_WORK}/${slug}/how-its-made` });

// The picture a shared link to a project's page shows (public/media/share/, made by `npm run share`): its card's own
// view at 1200 by 630, the size link previews ask for. A stand in has none, and neither has a project whose picture
// is still a stand in: their links show the hero's picture, never a plain shape.
export const SHARE_SIZE = { w: 1200, h: 630 } as const;
export const sharePicture = (item: WorkItem): string | null => (item.standIn || !item.page || item.picture.src.includes('/stand-in-') ? null : `/media/share/${item.slug}.jpg`);

export const software: WorkItem[] = [
  {
    slug: 'proactive-ui-for-ai-glasses',
    name: 'Proactive UI for AI Glasses',
    kind: 'Interactive UX study',
    year: '2025',
    line: 'Walk a city block through near-future AI glasses, in your browser. The glasses decide what to show you, how much, and when to stay quiet. Rules make every decision, not an AI model, so each one can be replayed and checked.',
    tags: ['Decision Engine', 'Walking Rules', 'Three.js', 'Scenario Evals'],
    picture: { src: '/media/work/proactive-ui-for-ai-glasses-card.webp', alt: 'A small label for Grace Theater floats above a lighted marquee as pedestrians walk by.', focus: [0.5, 0.5], loop: '/media/work/proactive-ui-for-ai-glasses-loop.mp4' },
    page: `${ALL_WORK}/proactive-ui-for-ai-glasses`,
    links: [
      { label: 'View it live', href: 'https://proactive-ui-for-ai-glasses.vercel.app' },
      { label: 'Code', href: `${GITHUB}/Proactive-UI-for-AI-Glasses` },
    ],
  },
  {
    slug: 'ask-the-claude-docs',
    name: 'Ask the Claude Docs',
    kind: 'RAG Chatbot',
    year: '2025',
    line: 'A chatbot that answers questions about the Claude Code docs. Every answer cites the passages it came from, and when the docs don’t cover a question it says so instead of guessing. Its test results are public and rerun on every change.',
    tags: ['RAG Pipeline', 'pgvector', 'Cited Answers'],
    picture: { src: '/media/work/ask-the-claude-docs-card.webp', alt: 'A sample answer recommends a PostToolUse hook and cites two passages above a one-line receipt.', focus: [0.5, 0.5], loop: '/media/work/ask-the-claude-docs-loop.mp4' },
    page: `${ALL_WORK}/ask-the-claude-docs`,
    links: [
      { label: 'View it live', href: 'https://ask-the-claude-docs.vercel.app' },
      { label: 'Evals', href: 'https://ask-the-claude-docs.vercel.app/evals' },
      { label: 'Code', href: `${GITHUB}/Ask-the-Claude-Docs` },
    ],
  },
  {
    slug: 'design-system-extractor',
    name: 'Design System Extractor',
    kind: 'Developer tool',
    year: '2025',
    line: 'Give it a website’s address and get that site’s design system back as data: its tokens, its motion, and every component in every state. It reads the running page in a real browser and gives each component a live preview.',
    tags: ['Live Component Capture', 'MCP Server', 'Stripe Billing'],
    picture: { src: '/media/work/design-system-extractor-card.webp', alt: 'Tidewater’s blue, teal, green, amber and red swatches sit above a Start free button and its state controls.', focus: [0.5, 0.5], loop: '/media/work/design-system-extractor-loop.mp4' },
    page: `${ALL_WORK}/design-system-extractor`,
    links: [{ label: 'Code', href: `${GITHUB}/design-system-extractor` }],
  },
  {
    slug: 'generative-ui-github',
    name: 'Generative UI for GitHub',
    kind: 'Generative UI app',
    year: '2025',
    line: 'Paste a public GitHub repository and ask a question about it. An AI model picks the components that answer it and my code draws them, so the screen is built for your question. Every number the model writes is checked against the data.',
    tags: ['Generative UI', 'Live Rewrites', 'Public Evals'],
    picture: { src: '/media/work/generative-ui-github-card.webp', alt: 'A ranking of React contributors beside a line chart comparing core and community contributions and a grid showing when commits land.', focus: [0.5, 0.5], loop: '/media/work/generative-ui-github-loop.mp4' },
    page: `${ALL_WORK}/generative-ui-github`,
    links: [
      { label: 'View it live', href: 'https://generative-ui-github.vercel.app' },
      { label: 'Evals', href: 'https://generative-ui-github.vercel.app/evals' },
      { label: 'Code', href: `${GITHUB}/generative-ui-github` },
    ],
  },
  {
    slug: 'christmas-tree-builder',
    name: 'Christmas Tree Builder',
    kind: '3D builder made in code',
    year: '2026',
    line: 'Decorate a Christmas tree in 3D in your browser. String up to 800 lights, hang each ornament where you tap, then turn the room lamps off and watch it glow. Everything on the tree is built in code, and a short film shows it close up.',
    tags: ['Three.js', 'WebGL', 'TypeScript'],
    picture: {
      src: '/media/work/christmas-tree-builder-card.avif',
      alt: 'A living room at night with a decorated Christmas tree in the middle: warm white lights, red and gold ornaments, strings of white beads and a gold star, with wrapped gifts underneath. A fire burns in a stone fireplace at the left, and snow falls outside the window.',
      focus: [0.5, 0.5],
      loop: '/media/work/christmas-tree-builder-loop.mp4',
      onDemand: true,
    },
    page: `${ALL_WORK}/christmas-tree-builder`,
    links: [
      { label: 'Try it out', href: '/try/christmas-tree-builder/index.html' },
      howMade('christmas-tree-builder'),
    ],
  },
  {
    slug: 'city-compare',
    name: 'City Compare',
    kind: 'Relocation research app',
    year: '2026',
    line: 'I built a web app that lets you compare up to six U.S. cities and towns at once. Use Boston as your point of reference for rent, switch to Chicago for your commute and keep the same six places on screen.',
    tags: ['TypeScript', 'React', 'D3 Geo'],
    picture: {
      src: '/media/work/city-compare-card.avif',
      alt: 'Six city photos in a row, with Boston, Chicago, Seattle and Denver beside San Jose and New York.',
      caption: 'Four familiar cities and two possible moves.',
      focus: [0.5, 0.5],
      loop: '/media/work/city-compare-loop.mp4',
      loopText: {
        caption: 'Change the city you’re comparing against.',
        alt: 'New York stays in focus as the starting city switches from Boston to Chicago and back. The rent difference changes from $421 less per month to $360 more, then back to $421 less.',
      },
      // Keep both sets of controls in the link preview, with a little room above and below.
      share: { src: '/media/work/city-compare-share.webp' },
      onDemand: true,
    },
    page: `${ALL_WORK}/city-compare`,
    links: [{ label: 'View it live', href: '/try/city-compare/index.html' }],
  },
  {
    slug: 'weather-app',
    name: 'Weather App',
    kind: '3D weather app',
    year: '2026',
    line: 'I wanted to build the best-looking weather app I could. I connected photorealistic 3D models to the National Weather Service API and built the whole thing to run in a browser.',
    tags: ['TypeScript', 'React', 'three.js'],
    picture: {
      src: '/media/work/weather-app-card.avif',
      alt: 'The app shows 64° and light rain. A glass rain cloud and rainbow appear over water, with an hourly temperature graph on the right and seven daily forecasts below.',
      caption: 'Current conditions and the seven-day forecast on desktop.',
      focus: [0.5, 0.5],
      loop: '/media/work/weather-app-loop.mp4',
      loopText: {
        caption: 'Four examples of the app’s 3D weather models.',
        alt: 'The preview cycles through light rain at 64°, thunderstorms at 72°, snow at 27° and a clear night at 21° with a crescent moon and northern lights, then returns to rain.',
      },
      share: { src: '/media/work/weather-app-share.webp' },
      onDemand: true,
    },
    page: `${ALL_WORK}/weather-app`,
    links: [{ label: 'View it live', href: 'https://brandonchurch93.github.io/Weather-App/' }],
  },
];

// The rest of what he has built in code: software, films drawn in code and 3D pieces. Which categories each stands
// in is set at the foot of this file (BAR). The years are his choices.
export const more: WorkItem[] = [
  // From the project's own portfolio entry (Snow Globe Seasons - Portfolio Entry.md in the portfolio folder of its
  // repository, at its commit `aa33b04` of Dec 4), each figure with its source there. A draft of his to rewrite. The
  // entry's words are kept. It is an interactive 3D piece, so its link reads Try it out and opens the globe itself,
  // to shake in the browser, at the one address kept above (SNOW_GLOBE_LIVE). It has no Code link and no link to how
  // it was made: the entry gives neither. The newest of his software, so it leads this list.
  {
    slug: 'snow-globe-seasons',
    name: 'Snow Globe Seasons',
    kind: '3D miniature made in code',
    year: '2026',
    line: 'A glass snow globe you can shake in your browser. Each shake turns the scene inside to the next season: snow, blossom, paper lanterns, then pumpkins. It looks filmed, but it’s a live 3D scene, built in code and drawn as you watch.',
    tags: ['WebGL', 'Three.js', 'Motion Design'],
    // The loop's first frame is the picture.
    picture: { src: '/media/work/snow-globe-seasons-card.webp', alt: 'A glass snow globe on a mossy stone base holds a stone cottage, a lit street lamp, a small pond and a tree in pink blossom, with petals lying on the dark table around it.', focus: [0.5, 0.5], loop: '/media/work/snow-globe-seasons-loop.mp4' },
    page: `${ALL_WORK}/snow-globe-seasons`,
    links: [{ label: 'Try it out', href: SNOW_GLOBE_LIVE }],
  },
  // His approved card wording of Dec 16. The app has no public address and its code is private.
  // The link opens the page showing how the app and its film were made.
  {
    slug: 'crypto-dex-app',
    name: 'Crypto DEX App',
    kind: 'On a public blockchain',
    year: '2026',
    line: 'A working crypto swap app. Any of seven test coins trades for any other through smart contracts written for it, tested, and deployed on a public blockchain. Every swap is a real transaction that anyone can look up.',
    tags: ['Three.js', 'Solidity', 'Base Sepolia'],
    // The loop's first frame is the picture.
    picture: { src: '/media/work/crypto-dex-app-card.webp', alt: 'The whole swap screen seen head on, on a curved sheet of frosted glass in a city made of moving data: a gold Bitcoin coin under the number 0.5 on the left, a navy Ethereum coin under 15.896 on the right, a ring of chained blocks between them and a frosted Swap key in front.', focus: [0.5, 0.5], loop: '/media/work/crypto-dex-app-loop.mp4' },
    page: `${ALL_WORK}/crypto-dex-app`,
    links: [howMade('crypto-dex-app')],
  },
  // From the project's own portfolio entry (the-carcass-portfolio-entry.md, as it came to this site on Dec 2), each
  // figure with its source there. A draft of his to rewrite. It has no Code link, by the entry's own word, and no
  // link out: by the word of the chat he keeps his projects in (Dec 3), the link to the page that shows how the
  // film was made goes in as a piece of its own. The picture's alt is written from the loop's first frame.
  // The line is not the entry's, which needed a fifth row on a laptop and lost its last word there: it is the
  // shorter one the chat he keeps his projects in agreed on Dec 2, and it is the card's alone.
  {
    slug: 'the-carcass',
    name: 'The Carcass',
    kind: 'Short film made in code',
    year: '2026',
    line: 'A narrated three minute film through six places in a land that should not exist, ending on one unbroken rise to orbit. I directed it, and code draws every frame in 3D. None of it is filmed, and none of it is generated video.',
    tags: ['Three.js', 'Narrated Film', '4K 60 fps'],
    // The loop's first frame is the picture.
    picture: { src: '/media/work/the-carcass-card.avif', alt: 'A giant skeleton lying across a continent, seen from orbit in daylight: a skull with two dark sockets, pale ribs and long limbs like mountain ranges, a red patch in white just past its ribs, and ocean, cloud and the spiral of a storm around it.', focus: [0.5, 0.5], loop: '/media/work/the-carcass-loop.mp4' },
    page: `${ALL_WORK}/the-carcass`,
    links: [],
  },
  // From the project's own portfolio entry (Galactic War - Portfolio Entry.md in the portfolio folder of its
  // repository, as it came to this site on Dec 2), each figure with its source there. A draft of his to rewrite. The
  // entry's words are kept. Its repository is private, so it has no Code link, and it has no link out: by the word
  // of the chat he keeps his projects in (Dec 3), the link to the page that shows how the film was made goes in as
  // a piece of its own. The second tag is the entry's 4K 60 film in The Carcass's words, so both cards say it one way.
  {
    slug: 'galactic-war',
    name: 'Galactic War',
    kind: 'Short film made in code',
    year: '2026',
    line: 'A wordless film cut to one piece of music. Two fleets face each other across a dying star until one shot is fired. I directed it, and code draws every frame in 3D. None of it is filmed, and none of it is generated video.',
    tags: ['Three.js', '4K 60 fps', 'Music-Led'],
    // The loop's first frame is the picture.
    picture: { src: '/media/work/galactic-war-card.webp', alt: 'The Builders’ gun deck in the foreground faces the violet Arrivals flagship under a white star.', focus: [0.5, 0.5], loop: '/media/work/galactic-war-loop.mp4' },
    page: `${ALL_WORK}/galactic-war`,
    links: [howMade('galactic-war')],
  },
  // From the project's own session, Nov 28 (the portfolio folder of its repository), each figure with its source
  // there. A draft of his to rewrite. It has no Code link, by the word of the chat he keeps his projects in. Its link
  // opens the page that shows how the film was made.
  {
    slug: 'solar-system-fly-through',
    name: 'Solar System Fly-Through',
    kind: 'Short film made in code',
    year: '2026',
    line: 'A three minute flight from the Sun to Neptune, past nine worlds without a single cut. I directed the film, and code draws every frame of it in 3D. None of it is filmed, and none of it is generated video.',
    tags: ['Three.js', 'WebGL Shaders', 'Short Film'],
    // The loop's first frame is the picture.
    picture: { src: '/media/work/solar-system-fly-through-card.webp', alt: 'The whole Sun as a granulated orange globe with dark spots, a bright corona and loops of plasma, stars behind.', focus: [0.5, 0.5], loop: '/media/work/solar-system-fly-through-loop.mp4' },
    page: `${ALL_WORK}/solar-system-fly-through`,
    links: [howMade('solar-system-fly-through')],
  },
  // From the project's own session, Nov 26 (the portfolio folder of its repository), each figure with its source
  // there. A draft of his to rewrite. Its repository is private, so it has no Code link. Its link opens the page that
  // shows how the film was made.
  {
    slug: 'cyberpunk-car-showcase',
    name: 'Cyberpunk Car Showcase',
    kind: 'Short film made in code',
    year: '2026',
    line: 'A 46 second film of a supercar on a rooftop parking deck at night, in heavy rain, in a neon city. The water on the deck jumps with every bass hit. I directed it, and code draws every frame. There is no image or video generation in it.',
    tags: ['WebGL', 'Rain Physics', 'Music Sync'],
    // The loop's first frame is the picture.
    picture: { src: '/media/work/cyberpunk-car-showcase-card.avif', alt: 'A dark supercar with white running lights stands in heavy rain on a wet rooftop deck, under neon signs and a pink and violet billboard.', focus: [0.5, 0.5], loop: '/media/work/cyberpunk-car-showcase-loop.mp4' },
    page: `${ALL_WORK}/cyberpunk-car-showcase`,
    links: [howMade('cyberpunk-car-showcase')],
  },
  // From its own repository (README.md, kit/02A-PRODUCT.md, kit/02B-WORLD.md, config/showcase.json), Nov 24. A draft
  // of his to rewrite.
  {
    slug: 'kestrel',
    name: 'Warehouse Robot Manager',
    kind: 'Working product concept',
    year: '2026',
    line: 'Software for running a fleet of warehouse robots. A live 3D floor runs 38 robots in your browser, and a queue tells the operator which ones need a person. It’s my concept, with a fully built marketing site and mobile application.',
    tags: ['Three.js', 'React', 'Fleet Sim'],
    picture: { src: '/media/work/kestrel-card.webp', alt: 'Robots carrying totes and pallets along lit lanes between racks of cartons on a warehouse floor at night, seen from above.', focus: [0.5, 0.5], loop: '/media/work/kestrel-loop.mp4' },
    page: `${ALL_WORK}/kestrel`,
    links: [
      { label: 'App', href: 'https://warehouse-robot-manager.vercel.app/app/' },
      { label: 'Site', href: 'https://warehouse-robot-manager.vercel.app/' },
      howMade('kestrel'),
    ],
  },
  // His video for the page is to be switched for a newer one before the site is launched (his word, Nov 23).
  {
    slug: 'sunflower',
    name: 'Sunflower',
    kind: 'Short film made in code',
    year: '2026',
    line: 'A two minute film of one sunflower growing from bare soil to full bloom while fifteen days cross the sky, timed to its music. I directed it, and code draws every frame in 3D. None of it is filmed, and none of it is generated video.',
    tags: ['WebGL', 'Time Lapse', 'Music Sync'],
    picture: { src: '/media/work/sunflower-card.webp', alt: 'A closed sunflower bud ringed by pointed green bracts stands against a low, hazy sun and a blurred field.', focus: [0.5, 0.5], loop: '/media/work/sunflower-loop.mp4' },
    page: `${ALL_WORK}/sunflower`,
    links: [howMade('sunflower')],
  },
  {
    slug: 'slow-motion-film',
    name: 'Slow Motion Film',
    kind: 'One take, made in code',
    year: '2026',
    line: 'A glass of water shatters, a bullet goes through a Christmas ornament, and a wire bursts into sparks, up to 20,000 times slower than real time. I directed it, and code draws every frame. There is no image or video generation in it.',
    tags: ['Three.js', 'WebGL 2', '4K 60 fps'],
    picture: {
      src: '/media/work/slow-motion-film-card.avif',
      alt: 'A red glass Christmas ornament with a gold cap, cracked all over and torn open on its right side. Red flakes and silver dust trail from it to a copper bullet that has just passed through, above a dark stone slab.',
      focus: [0.5, 0.5],
      // Keep the ornament and bullet together at rest. Follow the bullet only once the camera is through the spray.
      beside: { focus: [0.54, 0.5], panRight: [2.5, 3.6] },
      loop: '/media/work/slow-motion-film-loop.mp4',
      onDemand: true,
    },
    page: `${ALL_WORK}/slow-motion-film`,
    links: [howMade('slow-motion-film')],
  },
  {
    slug: 'worst-job-application-ever',
    name: 'Worst Job Application Ever',
    kind: 'Comedy film made in code',
    year: '2026',
    line: 'A mouse cursor applies for a job, and the application fights back. Turrets shoot at it, a shredder eats its resume, pinball uses it as the ball, and the Submit button unfolds into a boss. I directed it, and code draws every frame.',
    tags: ['Three.js', 'WebGL 2', 'TypeScript'],
    picture: {
      src: '/media/work/worst-job-application-ever-card.webp',
      alt: 'The white cursor, at the left, braces behind a ball of blue-white light held in both black hands. A long orange beam from the black spiked machine at the right pushes against it, over broken ground under a dark sky.',
      focus: [0.5, 0.5],
      beside: { focus: [0.44, 0.5] },
      loop: '/media/work/worst-job-application-ever-loop.mp4',
      onDemand: true,
    },
    page: `${ALL_WORK}/worst-job-application-ever`,
    links: [howMade('worst-job-application-ever')],
  },
  {
    slug: 'neon-night-drive',
    name: 'Neon Night Drive',
    kind: 'First-person Blender film',
    year: '2026',
    credit: 'I built this at Perplexity for NVIDIA.',
    line: 'Thirty seconds in a car at night in the rain: wipers going, neon running down the wet glass, riders in ponchos on scooters. Rendered in Blender, with a separate pass for the water on the glass.',
    tags: ['Blender', 'Cloud GPUs', '1080p 60 fps'],
    picture: {
      src: '/media/work/neon-night-drive-card.webp',
      alt: 'A clip from the driver’s seat of a car at night in the rain, moving through a crossing lit by neon signs, with a rider in a poncho ahead.',
      loop: '/media/work/neon-night-drive-loop.mp4',
      onDemand: true,
    },
    page: `${ALL_WORK}/neon-night-drive`,
    links: [howMade('neon-night-drive')],
  },
  {
    slug: 'autumn-forest-ride',
    name: 'Autumn Forest Ride',
    kind: 'First-person Blender film',
    year: '2026',
    credit: 'I built this at Perplexity for NVIDIA.',
    line: 'Thirty-two seconds on a motorcycle in an autumn forest: wet pavement, fallen leaves, and the trees sliding by in both mirrors. Every frame is rendered in Blender.',
    tags: ['Blender', 'Cloud GPUs', '4K 60 fps'],
    picture: {
      src: '/media/work/autumn-forest-ride-card.webp',
      alt: 'A clip over the handlebars of a motorcycle riding a straight forest road in autumn, with fallen leaves along the pavement.',
      loop: '/media/work/autumn-forest-ride-loop.mp4',
      onDemand: true,
    },
    page: `${ALL_WORK}/autumn-forest-ride`,
    links: [howMade('autumn-forest-ride')],
  },
  {
    slug: 'desktop-pc-builder',
    name: 'Desktop PC Builder',
    kind: '3D builder made in code',
    year: '2026',
    line: 'Build a gaming PC in 3D in your browser. Drag parts into the case, watch each one seat, and get told in one sentence why a part doesn’t fit. Every case and part is built in code, with no model files and no image textures.',
    tags: ['Three.js', 'WebGL', 'TypeScript'],
    // Framed for the card's window as it is, so it is not cropped in. The loop's first frame is the picture.
    picture: { src: '/media/work/pc-builder.webp', alt: 'A white gaming PC on a dark stage, its lights off', focus: [0.5, 0.5], loop: '/media/work/pc-builder-loop.mp4' },
    page: `${ALL_WORK}/desktop-pc-builder`,
    links: [
      { label: 'Try it out', href: 'https://pc-desktop-builder.vercel.app/' },
      howMade('desktop-pc-builder'),
    ],
  },
  {
    slug: 'modern-softworks',
    name: 'Modern Softworks',
    kind: 'My studio’s website',
    year: '2023',
    line: 'The website for my development studio, with service pages, case studies and a blog. I designed and built every component from scratch, with no component library, and a check on every change fails if accessibility scores under 90.',
    tags: ['Design System', 'GSAP', 'Security Headers'],
    picture: { src: '/media/work/modern-softworks-card.avif', alt: 'The studio homepage shows a white headline and an emerald consultation button beneath the navigation.', focus: [0.5, 0.5], loop: '/media/work/modern-softworks-loop.mp4' },
    page: `${ALL_WORK}/modern-softworks`,
    links: [{ label: 'View it live', href: 'https://www.modernsoftworks.com' }],
  },
  {
    slug: 'hero-animation-builder',
    name: 'Hero Animation Builder',
    kind: 'Design tool',
    year: '2024',
    line: 'Design an animated arc of light for the top of a website. Sliders and color pickers change it while you move them, and a sample product site shows your design in place. Every design saves as a link you can share.',
    tags: ['Live Controls', 'Shareable State', 'APCA Contrast'],
    picture: { src: '/media/work/hero-animation-builder-card.webp', alt: 'A violet arc sits above the preset controls with Neon selected.', focus: [0.5, 0.5], loop: '/media/work/hero-animation-builder-loop.mp4' },
    page: `${ALL_WORK}/hero-animation-builder`,
    links: [
      { label: 'View it live', href: 'https://hero-animation-builder.vercel.app' },
      { label: 'Code', href: `${GITHUB}/HeroAnimationBuilder` },
    ],
  },
  {
    slug: 'meridian',
    name: 'Working Watch Movement',
    kind: '3D model made in code',
    year: '2026',
    line: 'A hand-wound watch movement that keeps your local time in your browser. Every gear turns on real tooth counts. Wind it, take it apart piece by piece, or let it run down. Every part is built in code, with no model or image files.',
    tags: ['Procedural 3D', 'Working Mechanics', 'Spec-Driven Build'],
    // The loop's first frame is the picture.
    picture: { src: '/media/work/meridian-card.webp', alt: 'The Meridian watch movement in daylight, in its rhodium finish, with a clockwork moth perched on it', focus: [0.5, 0.5], loop: '/media/work/meridian-loop.mp4' },
    page: `${ALL_WORK}/meridian`,
    links: [
      { label: 'Try it out', href: 'https://meridian-calibre.vercel.app/' },
      howMade('meridian'),
    ],
  },
  {
    slug: 'micro-interactions-library',
    name: 'Micro-Interactions Library',
    kind: 'Component library',
    year: '2024',
    line: 'Fifteen small interface animations that front end developers can copy into their own work. Each one runs on the page with its code one click away. There is no animation library behind them, only CSS and the browser.',
    tags: ['Zero Animation Libs', 'React Aria', 'Reduced Motion'],
    picture: { src: '/media/work/micro-interactions-library-card.webp', alt: 'A blue Send button and a partly filled export bar sit beside a print of an alpine sunset.', focus: [0.5, 0.5], loop: '/media/work/micro-interactions-library-loop.mp4' },
    page: `${ALL_WORK}/micro-interactions-library`,
    links: [
      { label: 'View it live', href: 'https://micro-interactions-library.vercel.app/' },
      { label: 'Code', href: `${GITHUB}/micro-interactions-library` },
    ],
  },
];

// Stand ins. Nothing on them is real: the names say so, the words only fill the room real words will take, and the
// pictures are plain shapes. No category shows one any more (BAR, below): what is left of them is the two that have
// a page of their own on this site, so the gallery page can be seen with one of each (stood, below).
const PAGED = new Set(['photo-stand-in-1', 'art-stand-in-1']);
const standIn = (set: string, kind: string, names: string, n: number, line: string, tags: string[]): WorkItem => ({
  slug: `${set}-stand-in-${n}`,
  name: `${names} · stand in 0${n}`,
  kind,
  year: '2026',
  line,
  tags,
  picture: { src: `/media/work/stand-in-${set}-${((n - 1) % 4) + 1}.webp`, alt: `A plain picture standing in for ${names.toLowerCase()} ${n}` },
  page: PAGED.has(`${set}-stand-in-${n}`) ? `${ALL_WORK}/${set}-stand-in-${n}` : '',
  links: [],
  standIn: true,
});
// How many of a list are stand ins.
export const standIns = (items: WorkItem[]): number => items.filter((i) => i.standIn).length;

// His games. From each project's own session, a draft of his to rewrite.
export const played: WorkItem[] = [
  // Halation 2, a project of its own beside the first (his word, Nov 26). From its repository's README and kit.
  // Play it opens the game's own site: the address he gave on Nov 26 asks a visitor to sign in (`BRIEF.md`, Open 33).
  {
    slug: 'halation-v2',
    name: 'Halation 2',
    kind: '3D arena shooter',
    year: '2026',
    line: 'A twin-stick arena shooter you can play in your browser. One ship, a walled arena, and machines that warp in without end over a wet metal deck. This is the second version: every rule of the first, rebuilt as a real 3D world.',
    tags: ['Three.js', 'WebGL2', 'Deterministic Sim'],
    // The loop's first frame is the picture.
    picture: { src: '/media/work/halation-v2-card.webp', alt: 'The arena seen from above at a tilt: a small pale blue arrowhead ship, left of center, fires gold bolts into a burst of pink sparks inside a thin pink ring, while orange, purple, magenta and green machines stand spread across a dark, wet steel deck ruled with a fine cyan grid.', focus: [0.5, 0.5], loop: '/media/work/halation-v2-loop.mp4' },
    page: `${ALL_WORK}/halation-v2`,
    links: [
      { label: 'Play it', href: 'https://space-shooter-game-v2-rust.vercel.app/' },
      howMade('halation-v2'),
    ],
  },
  {
    slug: 'halation',
    name: 'Halation',
    kind: 'Neon arena shooter',
    year: '2026',
    line: 'The first version of Halation: a neon twin-stick shooter you can play in your browser. Ten kinds of enemy warp in without end, and the arena grid bends around every blast. Every shape, letter and sound is made in code.',
    tags: ['Three.js', 'TypeScript', 'Web Audio'],
    picture: { src: '/media/work/halation-card.webp', alt: 'A white arrow ship streaks across a glowing blue grid toward a crowd of neon squares, chevrons, pinwheels and a green segmented serpent.', focus: [0.5, 0.5], loop: '/media/work/halation-loop.mp4' },
    page: `${ALL_WORK}/halation`,
    links: [
      { label: 'Play it', href: 'https://space-shooter-game-perpelxity.vercel.app/' },
      howMade('halation'),
    ],
  },
];

// His 3D art. Fantasy Weapon Pack 1 stands here and not under Software (his word, Dec 1: "fantasy weapons pack one
// should be within 3-D assets category not software"). It keeps its own page with its film: a project with a film
// follows the one formula, whatever its category.
export const made: WorkItem[] = [
  // From the project's own chat, Nov 29 (Fantasy Weapon Pack 1 - Portfolio Entry.md, in its handoff), each figure with
  // its source there. A draft of his to rewrite. It has no Code link, by the word of the chat he keeps his projects
  // in, and its repository is to be made private (his words, Nov 29). It is planned for sale on Fab (his words,
  // Nov 29: "Let's plan to sell this on Fab"): no download and no buy link here until the listing is live, when its
  // address is added. Its link opens the page that shows how the pack and its film were made.
  {
    slug: 'fantasy-weapon-pack-1',
    name: 'Fantasy Weapon Pack 1',
    kind: 'Game asset pack',
    year: '2026',
    line: 'Nineteen fantasy weapons in three sets, ready to drop into a game engine at real scale, with 4K textures and three levels of detail. I built every one in Blender from a script, and a short film shows how they were made.',
    tags: ['3D Assets', 'Game Art', 'Short Film'],
    // The loop's first frame is the picture.
    picture: { src: '/media/work/fantasy-weapon-pack-1-card.webp', alt: 'The Starfall battle axe, the Sanctum great sword and the Primeval great sword stand on a dark stage, with the other sixteen weapons out of focus behind them.', focus: [0.5, 0.5], loop: '/media/work/fantasy-weapon-pack-1-loop.mp4' },
    page: `${ALL_WORK}/fantasy-weapon-pack-1`,
    links: [],
  },
  // From the project's own portfolio entry (Fantasy RPG Weapon Pack 2 - Portfolio Entry.md in the portfolio folder
  // of its repository, as it came to this site on Dec 7), each figure with its source there. A draft of his to
  // rewrite. The entry's words are kept, in the spelling the rest of this site uses, and its kind is said as Pack
  // 1's card says it, so both cards say it one way. The line ends "4,096 px textures", as the pack's own page
  // heads itself, where the entry has "texture files": with the longer, a card three to a row cut the line's last
  // word off (measured at every width from 1024 to 2560, where a card keeps four lines). Its repository is
  // private, so it has no Code link. It has no download and no buy link: he has not picked a licence or a store
  // for it (the word of its own chat, Dec 7). Its link opens the page that shows how the pack and its film were
  // made.
  {
    slug: 'fantasy-weapon-pack-2',
    name: 'Fantasy Weapon Pack 2',
    kind: 'Game asset pack',
    year: '2026',
    line: 'Eighteen fantasy weapons in three sets of six: Sweetheart, Bardic and Trickster. Each began as a single picture of its front and was built in Blender into a game-ready model. A short film, cut to music, shows them off.',
    tags: ['3D Weapons', 'Game Assets', 'Fantasy'],
    // The loop's first frame is the picture.
    picture: { src: '/media/work/fantasy-weapon-pack-2-card.webp', alt: 'The three main weapons side by side above a mirroring floor: the Archangel scythe in pink light, the Eclipse staff in green light and the Harvest moon sabre in violet light.', focus: [0.5, 0.5], loop: '/media/work/fantasy-weapon-pack-2-loop.mp4' },
    page: `${ALL_WORK}/fantasy-weapon-pack-2`,
    links: [howMade('fantasy-weapon-pack-2')],
  },
  // From the project's own portfolio entry (Cultist Leader - Portfolio Entry.md, as it came to this site on Dec 9),
  // each figure with its source there. A draft of his to rewrite. The entry's words are kept, in the spelling the
  // rest of this site uses. It stands alone under 3D Assets (his words, Dec 9: "a standalone project within the
  // 3-D category section"). It has no Code link: the project has no repository. The model is not offered for
  // download. Its link opens the page that shows how the film was made.
  {
    slug: 'cultist-leader',
    name: 'Cultist Leader',
    kind: 'Character film',
    year: '2026',
    line: 'A 30 second boss introduction for a 3D game character, set in a burning temple and cut to choir and drums. Midway, the film takes the model apart on the beat: sculpt, wireframe, color, glow, then its nine parts.',
    tags: ['3D Character', 'Beat-Synced', 'Three.js'],
    // The loop's first frame is the picture.
    picture: { src: '/media/work/cultist-leader-card.webp', alt: 'The Cultist Leader floats above a glowing magic circle in a dark stone temple, with fire in bowls and floor channels on both sides and a round furnace gate behind her.', focus: [0.5, 0.5], loop: '/media/work/cultist-leader-loop.mp4' },
    page: `${ALL_WORK}/cultist-leader`,
    links: [howMade('cultist-leader')],
  },
];

const count = (n: number) => Array.from({ length: n }, (_, i) => i + 1);
const art = (n: number): WorkItem[] => count(n).map((n) => standIn('art', '3D art', '3D piece', n,
  'A stand in for a 3D piece. Its real words go here: what the piece is, what it was made in and what was hard about it, in about as many words as a project card carries, and no more than that.',
  ['Stand in', '3D art', 'Blender']));
const photography = (n: number): WorkItem[] => count(n).map((n) => standIn('photo', 'Photography', 'Photo set', n,
  'A stand in for a set of photographs. Its real words go here: where the set was shot, what it was shot on and what light it was after, in about as many words as a project card carries.',
  ['Stand in', 'Photography', 'Natural light']));

// The stand ins that keep a page of their own (PAGED, above), each as its card last stood. No card leads to them
// now, so the pages open by their address alone: they are for judging the gallery page, and are kept out of the
// sitemap and away from search engines (standsIn in projects.ts). Only the page builder needs their descriptions.
export const stood: WorkItem[] = typeof window === 'undefined' ? [...art(1).map((item) => ({ ...item, kind: '3D print' })), ...photography(1)] : [];

// The bar, in his order, and what each category holds, in his order (his list of Dec 7: "The new categories, in
// order", and "Where every project sits today"). The names are his, spelled as he wrote them, and may still
// change: "Cinematics" stands in until he picks its name. So the site knows a category by its id and never by its
// name: what a visitor chose is kept by it (src/components/chosen.ts), and no rule of the layout reads a name's
// letters or its length (his words: "Don't design around exact word lengths").
// Three kinds (his words, Dec 7):
//   pick: Featured, "a handful of projects I hand pick". It is the one a visitor lands on, and there is no "All".
//     Work keeps its pick. The home page has its own four below.
//   home: "Every project has one home category out of Software, Cinematics, Games, 3D Assets and Physical Products."
//   across: "AI and Virtual & Augmented Reality pull from every category. One press shows every project of that
//     kind, wherever its home is." So a project shows under its home and under each of these it belongs to.
// There are no sub categories (his words: "No sub categories anymore").
// A category that holds nothing is not on the bar, on the home page or on the page of all his work, and comes onto
// it with its first project (his words: "an empty category stays off the bar until its first project lands").
// Physical Products and Virtual & Augmented Reality hold nothing yet. Nothing is filled out with stand ins.
// Fantasy Weapon Pack 2 came on Dec 7, after his list was written, and is not in it. It stands after Pack 1
// under 3D Assets, where it stood before: its home is his to say.
// Cultist Leader came on Dec 9 and stands after the two packs under 3D Assets, by his word of that day ("a
// standalone project within the 3-D category section"). Where it stands among the three is his to say.
// Keep the full lists and their order separate from the smaller selection on the landing page.
const BAR: { id: string; name: string; kind: WorkCategory['kind']; slugs: string[] }[] = [
  { id: 'featured', name: 'Featured', kind: 'pick', slugs: ['kestrel', 'proactive-ui-for-ai-glasses', 'solar-system-fly-through', 'halation-v2'] },
  {
    id: 'software',
    name: 'Software',
    kind: 'home',
    slugs: ['kestrel', 'modern-softworks', 'hero-animation-builder', 'desktop-pc-builder', 'micro-interactions-library', 'snow-globe-seasons', 'meridian', 'crypto-dex-app', 'proactive-ui-for-ai-glasses', 'ask-the-claude-docs', 'design-system-extractor', 'generative-ui-github', 'christmas-tree-builder', 'city-compare', 'weather-app'],
  },
  { id: 'films', name: 'Cinematics', kind: 'home', slugs: ['the-carcass', 'galactic-war', 'solar-system-fly-through', 'cyberpunk-car-showcase', 'sunflower', 'slow-motion-film', 'worst-job-application-ever', 'neon-night-drive', 'autumn-forest-ride'] },
  { id: 'games', name: 'Games', kind: 'home', slugs: ['halation-v2', 'halation'] },
  { id: 'assets', name: '3D Assets', kind: 'home', slugs: ['fantasy-weapon-pack-1', 'fantasy-weapon-pack-2', 'cultist-leader'] },
  { id: 'physical', name: 'Physical Products', kind: 'home', slugs: [] },
  { id: 'ai', name: 'AI', kind: 'across', slugs: ['proactive-ui-for-ai-glasses', 'ask-the-claude-docs', 'design-system-extractor', 'generative-ui-github'] },
  { id: 'xr', name: 'Virtual & Augmented Reality', kind: 'across', slugs: [] },
];

// Every real project. What stops the build here: a name on the bar that is no project's, which would be a hole in
// a category. A project named twice in one category. And a project that has no home or has two: with none, no
// page of the site leads to it, and with two it would no longer be his list.
const real = [...software, ...more, ...played, ...made];
const named = (slug: string): WorkItem => {
  const item = real.find((i) => i.slug === slug);
  if (!item) throw new Error(`work.ts: the bar names "${slug}", and no project is called that`);
  return item;
};
// The list comes with the build. Check it there, not again in every visitor's browser.
if (typeof window === 'undefined') {
  for (const { id, slugs } of BAR) {
    const twice = slugs.filter((slug, at) => slugs.indexOf(slug) !== at);
    if (twice.length) throw new Error(`work.ts: named twice under ${id}: ${twice.join(', ')}`);
  }
  // Where a project lives: the one home category that names it.
  const homes = (slug: string) => BAR.filter((c) => c.kind === 'home' && c.slugs.includes(slug));
  const astray = real.filter((item) => homes(item.slug).length !== 1);
  if (astray.length) throw new Error(`work.ts: each project has one home category: ${astray.map((i) => `${i.slug} has ${homes(i.slug).length}`).join(', ')}`);
}

// Everything, for the page of all his work: each category that holds a project, with all it holds, in his order.
// Its count is how many it holds. Featured has none (WorkCategory, above).
export const catalog: WorkCategory[] = BAR.filter((c) => c.slugs.length).map(({ id, name, kind, slugs }) => ({ id, name, kind, items: slugs.map(named), ...(kind === 'pick' ? {} : { count: slugs.length }) }));

// The home page's running order. Never reshuffle when two categories share a project.
// Other categories, including Games and 3D Assets, keep their order on Work.
export const PLACES = 4;
const landing: Partial<Record<string, string[]>> = {
  featured: ['solar-system-fly-through', 'desktop-pc-builder', 'halation-v2', 'fantasy-weapon-pack-2'],
  software: ['generative-ui-github', 'ask-the-claude-docs', 'snow-globe-seasons', 'crypto-dex-app'],
  films: ['sunflower', 'cyberpunk-car-showcase', 'the-carcass', 'galactic-war'],
  ai: ['ask-the-claude-docs', 'design-system-extractor', 'generative-ui-github', 'proactive-ui-for-ai-glasses'],
};

// The stream is planned round the four places in the first category.
export const categories: WorkCategory[] = catalog.map((category) => {
  const picks = landing[category.id];
  if (!picks) return { ...category, items: category.items.slice(0, PLACES) };
  const items = picks.map(named);
  if (new Set(items).size !== PLACES || items.length !== PLACES ||
    (category.kind !== 'pick' && items.some((item) => !category.items.includes(item)))) {
    throw new Error(`work.ts: check the home page selection for ${category.id}`);
  }
  return { ...category, items };
});
if (categories[0].items.length < PLACES) throw new Error(`work.ts: ${categories[0].name} is first on the bar and must hold four projects`);

// Every How it’s made page on this site, by its address, each once.
export const madePages = (): string[] => [...new Set(catalog.flatMap((c) => c.items).flatMap((i) => i.links).filter((l) => l.label === 'How it’s made').map((l) => l.href))];
