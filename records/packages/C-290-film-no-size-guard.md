1. C-290, number 290 (Fable's number, 2:40 PM MT Nov 30): a card's film is handed to the graphics only once it has a size. HELD, on no branch: nothing committed, pushed or merged. No still, no sheet: no picture a visitor has changes (lines 2 and 10).
   - Base: main d9badf6, pull request 15's merge. The tip read by ls-remote at 21:43 UTC and again at 22:33 UTC Nov 30. MEASURED.
   - Before = that tree, `git status` read empty before its build and after. New = the same with this patch alone (` M src/metal/renderer.ts`). MEASURED.
   - `git apply --check` of the patch on the clean tree: exit 0. MEASURED.
   - Line numbers below are d9badf6's own, before the patch.
2. Does it change a frame a visitor sees: no, none that was measured or read. What a real iPhone does: UNKNOWN (line 12).
   - The guard acts on one state alone: a film that says it has a frame and has no size. A film with a size goes to the graphics by the same calls as before. STATED from the code.
   - A visitor's page did not reach that state here. With a visitor's clock at a phone's size, every film handed over was running, with its size, 1.3 s or more after its data came (line 8). MEASURED.
   - The walk reached it once in 12 openings, as built, under the test's held clock (lines 6 and 7). MEASURED. The frames the guard changes are those: the held clock's, a proof's, not a visitor's.
   - If a browser ever gives a visitor's page a running film with no size: as built the film's window goes near black until the card is next drawn with the film's size or without the film, with the guard the card's own picture stays. MEASURED, forced (line 9). Whether any browser does: UNKNOWN.
3. The file and the rule: `src/metal/renderer.ts` alone, 4 lines in, 1 out. MEASURED.
   - `uploadFrame` (line 1087) now begins with `if (!v.videoWidth || !v.videoHeight) return tex;` and may give back no texture (`WebGLTexture | null`). Nothing is sent until the film has a size. The texture keeps what it holds: nothing, or its last frame. STATED, the patch's own lines.
   - Both callers already take a texture that is not there. STATED from the code. Line 1005 (a card's film): lines 1018 and 1019 then draw the card's own picture. Line 1083 (a plate whose picture is a film): lines 1017 and 1071. No page gives a plate such a picture: a search for `video: true` under `src` finds none.
   - The test is the engine's own. Safari's engine writes "no video" from one place, on `!video.videoWidth() || !video.videoHeight()`. STATED from its source, `validateHTMLVideoElement` in https://raw.githubusercontent.com/WebKit/WebKit/main/Source/WebCore/html/canvas/WebGLRenderingContextBase.cpp
4. Exit codes on d9badf6. MEASURED.
   - With the patch: `npm run typecheck` 0, `npm test` 0 (163 lines with PASS, the last line ALL PASS), `npm run build` 0.
   - As built: `npm run typecheck` 0, `npm run build` 0.
   - The stream: `git diff --stat -- src/stream` empty, in both trees.
5. Head of every table and count below. STATED from the scripts. The engine's version MEASURED (each `walk.json`).
   - Safari's engine for Linux 27.2 as Playwright 1.65.0 ships it, started with no switch of mine. The tool's own start: `--inspector-pipe --headless --no-startup-window`.
   - A phone's size, 390 by 844 at 3, by touch. No pointer to park: no walk here makes a press.
   - All Work. Production builds (`next start`). One server and one browser at a time. The sides take turns, so every opening is the first on a server just started.
   - The walk is portrait_proof_runner's own (`rev/in/ppr/walk.mjs`, sha256 9824c07e6c7f979e70b5583845c976b7659d01aa6492fab7c1f229ed15f0ae8b), which holds the clock at 4 s through the test's hook. My copy (`rev/walk-nv.mjs`, sha256 704d03f92f4b577ce9e75bd86ec16ebac173e82a1fa42cfd033156b7e0b371a2) changes this: it draws its tools from the tree under test, keeps every console line with its step, and adds the film log, WAIT and FORCE, each off unless asked.
   - The film log is a script of the test's in the page. It writes down each film's events, each `load()` and each frame handed to the graphics, passes every call on, and reads every film once a frame.
   - Drawn on a test machine with no graphics card. Its pace is not a visitor's.
6. The walk that caught the line, again, on main, the film log on (set F). MEASURED.

   | | as built | with the guard |
   |---|---|---|
   | openings | 12 | 12 |
   | "no video" lines | 1 | 0 |
   | other error lines | 0 | 0 |
   | films asked for | 48 | 48 |
   | `load()` calls | 130 | 134 |
   | handovers with a size | 145 | 148 |
   | handovers with no size | 1 | 0 |
   | moments with a frame and no size | 1 | 0 |

   - The moment came once, in opening 5 as built. It did not come on the guard's side, so this count does not show the guard at work. At 1 in 12, twelve openings with no line come by chance about one time in three (STATED: 11/12 to the 12th power is 0.35). Line 9 shows the guard at work.
   - The same walk with the test browser and its driver held to one processor core of four (`taskset -c 0`, not a browser switch; set P, 4 openings a side), to bring the moment out: 0 lines and 0 moments on both sides. Held so, the site chose its low tier, and its stills differ inside each side (a card awake in one opening, at rest in another). So P's stills judge nothing.
   - portrait_proof_runner's count on release 1, 2 of 4, is openings with the line, not lines: its walk keeps each different line once. STATED from its `walk.mjs`, line 106.
7. The line as caught: set F, as built, opening 5, Sunflower's stop, the walk's step "s05 round 2 take". MEASURED, the page's own clock in ms.
   - 24,432 and 24,438 and 25,277: `load()`, one for each time the walk held the clock (line 1128). The third broke off a loading that already read 1600 by 800.
   - 26,097: the film reads readyState 4, 0 by 0, its clock at 0, paused.
   - 26,099: the page hands it over. The engine refuses it and writes the line.
   - 26,205: the film's events reach the page all at once (loadedmetadata, loadeddata, canplay) and it reads 1600 by 800.
   - 26,353: it is handed over with its size, 254 ms after the refused handover. As built the frame drawn at 26,099 has the film's window near black, and it stays so until that card is next drawn, 26,353 at the latest. STATED from the code (lines 1018 and 1019 and the shader's line 596 then draw from a texture that holds nothing) and MEASURED forced (line 9). No still shows it.
   - The still of that stop holds the card's own picture, the same bytes as in the openings with no line (sha256 begins b8747546d0). MEASURED. Its take was in flight when the line reached the test, and was done before the film log was read at 26,211. So the take read the page before the refused frame showed: STATED, not timed (the walk writes no clock for a take).
8. A visitor's clock (set V), main, 2 openings a side. The same engine, size and touch. No hook and no hold: `/work` as a visitor opens it, moved by the window's own scrollTo to the walk's ten screenfuls, 5 s at each (`rev/walk-vis.mjs`, mine, the same film log). MEASURED.

   | | as built | with the guard |
   |---|---|---|
   | "no video" lines | 0 | 0 |
   | other error lines | 0 | 0 |
   | films handed over | 8 | 8 |
   | `load()` calls | 0 | 0 |
   | handovers with a size | 74 | 75 |
   | handovers with no size | 0 | 0 |
   | moments with a frame and no size | 0 | 0 |
   | handovers of a film paused or with its clock at 0 | 0 | 0 |
   | a film's first handover, ms after its loadeddata | 1,303 to 3,048 | 1,562 to 2,444 |

   - By eye: the film is in the window in all 16 stills of film stops (`rev/out/nv/look-V.png`).
   - Why the walk and a visitor part. STATED from the code.
   - The held clock: line 991 hands a film over at the first frame that reads readyState 2 or more. `seekVideos` (line 1107) calls `load()` on a wanted film that has no length yet, each time the clock is held. The clock is held through the test's hook (`?hook=1`), and by the stream's lab page when asked to hold (read only).
   - A visitor: the page asks the film to play and calls no `load()` on a film it keeps (lines 918 to 940). The film is handed over once it runs and its clock is past 0 (lines 943 and 991).
   - Also with a visitor's clock, 142's proof takes of today (its forced orders among them): Safari's engine, 1728 by 1117 at 2, one card's film woken by the pointer and left to run, builds of 685b4ef, 15 takes a side. 30 takes, 0 error lines in the console (`rev/out/film/v3-webkit-*.json`, read again now). MEASURED. Not main, not a phone's size, not by touch.
9. The guard forced: a script of the test's makes a film that has no frame yet read readyState 4 to the page (FORCE=1), the clock held as in the walk. MEASURED.
   - Set M, main, 2 openings a side. As built: 8 "no video" lines, one at each film's stop, and 8 handovers with no size. The film's window is near black in 5 of the 8 stills of film stops (its middle reads 12 to 51 of 255). With the guard: 0 lines, 0 handovers with no size, near black 0 of 8 (the card's own picture 7, the film 1). By eye: `rev/out/nv/look-M.png`.
   - Set C, the same on builds of 63a0e8e, whose tree differs from d9badf6's in LOG.md alone, 2 a side. As built: 8 lines, near black 7 of 8. With the guard: 0 lines, near black 0 of 8 (the card's own picture 6, the film 2).
   - A bare page, 3 of 3: a film with no size handed to the graphics gives error 1281, the line once, and a texture that draws 0, 0, 0, 255. The same film after its loadeddata: error 0 and its own colour.
10. No picture changes. MEASURED.
   - Set W, main, 2 openings a side, each still waiting for the film's seek (WAIT=1): each of the ten stills is the same bytes in all four openings. The film at 4 s is in the window at all four film stops. 0 lines. Set B, the same on 63a0e8e, 2 a side: the same ten pictures, 0 lines.
   - Sets F (main) and A (63a0e8e, the walk as it is, film log off, 6 openings a side, 0 lines on both sides): the walk does not wait for the film's seek. So a film stop's still holds the card's own picture or the film, by the walk's chance. The film: 11 of 72 as built, 11 of 72 with the guard.
   - The six stops with no film: one picture each in all 36 openings of F and A, but for the floor below.
   - No still of F, A, W, B or V shows a near black window.
   - Floor, both sides: the arrow at the end of the awake card's last line stands up to one device pixel to the side (85 to 129 pixels in a box of 25 by 21 at most, outside the film's window). As built 6 stills of 180, with the guard 4 of 180 (F and A). Why: UNKNOWN (likely the arrow's slide not at its end at the take; its place read at each take would tell).
11. What the counts do not show. MEASURED.
   - Unforced, the line came once in 56 openings: as built 1 of 28, with the guard 0 of 28 (F, A, W, B, P and V). So no take here has the guard meeting the engine's moment unforced.
   - On the walk's path the first handover is near the film's data: before the film's loadeddata reached the page in 6 of 48 films as built (1 of them with no size) and 4 of 48 with the guard (set F). On a visitor's path it is 1.3 s or more after (line 8).
12. UNKNOWN.
   - What a real iPhone does. It has Apple's own film player, not this engine's. Would find out: a real iPhone on All Work with a Mac's Web Inspector console open.
   - Whether any browser gives a visitor's page a running film with no size. Would find out: the same console, read on the site as built.
   - Whether the guard meets the engine's moment unforced. Would find out: portrait_proof_runner's walk on a build with this patch on its machine, where the line came 2 of 4, with `rev/walk-nv.mjs` and FILMLOG=1. A row BARE with no row UPLOAD-NO-SIZE and no line is the guard at work.
   - Why its machine makes the line more often than mine. Would find out: its film log, the gap from `load()` to the film's size.
13. Rulings touched: none of his. Nothing under src/stream.
   - Figures: `rev/out/nv/<set>-r1-o<n>/` (as built) and `<set>-r1g-o<n>/` (with the guard), each with `walk.json` and ten stills. Sets A, B and C carry the same folder names and were taken before the trees moved to d9badf6 (the queue's log says which: `rev/out/nv/queue.log`). Read with `rev/nvsum.py`, `nvfilm.py`, `nvorder.py`, `nvedge.py`, `nvload.py`, `nvdiff.py`, `nvvis.py`.
   - An earlier cut for build/c-work 685b4ef is at `rev/pkg/C-film-no-size-guard/` (sha256 97e16d5c199d1c7bed09f56f581213ce3d2686ccf536d8432bc7cd8d93206a0c). `git apply --check` of it on main: exit 1. It is no part of this package.
   - Patch sha256 0b2e28782f8c35f22e2b703786a67882b9cf04f7a46157330d42e39fd0173b82, 920 bytes. The guard's tree's own diff is these bytes.
