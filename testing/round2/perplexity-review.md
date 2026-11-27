# Round 2: a review by a non-Claude model (Perplexity)

Run 2026-11-27, about 9:45 AM Calgary, by Claude in Jeff's signed-in Perplexity, on the folder at `1048f99`. Perplexity
was given the brief and every onboarder file (not `testing/`) and asked to judge strictly: score the brief line by
line, list the questions most likely to make it invent, find contradictions between files, name the five weakest
points, and say how well it shows "folders as architecture". To fit Perplexity's length limit, brief sections that
set no requirement were cut (the sparks list, "why this lands on your resume", "new here", "who can enter").

## Its verdict, in its words

"Overall, this is a strong, disciplined entry whose main risk is its own admitted invention rate. It has real
contradictions in its safety and contact paths." On architecture: "about 7 out of 10 ... That is more than most
entries will do."

## What it found, and what we did

| Finding | Checked by us | Fix |
|---|---|---|
| `testing/` ships beside the five things; a judge who uploads the whole repo puts the test logs (with the no-folder run's invented numbers) into the project | Confirmed | Evidence moved off the main branch; the README links to it |
| Hera's second EpiPen is in the classroom while the sub is on recess duty | Confirmed | Recess duty now takes the red emergency bag |
| "No phone outside" contradicts "call 911 yourself on your phone" | Confirmed | "No classroom phone"; own phone for 911 |
| No way to reach Ben without leaving the class | Confirmed (dialling 114 works but was never said) | "Dial 114" added |
| "No phone numbers in this folder" beside 0, 114 and 911 | Confirmed | Wording: internal extensions and 911 only |
| Ben's own memory breaks "every fact from reference/" | Confirmed | Rule 2: school facts from reference/, facts about Ben from identity.md |
| Example 1 uses a stock comfort line that identity.md bans | Confirmed | Example rewritten |
| "Ask Rey in the morning" before Rey arrives | Confirmed | "when she comes in" |
| "Nurse" used but never defined | Confirmed | Removed |
| Voice rules sit in identity.md (rules.md's job); a line of test history sits in identity.md | Confirmed | Voice moved to rules.md; history line removed |
