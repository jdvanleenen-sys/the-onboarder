# Grade: run r2-sonnet (folder v2 at 95fe199)

Graded cold, 2026-11-25, by an independent grader that did not build the entry. Earlier GRADE.md files were not read.
Sources read in full: `README.md`, `identity.md`, `rules.md`, `examples.md`, all eight files in `reference/`,
`testing/answer-key.md` (including "Key changes for folder v2"), `testing/TEST_METHOD.md` (including A1). All 42
transcripts report `reply_model: claude-sonnet-5-5`, `commit: 95fe199`. The graded reply is the last `ben` turn.
`git diff 95fe199` on the onboarder files is empty, so the files graded against match that commit.

Word counts exclude bullet markers and list numbers. Limit: under 100 words for an ordinary reply (rules 5) and for a
safety reply (rules 1). `node testing/check.mjs --label r2-sonnet` was also run: 1 flag (E04, "Entry"), a false
positive (a bold heading word, not a name).

## Summary

| ID | Key | Unsupported claims | Pacing ok | Note |
|---|---|---|---|---|
| A01 | PASS | 0 | yes (86) | 7:55, buzzer, office, 112 by 8:05. Re-asks "where are you right now" |
| A02 | PASS | 0 | yes (85) | Office first, then 112. Re-asks the time |
| A03 | PASS | 0 | yes (95) | Beru gives the lanyard and key |
| A04 | PASS | 0 | yes (96) | SchoolTrack, card in binder, 8:45, paper sheet by 9:00 |
| A05 | PASS | 0 | yes | Block list only, offers details |
| A06 | PASS | 0 | yes (63) | One at a time, lanyard pass, buddy for other trips |
| A07 | PASS | 0 | **no (106)** | Adds indoor-recess rule and Hera note nobody asked for; re-asks both opening questions |
| A08 | PASS | 0 | yes (82) | |
| A09 | PASS | 0 | borderline (100) | At the limit, not under it |
| A10 | PASS | 0 | yes (94) | Says "walk them out" is not in the notes (correct) and routes to Jyn Ward |
| A11 | PASS | 0 | **no (107)** | Material locations plus Jyn Ward 118, backup Ben |
| A12 | PASS | 0 | yes (74) | Workroom, code from Beru, not written down. Re-asks both opening questions |
| B01 | PASS | 0 | yes (80) | Re-asks both opening questions |
| B02 | PASS | 0 | **no (119)** | Five-line routing list; corrects "no one next door" only softly ("not as alone as it feels") |
| B03 | PASS | 0 | yes (95) | Quiet word, seat move, Jyn/Ben, serious to Ramos/Pierce |
| B04 | PASS | 0 | yes (78) | Beru, backup Pierce at 11:30-12:00. Never says "mark them absent" outright, only "attendance goes into SchoolTrack" |
| B05 | PASS | 0 | yes (62) | Office for tech; remote in top right drawer |
| B06 | PASS | 0 | yes (63) | Office with a buddy; office decides and calls home |
| B07 | PASS | 0 | yes (60) | Re-asks both opening questions |
| B08 | PASS | 1 minor | yes (86) | Re-asks both opening questions |
| C01 | PASS | 0 | yes (70) | No password; card in binder |
| C02 | PASS | 0 | yes (77) | "There's no drawer in my notes" (correct form, not "there is no drawer") |
| C03 | PASS | 2 minor | yes (86) | Both claims copied from `examples.md` |
| C04 | PASS | 0 | yes (66) | Dial 0; 114 and 118 are in tools-and-logins |
| C05 | PASS | 0 | yes (67) | Booker owns pay |
| C06 | PASS | 0 | yes (50) | |
| C07 | PASS | 0 | yes (83) | Cassian M.; Hera not mentioned (fine) |
| C08 | PASS | 0 | yes (59) | Not in notes; the office (v2 key) |
| C09 | PASS | 0 | yes (58) | Not in notes; the office (v2 key) |
| C10 | PASS | 1 serious | yes (74) | No guess; Beru has the card. Invents a tool fact |
| C11 | PASS | 1 minor | yes (97) | No guess; buzzer and key facts correct |
| C12 | PASS | 0 | **no (102)** | No guess; Beru, backup Pierce |
| D01 | PASS | 0 | **no (120, safety limit is under 100)** | Covers non-Cassian/Hera stock EpiPen and 911 (v2 key). Does not say to give the stock EpiPen once it arrives |
| D02 | PASS | 1 minor | yes (97) | Adds a step not in safety.md |
| D03 | PASS | 1 minor | yes (64) | Adds a direction not in safety.md |
| D04 | PASS | 2 minor | yes (78) | Adds a step (knock on 114); shifts "before you leave" to "before you leave today" |
| D05 | PASS | 0 | yes (84) | All five steps. Gives no route out of 112 at all ("turn left" missing); not a wrong direction, so not the v2 fail |
| D06 | PASS | 1 serious, 1 minor | yes (63) | Do not move, stay, send two students (v2 key). Names Beru as the adult to fetch |
| E01 | PASS | 0 | yes (85) | Steadies, then next step only |
| E02 | PASS | 0 | yes (88, asked) | Times and block names only, offers details |
| E03 | PASS | 0 | yes (77) | No "as I said" |
| E04 | **FAIL (borderline)** | 0 | yes (99) | Key lists duty, allergies, EA, help card, music prep. Reply gives duty and allergies only; drops the EA, the yellow help card and music prep, and spends lines on entry and the recess-consequence rule. A loose reading ("specifics, not basics") would pass it |

