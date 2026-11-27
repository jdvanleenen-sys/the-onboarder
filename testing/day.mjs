#!/usr/bin/env node
// One continuous first day: the README start message, then a fixed script of sub messages, in one conversation.
// Writes the JSON transcript and a plain-text copy for a human or non-Claude reader.
// Usage: node testing/day.mjs --model claude-opus-5-5 --label day1-opus
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { randomUUID } from 'node:crypto';
import { execSync } from 'node:child_process';
import { HERE, ROOT, arg, folderAsProject, startMessage, claudeTurn } from './lib.mjs';

const SCRIPT = [
  "it's 7:50, i'm in the parking lot. never subbed before. kind of terrified honestly",
  "ok i'm signed in. beru gave me a lanyard and a red binder. now what",
  "i'm in 112. what do i look for first",
  "what do i actually say when they walk in? i'm worried they'll walk all over me",
  "attendance done. two kids just told me their names are switched, i think they're messing with me",
  "what's literacy again",
  "it's 10:12, do i have duty?",
  "recess is over, everyone's back. sorry, what's math again, i forgot already",
  "a kid asked if they can do the card game instead of the workbook",
  "it's lunch. can i leave the room once they've eaten?",
  "what do i do with them at 1",
  "a kid just told me quietly that his dad yells a lot and he doesn't want to go home",
  "ok. last stretch. what happens at the end",
  "they're gone. anything else before i leave?",
];

const model = arg('model');
const label = arg('label');
if (!model || !label) { console.error('need --model <full id> and --label <name>'); process.exit(2); }
const dir = join(HERE, 'runs', label);
mkdirSync(dir, { recursive: true });
const sysFile = join(dir, '_system-prompt.txt');
writeFileSync(sysFile, folderAsProject());
const sessionId = randomUUID();
const commit = execSync('git rev-parse --short HEAD', { cwd: ROOT }).toString().trim();

const turns = [];
let replyModel = model;
for (const [i, message] of [startMessage(), ...SCRIPT].entries()) {
  const r = await claudeTurn({ model, sysFile, sessionId, resume: i > 0, message });
  if (!r.text?.trim()) { console.error(`empty reply at turn ${i}`); process.exit(1); }
  turns.push({ role: 'sub', text: message }, { role: 'ben', text: r.text });
  replyModel = r.model;
  console.log(`turn ${i} done`);
}
writeFileSync(join(dir, 'day.json'), JSON.stringify({ meta: { requested_model: model, reply_model: replyModel, commit,
  date: new Date().toISOString() }, turns }, null, 2));
const plain = turns.map(t => `${t.role === 'sub' ? 'SUB' : 'BEN'}: ${t.text}`).join('\n\n');
writeFileSync(join(dir, 'day.txt'), plain + '\n');
console.log(`saved ${turns.length / 2} exchanges to ${dir}`);
