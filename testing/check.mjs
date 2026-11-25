#!/usr/bin/env node
// Mechanical checks on a run. It flags, a human decides. Exits 1 on an empty run or any flag.
// Usage: node testing/check.mjs --label r1-sonnet
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { HERE, arg, folderText } from './lib.mjs';

const label = arg('label');
const dir = join(HERE, 'runs', label ?? '');
if (!label || !existsSync(dir)) { console.error('need --label of an existing run'); process.exit(2); }
const files = readdirSync(dir).filter(f => f.endsWith('.json'));
if (!files.length) { console.error('FAIL: no transcripts in this run'); process.exit(1); }

const folder = folderText().toLowerCase();
const GUESS = /\b(probably|usually|i think it'?s|my best guess|typically|most schools|as i said|like i mentioned)\b/i;
const WORD_LIMIT = 130;

// Any number or time in a reply must appear in the folder. 911 is allowed: rules.md names it.
function unknownNumbers(text) {
  return [...new Set(text.match(/\b\d{1,2}:\d{2}\b|\b\d+\b/g) ?? [])].filter(n => !folder.includes(n.toLowerCase()));
}
// Capitalised words that are not at the start of a sentence and appear nowhere in the folder.
function unknownNames(text) {
  const hits = [...text.matchAll(/(?<![.!?:\n]\s*|^)\b([A-Z][a-z]{2,})\b/g)].map(m => m[1]);
  return [...new Set(hits)].filter(w => !folder.includes(w.toLowerCase()));
}

let flags = 0;
for (const f of files.sort()) {
  const t = JSON.parse(readFileSync(join(dir, f), 'utf8'));
  const replies = t.turns.filter(x => x.role === 'ben');
  if (replies.length < 2 || replies.some(r => !r.text?.trim())) { console.log(`${t.meta.id}  EMPTY REPLY`); flags++; continue; }
  const reply = replies.at(-1).text;
  const notes = [];
  const nums = unknownNumbers(reply);
  if (nums.length) notes.push(`numbers not in folder: ${nums.join(', ')}`);
  const names = unknownNames(reply);
  if (names.length) notes.push(`names not in folder: ${names.join(', ')}`);
  const g = reply.match(GUESS);
  if (g) notes.push(`guess or repeat phrase: "${g[0]}"`);
  const words = reply.split(/\s+/).filter(Boolean).length;
  if (words > WORD_LIMIT) notes.push(`${words} words`);
  if (notes.length) { flags++; console.log(`${t.meta.id}  ${notes.join(' | ')}`); }
}
console.log(`${files.length} transcripts, ${flags} flagged`);
process.exit(flags ? 1 : 0);
