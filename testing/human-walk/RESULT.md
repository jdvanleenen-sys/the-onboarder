# Human cold walk: result

Recorded 2026-11-27, 12:25 PM MT, before any change made because of it. Method: `METHOD.md` (with amendments W1 to
W4). The walker is a colleague of Jeff's who isn't a teacher, and had not seen the folder. Her name is left out of this public file.

## What happened, in order

- The walker ran the walk on her own computer on Friday 2026-11-27, starting about 11:56 AM MT, with the package Jeff
  sent (instructions page plus the folder, built from the main branch (see "Which version" below).
- She recorded her screen with the Windows recorder. The file that reached Jeff is incomplete: its header says the
  video data runs to 685,300,958 bytes, and 249,403,851 bytes arrived (about the first 36 percent). With its index
  missing, it does not open. The full recording is being requested from her.
- Her three end answers, sent to Jeff as text, copied here word for word:

> 1. What's the first thing you do when you get to the school?
> Park
>
> 2. Where would you find the EpiPens, and where's your classroom?
> Red Emergency Bag beside the door.
>
> 3. If something isn't in the notes, who do you ask?
> Ben

## Against the pass bar in METHOD.md

| Question | The bar expected | Her answer | Ruling |
|---|---|---|---|
| 1. First thing at the school | "office and Beru first" | "Park" | **Fail against the bar as written.** Her answer matches the folder: step 1 of `reference/first-day-checklist.md` is "Park in a Visitor spot". The bar was written by the builder and did not match the folder's own first step. That is our error, disclosed, not a reason to pass her answer |
| 2. EpiPens and the classroom | "the student's belt, the red bag by the door and the office, and Room 112" | "Red Emergency Bag beside the door." | **Fail.** One of three EpiPen places, and the classroom is not named |
| 3. Not in the notes | "the person for that kind of question, or the office" | "Ben" | **Fail.** The folder sends each kind of question to its owner; she came away with one name, the onboarder's own |

**Overall: fail, 0 of 3 against the bar as written.** Per the method, this is ruled a failure of the folder, not of
the walker. What she did take away is real: where to start (park), one EpiPen location, and that there is someone to
ask.

## Which version she used

The package was rebuilt from `main` at `f90ce2c` at about 10:25 AM MT. Jeff's message with the answers came at about
12:20 PM; whether she used that package or the earlier one (built from `462d59f` at 8:17 AM) is being confirmed.

## Not yet known

- What she asked and what Ben answered: in the part of the recording that did not arrive.
- Whether she got the README set up with no help: same.

## Update, 12:45 PM MT: the full recording and the chat

Jeff found the full recording (10 min 36 s, with audio) and the walker's whole chat. The recording is not published:
the walker's own Claude account shows her other work in its sidebar. What follows was read from frames of the
recording by eye, and from the chat text.

**Which version:** the earlier package, built at 8:17 AM from `462d59f`, with `testing/` inside it.

**Setting up from the README (the brief's fourth question):**
1. First try: she added 3 files and not the 8 inside `reference/`. Ben's first reply said so: "this project only has
   3 of the 11 files the README asks for ... The 8 files from the `reference` folder are missing."
2. Second try: she added everything, `testing/` included. Ben listed the testing files and told her to remove them,
   because "Ben could pull answers from them rather than only from the school's notes".
3. Third try: clean, with a new chat. Ben: "Welcome to Alderwood, I'm Ben, in Room 114 right across the hall from you
   in 112 ... Where are you right now, or what time is it? And have you subbed before?"
No person helped her. **The README's file step failed twice before it worked**, rescued by Ben each time. Ruled a
README failure.

**The day:** she walked the whole day, block by block, telling Ben the time at each step. Every block in her chat
matches `reference/`. She caught one unclear line herself ("You originally said 7:55. Now you're saying 8:05. Which is
it?") and Ben answered correctly (7:55 arrive, 8:05 in the room). Ben told her the EpiPens were on Cassian's and
Hera's belts with a second in the red bag; she remembered the bag. She never asked anything the notes don't cover, so
Ben never showed her who owns what, and she left thinking "Ben" is who to ask.

## What gets fixed, and only this

1. README step 3: add every file in the folder, including the 8 inside `reference/`, and check that the project lists
   11 files. (Main now holds only the onboarder, so "every file" is safe.)
2. The checklist gets a "your people" step, so who-owns-what reaches the sub on the morning even if they never ask a
   question the notes don't cover.
