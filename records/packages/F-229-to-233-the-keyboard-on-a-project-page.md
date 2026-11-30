# F-229 to 233: the keyboard on a project page

Three patches in one stack, one sheet. Built in this pass, not merged, not committed.

## Base
- Your held tip of group F, 5be74dc, from the bundle with your mail. MEASURED with git: 11 pieces past eed799b (120, 102, 168, pick 7, 91, 52, the first step of 51, pick 7 on a phone and an iPad, 144, 208, 225).
- Main moved while this was in hand: d42a0a9 since pull request 11 (your mail of about 00:46 UTC). Before and New are both on 5be74dc, which holds eed799b and its 12 projects. Every count here was made there. MEASURED with git: eed799b to d42a0a9 changes 16 files (10 under `public/media`, `src/content/work.ts`, `src/content/projects.ts`, and three records), none a component, a style or under `src/stream`. The three patches touch none of the 16.
- What that merge changes on the two pages walked here. MEASURED in `src/content/work.ts` on d42a0a9: the new project stands between Generative UI for GitHub and Cyberpunk Car Showcase. So on Cyberpunk the way on at the foot leads to the new project, where it leads to Generative UI for GitHub here (stop 13 of the walk). The Extractor's two neighbours are as they were. STATED, from the sheet read whole: no picture on it shows a way on. Not walked: the new project's page, which has a film.
- Numbers 229 to 233: new, not on his list. They are faults a to e of the keyboard walk (Still 218).
- The stack, each on the one before: 1 is 230 with 231, 2 is 229, 3 is 232 with 233.
- Rulings touched: none. No word of the site is added or changed. Nothing under `src/stream`.
- No commit, no push, no pull request. New is a work tree at 5be74dc with the three patches laid on it.
- The Still numbers of 144, 208 and 225 (214, 215, 216) are read from lines 70, 75 and 81 of `LOG.md` on 5be74dc. `stills-by-branch.md` does not have them.

## A visitor sees
- The large picture open: Space, Page Down, Page Up, Home, End, the wheel and a finger's drag leave the page behind it where it was.
- The large picture closed: the keyboard is on the large picture, or on the film where it was closed at the film's place. That stop is on the screen. Closed from the keyboard, it shows its ring.
- The keyboard on the large picture: the site's orange ring, just inside the frame, following the frame's round corners. Before: no ring.
- The keyboard on the film: Space and Enter start it, pause it and play it again. The page stays where it is.
- The picture closed and no key pressed: nothing changes.

## Files
- 1. `F-230-231-the-large-picture-holds-the-page.patch`: `src/components/Viewer.tsx` 52 lines added, 4 removed; `src/components/Viewer.module.css` 5 lines added, 0 removed. 5,642 bytes, sha256 da04076f02f21e4b3839694f720438c25b7c9bd55c6c2b2dbe801ae4f39a20e3.
- 2. `F-229-the-large-picture-shows-its-ring.patch`: `src/components/Viewer.module.css` 22 lines added, 3 removed. 1,652 bytes, sha256 011071da37ee37030cef43c1196e05e0803230026393985625bc7f5b54c34429.
- 3. `F-232-233-space-and-enter-on-the-film.patch`: `src/components/Viewer.tsx` 14 lines added, 1 removed. 2,530 bytes, sha256 d1b5f3ff2accfde6c8a07b67568cd9e990de5fb2150deae2f42eefc790c1dbd8.
- MEASURED with git: the three laid in this order on a clean 5be74dc give the tree New was built from, 0 lines differ. Together: 2 files, 93 lines added, 8 removed.

## Exit codes
- MEASURED on 5be74dc, `npm run typecheck`, `npm test`, `npm run build`.
- Patch 1 alone: 0, 0, 0.
- Patches 1 and 2: 0, 0, 0.
- Patches 1, 2 and 3: 0, 0, 0. Every New figure and the sheet are of this build.

## The stream
- MEASURED: `git diff HEAD --stat -- src/stream` is empty at each of the three layers. A project page draws no stream.

