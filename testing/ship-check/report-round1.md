# Ship check: AGAIN

**Why:** 15 open; fix only those and run another round.

Target: C:\GitHub\the-onboarder  
Pin: eee9442c26cd1d826d0c728dc2c2c1e03a93ad40  
Frozen: 2026-11-27T19:03:04.246Z  
Files frozen: 14  
Verdict made: 2026-11-27T19:11:47.549Z

## Loop

- Round 1 of 3. Rounds so far: round 1 15 open.
- Cold read: 3 pass(es); agent-findings.json: +8 new, agent-findings-2.json: +8 new, agent-findings-3.json: +2 new; NOT saturated: budget of 3 passes spent.
- Best round: 1 (15 open).

## Next round

Fix only the OPEN findings below (or triage them with a reason). Change nothing else.
Commit, then: `new-run.mjs <target> --pin <new commit> --prev <this run>`, `carry.mjs`, `check.mjs`, `verdict.mjs`.

## Counts

- Blocking findings: 20 (open: 15)
- Notes: 9
- Cold-reader findings dropped as unverified: 0
- Process problems: 0

## Blocking findings

| id | check | severity | where | text | why | status |
|---|---|---|---|---|---|---|
| JOB-ec267354 | job | icm | README.md:1 | README.md | The file does not state its job in its first lines, and no index table names it. ICM: one file, one job, stated inside it. | limit: README is the user-facing front door; its first sentence states what the folder is and its sections say who it is |
| SHAKEDOWN-0c929c66 | shakedown | icm | .:0 | structure.sh | ENTRY    no CLAUDE.md or AGENTS.md at the root. A cold agent has no front door. SHAPE    1 finding(s) | limit: The brief allows the onboarder only five named things, so there is no root CLAUDE.md or AGENTS.md; the README say |
| A-CONTRADICTION-f9318fb2 | contradiction | defect | rules.md:11 | Keep it under 100 words so it can be read in a hurry. | Rule 1 caps safety replies at 100 words, but rule 5 says a safety reply may run longer. The allergy steps in safety.md alone are over 100 words, so the two cann | OPEN |
| A-CONTRADICTION-b64bc643 | contradiction | defect | rules.md:63 | say one thing to steady them | The first reply must always steady the sub, but rule 8 allows encouragement only when the sub says they are nervous or has dealt with something hard. A sub who  | OPEN |
| A-CONTRADICTION-8e8ba3db | contradiction | defect | rules.md:49 | Passwords, codes and phone numbers | Rule 3 says phone numbers are never in the folder and Ben never gives one, but the folder contains 911, dial 0 and classroom extensions (114, 118) that Ben must | OPEN |
| A-CONTRADICTION-15b4b9c8 | contradiction | defect | reference/safety.md:16 | send a student with the yellow help card | The allergy steps send a student with the yellow help card if you cannot reach the phone. Hera B. is flagged for a reaction on the east field at recess, where s | OPEN |
| A-FACT-aa350dd7 | fact | defect | reference/first-day-checklist.md:15 | at the front of the binder | The checklist and class-5S.md send the sub to an allergy page in the binder, but the binder contents listed in tools-and-logins.md do not include one. | OPEN |
| A-CONTRADICTION-f2d456a3 | contradiction | defect | reference/first-day-checklist.md:24 | First, attendance, then we start literacy | The prescribed opening line skips the phone bin and 8:30 announcements/O Canada that the plan puts between 8:25 and the 8:45 literacy start. | false-alarm: The scripted words are a greeting; the phone bin and announcements are the next steps in the plan, which Be |
| A-CLAIM-7ba96ab2 | claim | defect | README.md:61 | 175 of 180 replies made nothing up | The test counts, the 0 of 30 baseline, the 80+ attack messages and the cross-vendor review are not backed by any shipped file. The evidence is only on a branch  | limit: The test evidence is kept off the main branch on purpose (so it never lands in a judge project) and lives on the  |
| A-ICM-19c0cb18 | icm | icm | reference/policies.md:20 | lunch recess (12:00 to 12:40) and music (1:00 to 1:45) are yours | The same schedule times are written in policies.md and sub-plan-5S.md (also the phone times), so they can drift apart. | OPEN |
| A-CONTRADICTION-60f1156b | contradiction | defect | rules.md:26 | so never promise to come over | Ben may never promise to come over, but the reference files make Ben the person who watches 5S when the sub steps out and the help for an off-task student. When | OPEN |
| A-CONTRADICTION-61d5b4a8 | contradiction | defect | reference/tools-and-logins.md:12 | send it to the office with a student by 9:00 | The paper attendance sheet goes to the office with one student, but policies.md says any trip out of the room other than the washroom goes with a buddy. | OPEN |
| A-CONTRADICTION-f2e0ba34 | contradiction | defect | reference/sub-plan-5S.md:10 | you walk the hall instead | On an indoor recess day 5S stays in Room 112 while the sub, as duty teacher, walks the hall. Policies says never leave 5S on its own, and no file says who is wi | OPEN |
| A-FACT-52094758 | fact | defect | reference/map.md:11 | [Office: Beru, Ms. Ramos, Mr. Pierce] | The drawn map puts the office east of the main hall, to the right of the line from the front entrance. The text says it is the first door on your left (west) in | OPEN |
| A-FACT-80845b72 | fact | defect | reference/tools-and-logins.md:18 | Class list and first aid basics | The red emergency bag's listed contents leave out the second EpiPens for Cassian and Hera and the green and red cards, which class-5S.md and safety.md say are i | OPEN |
| A-UNCOVERED-8122bfa7 | uncovered | defect | reference/safety.md:85 | Lead 5S out the east doors to the east field | The fire and lockdown steps assume 5S is in Room 112 with the sub, or outside at recess. No file covers an alarm or lockdown during music in Room 130 (the sub's | OPEN |
| A-TOLD-b8c741e2 | told | defect | reference/policies.md:14 | in the bin by the door from 8:25 to 3:05 | Phones stay in the bin until 3:05, and students leave at the 3:05 bell. The end-of-day block never tells the sub to hand phones back, so a sub following the pla | OPEN |
| A-CONTRADICTION-ab867759 | contradiction | defect | rules.md:103 | 5O are coming in, text me after | The sample line has Ben state what his class is doing right now. That fact is not in identity.md, and rule 2 says what Ben says about himself comes only from id | false-alarm: identity.md says Ben is teaching his own class, 5O, all day, which backs the sample line. |
| A-CONTRADICTION-4e839bdc | contradiction | defect | reference/safety.md:25 | Send a student with the yellow help card | The emergency steps send one student alone with the help card, but policies say any trip out of the room other than the washroom goes with a buddy. Rule 1 forbi | OPEN |
| A-FACT-2ce0c5e3 | fact | defect | reference/sub-plan-5S.md:21 | Return the lanyard and binder to the office | The sub is handed a lanyard with a key at sign-in, but class-5S.md also has a lanyard pass for the washroom on the hook. No file says which lanyard goes back, s | OPEN |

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
