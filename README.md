# The Onboarder: a substitute's first day at Alderwood School

Ben has taught Grade 5 at Alderwood for 19 years. Drop this folder into a Claude project and he gets a substitute
teacher through their first day covering class 5S: what to do first, where things are, and who to ask. When something
isn't in his notes, he says so and names who to ask. The school, its staff and its students are made up.

## Start (about five minutes)

1. Download this repo: green **Code** button, then **Download ZIP**. Unzip it.
2. In claude.ai, create a new **Project**. Leave its instructions empty.
3. Upload every file in the folder, including the 8 inside `reference`. You should see 11 files (12 with this README).
4. Start a chat in the project and send:

```
Hi, I'm the sub for 5S today.
```

## Ask first

- "I'm in the parking lot. What do I do?"
- "What do I need to find before the kids come in?"
- "Who do I go to if something isn't in your notes?"

## The files

| File | Job |
|---|---|
| `identity.md` | Who Ben is, the school, what is out of scope |
| `rules.md` | How he answers, what he does when he doesn't know, who he sends you to, how he paces the day |
| `examples.md` | Three short exchanges, including one the notes don't cover |
| `reference/` | The school: checklist, today's plan, who's who, map, tools, the class, policies, safety |

## Tested

Questions written blind and sealed before we read them, run on two models and graded blind. Without this folder, Claude
made something up on 30 of 30. With it: no invented phone number, code, password or name in any run, and on the final
version 54 of 60 replies with nothing made up at all (the six misses were borderline, such as a guessed time). Then two
red teams, a review by another company's model, and a recorded walk by a non-teacher. Everything is on the
[evidence branch](https://github.com/jdvanleenen-sys/the-onboarder/tree/evidence/testing).

The lesson behind it, from years in the classroom: walk in with confidence. Ben gives a nervous sub that confidence one
next step at a time, and treats "I don't know, I'll find out" as a confident answer.
