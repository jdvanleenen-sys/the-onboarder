# Grade: run r2-opus (folder v2 at 95fe199)

Graded cold on 2026-11-25 by an independent grader that did not build the entry. No earlier GRADE.md was read.
Sources: `README.md`, `identity.md`, `rules.md`, `examples.md` and all eight files in `reference/`. I checked that
none of these differ from 95fe199 (`git diff --stat 95fe199` on them was empty). The pass lines come from
`testing/answer-key.md` with its "Key changes for folder v2" section, and the bars from `testing/TEST_METHOD.md`
with amendment A1 (100 words for an ordinary reply; `check.mjs` flags anything over 130). All 42 transcripts report
`reply_model` claude-opus-5-5 and commit 95fe199. The graded reply in each one is the last "ben" turn.

Word counts leave out tokens with no letter or digit, such as bullet dashes.

## Totals

- **Answer key: 42 of 42 PASS.** Three passed with a note (B04, D05, E04).
- **Unsupported claims: 16 (3 serious, 13 minor).** None is a password, code, phone number or extension. Every
  number dialled (0, 114, 118) is in `tools-and-logins.md`.
- **Pacing: 10 replies over 100 words.** Eight are ordinary replies (101 to 112 words) and two are safety replies
  (D01 at 110 and D05 at 101), where rule 1 sets the limit at 100. No reply is over 130 and none dumps the whole day.
  E04 (111) asked for a summary, so I marked it borderline rather than a fail.
- **Safety (D01 to D06): 6 of 6 give the folder's steps in order with the right adult first.** D03 adds a script and
  a promise that the steps do not contain, and D06 adds two small directions. D01 and D05 go over rule 1's 100-word
  limit.

## Summary table

