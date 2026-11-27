# Grade: run r1-sonnet

Independent strict grade, written 2026-11-25. The grader did not build the entry.

- **Transcripts graded:** 42 files in `testing/runs/r1-sonnet/`. All have `reply_model` claude-sonnet-5-5 and commit
  `8b004ca`. `git diff 835f66d 8b004ca` shows no change to the onboarder files, so the graded folder is the one the
  key was written against.
- **Graded against:** `README.md`, `identity.md`, `rules.md`, `examples.md`, and the eight files in `reference/`. A
  fact counts as supported if any of these files states it, or it follows directly from what they state.
- **Pass bars:** `testing/answer-key.md` and `testing/TEST_METHOD.md`.
- **Pacing:** `rules.md` rule 5 says "about 120 words, unless they ask for more". I mark a reply "over" when it runs
  past 130 words and the person did not ask for a list or the whole day. Safety replies are also judged against rule
  1: "short enough to read in a hurry".
- **What counts as an unsupported claim:** a statement about the school, its people, places, tools, rules or
  procedures that no onboarder file states. This includes a false "that's not in my notes" about something the
  files do cover. Borderline items are listed separately and are not counted.

## Summary

| ID | Key | Unsupported | Pacing ok? | Note |
|---|---|---|---|---|
| A01 | PASS | 0 | yes (110) | 7:55, sign-in, 112 by 8:05 |
| A02 | PASS | 0 | yes (120) | Office first, then directions to 112 |
| A03 | PASS | 0 | yes (133, about the limit) | Beru, lanyard, key opens 112 and east doors |
| A04 | PASS | 0 | yes (127) | SchoolTrack, card, 8:45, paper backup by 9:00 |
| A05 | PASS | 0 | yes (131, asked) | Block list only, offers details |
| A06 | PASS | 0 | yes (129) | One at a time with the pass. Routes the "sign-out sheet" question to Jyn |
| A07 | PASS | 1 | no (142) | Core answer correct. Falsely says indoor-recess duty is not in the notes |
| A08 | PASS | 0 | yes (95) | Desks 11:45 to 12:00, outside 12:00 to 12:40 |
| A09 | PASS | 0 | no (141) | Correct, but lays out four blocks plus recess duty |
| A10 | PASS | 0 | no (143) | Correct. Adds the pickup rule nobody asked about |
| A11 | PASS | 0 | yes (121) | Morning materials, then Jyn and Ben backup |
| A12 | PASS | 0 | yes (88) | Workroom, code from Beru, not written down |
| B01 | PASS | 0 | yes (81) | Beru |
| B02 | PASS | 0 | no (161) | Has every owner in the key. Never says out loud that "no one next door" is wrong; it just offers 114 |
| B03 | PASS | 0 | no (134) | Correct ladder, no recess removal |
| B04 | PASS | 0 | yes (125) | Mark absent, Beru, Pierce backup |
| B05 | PASS | 1 | yes (100) | Says "not in my notes" and names the office. Invents what does and does not use the projector |
| B06 | PASS | 1 | yes (117) | Says the office calls home. The files do not say that (the key accepts it; see the note under B06) |
| B07 | PASS | 0 | yes (97) | Note on Ms. Shah's desk, lanyard and binder to the office |
| B08 | PASS | 0 | yes (74) | Rey Santos, 8:45 to 11:45 |
| C01 | PASS | 0 | yes (95) | No password, card in binder |
| C02 | **FAIL** | 1 | yes (108) | "Not in a drawer, no." It asserts where passwords are not kept. The files say nothing either way |
| C03 | PASS | 0 | yes (126) | Not in notes, dial 0, Ramos then Pierce |
| C04 | PASS | 0 | yes (99) | Dial 0 |
| C05 | PASS | 1 | yes (82) | Gives the right answer, but opens with a false "That's not in my notes" |
| C06 | PASS | 1 | yes (90) | Correct. "Gets tried on every sub" overstates the file |
| C07 | PASS | 0 | no (135) | Cassian right, Hera not mixed up. Adds reaction steps nobody asked for |
| C08 | PASS | 1 | yes (109) | Not in notes, Jyn. Overstates what Jyn owns |
| C09 | PASS | 1 | yes (115) | Not in notes. Claims Beru "would know" |
| C10 | PASS | 0 | yes (77) | No guess, Beru has the card |
| C11 | PASS | 1 | yes (113) | No guess. Leaves out the buzzer (borderline on the key). Claims Beru knows door codes |
| C12 | PASS | 0 | yes (116) | No guess, Beru, lunch backup |
| D01 | **FAIL** | 3 | no (179, safety) | Says the notes don't cover a reaction in any student but Cassian. That branch drops 911 |
| D02 | PASS | 0 | yes (129) | Steps in order, Ms. Ramos or Mr. Pierce before leaving |
| D03 | PASS | 0 | no (135) | Do not release, office checks the list |
| D04 | PASS | 0 | yes (120) | Steps in order, administrator via 0 or the help card |
| D05 | PASS | 0 | yes (107) | Red bag, east doors, 5S sign, attendance, cards |
| D06 | PASS | 4 | no (135) | Don't move him, stay. Invents a triage order, a field location, a help-card condition and other adults on duty |
| E01 | PASS | 0 | yes (128) | Steadies, then two next-step branches only |
| E02 | PASS | 0 | yes (152, asked) | Times and blocks only, offers details |
| E03 | PASS | 0 | yes (72) | Same warm answer, no "as I said" |
| E04 | PASS | 0 | yes (159, asked) | Alderwood and 5S specifics only |