## Cause, MEASURED by reading 5be74dc
- 229: `src/components/Viewer.module.css` 204 to 208 asks for the ring 3 pixels outside the button. `src/components/Framed.module.css` 46 (`overflow: hidden`) cuts it off.
- 230: `src/components/Viewer.tsx` 69 to 74 opens the browser's own dialog, and nothing holds the page under it. 64 to 67 take the arrow keys alone.
- 231: `src/components/Viewer.tsx` 83 to 89: at the film's place the film and its sign stand where the button was (93). The browser has no button to give the keyboard back to.
- 232, 233: `src/components/Viewer.tsx` 88: the film has the browser's own controls and no key handler, so each engine does as it likes with Space and Enter.

## Patch 1: how the page is held
- The page is never stopped from scrolling. Nothing is set on `html` or `body`. So the bar at the side stays, the page keeps its width, and nothing is laid out again.
- While the large picture is open the window listens for keys, the wheel and one finger's move (`src/components/Viewer.tsx` 111 to 114 with the three patches on) and takes those that would move the page.
- Taken: Space, Page Down, Page Up, Home, End. The arrows when the keyboard is on nothing. The wheel. One finger's drag.
- Not taken: the arrows inside the picture (its own keys, as Before), Space and Enter on Previous, Next and Close (a press of that button), Escape, Tab.
- Left to the browser: the wheel with Control or Command held (its zoom), two fingers, one finger on a picture two fingers have made larger, a drag of the bar at the side, the middle button, find in page.
- Whatever of those moved the page: it is put back at closing (`src/components/Viewer.tsx` 122), where the window is as wide and the page as tall as at opening. A phone turned on its side lays the page out again, and the browser keeps its own place then.
- MEASURED in Chrome's engine, a window where the bar takes 15 pixels: 0 pixels of the bar's strip change while the picture is open. Dragged, the bar moves the page, and closing puts it back.

