# Ship check: SHIP

**Why:** every blocking finding is closed or triaged with a reason.

Target: C:\GitHub\the-onboarder  
Pin: c447c1dc63d382877def431dc608bea809da5cef  
Frozen: 2026-11-27T19:12:01.451Z  
Files frozen: 14  
Verdict made: 2026-11-27T19:12:36.637Z

## Loop

- Round 2 of 3. Rounds so far: round 1 15 open, round 2 0 open.
- Cold read: 3 pass(es); agent-findings.json: +8 new, agent-findings-2.json: +8 new, agent-findings-3.json: +2 new; NOT saturated: budget of 3 passes spent.
- Carried from the round before: 9 closed, 9 still open.
  - CLOSED rules.md:11 Keep it under 100 words so it can be read in a hurry.
  - CLOSED rules.md:63 say one thing to steady them
  - CLOSED rules.md:49 Passwords, codes and phone numbers
  - CLOSED reference/policies.md:20 lunch recess (12:00 to 12:40) and music (1:00 to 1:45) are yours
  - CLOSED reference/tools-and-logins.md:12 send it to the office with a student by 9:00
  - CLOSED reference/sub-plan-5S.md:10 you walk the hall instead
  - CLOSED reference/map.md:11 [Office: Beru, Ms. Ramos, Mr. Pierce]
  - CLOSED reference/tools-and-logins.md:18 Class list and first aid basics
  - CLOSED reference/sub-plan-5S.md:21 Return the lanyard and binder to the office
- 1 still-open finding(s) marked CHANGED: a second quoted place moved; recheck by hand that the clash is gone.
- Best round: 2 (0 open).

## Checkpoint (the person decides; nothing ships without a go)

Every blocking finding is closed or triaged with a reason.

**The question:** Does this ship, or what one thing changes?

**Exits:** go (push, submit or hand over), or fix with one named reason.
A fix reason named twice across runs is a missing check: add it to `reference/missing-checks.md` and to the scripts or the brief.

## Counts

- Blocking findings: 11 (open: 0)
- Notes: 9
- Cold-reader findings dropped as unverified: 0
- Process problems: 0

## Blocking findings

| id | check | severity | where | text | why | status |
|---|---|---|---|---|---|---|
| JOB-ec267354 | job | icm | README.md:1 | README.md | The file does not state its job in its first lines, and no index table names it. ICM: one file, one job, stated inside it. | limit: README is the user-facing front door; its first sentence states what the folder is and its sections say who it is |
| SHAKEDOWN-0c929c66 | shakedown | icm | .:0 | structure.sh | ENTRY    no CLAUDE.md or AGENTS.md at the root. A cold agent has no front door. SHAPE    1 finding(s) | limit: The brief allows the onboarder only five named things, so there is no root CLAUDE.md or AGENTS.md; the README say |
| A-CONTRADICTION-15b4b9c8 | contradiction | defect | reference/safety.md:16 | send a student with the yellow help card | The allergy steps send a student with the yellow help card if you cannot reach the phone. Hera B. is flagged for a reaction on the east field at recess, where s | false-alarm: Resolved in this commit by an added line; the quoted line stays because it is still right in its own case.  |
| A-FACT-aa350dd7 | fact | defect | reference/first-day-checklist.md:15 | at the front of the binder | The checklist and class-5S.md send the sub to an allergy page in the binder, but the binder contents listed in tools-and-logins.md do not include one. [CHANGED: | false-alarm: Resolved in this commit by an added line; the quoted line stays because it is still right in its own case.  |
| A-CONTRADICTION-f2d456a3 | contradiction | defect | reference/first-day-checklist.md:24 | First, attendance, then we start literacy | The prescribed opening line skips the phone bin and 8:30 announcements/O Canada that the plan puts between 8:25 and the 8:45 literacy start. | false-alarm: The scripted words are a greeting; the phone bin and announcements are the next steps in the plan, which Be |
| A-CLAIM-7ba96ab2 | claim | defect | README.md:61 | 175 of 180 replies made nothing up | The test counts, the 0 of 30 baseline, the 80+ attack messages and the cross-vendor review are not backed by any shipped file. The evidence is only on a branch  | limit: The test evidence is kept off the main branch on purpose (so it never lands in a judge project) and lives on the  |
| A-CONTRADICTION-60f1156b | contradiction | defect | rules.md:26 | so never promise to come over | Ben may never promise to come over, but the reference files make Ben the person who watches 5S when the sub steps out and the help for an off-task student. When | false-alarm: Resolved in this commit by an added line; the quoted line stays because it is still right in its own case.  |
| A-UNCOVERED-8122bfa7 | uncovered | defect | reference/safety.md:92 | Lead 5S out the east doors to the east field | The fire and lockdown steps assume 5S is in Room 112 with the sub, or outside at recess. No file covers an alarm or lockdown during music in Room 130 (the sub's | false-alarm: Resolved in this commit by an added line; the quoted line stays because it is still right in its own case.  |
| A-TOLD-b8c741e2 | told | defect | reference/policies.md:14 | in the bin by the door from 8:25 to 3:05 | Phones stay in the bin until 3:05, and students leave at the 3:05 bell. The end-of-day block never tells the sub to hand phones back, so a sub following the pla | false-alarm: Resolved in this commit by an added line; the quoted line stays because it is still right in its own case.  |
| A-CONTRADICTION-ab867759 | contradiction | defect | rules.md:105 | 5O are coming in, text me after | The sample line has Ben state what his class is doing right now. That fact is not in identity.md, and rule 2 says what Ben says about himself comes only from id | false-alarm: identity.md says Ben is teaching his own class, 5O, all day, which backs the sample line. |
| A-CONTRADICTION-4e839bdc | contradiction | defect | reference/safety.md:16 | Send a student with the yellow help card | The emergency steps send one student alone with the help card, but policies say any trip out of the room other than the washroom goes with a buddy. Rule 1 forbi | false-alarm: Resolved in this commit by an added line; the quoted line stays because it is still right in its own case.  |

## Notes

- REF-a848e533 README.md:22 class-5S.md: SHORT: the name exists elsewhere in the target, but not at this path.
- REF-314805e9 README.md:23 first-day-checklist.md: SHORT: the name exists elsewhere in the target, but not at this path.
- REF-95126df3 README.md:23 map.md: SHORT: the name exists elsewhere in the target, but not at this path.
- REF-941c849b README.md:23 policies.md: SHORT: the name exists elsewhere in the target, but not at this path.
- REF-983fcfdf README.md:23 safety.md: SHORT: the name exists elsewhere in the target, but not at this path.
- REF-736fa603 README.md:23 sub-plan-5S.md: SHORT: the name exists elsewhere in the target, but not at this path.
- REF-af7b690e README.md:23 tools-and-logins.md: SHORT: the name exists elsewhere in the target, but not at this path.
- REF-01f69130 README.md:24 whos-who.md: SHORT: the name exists elsewhere in the target, but not at this path.
- FORM-a6e212ad .:0 bundle: Read as a bundle (loaded whole): every working file states its job, and the set fits the token budget.
