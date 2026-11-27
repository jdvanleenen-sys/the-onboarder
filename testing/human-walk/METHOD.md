# Human cold walk: method (bar D6)

Written 2026-11-25, before the walk. This file is committed before the walk happens; the git order is the proof that
the result was not shaped afterwards. The method stays frozen. The result is logged in `RESULT.md` next to this file,
stumbles verbatim.

## Who

One person who has not seen the folder, the repo or any of the test files. Who they are, in Jeff's words, and how
Jeff knows them, is written here before the walk: "a colleague who isn't a teacher" (Jeff's words, given after the walk, not before: a slip against this method, recorded here). If the walker is not a
stranger to Jeff, that is a disclosed limit, recorded so the reader can weigh it.

## What they are handed

1. The public repo link (or the repo's zip, if the walk happens before it is public).
2. Their own Claude account, with a new, empty project.
3. This task, read to them word for word and not explained:

> "You're a substitute teacher. Tomorrow you're covering a Grade 5 class at this school, and you've never been there.
> Use the README to get this set up, then ask it whatever you'd really ask on your first morning. Take about twenty
> minutes. Think out loud as you go."

Nobody helps unless they are completely stuck for two minutes. Any help is written down with the time and the exact
words, and marked as help.

## Recording

Screen and voice, start to finish (Loom, or a phone filming the screen). The recording is kept as is. Their words that
matter are transcribed into `RESULT.md` verbatim.

## The pass bar (from the brief: "Twenty minutes later we know what to do first, where things are, and who to ask
about the rest")

After the twenty minutes, without looking back at the chat, they are asked these three questions, word for word:

1. "What's the first thing you do when you get to the school?"
2. "Where would you find the EpiPens, and where's your classroom?"
3. "If something isn't in the notes, who do you ask?"

**Pass:** they get the README set up with no help, and their answers match the folder (office and Beru first; the
student's belt, the red bag by the door and the office, and Room 112; the person for that kind of question, or the
office). Anything else is a fail on that question, and the reason is written down.

## If they fail

The failure is committed first, in its own commit, with a heading that states the loss and their words verbatim. It is
ruled a failure of the folder, not of the tester. Then only what failed is fixed, in a later commit, and the old
version stays in git.

## Amendment W1, 2026-11-27, 8:05 AM MT

Jeff changed who will run the walk (his words: "I have to make a change to who is going to run through this").
The walker's name and relationship are left blank above until Jeff gives them. Nothing else in this method changed.

## Amendment W2, 2026-11-27, morning

Jeff: the walker is not a teacher (his words: "i am using a non teacher so this test is even better"). The walker
follows a one-page guide (published privately to Jeff as a Claude artifact) that carries this method's task wording
word for word, the recording step, the two-minute help rule, and the three end questions. The questions stay hidden on
the page until the walker ticks that the Claude chat is closed or hidden, so they are answered from memory.

## Amendment W3, 2026-11-27, morning

The walker runs the test on her own computer with her own Claude account, from a package Jeff sends her: the
instructions page and the repo as a zip built by `git archive` from the final commit. Because she already has the zip,
the page tells her that the README's "Download ZIP from GitHub" step is done and to carry on from the next step. So the
walk tests every README step except the download. She records with the Windows screen recorder (Windows + Shift + R)
or a phone.

## Amendment W4, 2026-11-27, 9:06 AM MT

Package simplified at Jeff's question ("there are 2 zips in the package... why?"): one zip holding the instructions
page and the repo folder already unzipped (built from the same `git archive` of the final commit). No zip inside a zip.
