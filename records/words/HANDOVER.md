# The words: a handover for Claude Code

Written on Dec 3, 2026 by Fable in the web chat, on Brandon's word of that morning. It is for Claude Code on his Mac, and for him.

This file holds no ruling. `BRIEF.md` is the only source of the rules and `RULES.md` is its short form. Where this file and they differ, they stand. Parts 6 and 7 are Fable's recommendations: his to take, change or drop.

Claude Code: read this file whole, then do part 2 in order.

## 1. What he asked for

His words in the web chat on Dec 3. He dictates, so "3JS" is three.js.

- "I wanna start planning the textual content that needs to be on the site. This includes the about me sections and the actual information on the project pages and the project cards."
- "Can you give me a link that I can share with my Claude code so he can review and we can work on that together over there"
- "the biggest issue I have is the names that we're putting there or just generic like I think sunflower just says sunflower, where there's a lot more context that we could've put there to capture users interest to make them wanna click on it like sunflower time lapse 3JS or someth."
- "A lot of the films that are really spectacle or spectacular because they're actually just 3JS rendered in code and that's not really being conveyed to them upfront, that's what makes them special."
- Of Design System Extractor: "yes, it is a tool, but it's very much an AI project. It's using AI models to actually extract the design system and fix accessibility issues. That's a huge thing that needs to be upfront as well"
- "tell Claude to go like review the repo and all the projects and just get up-to-date on everything he knows me really well over there, but he doesn't know all these cool projects"

In exact terms: the words of the site are planned now, by him with you. The words are About's, each project's card and each project's page. A card's name and the words round it are to say what the thing is and what is special in it, so that a visitor wants to open it. The copy stays his (part 5).

## 2. Your part, in order

1. Pull `main`. Read `CLAUDE.md`, then `RULES.md` whole, and open the pictures it names (0.7, 0.10).
2. In `BRIEF.md` read "Words" and "Work" under Settled, and under Open the items 1 (the headline), 6 (what the skills rows say), 11 (which projects show), 30 (what Skills and About say) and 33 (the page of all his work, which also holds the project pages and the links).
3. Read the words as they stand. Part 3 says which file holds what.
4. Open the site as a visitor would: the home page, `/work` and every project's page, at a desktop's width and at a phone's. The address is in `README.md`.
5. Read his old site, brandonchurchportfolio.com. Its content is the base of the words (5.61). Read his résumé, `public/downloads/BrandonChurch-Resume.pdf`. The site never repeats it (0.2).
6. Get to know every project (part 4): its repository, its entry file, and the thing itself. Play the game, use the app, watch the film through with the sound on.
7. Make the copy deck's skeleton (part 9): every string as it stands today, with its count.
8. Work through the deck with him, in the order part 9 gives. Ask him what only he knows (part 8) when you reach it, one question at a time.

How he likes to be worked with, from the rules:

- He often dictates, so a word can come through wrong. Restate what he said in exact terms before you write it down (1.3). A question from him is not a ruling (1.4).
- Give him lists, not paragraphs. End every message with one clear recommendation (1.5). No timelines (1.10).
- Do not make him critique every small detail. Give him an agreed list of what is being written and what is not (1.13).
- Draft in his voice only when he asks (2.11). When he asks, two or three short options serve him better than one.

## 3. Where every word lives

Nearly all of it is in six files. The rest: the labels for screen readers, which are written in the components (search for `aria-label`), and the home page's title in a search result, which `src/config/share.ts` makes from his name and the line above it. Take them into the skeleton too.