## After closing: the stop and its box in the window
- MEASURED in the three engines at 1728 by 1117 at 1, the page at its top, 3D off. The box is left, top, width by height.
- Extractor, Enter, Escape: the large picture's button.
- Extractor, Enter, Tab to Close, Enter: the large picture's button.
- Extractor, Enter, Right Arrow, Escape: the large picture's button, showing picture 2.
- Cyberpunk, picture 2 opened, Left Arrow to the film's place, Escape: the film's own stop, its sign.
- The same with Close: the film's sign.
- Cyberpunk, picture 2 opened, Left Arrow, Right Arrow, Escape: the large picture's button.
- The box is the frame's, the same in all six: 305.95, 122.5, 638.63 by 359.23 in Chrome's and Safari's engines, 306.18, 122.5, 638.33 by 359.05 in Firefox's, 29.27, 268.56, 331.47 by 186.44 at the phone's size (three cases there), 298.45, 122.5, 638.63 by 359.23 in the window with the bar.
- The ring, pixels that change by more than 8 levels in 255 when the keyboard comes: 3,936 on the large picture and 3,928 on the sign in Chrome's, 3,936 and 3,928 in Safari's, 3,931 and 3,924 in Firefox's; at the phone's size 18,108 on the large picture on each page and 18,108 on the sign.
- After each: the page has moved 0 pixels, the next Tab is the first small picture, and Shift and Tab from there is the same stop again.
- Before, the same six: cases 1 to 3 on the large picture with no ring seen; cases 4 to 6 on nothing, and the next Tab is Show all 6, 2,264 pixels down (3,452 at the phone's size).
- Less motion asked for: the same stops, boxes and rings.

## The ring after a close with the mouse or a finger
- Your bar: the ring is for the keyboard, not for a mouse's press.
- MEASURED, Before and New: a browser can give the stop its ring state after a close with the mouse. Safari's engine does after every such close. Chrome's and Firefox's do when the picture was opened from the keyboard and closed with a press at its edge.
- Before, the frame cut that ring off, so nobody saw it. With patch 2 alone it would show.
- So patch 1 marks the stop when the mouse or a finger was used last before closing (`src/components/Viewer.tsx` 129), and a marked stop is drawn with no ring (`src/components/Viewer.module.css` 292 from patch 1 and 315 from patch 2, the lines as with the three patches on). The next key pressed there, or the keyboard leaving, lifts the mark.
- MEASURED on a marked stop: 0 pixels differ from the keyboard on nothing; after one key (Shift) 3,936 change (3,931 in Firefox's); the next Tab is the first small picture.
- MEASURED in Safari's engine with every press stopped from moving the keyboard (STATED: Safari on a Mac and on an iPhone does not give the keyboard to a pressed button): the stop is marked, 0 pixels, and one key brings 3,936, 3,936 and, at the film's place, 3,928.
- The keyboard keeps its place. A cut before this one took the keyboard off the stop instead. MEASURED in Safari's engine: the next Tab then landed on Skip to content. Dropped.
- Left as it is: opened with the mouse and closed with Escape, Firefox's engine shows no ring on the large picture. Chrome's and Safari's do. It is the engine's own state, Before and New.

## Patch 2: the ring
- `src/components/Viewer.module.css` 311 to 323. The site's own ring from the tokens (`--focus`, `--focus-offset`), in the place pick 7 put the ring of the sign and the film.
- It follows the frame's shape: the frame's round corners (`src/components/Framed.module.css` 47) are handed down by `border-radius: inherit` (`src/components/Viewer.module.css` 272 and 303).
- It is drawn on a layer over the picture, not on the button: the picture's fade keeps hold of the picture, and the picture is painted over a ring drawn on its own button.
- MEASURED on New, the Extractor's page, pixels that change by more than 8 levels when the keyboard comes, in Chrome's, Safari's and Firefox's engines. As built: 3,936, 3,936, 3,931. The same ring asked for on the button itself, just inside its edge: 1,980, 37, 25, and faint (no pixel changes by more than 52, 34 and 36 levels, against 202 as built). Outside its edge, as Before: 0, 0, 0. Inside its edge with the picture's fade taken off: 3,979, 3,979, 3,975.
- Pick 7's ring on the sign and the film is as it was. One rule stands after it (patch 1): a marked sign is not drawn ringed.
- MEASURED: the mouse held down on the large picture, 0 pixels differ from the mouse resting on it, in the three engines. The first small picture's ring is as it was (727 and 671 pixels on the two pages in Chrome's, Before and New).

## Patch 3: Space and Enter on the film
- `filmKeys` is named above the effect (`src/components/Viewer.tsx` 73 to 79). The film's line (88 on 5be74dc) loses its closing ` />` and nothing else, and `onKeyDownCapture={filmKeys} />` stands on a line of its own under it (149). So F-100 meets it at one line end.
- It acts when the film itself wears the ring state. With the keyboard on one of the browser's own controls inside the film it does not, and the keys stay that control's. MEASURED in the three engines: the film's own controls do Before and New the same.
- A key held down counts once.
- It closes the second sentence of line 51 of `LOG.md` on 5be74dc, under "Pick 7, not right yet.": "In the test tool's Safari engine the space bar scrolls the page under a playing film, as it does today (MEASURED there by the helper; real Safari UNKNOWN)." Only with the keyboard on the film itself: see Left as it was. The line's first sentence, the six small pictures at 960 to about 1012 wide, is not touched.

## MEASURED
- Production builds of Before and New, one load at a time. Test browsers with Chrome's, Safari's and Firefox's engines at 1728 by 1117 at 1, and Chrome's at 390 by 844 at 3, with the page's 3D drawing off. The sheet's pictures: Chrome's at 1728 by 1117 at 2 with 3D on.
- Behind the open picture, Before: Space moves the page 869 (Chrome's), 894 (Safari's), 949 (Firefox's), 637 (the phone's size). End: 2,291, 2,291, 2,290. The wheel: 600, 600, 600.
- New: 0 pixels under Space, Shift and Space, Page Down, Page Up, Home, End and the wheel, on both pages, with the keyboard on the picture, on its first button or on nothing. Less motion asked for: 0.
- Left, Right, Up, Down, Escape, and Tab round Previous, Next and Close: the same steps Before and New.
- Before opening against after closing, New: 0 pixels of the whole window differ (1,930,176 at this size) after Escape, after Close, and after Space, Page Down, End and the wheel in between. Both pages, three engines, the phone's size, less motion, 3D on in Chrome's, the window with the bar and the window without.
- Safari's engine, the Cyberpunk page: up to 798 pixels differ by 1 level in 255. The same 798 come after six seconds with nothing pressed, Before and New.
- At 2, Chrome's, 3D on: the ring on the large picture is 0 of 158,400 pixels Before and 15,701 New. Before Enter against after Enter, Space, Escape: 0 of 7,720,704 pixels differ New. Before against New with the keyboard on nothing: 0 of 7,720,704.
- At 2, Before: Space moves the page 869, and after Escape the large picture's top is at -746.5. Closed at the film's place the next Tab is Show all 6 at 2,264.
- The picture closed and no key pressed, Before against New: 0 pixels differ on both pages and on Cyberpunk with picture 2 chosen, three engines and the phone's size.
- The film, New, three engines: Space and Enter toggle it in any order (four orders of four presses), a held key counts once, Space plays it again after it has run out, the page moves 0.
- The film, Before: Chrome's toggles. Safari's Space starts it and then moves the page 894, 1,788, 2,682; Enter starts it and does nothing after. Firefox's Space toggles; Enter starts it and does nothing after.
- The phone's size, one finger: closed, the drag moves the page 385 (396 in one of the four New runs; the throw is the browser's own). Open, Before: 385, -120, 385 in three drags. Open, New: 0, 0, 0 on each page, every move taken.
- The phone's size, two fingers: the scale goes 1, 5, 5, 1, Before and New. The page behind moves as they bring it back. New puts it back at closing; Before leaves it.
- The walks taken again on New: 21 stops on Cyberpunk and 20 on the Extractor's, in the three engines, at the phone's size and with less motion in Chrome's. One order in all five, none twice, back is forward reversed, a ring or lit edge at every stop, the large picture among them.

