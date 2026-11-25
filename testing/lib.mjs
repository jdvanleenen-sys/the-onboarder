// Shared pieces for run.mjs and check.mjs.
import { spawn } from 'node:child_process';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export const HERE = dirname(fileURLToPath(import.meta.url));
export const ROOT = join(HERE, '..');
const WIN_BIN = join(process.env.APPDATA ?? '', 'npm', 'node_modules', '@anthropic-ai', 'claude-code', 'bin', 'claude.exe');
const CLAUDE_BIN = process.env.CLAUDE_BIN ?? (process.platform === 'win32' && existsSync(WIN_BIN) ? WIN_BIN : 'claude');

export function arg(name, dflt) {
  const i = process.argv.indexOf('--' + name);
  return i === -1 ? dflt : process.argv[i + 1];
}

// The onboarder is every .md file at the root and in reference/. testing/ is never part of it.
export function onboarderFiles() {
  const files = readdirSync(ROOT).filter(n => n.endsWith('.md')).map(n => join(ROOT, n));
  const ref = join(ROOT, 'reference');
  readdirSync(ref).filter(n => n.endsWith('.md')).forEach(n => files.push(join(ref, n)));
  if (!files.some(f => f.endsWith('rules.md'))) throw new Error('rules.md missing: not an onboarder folder');
  return files.sort().filter(f => statSync(f).isFile());
}

export function folderAsProject() {
  const body = onboarderFiles()
    .map(p => `<file path="${relative(ROOT, p).replace(/\\/g, '/')}">\n${readFileSync(p, 'utf8')}\n</file>`)
    .join('\n\n');
  return `The user has added these files to this project's knowledge.\n\n${body}`;
}

export function folderText() {
  return onboarderFiles().map(p => readFileSync(p, 'utf8')).join('\n');
}

// The start message has one home: the first code block in README.md.
export function startMessage() {
  const m = readFileSync(join(ROOT, 'README.md'), 'utf8').match(/```[^\n]*\r?\n([\s\S]*?)\r?\n```/);
  if (!m) throw new Error('no start message code block in README.md');
  return m[1].trim();
}

export function readQuestions(file = 'questions.md') {
  const lines = readFileSync(join(HERE, file), 'utf8').split(/\r?\n/);
  const qs = lines.map(l => l.match(/^([A-Z]\d{2}) \| (.+)$/)).filter(Boolean).map(m => ({ id: m[1], text: m[2] }));
  if (!qs.length) throw new Error(`no questions parsed from ${file}`);
  return qs;
}

export function claudeTurn({ model, sysFile, sessionId, resume, message }) {
  const args = ['-p', message, '--model', model, '--system-prompt-file', sysFile, '--tools', '',
    '--output-format', 'json', '--strict-mcp-config', '--disable-slash-commands', '--setting-sources', '',
    '--exclude-dynamic-system-prompt-sections'];
  args.push(...(resume ? ['--resume', sessionId] : ['--session-id', sessionId]));
  return new Promise((resolve, reject) => {
    const p = spawn(CLAUDE_BIN, args, { cwd: ROOT, shell: false });
    let out = '', err = '';
    p.stdout.on('data', d => out += d);
    p.stderr.on('data', d => err += d);
    p.on('close', code => {
      try {
        const j = JSON.parse(out);
        if (j.is_error) return reject(new Error(j.result || 'error'));
        const usage = Object.entries(j.modelUsage ?? {}).filter(([m]) => !/haiku/i.test(m) || /haiku/i.test(model));
        usage.sort((a, b) => (b[1].outputTokens ?? 0) - (a[1].outputTokens ?? 0));
        resolve({ text: j.result, model: usage[0]?.[0] ?? model });
      } catch { reject(new Error(`exit ${code}: ${(err || out).slice(0, 400)}`)); }
    });
  });
}