| File | What it holds | Where it stands today |
| --- | --- | --- |
| `src/content/hero.ts` | The line above his name, his name, his first paragraph, the two buttons, the loader's word | The paragraph is his own. The line above his name is settled (5.2). The headline is Open 1 and waits on him. |
| `src/skills-about/content.ts` | Skills: three skill sets, two groups of skills in each. About: two tabs, Professional and Personal | Skills are the résumé's lists, cut down, and which skills stay is his to say (5.27). About is the old site's four paragraphs dealt out between the tabs as a placeholder. It still says "Twelve years" and "40+ clients", which 5.61 corrects. |
| `src/content/work.ts` | Every card: `name`, `kind`, `year`, `line`, `tags`, the picture's alt text, the links. Also the category bar and the sub categories | 16 real cards. Every other card is a stand in, marked `standIn`. |
| `src/content/projects.ts` | Every project's page: the line under the name (`sub`), each picture's alt text and caption (`shots`), the figures (`proved`), "Why I built this" (`why`), "What this is" (`what`), "How it works" (`how`), "Built with" (`built`) | 16 real pages, and 2 stand ins for the gallery page. Eight are drafts made from the projects' own files. The other eight stand under a comment that says they are his old site's pages in its own words, and it counts seven (part 4). |
| `src/content/site-pages.ts` | The title and opening line of the page of all his work, the top bar's links, the headings of a project's page, the 404 and error pages | The headings "Why I built this" and "What this is" are ruled (5.46) and the bar's links are settled (5.54). The rest is his to write. |
| `src/content/contact.ts` | Contact's title, its buttons, the form's labels and errors, the line that says where he is, the foot | What Contact holds is settled (5.38), down to the email button's words, "Copy my email". The rest of the wording is his to write. |

`src/content/site.ts` holds only the words drawn on the 3D pieces. It is not part of this.

Two things the files do not show at a glance:

- A project's `name` is its title in a search result and on a shared link, and its `sub` is the description there (`src/app/work/[slug]/page.tsx`). The page of all his work uses its own title and opening line the same way, and the home page uses his first paragraph (`src/app/layout.tsx`). So each of them has to stand alone.
- A card draws `kind` and `year` side by side in one small strip, then `name`, `line`, one row of `tags` and the links (`src/components/WorkCard.tsx`).

What the strings measure today, MEASURED in the files by a script, on `main` at 9841b75. Nothing was drawn again for this file.

| String | Today |
| --- | --- |
| A card's `name` | 7 to 27 characters. The longest is "Proactive UI for AI Glasses". |
| A card's `kind` | 8 to 25 characters. The longest is "Procedural Watch Movement". |
| A card's `line` | 169 to 235 characters, two or three sentences |
| A card's `tags` | Three, and four on one card |
| A page's `sub` | 45 to 103 characters |
| "Why I built this" | One or two paragraphs on seven pages. Nine pages have none. |
| "What this is" | Two to four paragraphs |
| About | Professional: two paragraphs, 368 and 230 characters. Personal: two paragraphs, 192 and 267. |

The nine pages with no "Why I built this": Halation v2, Proactive UI for AI Glasses, Ask the Claude Docs, Design System Extractor, Generative UI for GitHub, Modern Softworks, Hero Animation Builder, Meridian, Micro-Interactions Library.

The site has been proved screen by screen with the strings at these lengths. A longer one is UNKNOWN until the web chat measures it. The tightest places are a card and the category bar on a narrow phone (STATED). The words are written to fit the card, not the card to the words (5.21).

## 4. The projects

Sixteen are on the site. `src/content/work.ts` has each one's links, and where its code is public, a Code link.

- Six cards carry a Code link, which is only for a repository that is public (5.52): Proactive UI for AI Glasses, Ask the Claude Docs, Design System Extractor, Generative UI for GitHub, Hero Animation Builder, Micro-Interactions Library.
- Eight pages were drafted from the project's own entry file or repository between Nov 23 and Nov 29: Fantasy Weapon Pack 1, Solar System Fly-Through, Cyberpunk Car Showcase, Kestrel, Sunflower, Halation v2, Halation, Desktop PC Builder. The comment above each page in `src/content/projects.ts` names what it was drafted from and says that each figure has its source there. Most likely these are the ones he means when he says you do not know them yet. That is Fable's guess: ask him.
- The other eight pages are Proactive UI for AI Glasses, Ask the Claude Docs, Design System Extractor, Generative UI for GitHub, Modern Softworks, Hero Animation Builder, Meridian and Micro-Interactions Library. The comment at the head of the list says "The other seven are the live site's pages (brandonchurchportfolio.com/projects/<slug>) in its own words", and names none of them. So check each against his old site before you lean on where its words came from.
- Their repositories are his. Look first in the workflow repository you share with the chat he keeps his projects in. Where you cannot find one, ask him. Do not guess.
- Projects that are not on the site yet are not listed in this file. Ask him which are coming, because a category should be named for what will fill it.