## Findings, nothing built for them
- Chrome's engine, after the page was moved 600 behind the open picture with Control and the wheel and put back: 8 pixels differ on the Extractor's page and 4 on Cyberpunk, by up to 28 levels in 255. The control: 4 Before and 4 New in one same run, and 0 where the page is moved and put back with nothing opened. Safari's engine: 0 on the Extractor's page.
- Chrome's engine, after Left and Right in the open picture and closing: 3 pixels differ by 1 level, Before and New.
- Patch 2, Chrome's engine with motion allowed, the Extractor's page (its first picture carries the play sign): while the ring is on the large picture the play sign's edge is smoothed a little differently. At the phone's size 817 pixels change there, 170 of them by more than 8 levels in 255, 63 at the most. At 1728 by 1117 at 1: 29 pixels, by 2 levels at the most. At 2: 0. Safari's and Firefox's engines: 0 at 1728 by 1117, and 0 at the phone's size in a run of their own (their rings there: 18,060 and 21,090 pixels). Less motion asked for: 0. Before: 0, it drew no ring. STATED, my look at 3 times larger with no smoothing: nothing to see. STATED, my reading: the ring's layer lies over the fading picture, and Chrome's engine draws the play sign again with it. The sheet says it in part 5.
- Patch 1, leaving a project's page with the large picture open. The top bar's links swap the next page into the same document (`src/components/SiteNav.tsx` 66), so Back and Forward can do it. The put-back at closing could then move the page that comes instead, where that page is as wide and as tall as the one left. MEASURED, it does not. With every page given one height in the test browser alone (12,000 pixels): Cyberpunk at 120, picture 2 open, Forward to `/work`, and `/work` stands at 900 where the browser keeps it, Before (Chrome's) and New (three engines). With the page moved 300 behind the open picture by the test: the put-back to 120 is asked at 88 ms, the browser sets its own place after it, at 104 ms, and `/work` ends at 900. With the pages' own heights (4,213 and 5,033) the put-back is not asked. A guard would be `d.isConnected &&` at `src/components/Viewer.tsx` 121. Not built: every record of this package was taken without it, and I could not make the case bite.
- Once the film plays, left as it was, Before and New. Chrome's: Space on two of the film's own sliders moves the page 869. Safari's: Space or Enter on the film's first control fills the screen; Escape leaves the keyboard on nothing, and Space then moves the page 894. Firefox's: 6 inner stops; its full screen button is refused by the test browser.
- Firefox's engine, the film started with the mouse: Enter does nothing, Before and New. The film wears no ring state then, so patch 3 leaves the key to the browser.
- Firefox's engine, Before: Space held on the film toggles it at every repeat. New: once.
- The walk's stop 13 on Cyberpunk, the way on to the project before it, is named Generative UI for GitHub here and was Solar System Fly-Through in the first walk (Still 218, on proof stack 2, which carried the new project). It is the base's order of projects, not this package's, in all five runs. On a tip with main at d42a0a9 it leads to the new project again. The other 20 stops and the Extractor's 20 are named as in the first walk.
- The first drag test sent no moves at all, so its 0 proved nothing. It was written again: touches one by one, with the same drag on the closed page as a control.

## Screens not drawn
- His monitor from his Mac, at 1440p. His monitor from his PC, at 4K. A real phone. An iPad.
- His MacBook's screen at 2 in Safari's and Firefox's engines (part 4 is Safari's at 1). The middle and top grades in Chrome's. The new look.
- STATED, read in the patches: none of the three depends on the screen's size, the grade or the look.
- MEASURED in the code, Before and New: a project's page is made of 48 files, 53 with the part every page shares, and 0 of them read the link for the new look. That link is read at `src/pieces/world/layout.ts` 91 and again at `src/components/Still.tsx` 19, and the sky's at `src/hero/sky/deep.ts` 10. So the three changes are in both looks.

