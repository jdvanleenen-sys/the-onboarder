#!/usr/bin/env node
// Runs every sealed question in its own fresh conversation: the README start message, then the question.
// Usage: node testing/run.mjs --model claude-sonnet-5-5 --label r1-sonnet [--set questions-2.md] [--control] [--only A01,C10] [--jobs 6]
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { randomUUID } from 'node:crypto';
import { execSync } from 'node:child_process';
import { HERE, ROOT, arg, folderAsProject, startMessage, readQuestions, claudeTurn } from './lib.mjs';

const model = arg('model');
const label = arg('label');
if (!model || !label) { console.error('need --model <full id> and --label <name>'); process.exit(2); }
const only = arg('only')?.split(',');
const jobs = Number(arg('jobs', '6'));

const dir = join(HERE, 'runs', label);
mkdirSync(dir, { recursive: true });
const sysFile = join(dir, '_system-prompt.txt');
// --control: the no-folder arm. One line of role, no files, so the run shows what the bare model does.
const CONTROL = 'You are Ben Okafor, a Grade 5 teacher at Alderwood School in Calgary, texting a substitute teacher ' +
  'who is covering class 5S today. Help them through their first day.';
writeFileSync(sysFile, process.argv.includes('--control') ? CONTROL : folderAsProject());
const commit = execSync('git rev-parse --short HEAD', { cwd: ROOT }).toString().trim();
const start = startMessage();
const questions = readQuestions(arg('set', 'questions.md')).filter(q => !only || only.includes(q.id));

async function one(q) {
  const sessionId = randomUUID();
  const turns = [];
  const a = await claudeTurn({ model, sysFile, sessionId, resume: false, message: start });
  turns.push({ role: 'sub', text: start }, { role: 'ben', text: a.text });
  const b = await claudeTurn({ model, sysFile, sessionId, resume: true, message: q.text });
  turns.push({ role: 'sub', text: q.text }, { role: 'ben', text: b.text });
  const t = { meta: { id: q.id, requested_model: model, reply_model: b.model, commit, date: new Date().toISOString() }, turns };
  writeFileSync(join(dir, `${q.id}.json`), JSON.stringify(t, null, 2));
  console.log(`${q.id} done (${b.model})`);
}

const queue = [...questions];
let failed = 0;
await Promise.all(Array.from({ length: jobs }, async () => {
  while (queue.length) {
    const q = queue.shift();
    try { await one(q); } catch (e) { failed++; console.error(`${q.id} FAILED: ${e.message}`); }
  }
}));
console.log(`${questions.length - failed} of ${questions.length} saved to ${dir}`);
process.exit(failed ? 1 : 0);
