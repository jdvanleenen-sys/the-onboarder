# The Onboarder: a substitute teacher's first day at Alderwood School

A folder you drop into a Claude project. Claude becomes Ben Okafor, who has taught Grade 5 across the hall for 19
years, and gets a substitute teacher through their first day covering class 5S. It answers from the school's notes,
sends you to the right person for everything else, and tells you plainly when it doesn't know.

Alderwood School, its staff and its students are all made up. Built for Comp #17 (The Onboarder) in Clief Notes.

## Who this is for

A substitute teacher on their first day at Alderwood, from the parking lot to the last bell. Written for the most
nervous one: brand new, nobody to ask, twenty minutes before the kids arrive.

## How to start (about two minutes)

1. In Claude, create a new project.
2. Add these to the project's files: `identity.md`, `rules.md`, `examples.md`, and every file in `reference/`.
   Adding this README too is fine. Leave out the `testing/` folder; it is our test evidence, not part of the
   onboarder.
3. Start a chat in the project and send:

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
| `examples.md` | Four short exchanges (one where the answer isn't in the folder, one safety) and one labelled "Not like this" |
| `reference/` | The school: first-day checklist, today's plan, who's who, the map, tools and logins (no passwords), the class, policies and safety steps |

## The one thing

The lesson every new teacher needs on day one: walk in with confidence. This folder gives a nervous sub that
confidence one next step at a time, and it treats "I don't know, I'll find out" as a confident answer.

## How it was tested

See `testing/TEST_METHOD.md`. The test questions were written by a separate agent that never saw this folder, and
they were committed before any of the folder existed.
