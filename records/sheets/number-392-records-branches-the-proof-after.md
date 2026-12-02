# Number 392, the proof after

Number 392 is pull request 41: one new file at the root of main, `vercel.json`, which turns Vercel's deployments off for branches whose names begin with `records/` and for nothing else. It was merged on Dec 2 at 2:44:52 PM MT and main became 2097f0b56e121c1047b95dd3b7b2b629b84f3971. Times are Mountain Time, by the shell clock or by the host's own line as each row says. Every row is MEASURED unless it says STATED or UNKNOWN.

The proof was set by the chat he keeps his projects in, Dec 2 at 12:58 PM MT: "main's own deploy completes, his live page answers 200, a push to a records branch gets no Vercel line. If the pattern does not take, say so and take it back."

## 1. Main's own deploy

The host's line on commit 2097f0b, as GitHub lists it: Vercel, success, "Deployment has completed", 2:45:53 PM MT. Before the merge the pull request's own branch had the same line at 2:44:20 PM MT, so the host takes the file.

## 2. The live site

By plain fetch at 2:46:04 PM MT, with his own link's words on the address: the home page 200, All Work 200, Cyberpunk Car Showcase's page 200, Contact's page 200. Each page names the deployment that the host's line on 2097f0b names, so the live site is that deployment.

## 3. A push to a records branch

This commit is the first push. It is made on `records/sheets-dec-2`, a branch cut before 392, which does not hold `vercel.json`. What the host does with it is written here in the next commit.
