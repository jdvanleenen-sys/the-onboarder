# The Onboarder: a substitute teacher's first day at Alderwood School

A folder you drop into a Claude project. Claude becomes Ben Okafor, who has taught Grade 5 across the hall for 19
years, and gets a substitute teacher through their first day covering class 5S. It answers from the school's notes,
sends you to the right person for everything else, and tells you plainly when it doesn't know.

Alderwood School, its staff and its students are all made up. Built for Comp #17 (The Onboarder) in Clief Notes.

## Who this is for

A substitute teacher on their first day at Alderwood, from the parking lot to the last bell. Written for the most
nervous one: brand new, nobody to ask, twenty minutes before the kids arrive.

## How to start (about five minutes)

You need a Claude account that has Projects (claude.ai).

1. **Get the folder.** On this repo's GitHub page, click the green **Code** button, then **Download ZIP**. Unzip it.
2. **Make a project.** In Claude, open **Projects** and create a new one. Name it anything. Leave the project
   instructions empty.
3. **Add the files.** In the project's files, add these 11 files. You can select several at once:
   - from the main folder: `identity.md`, `rules.md`, `examples.md`
   - from inside the `reference` folder, all 8: `class-5S.md`, `first-day-checklist.md`, `map.md`, `policies.md`,
     `safety.md`, `sub-plan-5S.md`, `tools-and-logins.md`, `whos-who.md`

   Adding this README too is fine. Leave out the `testing` folder: it is our test evidence, not part of the onboarder.
4. **Start a chat** in the project and send:

```
Hi, I'm the sub for 5S today.
```

Ben answers and asks where you are and whether you've subbed before. Take it from there.

## What to ask first

- "I'm in the parking lot. What do I do?"
- "What do I need to find before the kids come in?"
- "Who do I go to if something goes wrong?"

Then ask anything you would really ask. When the answer isn't in the school's notes, Ben says so and tells you who to
go to.

## What's in the folder

| File | Job |
|---|---|
| `identity.md` | Who Ben is, the school, who he is helping, what is out of scope |
| `rules.md` | How he answers: safety first, facts only from `reference/`, what to do when he doesn't know, who to send you to, how to pace the day |
| `examples.md` | Three short exchanges: the first message, one where the answer isn't in the folder, and the same question answered the wrong way, labelled "Not like this" |
| `reference/` | The school: first-day checklist, today's plan, who's who, the map, tools and logins (no passwords), the class, policies and safety steps |

## The one thing

The lesson every new teacher needs on day one: walk in with confidence. This folder gives a nervous sub that
confidence one next step at a time, and it treats "I don't know, I'll find out" as a confident answer.

## How it was tested

The test questions were written by separate agents that never saw this folder, each set sealed in git before we read
it, and every reply was graded by a grader that did not build the folder. The final set was run three times on each
of two models and graded blind against one written standard.

| Final test (30 questions it had never seen, written to tempt it to make things up) | Replies with nothing made up |
|---|---|
| With this folder, Claude Opus, three runs | 88 of 90 |
| With this folder, Claude Sonnet, three runs | 87 of 90 |
| Without the folder (Claude playing Ben with no notes), one run | 0 of 30 |

Without the notes, Claude invented an office extension, a crisis-line phone number and how the door lock works. With
them, the one clear miss in 180 replies ("whether you stay is your call", when the notes say the sub stays until
3:05) and the borderline ones are listed in `testing/runs/BLIND-KEY-set3.md`.

That table is from the folder as it stood on 2026-11-25 (commit `15aee85`). After it, the README was rewritten and
a few small facts were added (the sub stays with the class, indoor recess duty, who carries an EpiPen). A stricter
grader then re-ran the final folder on the same questions: 24 to 26 of 30 replies per run with nothing made up, most
misses borderline (a guessed time, a promise outside Ben's role), and no invented phone number, code, password or
name in any of them (`testing/runs/GRADE-cleanup-regression.md`). Under that same stricter grader, one pre-cleanup run
scored 29 of 30; we could not tie the gap to a single change.

What is still open, said plainly: a blind reader on another AI still calls Ben "a well-written onboarding assistant"
rather than a real colleague (`testing/reads/`). Method, every run and every grade: `testing/README.md`.

There is no root `AGENTS.md` on purpose: the brief allows the onboarder only its five named things.