For each project, before you write a word about it, be able to answer from its own files:

1. What is it, in one plain sentence a stranger would understand?
2. What in it would an engineer not expect?
3. What is the one figure that proves it, and which file and line holds that figure?
4. If a model runs inside it, what exactly does the model do?
5. Why did he build it? Only he knows this. Ask.

## 5. What binds the words

From `RULES.md`, by number. These stand whatever this file recommends.

- The copy is his. He rewrites it himself, and Claude drafts in his voice only when he asks (2.11, 2.14).
- Who reads it: people he is interviewing with, mostly engineers, who have read his résumé. The site never repeats the résumé. It shows the work and says what a résumé cannot (0.2).
- The front door is software engineering and design (0.3). The line above his name is "Designer · AI Product Engineer", one string in three places (5.2).
- His old site's content is the base. The tone is serious, not a sales pitch. Fun is mentioned only on a project where fun was the point. No em dashes anywhere on the site. Ten years of experience, almost eleven: "twelve years" and "40+ clients" get corrected. He is someone who takes a product from zero to done. Python stays (5.61).
- No card and no page says or implies that an AI agent, a model or a tool built a project (5.48). What a project does with a model is another matter, and by his word of Dec 3 it is said up front. Fable's reading of the two together, his to overturn.
- A link says what it opens: Play it, View it live, Try it out, How it's made, and App, Site, Evals, Code (5.49). The link words are settled and are not part of this.
- One size of card. The words are written to fit it. One row of tags (5.21).
- A case study's two text parts are "Why I built this" and "What this is" (5.46).
- The line of light that runs down the site is the stream. Never any other name.

## 6. What Fable recommends for the words

One test for every card. Cover the picture. From the name, the small line beside the year and the first sentence alone, can an engineer say what the thing is, how it was made and why that is hard? If not, the card is not done.

A card has four places for words. Give each one job.

1. `name`: what it is called. Keep a real name where there is one, and make sure a stranger can tell what the thing is from the name and the small line together. Today "Sunflower", "Kestrel", "Meridian" and "Halation" say nothing alone.
2. `kind`, the small line beside the year: the medium and the method, in plain words. This is where "rendered in code" belongs for a film. "Procedural" is a word a reader passes over. "Nothing was filmed" is not.
3. `line`: the first sentence is the thing a reader would not expect. The second holds one figure that can be checked.
4. `tags`: the real tools, spelled as an engineer would search for them.

The films. Say the method first.

- Today the cards of the three films drawn in a browser (Solar System Fly-Through, Cyberpunk Car Showcase, Sunflower) say that nothing was filmed only in their second sentence, and "Procedural Short Film" or "Cinematic 3D Film" in the small line. Sunflower's and Cyberpunk Car Showcase's tags say WebGL and never name three.js, though their pages' "Built with" lists do.
- Say what is true of each and no more. Solar System Fly-Through's card says a program draws every frame in a web browser, one at a time. That is frame by frame, not live. Fantasy Weapon Pack 1's film is rendered in Blender with Cycles, so it is not a film rendered in the browser.
- An example of the pattern for his own example, his to rewrite. Today: "Sunflower", "Procedural Short Film", tags WebGL, Time Lapse, Music Sync. In the pattern: a fuller name, a small line such as "Time-lapse, drawn in code" (25 characters), and tags three.js, WebGL 2, GLSL shaders, all three from its page's "Built with" list.

A model inside a product goes up front, exactly as it is.

