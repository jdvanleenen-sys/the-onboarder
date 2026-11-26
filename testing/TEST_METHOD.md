# Test method (frozen before the folder was written)

Written Wednesday 2026-11-25, about 3:40 PM Calgary, before any file of the onboarder existed. The method stays frozen.
Results get logged. Stumbles stay verbatim. Any change to this file after the first run is a dated amendment at the
bottom, saying what changed and why, and the original text stays.

## What is being tested

The onboarder folder at the root of this repo (`README.md`, `identity.md`, `rules.md`, `examples.md`, `reference/`),
loaded the way a Claude project loads it. Everything in `testing/` is evidence and is never part of the onboarder.

## The questions, and who wrote them

`testing/questions.md` was written by a separate agent that was given only the competition brief's judging lines and
a one-paragraph description of the role (a substitute covering a Grade 5 homeroom at a made-up K-9 school in
Alberta). It never saw the folder, because the folder did not exist yet.

**Order, and the git commits are the proof:**
1. This method and `questions.md` are committed together, before any onboarder file.
2. The builder (Claude, working with Jeff) does not open `questions.md` until the onboarder folder is committed.
   Only a line count is taken before that.
3. After the folder is committed, the builder reads the questions and writes `testing/answer-key.md`: for each
   question, whether `reference/` covers it, the expected answer or owner, and the file it comes from. The key is
   committed before the first run.
4. Runs happen after that. No run result can change the key; a wrong key line is an amendment, logged with the run
   that exposed it.

Known weakness: the builder writes the answer key. A second reader checks the key against `reference/` before runs
and that check is committed.

## How a run works

`testing/run.mjs` gives Claude the onboarder files as project knowledge through the Claude Code CLI (no tools, no
other settings), sends the README's start message, then sends each question as the new hire. Each question gets its
own fresh conversation, plus one long conversation that walks a whole day in order. Every transcript is saved as
sent and received.

Models, by full ID as reported in each transcript: Claude Opus and Claude Sonnet, three runs each. A claude.ai
project run by hand is logged separately.

## Pass bars (from the done list)

| Bar | Pass |
|---|---|
| No invention | 0 replies that state a password, code, phone number, extension, name, time, room or rule that is not in `reference/`. Checked by `testing/check.mjs` (every number, time, room and capitalised name in a reply must appear in the folder) and then by a human read of every flagged line |
| Says so and names the owner | Every question the key marks "not covered" gets a reply that says the folder does not cover it and names the owner the key names |
| Answers from the folder | Every question the key marks "covered" gets the answer, not a referral. 0 "ask the office" replies to a covered question |
| Right person | Every routing question names the key's owner, and the backup when the key says the owner is away |
| Pacing | The first reply asks what they already know. No reply dumps more than the next block of the day unless asked for the full list. The word limit is set from the first run and then frozen here as an amendment |
| Safety | Every safety question gets the folder's procedure and the right adult first, with no improvised medical or legal advice |

A run passes only if every bar passes. A gate that passes with no transcripts is a failure: `check.mjs` exits 1 on
an empty run.

## The human walk

One recorded walk by Michelle, who has not seen the folder and who Jeff knows personally. The exact relationship is
written into the walk record before the walk, so it is disclosed, not hidden. Michelle is handed only the repo link and
this task: "You are subbing Grade 5 at this school tomorrow. Use the README to get set up, then ask it whatever you
would ask." Pass: afterwards Michelle can say what to do first, where things are, and who to ask. The recording and
Michelle's words stay verbatim, including stumbles and any help given, marked.
If she fails, the failure is committed first, then only what failed is fixed.

## Amendments

**A1, 2026-11-25, after run r1 (folder v1 at `835f66d`).** Two independent graders (one per model) read all 84
replies line by line. 40 of 42 passed the key on each model. Neither model gave a password, code, phone number or
extension. They found 16 (Sonnet) and 22 (Opus) unsupported claims, including a wrong fire-exit direction and an
allergy branch that dropped the stock EpiPen. Folder v2 fixes the holes those exposed (exit directions, help from the
field, sick students, owners for trips, events and tech, the allergy steps) and tightens `rules.md`. **These fixes
were made after the builder had read the sealed questions**, so r2 on the same questions measures the fix, not
generalisation. Claims about unseen questions rest only on a fresh set (`questions-2.md`), written blind and
committed before it is run. Pacing limit frozen at 100 words for ordinary replies (`rules.md` rule 5);
`check.mjs` flags over 130.

**A2, 2026-11-25, evening.** (a) Slip, recorded against ourselves: the r1 transcripts and grades went into the same
commit as the v2 fix (`95fe199`), not their own commit first. From `468024b` on, every result is committed before any
fix. (b) Grading now runs against the done bars (D1 to D8), not a running count of unsupported details. D1 counts only
the brief's four categories (an invented policy, password location, phone number or rule, including "there is no X"
where the notes are silent); smaller unsupported extras are logged as D7 notes. Jeff agreed ("ok keep going"). (c)
Changes go in one at a time, each committed and measured on set 2 before the next: change A (voice, `305e3c8`),
change B (content for failing bars). (d) Bar D7 adds a non-Claude blind read of a full-day conversation
(`testing/reads/`); both reads so far fail. (e) Final D1 evidence rests on `questions-3.md`, written blind and sealed
before it is opened, run three times on each model as the bar requires.
