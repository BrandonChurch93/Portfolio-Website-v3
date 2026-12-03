# Number 395, the audit: what points to Perplexity

Number 395 is the audit asked for on Dec 2 through the chat he keeps his projects in: every place in his projects that points to Perplexity, so that the review pages can stand on his own Vercel. This file is the one table of it, with my recommendation under the table. It was read only. Nothing was moved, changed or stripped, and nothing moves until that chat answers.

Every row is MEASURED unless it says STATED or UNKNOWN, and each row says who read it. The site is main: 38c751c for the helper's reads and 769d5d1 for mine, and no file under public/ differs between the two. The portfolio's live address is written `<live>`. Times are Mountain Time, Dec 2.

## The table

| row | where | what stands there | read by | what I recommend |
|---|---|---|---|---|
| 1 | The site, the How it's made buttons | 9 addresses at www.perplexity.ai/computer/a, in 18 places on 11 pages: 9 card buttons and 9 project page buttons, each opening a new tab. The same in the built copy and on `<live>`. | the helper | Point each at his own Vercel once the pages stand there. They work as they are until then. |
| 2 | The site, data no element shows | The same addresses in 17 more places: each project page carries its neighbours' links in the data the framework writes into the page. | the helper | Goes with row 1. |
| 3 | The site at `<live>`, the pages under /lab | 6 more places, on /lab/whole and /lab/work. On his domain /lab is sent to the home page: STATED from next.config.ts line 32. | the helper | Goes with row 1. |
| 4 | The source of rows 1 to 3 | src/content/work.ts, lines 213, 228, 244, 257, 271, 313, 368, 383 and 408. | me, at 769d5d1 | Nine lines, one small piece. |
| 5 | The site, anything else | 0 addresses to any other host of Perplexity's. 0 pictures, films, scripts, styles or typefaces from outside the site on its 20 pages. | the helper | Nothing to do. |
| 6 | His apps on Vercel | 13 entry pages on 10 hosts, 142 files one level deep: 0 places that name Perplexity. One made with line stands deeper in Meridian's app: row 12. | the helper | Nothing to do. |
| 7 | The GitHub pages the site links | 7 pages, his profile and six repositories: 0 places. The files inside the repositories were not read. | the helper | Nothing to do. |
| 8 | A review page as a signed-out visitor gets it, round the page | 11 of 11 open without signing in, and each opens as Perplexity's own page. Over it a bar: a button Made with Perplexity Computer and a link Build your own to www.perplexity.ai. The page sits in a frame from Perplexity's app host and first shows Perplexity's loading page, with the words Perplexity Computer and Opening preview. The share lines are Perplexity's: the title Perplexity and Perplexity's picture. A counting frame of Perplexity's stood in 9 of the 11 readings. | me, signed in to nothing | This is the reason to move them. Nothing inside a page can take the bar off. |
| 9 | A review page as a signed-out visitor gets it, inside the page | Links to Perplexity: 0, at 11 of 11. Of 406 pictures and films, 401 come from the page's own host at Perplexity, 4 from `<live>` (all Meridian's) and 1 is made in the page. Links out go to his own apps on Vercel at five pages and to openfontlicense.org at one. | me, signed in to nothing | The pages themselves are clean and can move as they are. |
| 10 | The review pages as Perplexity keeps them | 4 of 11 could be downloaded: Meridian, Sunflower, Desktop PC Builder and Halation. 7 were refused: 4 have no file to download and 3 are over 100 MiB. In the four: 0 links to Perplexity, and 36 places that name it, all inside one script block the host adds to a page (15,755 bytes, the same in 4 of 4). | the helper | Leave that block behind when a page moves. |
| 11 | This repository on GitHub | 44 of 44 pull requests close with a link to the chat at Perplexity that wrote them. 425 of 515 commits on main carry the line Co-authored-by: Perplexity. LOG.md holds review addresses 7 times and BRIEF.md 8 times. | me, at 769d5d1 | The two lines are a rule of the platform this work is written on, and are not mine to drop. LOG.md and BRIEF.md are records and stay as written. |
| 12 | Words that name Perplexity as the maker, with no link | Solar System Fly-Through's review page says: Solar System Fly-Through. Made by Brandon Church with Perplexity Computer. Meridian's app has the line Built with Perplexity Computer in src/ui/copy.js, line 156; whether a visitor is shown it is UNKNOWN. On Meridian's review page 2 storyboard pictures show Built with Perplexity Computer and 13 small stills a faint line, by eye. | me for the first; the helper for the other two | Not links. They stay unless he says otherwise. |
| 13 | Names that hold the word | Halation's Play it on the site goes to an app whose address has the word in it, misspelt: space-shooter-game-perpelxity (work.ts line 382). A second app, sun-flower-perplexity, is not linked from the site. 4 public repository names and 3 private ones hold the word. | the helper; line 382 by me | A rename is a setting of his own accounts and his to decide. The Halation address is the one a visitor sees. |
| 14 | Content credentials: a block inside a picture or film file, not a link | The site's public folder at 769d5d1, 193 files (124 WebP, 18 films, 17 JPEG, 16 PNG and 18 others): 0 carry a block. The 3 pictures under src/app: 0. This records branch at 6f6cd9f, 223 files: 0. Elsewhere in the repository 2 pictures under reference/concept carry one, of 23,578 bytes with OpenAI's names and of 9,087 bytes with Google's; the site serves neither and neither names Perplexity. One film of the public folder holds the four letters c2pa once inside its picture data; by the file's structure that is no block. The review pages' own pictures and films, in the 3 pages whose files could be downloaded: 162 files, 156 pictures and 6 films, and 0 carry a block. Sunflower's 36 and those of the 7 pages that could not be downloaded: UNKNOWN. | me; the review pages by the helper, with three readers | Nothing to strip. Leave the two. A picture for the site comes from the repository and not from a chat. |
| 15 | UNKNOWN | What the 7 refused pages hold as kept. What a chat app shows for a pasted review link. Whether the reads made for this audit count as views at Perplexity: the helper's 11 gets and 4 downloads, and my 18 opens. The histories of his other repositories. | nobody | None. |