- Design System Extractor's card names no model today. Its small line is "MCP Server & CLI". Its README names one model step, "a short model pass picks up to 12 pages that cover the most components", and says everything exports as "files, a prompt, an MCP server and a CLI". His words of Dec 3 say more: that models extract the design system and fix accessibility issues. Find in its `docs/specs/` and its code what a model does there, and write that. The readers are engineers and the repository is public.
- The same for every project with a model in it: what the model decides, what the code decides, and how it is checked. Generative UI for GitHub's card already does this: "the model picks the components, the code renders them, and every number it writes is checked against the data".

Figures.

- One figure a card, and it must be checkable. The cards hold good ones today: 38 robots, 3,810 frames, 175 measured bass hits, 43 parts in six cases, 194 CSS tokens, 36 live controls, nineteen weapons.
- Check each again in the project's own files before it stays, and write the file and line beside it in the deck. A figure with no source does not go on the site.

Spelling. One way for each: three.js (the cards say Three.js, the pages say it both ways), WebGL 2 (WebGL2 stands on one card), TypeScript.

A project's page.

- "Why I built this": first person, one or two short paragraphs. What he wanted, what stood in the way, the call he made. Only he has these, and nine pages have none.
- "What this is": what a visitor sees and does, then what is hard in it.
- "How it works": each item is one decision and its reason. Not a list of features.
- `sub`: one sentence that stands alone, because it is what a search result shows.
- Alt text is copy too. It says what the picture shows, for someone who cannot see it. It is not the pitch.

About.

- It says what the résumé cannot: how he works, why design and engineering in one person, what he does when nobody has specified the thing.
- Professional: zero to done, with the two corrections of 5.61. Personal: short and true.
- Keep each tab near today's size. The words stand beside his portrait and the stream is routed round the box they stand in (3.17), so a much longer text is a change to the layout, not only to the text.

Voice. His, first person, plain. A number before an adjective. No word a sales page would use.

Small strings last: the headline (Open 1), Contact, the foot, the 404 page, the loader, the opening line of the page of all his work.

## 7. The categories

Today, from `src/content/work.ts`:

| Category | Sub categories | Real projects |
| --- | --- | --- |
| Software | AI, Tools, Sites | AI: Proactive UI for AI Glasses, Ask the Claude Docs, Generative UI for GitHub. Tools: Design System Extractor, Hero Animation Builder, Micro-Interactions Library. Sites: Modern Softworks, Desktop PC Builder, Sunflower, Solar System Fly-Through, Cyberpunk Car Showcase, Kestrel, Meridian. |
| Games | Web, Unreal, Unity | Web: Halation v2, Halation |
| 3D art | 3D print, Game asset | Game asset: Fantasy Weapon Pack 1 |
| Photography | None. A card is a shoot. | Stand ins only |

What is weak in it: three films and a watch movement stand under Sites. Nothing on the bar says AI, though the line above his name does. No category says how the films are made.

His words of Dec 2, late in the evening, on it. Each is a thought or a question, not a ruling (1.4):

- "What are fish should rename the all work page? What do you think ?" He dictates. Read as: should the page of all his work be renamed.
- "I’m thinking about switching some of the names around to better organize the type of works that I do. For example, I’m thinking about cutting photography and putting virtual reality"
- "maybe at the bottom towards the footer of the page we could say something like, hey I also do photography and then share a couple small images and if people click on that component it takes them to a photography page. That way it’s there as like a hidden bonus."
- "I also have all my work on Instagram so we could just have a link there if they want to check it out"
- "gonna lean on you here for the naming conventions. I’m open to renaming anything. Nothing is set in stone"

His words of Dec 3 on it:

- "I wonder if we should have its own category for like that type of content." That is the films rendered in code. A question, not a ruling.
- "I think we should overlap things in the categories" and, of Design System Extractor, "I think that should live in multiple categories and this applies for a lot of the projects". His direction, and not built: until he says the line, a project lives in one category only (5.16).

Fable's proposal. Not built. His to say.

