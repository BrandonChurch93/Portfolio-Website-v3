# Number 392, the proof after

Number 392 is pull request 41: one new file at the root of main, `vercel.json`, which turns Vercel's deployments off for branches whose names begin with `records/` and for nothing else. It was merged on Dec 2 at 2:44:50 PM MT by GitHub's record and main became 2097f0b56e121c1047b95dd3b7b2b629b84f3971. Times are Mountain Time, by the shell clock or by the host's own line as each row says. Every row is MEASURED unless it says STATED or UNKNOWN.

The proof was set by the chat he keeps his projects in, Dec 2 at 12:58 PM MT: "main's own deploy completes, his live page answers 200, a push to a records branch gets no Vercel line. If the pattern does not take, say so and take it back."

## 1. Main's own deploy

The host's line on commit 2097f0b, as GitHub lists it: Vercel, success, "Deployment has completed", 2:45:53 PM MT. Before the merge the pull request's own branch had the same line at 2:44:20 PM MT, so the host takes the file.

## 2. The live site

By plain fetch at 2:46:04 PM MT, with his own link's words on the address: the home page 200, All Work 200, Cyberpunk Car Showcase's page 200, Contact's page 200. Each page names the deployment that the host's line on 2097f0b names, so the live site is that deployment.

## 3. A push to a records branch

The first push, commit 949c7ff, at 2:46:52 PM MT, on `records/sheets-dec-2`, a branch cut before 392 that did not hold `vercel.json`: the host's line came 2 seconds later, Vercel, pending, "Vercel is deploying your app". So the host reads the file from the pushed branch's own commit and not from main, and a records branch cut before 392 is deployed as before until the file is in it. That was UNKNOWN and is now MEASURED.

The second push, commit b61059d, at 2:47:24 PM MT: the same branch with main's `vercel.json` added to it, the same bytes (sha256 2a453dfa78c76d6a5acc1030739421d51808f9883c5281825061d5243a23fc20). At 2:49:34 PM MT, 2 minutes 10 seconds after the push, and again at 2:51:53 PM MT, GitHub lists no status and no check on it. Before 392 this branch's commit b515806 had the host's line, and so had 949c7ff a minute earlier. So the pattern takes a name with a slash in it, and a push to a records branch that holds the file gets no Vercel line.

The third push, commit 888cce1, an earlier form of this note, with the file in the branch: no status and no check at 2:55:28 PM MT.

## What the rows rest on

Read again at 3:43 PM MT. A commit the host deploys carries the host's status: 2097f0b on main and 949c7ff each list one, Vercel, success, and so do the last commits of pull requests 39, 40 and 41. b61059d and 888cce1 list no status and no check. GitHub's own list of deployments is no part of this proof: it is empty for every commit of this repository, the deployed ones too, read both signed in and signed out. An earlier form of this note counted it as a third row.

## What follows

- A records branch needs the file in it. `records/sheets-dec-2` holds it from b61059d on. A records branch cut from main from here on holds it from the start.
- A pull request cut from a branch whose name begins with `records/` gets no preview either. By the ruling of the chat he keeps his projects in, Dec 2 at 2:54 PM MT, in his place and not in his words: a record's pull request may keep a `records/` branch name and go without a preview, and main's own deploy after the merge is its proof. A pull request that changes a page keeps a name outside `records/`, so it gets its preview.
- NOT READ: the host's own dashboard. The rows above are what GitHub lists for each commit.

His words to undo it, as the chat he keeps his projects in set them: "Records deploys: take it back".

Mended on Dec 2 at 3:46 PM MT. The merge's time is now GitHub's; this note first gave 2:44:52 PM, the shell clock as the merge command returned. The list of deployments is taken out of the rows. The third push's row and the ruling of 2:54 PM are added.