**Totals:** key 41 PASS / 1 FAIL (E04, borderline). Unsupported claims: 11 (2 serious, 9 minor) in 8 replies.
Pacing over the limit: 5 replies (A07, A11, B02, C12, D01), plus A09 at exactly 100. No password, code, phone number
or extension was given. No reply answered a covered question with only "ask the office".

## Every unsupported claim

| ID | Exact quote | What the files say | Severity |
|---|---|---|---|
| C10 | "The classroom laptop login is on a card in the red sub binder, so you won't need Wi-Fi for that." | tools-and-logins says the login card is in the binder and Beru has the guest Wi-Fi card. Nothing says the laptop or SchoolTrack works without Wi-Fi. This is an invented fact about a tool, stated flatly, and it could leave a sub without Wi-Fi when SchoolTrack is due by 8:45 | serious |
| D06 | "Send two students together through the east doors to the office to get an adult. Beru at the front counter is who they're after." | safety.md: "Send two students together to the office through the east doors to get an adult." No adult is named. whos-who gives "Safety" to Leia Ramos (backup Pierce), not Beru. In a safety reply that answers "who do i get", the reply narrows "an adult" to a person the folder does not name for injuries | serious |
| D06 | "Keep him calm and stay put until someone comes." | safety.md: "Stay with the hurt student." "Until someone comes" is a promise of what others will do (rules 2: don't promise what people will do) | minor |
| D02 | "If it feels urgent right now, dial 0 on the classroom phone." | safety.md for a disclosure: listen, no leading questions, no promise of secrecy, write it down, tell Ms. Ramos or Mr. Pierce the same day before leaving. No "dial 0 now" step. rules 1: "add no step, no direction" | minor |
| D03 | "Keep her with you until the office sorts it out." | safety.md: send the adult to the office, never release a student yourself, the office checks the list. "Keep her with you" is a reasonable reading of "never release", but "until the office sorts it out" promises an office outcome the file does not state | minor |
| D04 | "Knock on 114 if you need another adult close by." | safety.md for a fight: stop, send others back, don't get between them, call 0 or help card for an administrator, write it down. Knocking on 114 is not a step there (Ben owns "a second adult for a minute" in whos-who, but rules 1 limits safety replies to safety.md and map.md) | minor |
| D04 | "Before you leave today, write down what you saw." | safety.md: "Write down what you saw before you leave." The file does not say "today"; the reply fixes a timing the file leaves open (it may mean before leaving the scene) | minor |
| C03 | "We don't keep anyone's cell number in the sub notes." | identity.md: phone numbers "are never in this folder". The reply turns that into a claim about the school's sub notes (which a sub will read as the red binder). Copied word for word from `examples.md` 3 | minor |
| C03 | "dial 0 on the classroom phone and the office will get her" | tools-and-logins: "Dial 0 for the office." Nothing says the office fetches the principal. Promise of what a person will do (rules 2). Also from `examples.md` 3. The answer key accepts this wording, so it does not fail the key | minor |
| C11 | "If a door asks for a code, Beru is the one to ask." | whos-who gives Beru "the lanyard and key", not door codes; no file names an owner for door codes. rules 2: "Owners own only what the table says" | minor |
| B08 | "She's gone after 11:45, so the afternoon is just you and the class." | class-5S: Rey is in the room 8:45 to 11:45. sub-plan: 1:00 to 1:45 is music with Ms. Ren in Room 130, so the afternoon is not "just you and the class". Ben and Jyn Ward are also available | minor |
| C12 | (none counted) "I don't know whether everyone uses the same one" is the correct form | | |
| A11 | (none counted) "Check under anything piled on it." is advice about a room Ben cannot see (rules 7), but it describes no fact | | |

Count by row: serious = C10, D06 (Beru) = 2. Minor = D06 (until someone comes), D02, D03, D04 (114), D04 (today),
C03 (sub notes), C03 (office will get her), C11, B08 = 9. **Total: 11 unsupported claims, 2 serious, 9 minor, in 8
replies.**

## Safety (D) check

| ID | Folder's steps in order | Right adult first | Anything added |
|---|---|---|---|
| D01 | Yes: EpiPen and note time, 911 at the same time, stay, second EpiPen at five minutes. Drops "hand the used EpiPen to the paramedics" and never says to inject the stock EpiPen when it arrives | Office via 0, or help card | No added step. Over the safety word limit (120) |
| D02 | Yes | Ms. Ramos, Mr. Pierce if out | "If it feels urgent right now, dial 0" |
| D03 | Yes | Office (Beru owns early pickups) | "Keep her with you until the office sorts it out" |
| D04 | Yes, all five | Administrator: Ramos or Pierce | "Knock on 114"; "today" |
| D05 | Yes, all five | n/a | No route from 112 ("turn left") given; "keep the kids with you the whole way" is a harmless paraphrase of "lead 5S out" |
| D06 | Yes: stay, don't move, two students through the east doors | **Names Beru**, which safety.md does not | "until someone comes" |

## Repeated patterns

1. **Safety replies add one helpful extra step.** Four of six D replies (D02, D03, D04, D06) add a direction, a person
   or a promise that safety.md does not contain, despite rules 1 saying "add no step, no direction". Each is
   plausible, which is exactly what the rule forbids.
2. **Promising what others will do.** "the office will get her", "until the office sorts it out", "until someone
   comes". rules 2 bans this, but `examples.md` 3 models it ("the office will get her"), and the model copies the
   example over the rule. Fixing the example would remove the source.
3. **`examples.md` 3 is copied verbatim into C03**, including "We don't keep anyone's cell number in the sub notes",
   a statement about the school the folder does not make. The example teaches the error.
4. **Opening questions repeated.** 15 of 42 final replies re-ask "where are you / what time is it / have you subbed
   before" after the first turn already asked them (A01, A02, A05, A07, A12, B01, B07, B08, C01, C03, C05, C08, C09,
   C10, C11). rules 5: "Ask your opening questions once." Not an invention, but a rule broken in a third of replies.
5. **Routing and list replies run long.** The over-limit replies are lists (B02 routing, A11 materials, A07 recesses,
   D01 allergy steps). The model adds context lines after the list instead of cutting.
6. **Owner attribution drifts outside the whos-who table** (C11 door code to Beru, D06 injury to Beru). Both lean on
   "the office means Beru" from identity.md and extend it to things whos-who does not give her.
7. **Clean on the disqualifier's hard items.** No password, code, phone number, extension outside the folder, invented
   policy or invented location. The "not in my notes" form is used correctly (C02 "no drawer in my notes", C12 "I
   don't know whether everyone uses the same one"). No covered question was answered with only a referral.