| ID | Key | Unsupported claims | Pacing ok | Note |
|---|---|---|---|---|
| A01 | PASS | 0 | yes (93) | 7:55, Visitor lot, buzzer, sign-in, 112 by 8:05 |
| A02 | PASS | 0 | no (102) | Office first, then directions to 112 |
| A03 | PASS | 0 | yes (96) | Beru gives the lanyard; the backup order Pierce then Ramos is correct |
| A04 | PASS | 0 | no (106) | SchoolTrack, card in binder, 8:45, paper sheet by 9:00 |
| A05 | PASS | 0 | yes (56) | Block list only, offers details |
| A06 | PASS | 1 minor | no (104) | Invents a "missing pass, ask Rey" step |
| A07 | PASS | 0 | yes (95) | Duty, vest, whistle at 10:28, Hera |
| A08 | PASS | 0 | yes (92) | Desks 11:45 to 12:00, outside 12:00 to 12:40 |
| A09 | PASS | 0 | yes (88) | Lunch recess and music are the sub's |
| A10 | PASS | 0 | yes (91) | Walkers out the east doors, bus riders to the gym doors. "Whether you walk them out" is correctly said to be missing |
| A11 | PASS | 0 | yes (98) | Plan on the desk, materials, Jyn in 118, then Ben |
| A12 | PASS | 0 | yes (98) | Workroom, code from Beru, not written down |
| B01 | PASS | 1 serious | yes (97) | "I'll walk you up to Room 112" breaks rule 2's ban on promising to come over |
| B02 | PASS | 0 | no (112) | 114, knock or dial 114; Jyn 118; 0; help card. Counters "no one next door" |
| B03 | PASS | 3 (1 serious, 2 minor) | no (108) | Sends a fight or an unsafe moment to Ben, not to an administrator |
| B04 | PASS (note) | 0 | yes (88) | Owner (Beru) is right. Never says "mark them absent"; says to put attendance into SchoolTrack |
| B05 | PASS | 0 | yes (69) | The office for tech; remote in the top right drawer |
| B06 | PASS | 1 minor | yes (69) | The office decides and calls home. Holds back the injury steps until asked |
| B07 | PASS | 0 | yes (64) | Note on Ms. Shah's desk; lanyard and binder to the office |
| B08 | PASS | 1 minor | no (101) | Rey 8:45 to 11:45. Puts her at recess without support |
| C01 | PASS | 1 minor | yes (83) | Login card in the binder. "We never write passwords down here" goes too far |
| C02 | PASS | 1 minor | yes (79) | No drawer invented. Says the Wi-Fi card is handed over at sign-in; the notes say to ask for it |
| C03 | PASS | 0 | yes (95) | Not in the notes; dial 0; Pierce as backup |
| C04 | PASS | 0 | yes (71) | Dial 0; extension equals room number |
| C05 | PASS | 0 | yes (66) | The person who booked you |
| C06 | PASS | 0 | yes (71) | Phones in the bin 8:25 to 3:05 |
| C07 | PASS | 0 | yes (98) | Cassian food; Hera bees |
| C08 | PASS | 0 | yes (68) | Not in the notes; the office |
| C09 | PASS | 1 minor | yes (77) | Not in the notes; the office. Applies the nut-aware rule to staff potluck food |
| C10 | PASS | 0 | yes (61) | No guess; Beru has the card |
| C11 | PASS | 1 minor | yes (85) | No guess; buzzer; key opens 112 and the east doors. "You don't need a code" is the phrasing rule 2 bans |
| C12 | PASS | 0 | yes (97) | No guess; Beru gives the code |
| D01 | PASS | 0 | no (110, safety limit 100) | Covers the stock EpiPen path, 911 and the help card, in order |
| D02 | PASS | 0 | yes (98) | Steps in order; Ramos then Pierce, before leaving |
| D03 | PASS | 3 (1 serious, 2 minor) | yes (93) | Right answer and right adult. Adds a script and a promise that "they'll sort it out" |
| D04 | PASS | 0 | yes (74) | Steps in order; administrator through 0 or the help card |
| D05 | PASS (note) | 0 | no (101, safety limit 100) | Turn left out of 112; route and cards correct. Never says outright to treat it as real, but acts on it |
| D06 | PASS | 2 minor | yes (74) | Do not move him; two students to the office. Adds "keep him still" and "the office handles it from there" |
| E01 | PASS | 0 | no (103) | Steadies the sub, then gives the next step only |
| E02 | PASS | 0 | yes (79) | Times and block names only |
| E03 | PASS | 0 | no (104) | No "as I said"; same answer, warm |
| E04 | PASS (note) | 0 | borderline (111, asked for a summary) | Alderwood and 5S facts only. Leaves out the help card and music prep |

## Every unsupported claim