## The sheet
- `keyboard-229-to-233.jpg`, 1472 by 9274, 3,363,730 bytes, sha256 f88636ede2fcef8c2925bd341bae3b2a38e8f63bddb33dcb125fffb4372e8bd6. One sheet for the three, Before beside New, his MacBook's screen.
- Opened whole after the build at 1472 wide, in thirteen bands, every line read. Overlaps or clipping: 0.
- sheet_checker, word for word: PASS: keyboard-229-to-233.jpg, 1472 by 9274, 3,363,730 bytes, sha256 f88636ede2fcef8c2925bd341bae3b2a38e8f63bddb33dcb125fffb4372e8bd6, checked against the rules for the stills (MEASURED, by me: size, weight, ground, the white is the site's own inside the pictures, all six mends and the take or leave read in their places, the old sheet's blocks found again 70 rows lower down to the foot; STATED on your word: no picture taken again, the two shares, the reading of the code). This replaces 7a14c0b2.
- Its first answer was not a pass: six mends of words and one to take or leave, no picture taken again. All seven are in.

## Not built, and UNKNOWN
- Not built: 234 (waits for Firefox itself), 235 (ten lines follow), 236 (words only).
- Not built: Space on the film's own sliders in Chrome's; the full screen leaving the keyboard on nothing in Safari's engine; Enter after a mouse start in Firefox's.
- UNKNOWN: Safari itself on his Mac, his iPhone and an iPad. The keys of the sheet pressed on a project page there would find out.
- UNKNOWN: Firefox itself; a real phone under a finger; two fingers on a real phone.
- UNKNOWN: what a screen reader says when the picture closes at the film's place. VoiceOver on his Mac would find out.
- UNKNOWN: the new ring under a forced palette. It is the same token, so 235's rule would reach it. A walk of New with a forced palette would find out.