| Category | Projects | Sub categories |
| --- | --- | --- |
| AI | Proactive UI for AI Glasses, Ask the Claude Docs, Generative UI for GitHub, Design System Extractor | None yet |
| Software | Design System Extractor, Hero Animation Builder, Micro-Interactions Library, Modern Softworks, Kestrel, Desktop PC Builder | Tools, Sites, Apps |
| Films in Code | Solar System Fly-Through, Cyberpunk Car Showcase, Sunflower | None |
| 3D | Desktop PC Builder, Meridian, Kestrel, Fantasy Weapon Pack 1 | Interactive, Game asset, 3D print |
| Games | Halation v2, Halation | Web, Unreal, Unity |
| VR | Stand ins until his first VR project is in | None yet |

- A project may stand in more than one category. Where every project is shown at once it is drawn once.
- Photography leaves the bar, as he thought aloud on Dec 2. A small strip near the foot of the page of all his work shows a few photographs, opens a photography page of its own and links his Instagram.
- VR takes its place on the bar as he thought aloud on Dec 2. While the site is built it would stand with stand ins, as every category does, and be hidden before launch if he has nothing to show, as 5.18 has it for 3D art.
- Other projects carry films too. Halation's card says its films are "rendered frame by frame", and Halation v2's that it is "filmed by its own renderer, frame by frame". Whether such a project also stands under Films in Code is his to say.
- The page of all his work is called Work: its title and the link in the top bar.

It goes against the rules as written, and 1.12 asks that they be named: 5.16 (the bar is Software, Games, 3D art, Photography, Software first, and a project lives in one category only), 5.18 (no separate page for photography), 0.3 (photography shows up inside Work), 5.54 (the top bar's link reads All work), and with them what 5.42 and 5.43 say of Photography's cards and page. The rules stand until he changes them.

Nothing of it is built until it has been drawn and he has said yes. The category bar is a stop on the stream's route (5.23), and five or six names on it are UNKNOWN on a narrow phone until measured.

For the words this means: write a card so that it holds up in any category. A film's card says how it was made even if a category says it too.

## 8. What only he can answer

1. Names. Which name does each card carry? Two projects go by two: the card says Sunflower and its link's address says life-of-a-sunflower, and the card says Kestrel and its links' addresses say warehouse-robot-manager.
2. Why he built each of the nine projects whose page has no "Why I built this".
3. About: what goes under Professional and what under Personal. The true figure in place of "40+ clients", or the line goes.
4. Skills: which skills stay in each of the six groups.
5. Design System Extractor: what the models do in it, in his words, to set beside what its code shows.
6. The categories of part 7, and which four cards open each one on the home page.
7. Photography: whether it leaves the bar, and his Instagram's address.
8. The headline (Open 1).

## 9. How the words come back

Recommended, so that his words reach the site without a second round:

1. Work on a branch named `words/copy-deck`. A branch whose name does not begin with `look/` is not deployed (1.20).
2. Keep one file, `records/words/COPY-DECK.md`. Begin it as a skeleton made from the six files: every string as it stands today, with its count.
3. One section for each project. In it every field: today's text and count, the new text and count, and for every figure the file and line it comes from.
4. Mark each string HIS (he wrote it or approved it), DRAFT (written for him to rewrite) or OPEN (waits on an answer of his). Mark a string longer than today's longest OVER, so it is measured first.
5. The order: the names and small lines of all sixteen cards first, since those are what he named as the biggest issue. Then the four cards that open the home page, the films, the other cards and pages, About and Skills, and the small strings.
6. Leave `src/content` as it is. The web chat fits the approved words in, measures them on every screen and brings them to `main` by pull request. The card's size is fixed, and the boxes the words stand in are ground the stream keeps off, so a longer text can change the stream's picture and has to be proved.
7. When a section is HIS throughout, commit and push the branch, and add an entry to `LOG.md` on that branch saying which sections are ready.

If he would rather have you put words straight into `src/content`, that is his call: his own changes go to `main` as they always have (7.8). Then run `npm test` first, and say in `LOG.md` what changed, so that the web chat's branches take it in.
