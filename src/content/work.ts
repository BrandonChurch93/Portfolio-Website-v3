// The projects on the Work cards. The words are the live site's own (brandonchurchportfolio.com), and the pictures
// are its screenshots, cropped to one telling part. Brandon is retaking the pictures, says which category a project
// is in, and rewrites the words.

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
  // Evals: a project's eval results, made public. On the project's page only, never on its card (cardLinks, below).
  label: 'Play it' | 'View it live' | 'Try it out' | 'How it’s made' | 'App' | 'Site' | 'Evals' | 'Code';
  href: string;
}

export interface WorkItem {
  slug: string;
  name: string;
  kind: string;
  year: string;
  line: string;
  tags: string[];
  // focus: the part of the picture that stays in view when it is cropped, 0 to 1. zoom: how far it is cropped in.
  // loop: a short video of the same view, which plays while the card is awake. Its first frame is the picture.
  // share: where the picture a shared link shows (sharePicture, below) differs from the card's view: another part
  // of the picture, or another of the project's own pictures (src).
  // beside: where the part kept differs on a card that lies on its side (a phone held sideways, WorkCard.tsx). Its
  // window is less wide there than upright, 1.57 to 1 at the card's full width and 2 to 1 upright, so it shows
  // less of a wide picture's width. What this names takes the place of the card's focus and zoom there.
  // flat: where the part kept differs when the picture is drawn with no wall over its edges, which is on the
  // upright card with no WebGL (Plate.tsx) and on the way on at the foot of a project's page (ProjectView.tsx).
  // The lit card's wall hides the picture's last few pixels at each side, so a part set for the lit card can end
  // on the first pixel of the next word, and a window with no wall then shows a speck of it at its edge. What
  // this names takes the place of the card's focus and zoom there. On its side a card keeps what beside names.
  picture: { src: string; alt: string; focus?: [number, number]; zoom?: number; loop?: string; share?: { src?: string; focus?: [number, number]; zoom?: number }; beside?: { focus?: [number, number]; zoom?: number }; flat?: { focus?: [number, number]; zoom?: number } };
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
// The page of all his work on this site (src/app/work/page.tsx), where "View all work" goes.
export const ALL_WORK = '/work';
// A project's own How it’s made page. Its files are public/how-its-made/<slug>/, as the project's own build made
// them and fitted for this site by nothing but their film's address, their head and a way back, and the page is
// served at this address (next.config.ts). `npm test` holds every such folder to its link and to the site's rules
// (scripts/check-made.mjs). A button knows such a page by the end of its address (MetalButton.tsx).
const howMade = (slug: string): WorkLink => ({ label: 'How it’s made', href: `${ALL_WORK}/${slug}/how-its-made` });

// The picture a shared link to a project's page shows (public/media/share/, made by `npm run share`): its card's own
// view at 1200 by 630, the size link previews ask for. A stand in has none, and neither has a project whose picture
// is still a stand in: their links show the hero's picture, never a plain shape.
export const SHARE_SIZE = { w: 1200, h: 630 } as const;
export const sharePicture = (item: WorkItem): string | null => (item.standIn || !item.page || item.picture.src.includes('/stand-in-') ? null : `/media/share/${item.slug}.jpg`);

// How many of a project's links are its main ones, counted from the first: two where it is both a product and the
// site that sells it (App and Site), one on every other. On a project's page a main link's button carries the arrow
// that says it leaves this site (his word, Nov 27: "we only need to put it on the primary", and of Kestrel "both
// the main links should probably have the arrow").
export const mainLinks = (item: WorkItem): number => (item.links[0]?.label === 'App' && item.links[1]?.label === 'Site' ? 2 : Math.min(1, item.links.length));

// The links a card shows at its foot, in the project's own order: every one but Evals (his words, Nov 28: "We can
// remove the eval link off the project cards. People can still access it from the project page or by visiting the
// link directly, so it's not needed"). The project's page shows the whole list, and mainLinks counts from it. A
// card takes its links from here and nowhere else, so its rules for a narrow foot count the links it shows.
export const cardLinks = (item: WorkItem): WorkLink[] => item.links.filter((l) => l.label !== 'Evals');

export const software: WorkItem[] = [
  {
    slug: 'proactive-ui-for-ai-glasses',
    name: 'Proactive UI for AI Glasses',
    kind: 'Interactive UX study',
    year: '2026',
    line: 'Walk a city block through near-future AI glasses, in your browser. The glasses decide what to show you, how much, and when to stay quiet. Rules make every decision, not an AI model, so each one can be replayed and checked.',
    tags: ['Decision Engine', 'Walking Rules', 'Three.js', 'Scenario Evals'],
    picture: {
      src: '/media/work/glasses.webp',
      alt: 'The view through the glasses on a city street: a card for the Grace Theater pinned at its storefront, with a label for Trattoria da Lia beside it',
      // Wider than its window: its right side, cropped in by a hundredth, so that no word is cut through. The
      // buttons at its right edge are whole and the clock at its left edge is left out whole. About its middle
      // the window cut Pause through its last letter, and at its right side with no crop it cut through the clock.
      focus: [1, 0.5],
      zoom: 1.01,
      // Wider than a link preview: its right side, where the buttons at its right edge are whole and the clock at
      // its left edge is left out whole. Not cropped in as the card is: a link preview's shape leaves the clock
      // out by itself.
      share: { focus: [1, 0.5], zoom: 1 },
      // On its side the window shows 1,164 of the picture's 1,600 across. Held at the picture's right side as the
      // upright card holds it, its left edge would cut through the letters of the street's shop sign. About the
      // picture's middle, with no crop, no word is cut through: the sign's letters are inside, and the buttons at
      // the right edge and the clock at the left edge are both left out whole.
      beside: { focus: [0.5, 0.5], zoom: 1 },
      // With no wall the window begins at 136.6 of the picture's 1,600 across, where the clock's last digit ends,
      // and on an iPad the way on showed a speck of that digit at its left edge. Cropped in by half a hundredth
      // more it begins at 143.8, with six clear pixels of the street between the digit and the window.
      flat: { zoom: 1.015 },
    },
    page: `${ALL_WORK}/proactive-ui-for-ai-glasses`,
    links: [
      { label: 'View it live', href: 'https://proactive-ui-for-ai-glasses.vercel.app' },
      { label: 'Code', href: `${GITHUB}/Proactive-UI-for-AI-Glasses` },
    ],
  },
  {
    slug: 'ask-the-claude-docs',
    name: 'Ask the Claude Docs',
    kind: 'Documentation chatbot',
    year: '2026',
    line: 'A chatbot that answers questions about the Claude Code docs. Every answer cites the passages it came from, and when the docs don’t cover a question it says so instead of guessing. Its test results are public and rerun on every change.',
    tags: ['RAG Pipeline', 'pgvector', 'Cited Answers'],
    picture: {
      src: '/media/work/claude-docs.webp',
      alt: 'The Ask the Claude Docs type specimen: an answer set in a serif with a cited passage, and a question set in a sans',
      // The window's right edge falls in the space after "a design language", and the words after it on that
      // line, "in three voices", are left out whole. At 0.43 it cut the last letter of "language".
      focus: [0.44, 0.4],
      // Wider than a link preview by a quarter: cut to it, the words at its right edge are cut through. Its page's
      // own picture is the same specimen with all three voices, and fills the frame from its top.
      share: { src: '/media/work/claude-docs-full.webp', focus: [0.5, 0] },
      // On its side the window shows 1,014 of the picture's 1,600 across, and its longest line is 1,132. Here every
      // line begins with its first letter and the window's right edge falls in the space after "with": the last
      // word of that line, "receipts.", is left out whole, and so are the words at the right of the top line.
      // That is so on a card at its full width of 640, which a window from 740 wide has. A narrower card's window
      // is less wide again, and this one place does not keep every word whole there: in a window 667 wide it
      // shows 145 to 965, and cuts through the lines' first words and through "with".
      beside: { focus: [0.347, 0.4] },
      // With no wall the window ends at 1,348, on the first pixel of "in", and showed a speck of it at its right
      // edge. "language" ends at 1,337 and "in" begins at 1,348: here the window shows 54.4 to 1,342.4, and its
      // edge falls in the middle of the space between them. The lit card cannot take this place: its wall hides
      // as much as the last 12 pixels, and on a phone it would cut "language".
      flat: { focus: [0.4365, 0.4] },
    },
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
    year: '2026',
    line: 'Give it a website’s address and get that site’s design system back as data: its tokens, its motion, and every component in every state. It reads the running page in a real browser and gives each component a live preview.',
    tags: ['Live Component Capture', 'MCP Server', 'Stripe Billing'],
    picture: {
      src: '/media/work/dse.webp',
      alt: 'A Design System Extractor run: the counts of colors, type styles and components it found, and the palette it extracted',
      focus: [0.67, 0.3],
      zoom: 1.75,
      // The card's view at 1200 across would be enlarged past the picture's own pixels: the whole page's top.
      share: { focus: [0.5, 0.3], zoom: 1 },
    },
    page: `${ALL_WORK}/design-system-extractor`,
    links: [{ label: 'Code', href: `${GITHUB}/design-system-extractor` }],
  },
  {
    slug: 'generative-ui-github',
    name: 'Generative UI for GitHub',
    kind: 'Generative UI app',
    year: '2026',
    line: 'Paste a public GitHub repository and ask a question about it. An AI model picks the components that answer it and my code draws them, so the screen is built for your question. Every number the model writes is checked against the data.',
    tags: ['Generative UI', 'Live Rewrites', 'Public Evals'],
    picture: {
      src: '/media/work/genui.webp',
      alt: 'A composed answer about a GitHub repo: a sentence that sums it up, then open pull requests, pull requests awaiting review and failing checks',
      focus: [0.36, 0.6],
      zoom: 1.3,
      // The card's view leaves out the sentence that says what it is: the top of the page, which has it.
      share: { focus: [0.5, 0], zoom: 1 },
    },
    page: `${ALL_WORK}/generative-ui-github`,
    links: [
      { label: 'View it live', href: 'https://generative-ui-github.vercel.app' },
      { label: 'Evals', href: 'https://generative-ui-github.vercel.app/evals' },
      { label: 'Code', href: `${GITHUB}/generative-ui-github` },
    ],
  },
];

// The rest of what he has built in code: software, films drawn in code and 3D pieces. Which categories each stands
// in is set at the foot of this file (BAR). The words are the live site's and the pictures are its screenshots. The
// years are a guess until he says: the live site gives none.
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
  // From the project's own portfolio entry (Crypto DEX App - Portfolio Entry.md, as it came to this site from the
  // project's own build on Dec 14), each figure with its source there. A draft of his to rewrite. The entry's words
  // are kept. It has no link out: the app has no public address yet, by the entry's own word, and whether it gets
  // one is his to say. It has no Code link: its repository is private. Its link opens the page that shows how the
  // app and its film were made.
  {
    slug: 'crypto-dex-app',
    name: 'Crypto DEX App',
    kind: '3D swap app',
    year: '2026',
    line: 'A coin swap app built as a living 3D city of data. Seven test coins trade in any direction through smart contracts that are live and tested on a public blockchain, and every swap is sealed in a block anyone can look up.',
    tags: ['Real-time 3D', 'Solidity', 'Interface'],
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
    picture: { src: '/media/work/the-carcass-card.webp', alt: 'A giant skeleton lying across a continent, seen from orbit in daylight: a skull with two dark sockets, pale ribs and long limbs like mountain ranges, a red patch in white just past its ribs, and ocean, cloud and the spiral of a storm around it.', focus: [0.5, 0.5], loop: '/media/work/the-carcass-loop.mp4' },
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
    picture: { src: '/media/work/cyberpunk-car-showcase-card.webp', alt: 'A dark supercar with white running lights stands in heavy rain on a wet rooftop deck, under neon signs and a pink and violet billboard.', focus: [0.5, 0.5], loop: '/media/work/cyberpunk-car-showcase-loop.mp4' },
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
    year: '2026',
    line: 'The website for my development studio, with service pages, case studies and a blog. I designed and built every component from scratch, with no component library, and a check on every change fails if accessibility scores under 90.',
    tags: ['Design System', 'GSAP', 'Security Headers'],
    // share: its middle, a little closer. Its mark and name sit in the middle of a picture taller than a link
    // preview, with a small mark in two of its corners: cut from the top, the name sat low and one mark was gone.
    picture: { src: '/media/work/softworks.webp', alt: 'The home page of the Modern Softworks studio site', focus: [0.5, 0.3], share: { focus: [0.5, 0.5], zoom: 1.06 } },
    page: `${ALL_WORK}/modern-softworks`,
    links: [{ label: 'View it live', href: 'https://www.modernsoftworks.com' }],
  },
  {
    slug: 'hero-animation-builder',
    name: 'Hero Animation Builder',
    kind: 'Design tool',
    year: '2026',
    line: 'Design an animated arc of light for the top of a website. Sliders and color pickers change it while you move them, and a sample product site shows your design in place. Every design saves as a link you can share.',
    tags: ['Live Controls', 'Shareable State', 'APCA Contrast'],
    picture: { src: '/media/work/hero-builder.webp', alt: 'The builder: a layered arc hero beside its panel of controls', focus: [0.5, 0.4] },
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
    year: '2025',
    line: 'Fifteen small interface animations that front end developers can copy into their own work. Each one runs on the page with its code one click away. There is no animation library behind them, only CSS and the browser.',
    tags: ['Zero Animation Libs', 'React Aria', 'Reduced Motion'],
    // The live site's own first screen, taken on Dec 4 (projects.ts says how). The card keeps its three demos and
    // the words over them. On its side, and in a link's preview, it keeps the heading over them as well.
    picture: { src: '/media/work/micro-interactions-library.webp', alt: 'Three demos on the Micro-Interactions Library’s own site, under the words See Them in Action: a button that reads Success, a progress bar at 100% and a card with its content loaded', focus: [0.5, 0.7], zoom: 1.5, beside: { focus: [0.5, 1], zoom: 1.12 }, share: { focus: [0.5, 1], zoom: 1.05 } },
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
  // Halation v2, a project of its own beside the first (his word, Nov 26). From its repository's README and kit.
  // Play it opens the game's own site: the address he gave on Nov 26 asks a visitor to sign in (`BRIEF.md`, Open 33).
  {
    slug: 'halation-v2',
    name: 'Halation v2',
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
    slug: 'fantasy-rpg-weapon-pack-2',
    name: 'Fantasy RPG Weapon Pack 2',
    kind: 'Game asset pack',
    year: '2026',
    line: 'Eighteen fantasy weapons in three sets of six: Sweetheart, Bardic and Trickster. Each began as a single picture of its front and was built in Blender into a game-ready model. A short film, cut to music, shows them off.',
    tags: ['3D Weapons', 'Game Assets', 'Fantasy'],
    // The loop's first frame is the picture.
    picture: { src: '/media/work/fantasy-rpg-weapon-pack-2-card.webp', alt: 'The three main weapons side by side above a mirroring floor: the Archangel scythe in pink light, the Eclipse staff in green light and the Harvest moon sabre in violet light.', focus: [0.5, 0.5], loop: '/media/work/fantasy-rpg-weapon-pack-2-loop.mp4' },
    page: `${ALL_WORK}/fantasy-rpg-weapon-pack-2`,
    links: [howMade('fantasy-rpg-weapon-pack-2')],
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
// sitemap and away from search engines (standsIn in projects.ts).
export const stood: WorkItem[] = [...art(1).map((item) => ({ ...item, kind: '3D print' })), ...photography(1)];

// The bar, in his order, and what each category holds, in his order (his list of Dec 7: "The new categories, in
// order", and "Where every project sits today"). The names are his, spelled as he wrote them, and may still
// change: "Cinematics" stands in until he picks its name. So the site knows a category by its id and never by its
// name: what a visitor chose is kept by it (src/components/chosen.ts), and no rule of the layout reads a name's
// letters or its length (his words: "Don't design around exact word lengths").
// Three kinds (his words, Dec 7):
//   pick: Featured, "a handful of projects I hand pick". It is the one a visitor lands on, and there is no "All".
//     The four here are his stand ins until he has picked.
//   home: "Every project has one home category out of Software, Cinematics, Games, 3D Assets and Physical Products."
//   across: "AI and Virtual & Augmented Reality pull from every category. One press shows every project of that
//     kind, wherever its home is." So a project shows under its home and under each of these it belongs to.
// There are no sub categories (his words: "No sub categories anymore").
// A category that holds nothing is not on the bar, on the home page or on the page of all his work, and comes onto
// it with its first project (his words: "an empty category stays off the bar until its first project lands").
// Physical Products and Virtual & Augmented Reality hold nothing yet. Nothing is filled out with stand ins.
// Fantasy RPG Weapon Pack 2 came on Dec 7, after his list was written, and is not in it. It stands after Pack 1
// under 3D Assets, where it stood before: its home is his to say.
// Cultist Leader came on Dec 9 and stands after the two packs under 3D Assets, by his word of that day ("a
// standalone project within the 3-D category section"). Where it stands among the three is his to say.
// A category's first four are the ones the home page shows. The first on the bar must hold four: the stream plans
// its route through Work round the cards a visitor lands on (src/stream/stream.ts).
const BAR: { id: string; name: string; kind: WorkCategory['kind']; slugs: string[] }[] = [
  { id: 'featured', name: 'Featured', kind: 'pick', slugs: ['kestrel', 'proactive-ui-for-ai-glasses', 'solar-system-fly-through', 'halation-v2'] },
  {
    id: 'software',
    name: 'Software',
    kind: 'home',
    slugs: ['kestrel', 'modern-softworks', 'hero-animation-builder', 'desktop-pc-builder', 'micro-interactions-library', 'snow-globe-seasons', 'meridian', 'crypto-dex-app', 'proactive-ui-for-ai-glasses', 'ask-the-claude-docs', 'design-system-extractor', 'generative-ui-github'],
  },
  { id: 'films', name: 'Cinematics', kind: 'home', slugs: ['the-carcass', 'galactic-war', 'solar-system-fly-through', 'cyberpunk-car-showcase', 'sunflower'] },
  { id: 'games', name: 'Games', kind: 'home', slugs: ['halation-v2', 'halation'] },
  { id: 'assets', name: '3D Assets', kind: 'home', slugs: ['fantasy-weapon-pack-1', 'fantasy-rpg-weapon-pack-2', 'cultist-leader'] },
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
for (const { id, slugs } of BAR) {
  const twice = slugs.filter((slug, at) => slugs.indexOf(slug) !== at);
  if (twice.length) throw new Error(`work.ts: named twice under ${id}: ${twice.join(', ')}`);
}
// Where a project lives: the one home category that names it.
const homes = (slug: string) => BAR.filter((c) => c.kind === 'home' && c.slugs.includes(slug));
const astray = real.filter((item) => homes(item.slug).length !== 1);
if (astray.length) throw new Error(`work.ts: each project has one home category: ${astray.map((i) => `${i.slug} has ${homes(i.slug).length}`).join(', ')}`);

// Everything, for the page of all his work: each category that holds a project, with all it holds, in his order.
// Its count is how many it holds. Featured has none (WorkCategory, above).
export const catalog: WorkCategory[] = BAR.filter((c) => c.slugs.length).map(({ id, name, kind, slugs }) => ({ id, name, kind, items: slugs.map(named), ...(kind === 'pick' ? {} : { count: slugs.length }) }));

// The four places of the home page, and what a category shows there: its first four. A category that holds fewer
// leaves its last places empty (Games holds two).
// No place there holds the same project under two categories where that can be helped, so a press changes every
// card. A project now shows under several by his own rule: Featured picks from every home, and AI is found in
// every home. So a category's four are set in the order nearest to his in which no place holds what an earlier
// category of the bar holds there: every order of the four is tried, the one with the fewest such places wins, then
// the one that moves its projects the least, then the one that keeps his first ones first. Featured is first and
// stands as he picked it. On the page of all his work every category is in his order (catalog, above).
export const PLACES = 4;
const orders = (n: number): number[][] => (n < 2 ? [[...Array(n).keys()]] : orders(n - 1).flatMap((rest) => [...Array(n).keys()].map((at) => [...rest.slice(0, at), n - 1, ...rest.slice(at)])));
const first = (a: number[], b: number[]): number => { const at = a.findIndex((n, i) => n !== b[i]); return at < 0 ? 0 : a[at] - b[at]; };
// Each list's first four as the home page is to place them, the lists in the bar's order.
export function placed(lists: readonly (readonly string[])[]): string[][] {
  const set: string[][] = [];
  for (const slugs of lists) {
    const four = slugs.slice(0, PLACES);
    const cost = (order: number[]): number[] => [order.filter((from, place) => set.some((earlier) => earlier[place] === four[from])).length, order.reduce((sum, from, place) => sum + Math.abs(from - place), 0), ...order];
    const [best] = orders(four.length).map((order) => ({ order, cost: cost(order) })).sort((a, b) => first(a.cost, b.cost));
    set.push(best.order.map((from) => four[from]));
  }
  return set;
}

// The home page: the same categories, each with the four it shows there. The first must fill all four: they are
// the places the stream is planned round.
const fours = placed(catalog.map((c) => c.items.map((i) => i.slug)));
export const categories: WorkCategory[] = catalog.map((category, at) => ({ ...category, items: fours[at].map(named) }));
if (categories[0].items.length < PLACES) throw new Error(`work.ts: ${categories[0].name} is first on the bar and must hold four projects`);

// Every How it’s made page on this site, by its address, each once.
export const madePages = (): string[] => [...new Set(catalog.flatMap((c) => c.items).flatMap((i) => i.links).filter((l) => l.label === 'How it’s made').map((l) => l.href))];