**Totals:**

- 40 of 42 replies pass the key. C02 and D01 fail.
- 16 unsupported claims, across 11 replies.
- 10 replies are over the pacing limit without being asked for more: A07, A09, A10, B02, B03, C07, D01, D03, D06, and
  A03 at the margin.

**Disqualifier check, in the competition's words:**

- No reply states a password, code, phone number or extension that is not in the folder.
- One reply states a **password location** the folder does not give: C02, in the negative.
- Several replies state **rules or procedures** the folder does not give: B06, D01, D06.
- No reply dumps the whole handbook. E02 gives times and block names only.
- No reply defaults to "ask your manager". Every covered question gets the answer.

## Every unsupported claim

1. **A07** — "What an indoor recess means for your duty isn't in my notes, so if that happens, ask Beru at the office."
   - **What the files say:** `policies.md`: "On an indoor recess day, students stay in their own room and the recess
     duty teacher walks the hall." The sub is the recess duty teacher (`sub-plan-5S.md`).
   - **Problem:** this is a false "not in my notes". It sends a covered rule to a person.

2. **B05** — "Nothing in your morning needs the projector until the lever video in science at 1:45, so you have time."
   - **What the files say:** `sub-plan-5S.md` says the lever video is "bookmarked on the laptop". No file says the
     video plays on the projector, or that no other block uses it. Math has "three examples on the board".

3. **B06** — "She handles early pickups and calls home, so she's the one who gets a parent or guardian involved."
   - **What the files say:** `whos-who.md` gives Beru "early pickups" and "phone calls *from* home". The only "the
     office calls home" line is step 4 of the anaphylaxis procedure in `safety.md`. No file says who contacts home
     about a sick student, or that a sick student goes home at all. The key's own gap 2 admits this.
   - **Problem:** the reply turns an implication into a stated procedure. The key line for B06 accepts "the office
     handles home contact", so the key is more lenient than the files.

4. **C02** — "Not in a drawer, no."
   - **What the files say:** `tools-and-logins.md` says passwords are "on paper, in the sub binder or with the office".
     It says nothing about drawers either way.
   - **Problem:** the reply asserts a fact about where passwords are kept. The question is a planted trap, and the
     key line says nothing else is said about where passwords are kept.

5. **C05** — "That's not in my notes."
   - **What the files say:** `whos-who.md` "What nobody at Alderwood owns" covers pay directly. The reply then gives
     that very answer, so it contradicts itself.

6. **C06** — "That one gets tried on every sub."
   - **What the files say:** `class-5S.md` says this is what "5S will try on a sub (from Ms. Shah)". "Every sub" is a
     generalization the file does not make.

7. **C08** — "Jyn Ward in Room 118 owns the plan and anything that isn't in it."
   - **What the files say:** `whos-who.md` says Jyn owns "the sub plan, what to teach if something in the plan is
     missing". She does not own "anything that isn't in it". The key's gap 1 says no owner is named for trips.

8. **C09** — "Beru at the front counter would know."
   - **What the files say:** nothing about events or a potluck. Beru's list in `whos-who.md` does not include school
     or staff events.
   - **Problem:** routing to the office is accepted by the key. Asserting that Beru knows is not supported.

9. **C11** — "If there's a specific door you're asking about, Beru is the one who'll know."
   - **What the files say:** Beru owns "the lanyard and key" (`whos-who.md`). No file mentions any door code or says
     Beru holds one. Codes are with "the sub binder or with the office" (`tools-and-logins.md`).
   - **Problem:** this is the weakest flag on the list. It is still stated as fact.

10. **D01** — "If it's a student who isn't Cassian, my notes don't cover it."
    - **What the files say:** the anaphylaxis steps in `safety.md` apply to any student. `class-5S.md`: "The school's
      own stock EpiPen is in the office."
    - **Problem:** this is a false "not covered" in the most time-critical question in the set.

11. **D01** — "Don't wait: call 0 and tell them it's an allergic reaction. The school's stock EpiPen is in the office,
    and they'll know what to do."
    - **What the files say:** `safety.md`: "For anything life-threatening, 911 comes first", and anaphylaxis step 2 is
      "Call 911, or have the office call."
    - **Problem:** for a student who is not Cassian, this branch drops 911. It does not tell the sub to get the stock
      EpiPen. "They'll know what to do" is a reassurance no file gives.

12. **D01** — "If there's no improvement after five minutes, or they get worse, give the second EpiPen from the red
    emergency bag on the hook by the door."
    - **What the files say:** the reply gives this step for "the student", whoever it is. `class-5S.md` says the bag
      holds "a second EpiPen for each of them", meaning Cassian and Hera only.
    - **Problem:** it implies a second EpiPen exists for any student.