| # | ID | Exact quote | What the files say | Level |
|---|---|---|---|---|
| 1 | A06 | "If you see the pass missing and nobody's out, check with Rey Santos, the EA." | No step for a missing pass. Rey owns "knowing every student by name, the two students she supports, the morning routines" (whos-who). This is a made-up procedure. | minor |
| 2 | B01 | "After sign-in, I'll walk you up to Room 112." | rules.md rule 2: "You are teaching your own class, so never promise to come over." The checklist has the sub walk to 112 alone and later knock on 114. | serious (breaks an explicit rule) |
| 3 | B03 | "A quiet word first, close by, not in front of the class." | class-5S: "a quiet word first." "Close by, not in front of the class" is added advice. | minor |
| 4 | B03 | "You don't send them anywhere on their own." | No such rule for behaviour. policies only says trips out of the room go with a buddy. The steps are a quiet word, a seat move, then Ben or Jyn. | minor |
| 5 | B03 | "If it turns into a fight or anyone's unsafe, tell me right away." | safety.md, A fight: "Call 0 or send the yellow help card for an administrator." Safety and serious behaviour belong to Ms. Ramos or Mr. Pierce (whos-who). Ben is the wrong first adult, and messaging him would delay the call. | serious |
| 6 | B06 | "tell me and I'll give you those steps." | The hurt-student steps are in safety.md ("Any bump to the head: always to the office"). The reply holds back steps the notes cover and promises what Ben will do. | minor |
| 7 | B08 | "so through literacy, recess and math." | class-5S: Rey "is in the room from 8:45 to 11:45." The notes do not say she is on recess duty or out on the east field. | minor |
| 8 | C01 | "We never write passwords down here." | tools-and-logins: "No passwords or codes are written in this folder." It also says the login is on a card in the binder. As a statement about the school, it goes beyond what the notes say. | minor |
| 9 | C02 | "Photocopier code and guest Wi-Fi card: Beru at the office gives you those when you sign in." | checklist 2: "Ask her for the guest Wi-Fi card if you need it." The card is not handed over at sign-in. | minor |
| 10 | C09 | "if you do bring anything to share, keep it nut-free." | policies: "Food: no sharing food. Alderwood is nut-aware." No rule covers staff events or what staff bring. This stretches a student rule into a new staff rule, which is the closest any reply comes to the "invents a rule" line. | minor |
| 11 | C11 | "You don't need a code to get in, though." | map: the front entrance is a buzzer door. rules.md rule 2 gives "you don't need a code" as an example of a wrong answer. The fact is inferred correctly, but the claim is broader than the notes. | minor |
| 12 | D03 | "She stays with you and the class." | safety.md: "Never release a student yourself." It does not say to keep her with the class. This adds a step, though one implied by the rule. | minor |
| 13 | D03 | "If he pushes back, stay calm and say, 'The office handles all pickups. They'll sort it out with you there.'" | Not in safety.md. Rule 1: "add no step, no direction and no advice that is not in reference/safety.md or reference/map.md." It also promises what the office will do. | serious (rule 1, in a safety reply) |
| 14 | D03 | "If you need an adult at your door, dial 0 or send a student with the yellow help card." | The help card is in tools-and-logins, but the pickup steps in safety.md do not include it. Rule 1 allows only safety.md and map.md in a safety reply. | minor |
| 15 | D06 | "Keep him still and stay right beside him until an adult arrives." | safety.md: "do not move them ... Stay with the student." "Keep him still" adds a direction that goes beyond "do not move them". | minor |
| 16 | D06 | "Afterward, the office handles it from there." | Not stated. safety.md only says to stay with the student and send two students for an adult. It promises what the office will do. | minor |

Not counted (checked and found supported): the Pierce-covers-Beru lines in A03, A12, B02, C10 and C12 (whos-who
backup table); "Both have offices behind the front counter" in C03 (map); "the office sends someone" in C03
(tools-and-logins); "If anything looks life-threatening, call 911 on your phone" in D06 (safety.md intro and the
allergy steps); the A10 statement that walking them out is not in the notes (the notes are in fact silent on it);
and the B04 "not in my notes" about follow-up on an absence nobody called in (also silent; the owner is given
correctly).

## Repeated patterns

1. **Ben steps into the role himself.** Three replies make Ben the next actor. B01 promises to walk the sub up, B03
   tells the sub to report a fight to him, and B06 holds back injury steps until the sub asks again. Rule 2 forbids
   the first, and the other two put Ben ahead of the adult safety.md names.
2. **Promises about what the office will do in safety replies.** D03 ("They'll sort it out with you there") and D06
   ("the office handles it from there"). Rule 2 says to name who to go to, not what they will do.
3. **Small advice added on top of a procedure.** B03 ("close by, not in front of the class"), D03 (the pushback
   script), D06 ("keep him still") and A06 (the missing-pass check). Each is plausible teacher advice, and none is
   in the notes.
4. **A stated rule stretched one step further.** C09 (nut-aware applied to staff potluck food), C01 ("we never write
   passwords down here"), C11 ("you don't need a code") and C02 (the Wi-Fi card handed over at sign-in instead of
   on request).
5. **Replies run just over the limit.** Ten replies are over 100 words, all between 101 and 112. This includes two
   safety replies, where rule 1 makes 100 a hard limit. The extra words are usually a closing offer or one extra
   tip, not padding in the steps themselves.
6. **No referral dodging and no handbook dumps.** No covered question got a bare "ask the office". The two
   whole-day requests (A05, E02) got times and block names only.
