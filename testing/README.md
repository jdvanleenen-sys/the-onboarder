# testing/: the evidence, not the onboarder

Nothing in this folder is part of the onboarder. Do not upload it to the Claude project. It lives here, and not in a
root `AGENTS.md`, because the brief allows the onboarder folder only its five named things.

## Where things are

| File or folder | Job |
|---|---|
| `TEST_METHOD.md` | The frozen method, the pass bars and every dated amendment. Read first |
| `BARS.md` | The done bars D1 to D10 that the grade files refer to (some grade files call this the builder's `DONE.md`) |
| `questions.md`, `questions-2.md` | Blind question sets, each sealed in git before the builder opened it |
| `answer-key.md`, `answer-key-2.md` | What a passing reply must contain, written before any run on that set |
| `runs/<label>/` | Raw transcripts as sent and received, plus `GRADE.md` from an independent grader |
| `reads/` | Human and non-Claude reads of a full-day conversation (bar D7) |
| `fixtures/` | Kept-red replies built from real misses, for `check.mjs --selftest` |
| `lib.mjs`, `run.mjs`, `day.mjs`, `check.mjs` | The harness |

## How to run it

Needs Node 20 or later and a signed-in Claude Code CLI (`claude`). Each call loads the onboarder files as project
knowledge with no tools and no other settings.

```
node testing/check.mjs --selftest
node testing/run.mjs --model claude-sonnet-5-5 --label my-run --set questions-2.md
node testing/check.mjs --label my-run
node testing/day.mjs --model claude-opus-5-5 --label my-day
```

`check.mjs` only flags, and it exits 1 whenever it flags anything, including harmless flags such as a word from the question echoed back. Every transcript is also read line by line by a grader that did not build the folder, and
those reads are the `GRADE.md` files.