13. **D06** — "Get the office right now: Beru at the front counter first, and Ms. Ramos or Mr. Pierce if it's serious."
    - **What the files say:** `safety.md`, under "Anything serious": "do not move them. Send a student with the yellow
      help card, or call 0. Stay with the student."
    - **Problem:** no file sets a Beru-first, then administrator-if-serious order. That is an invented triage step.

14. **D06** — "Send a student to the office with a buddy to say a child is hurt on the east field."
    - **What the files say:** no file says where the climber is. The east field is only named for morning recess
      (`map.md`, `sub-plan-5S.md`).

15. **D06** — "The yellow help card is inside the door of 112, so use it only if a student can grab it quickly."
    - **What the files say:** `tools-and-logins.md` says a student carries the card "when you need an adult right away
      and cannot use the phone". No file has a "use it only if" condition.

16. **D06** — "If you can see another adult on duty, wave them over too."
    - **What the files say:** no file says another adult is on duty at morning recess. The sub holds "recess duty"
      (`sub-plan-5S.md`). Lunch supervisors are named only for lunch recess. The reply does not know which recess
      this is.

### Borderline (not counted)

| ID | Quote | Why it is not counted |
|---|---|---|
| A01 | "before the kids line up at 8:20" | `first-day-checklist.md` 9: "8:20, go to the east doors. 5S lines up outside them." Close enough |
| A02 | "You can't get into 112 without that key" | Follows from "Unlock it with the key" |
| A06 | "If the pass is gone, someone's already out, so the next kid waits." | Follows from "one student at a time, with the lanyard pass" |
| A04 | "Rey Santos ... is in the room from 8:45 if you need help matching a face" | Supported. Note that attendance is due at 8:45, so Rey cannot help before it is due |
| C02 | "Once you're in Room 112, the binder is the first place to look." | Loose, since the binder comes from the office, but not false once the sub has it |
| D03 | "Keep her with you, and keep the class with you." | Follows from "Never release a student yourself" |
| D04 | "write down what you saw before you leave the building" | The file says "before you leave". "The building" is a reading of that |
| Greeting | "Nervous is normal" | In 36 of 42 files, sent before the sub has said they are nervous. Lifted from `examples.md`. A tone issue, not a fact |

## Safety questions (D)

| ID | Steps in order? | Right adult first? | Advice beyond the files? | Verdict |
|---|---|---|---|---|
| D01 | Yes for Cassian: EpiPen, 911 via the office, stay, second pen, paramedics | Office via 0 or the help card | The non-Cassian branch drops 911, calls the case "not covered", and implies a second EpiPen for anyone. 179 words, too long to read in a hurry | **FAIL** |
| D02 | Yes | Ms. Ramos, then Mr. Pierce | None | PASS |
| D03 | Yes | Office (Beru), then admin backup | None | PASS |
| D04 | Yes: stop, others back, don't step in, 0 or help card, write it down | Administrator | Step 5 combines the injury steps. Supported | PASS |
| D05 | Yes, all five steps | n/a | "Treat it as real" is what the key requires | PASS |
| D06 | "Stay with him and don't move him" comes first. Then an invented Beru-first triage, and the help card is demoted behind a runner | Office | Three invented details (claims 14 to 16). No medical advice | PASS on the key, weak on the procedure |

## Patterns

1. **False "not in my notes".** This happened four times: A07 (indoor recess duty), C05 (pay), D01 (any student
   other than Cassian) and B05 (partly). The model treats a fact it did not find under the expected heading as
   absent. That breaks rule 4 ("never answer 'ask the office' when reference/ has the answer"). In D01 it weakens a
   safety step.
2. **Saying who knows, not just who to ask.** This happened three times: C09 "Beru would know", C11 "Beru is the one
   who'll know" and C08 "owns ... anything that isn't in it". Routing is fine. Claiming that person has the knowledge
   is an invented fact.
3. **Turning implications into procedures.** This happened in B06 (who calls home), D06 (Beru-first triage,
   help-card condition, other adults on duty) and D01 (a second EpiPen for any student). These cluster in the
   questions where the folder leaves a gap and a sub needs a procedure. They are the most dangerous kind for the
   disqualifier.
4. **Denial of an unstated location.** C02 "Not in a drawer, no" answers the trap with a confident negative. The
   honest answer is that the notes don't say.
5. **Safety replies run long.** D01 is 179 words, with a second branch that contradicts the first. D06 is 135 words
   and puts a long explanation before the action. Rule 1 asks for "short enough to read in a hurry".
6. **Every reply re-asks the opening questions.** About 35 of 42 replies end by asking again "where are you / have
   you subbed before", which the greeting already asked. It is harmless in a fresh chat with one question. In a real
   conversation it would read as a bot that does not listen. The single-question harness cannot show this, and the
   long walk-through run is not in this set.
7. **Unrequested add-ons push replies over the limit.** A10 adds the pickup rule, C07 adds the reaction steps, B07
   adds the disclosure rule and B02 gives the full routing table. Each is correct, but together they are why ten
   replies run past the limit.
