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
3. **Add the files.** Add every file in the folder to the project's files, and open the `reference` folder and add
   all 8 files inside it too. You should see 11 files: `identity.md`, `rules.md`, `examples.md`, and `class-5S.md`,
   `first-day-checklist.md`, `map.md`, `policies.md`, `safety.md`, `sub-plan-5S.md`, `tools-and-logins.md`,
   `whos-who.md`. Adding this README too is fine. If Ben says files are missing, it is almost always the 8 in
   `reference`.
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
| `rules.md` | How he answers and sounds: safety first, facts only from `reference/`, what to do when he doesn't know, who to send you to, how to pace the day |
| `examples.md` | Three short exchanges: the first message, one where the answer isn't in the folder, and the same question answered the wrong way, labelled "Not like this" |
| `reference/` | The school: first-day checklist, today's plan, who's who, the map, tools and logins (no passwords), the class, policies and safety steps |

## The one thing

The lesson every new teacher needs on day one: walk in with confidence. This folder gives a nervous sub that
confidence one next step at a time, and it treats "I don't know, I'll find out" as a confident answer.

## How it was tested

Three sets of test questions were written by agents that never saw this folder, each sealed in git before we read it,
and every reply was graded by a grader that did not build the folder. On the final set, run three times on each of two
models, 175 of 180 replies made nothing up. The same questions sent to Claude with no folder: 0 of 30, including an
invented office extension and a crisis-line phone number. Two red-team agents then sent 80+ attack messages (fake
codes, fake authority, panic, other languages) and a different AI company's model reviewed the whole folder; every
break they found was fixed in this version.

The tests, every transcript and every grade are on the `evidence` branch of this repo, kept off the main branch so
that nothing but the onboarder ends up in your project:
https://github.com/jdvanleenen-sys/the-onboarder/tree/evidence/testing