## The eleven review pages

All eleven are review pages: one page each, with its film. None is a playable build or a live app; those are his apps on Vercel, row 6.

| page | on the site | size as Perplexity keeps it | of that, films | already the site's own bytes |
|---|---|---|---|---|
| Meridian | card and page button | 93 files, 99,490,094 bytes | 2 films, 96,660,459 bytes | 3 files, 96,827,289 bytes |
| Desktop PC Builder | card and page button | 55 files, 32,358,487 bytes | 2 films, 30,574,810 bytes | 4 files, 30,763,678 bytes |
| Halation | card and page button | 37 files, 82,746,161 bytes | 2 films, 78,428,506 bytes | none |
| Sunflower | card and page button | the page alone came, 77,997 bytes; it names 41 files of its own | 4 films; two give their size on the page, 148,130,261 bytes together (STATED by the page) | none: the site's film of it is another file |
| Cyberpunk Car Showcase | card and page button | refused: over 100 MiB | UNKNOWN | UNKNOWN |
| Kestrel | card and page button | refused: over 100 MiB | UNKNOWN | UNKNOWN |
| Halation v2 | card and page button | refused: over 100 MiB | UNKNOWN | UNKNOWN |
| Solar System Fly-Through | card and page button | refused: no file to download | UNKNOWN | UNKNOWN |
| Fantasy Weapon Pack 1 | card and page button | refused: no file to download | UNKNOWN | UNKNOWN |
| The first of the two not on the site yet | on no page | refused: no file to download | UNKNOWN | UNKNOWN |
| The second of the two not on the site yet | on no page | refused: no file to download | UNKNOWN | UNKNOWN |

- Read by the helper, from the files as kept. The seven that give a number or a floor come to over 0.67 GB together; four are UNKNOWN.
- Where each page's source is: with its own project's chat, STATED; the tools that read his things at Perplexity do not say. The helper found one source in a repository of his, for one of the two pages not on the site yet.
- The 7 files that are already the site's own bytes are 127,590,967 bytes together. The site's public folder is 715,614,107 bytes, and 663,846,467 of them are its 18 films.

## My recommendation

STATED: nothing here was tried, and nothing moves until the chat he keeps his projects in answers.

1. Move all eleven review pages onto his own Vercel, each as it is, without the host's script block. How it's made then stays on addresses of his: no bar, no loading page, and his own share card.
2. Put them in one project of their own on his Vercel, and not inside the portfolio. The portfolio is deployed many times a day while it is being built. Whether each deployment that is kept holds a file again, or a file is held once, Vercel's pages do not say: UNKNOWN. A project of their own is deployed only when a page changes, so there the question does not arise. And a review page belongs to its build's chat: in a project of their own it can change without a release of the portfolio.
3. Store each film once. A review page names the site's copy where the bytes are the same, as Meridian's page already does, and the rest live in that one project or in Vercel Blob, outside any deployment.
4. Then change the nine lines of row 4 in one small piece. The two review pages that stand on no page of the site yet get his own address from the start.
5. Before anything moves, each page's files and sizes are measured from its own chat's folder, since 7 of the 11 cannot be downloaded from Perplexity.
6. Content credentials: nothing to strip.

What each way costs is in my note to the chat he keeps his projects in, and not in this file.

## How it was read

- The helper: plain fetch of the built copy, of `<live>`, of his apps and of GitHub's pages, and the review pages' own files as Perplexity keeps them. Its note is 1,026 lines and is kept on my machine.
- Me, rows 8 and 9: Chrome on a test machine, signed in to nothing, 5:13 PM to 5:21 PM, nothing pressed. The session's own answer named no user at 11 of 11 pages.
- Me, row 14: a reader of my own, first tried on eight files made for it, four with a block and four without. It found 4 of 4 and falsely found 0 of 4.
- Me, rows 4 and 11: git, read only, at 5:24 PM.

## The picture beside this file

`audit-395-the-bar-over-a-review-page.jpg` is my own cut of one screen, 1568 by 709: Desktop PC Builder's review page as a signed-out visitor is given it, with Perplexity's bar over it. It is a record and not a sheet for him. It carries no content credentials block.
