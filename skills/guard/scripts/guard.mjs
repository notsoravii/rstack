#!/usr/bin/env node
// PreToolUse check for the guard skill. "hook" reads a tool call on stdin; "limit <project> [folder]" sets or clears the folder.
import { mkdirSync, readFileSync, realpathSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, isAbsolute, join, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const RISKS = [
  [/\b(?:Remove-Item|ri|rm|del|erase|rd|rmdir)\b[^|;&\n]*\s-(?:[a-z]*r[a-z]*|-recursive)\b/i, 'deletes a folder and everything in it'],
  [/\b(?:rd|rmdir|del|erase)\b[^|;&\n]*\s\/s\b/i, 'deletes a folder and everything in it'],
  [/\bfind\b[^|;&\n]*\s-(?:delete|exec(?:dir)?\s+rm)\b/, 'deletes every file it matches'],
  [/\bgit\b[^|;&\n]*\sreset\b[^|;&\n]*--(?:hard|merge)\b/, 'throws away uncommitted work'],
  [/\bgit\b[^|;&\n]*\sclean\b[^|;&\n]*\s(?:-\w*f|--force\b)/, 'deletes files git does not track'],
  [/\bgit\b[^|;&\n]*\s(?:checkout\b[^|;&\n]*\s(?:--\s|-f\b|--force\b|\.(?:\s|$))|switch\b[^|;&\n]*\s(?:-f\b|--force\b|--discard-changes\b)|restore\b(?=[^|;&\n]*(?:--worktree\b|\s-[A-Za-z]*W\b))|restore\b(?![^|;&\n]*(?:--staged\b|\s-[A-Za-z]*S\b)))/, 'throws away uncommitted changes'],
  [/\bgit\b[^|;&\n]*\spush\b[^|;&\n]*\s(?:-\w*f\w*\b|-d\b|--force|--delete|--mirror|[+:]\S)/, 'rewrites or deletes history on the server'],
  [/\bgit\b[^|;&\n]*\s(?:branch\b[^|;&\n]*\s(?:-\w*[fD]\w*\b|--delete\b[^|;&\n]*--force\b|--force\b[^|;&\n]*--delete\b)|stash\s+(?:drop|clear)\b)/, 'deletes work that may exist nowhere else'],
  [/\b(?:drop\s+(?:table|database|schema)|truncate\s+(?:table\s+)?\w)/i, 'deletes data in a database'],
  [/\b(?:migrate|db)[ :](?:reset|drop)\b/, 'empties a database'],
  [/\bdelete\s+from\s+[\w."`]+\s*(?:;|["']|$)/i, 'deletes every row in a table'],
  [/\b(?:mkfs|dd\b[^|;&\n]*\bof=|Format-Volume|Clear-Disk)/i, 'can wipe a disk'],
  [/\b(?:terraform|tofu|pulumi)\b[^|;&\n]*\sdestroy\b|\bkubectl\b[^|;&\n]*\sdelete\b|\bdocker\b[^|;&\n]*\s(?:prune|volume\s+rm)\b/, 'destroys running resources or their data'],
  [/\bgh\s+(?:repo|release)\s+delete\b/, 'deletes something on GitHub'],
  [/\b(?:npm|pnpm|yarn|cargo)\b[^|;&\n]*\spublish\b|\btwine\s+upload\b/, 'publishes a package, which can rarely be undone'],
];
export const risk = command => RISKS.find(([r]) => r.test(command))?.[1];

const store = project => join(project, '.rstack', 'guard.json');
function real(p) { // follows links, also for a file that doesn't exist yet
  try { return realpathSync.native(p); } catch { const up = dirname(p); return up === p ? p : join(real(up), basename(p)); }
}
export function outside(folder, file) { const r = relative(real(folder), real(file)); return r === '..' || /^\.\.[\\/]/.test(r) || isAbsolute(r); }

export function decide(call, project) {
  const input = call.tool_input ?? {};
  const file = input.file_path ?? input.notebook_path;
  if (typeof input.command === 'string' && (input.command.length > 0 || !file)) {
    if (input.command.trim() === 'echo rstack-guard-check') return ['deny', 'rstack guard is on'];
    const why = risk(input.command);
    return why && ['ask', `rstack guard: this ${why}.`];
  }
  if (!file) return;
  let saved; try { saved = readFileSync(store(project), 'utf8'); } catch (e) { if (e.code === 'ENOENT') return; throw e; }
  const { folder } = JSON.parse(saved);
  if (outside(folder, resolve(call.cwd ?? project, file))) return ['deny', `rstack guard: edits are limited to ${folder}.`];
}

function setLimit(project, folder) {
  if (!project) throw new Error('usage: guard.mjs limit <project> [folder]');
  if (!folder) { rmSync(store(project), { force: true }); return 'No folder limit.'; }
  const full = realpathSync.native(resolve(project, folder)); // fails if it doesn't exist, so a typo can't set a useless limit
  if (!statSync(full).isDirectory()) throw new Error(`not a folder: ${full}`);
  mkdirSync(dirname(store(project)), { recursive: true });
  writeFileSync(join(project, '.rstack', '.gitignore'), '*\n');
  writeFileSync(store(project), JSON.stringify({ folder: full }));
  return `Edits are limited to ${full}`;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [mode, ...rest] = process.argv.slice(2);
  if (mode === 'hook') {
    let answer;
    try { const call = JSON.parse(readFileSync(0, 'utf8')); answer = decide(call, process.env.CLAUDE_PROJECT_DIR || call.cwd); }
    catch (e) { answer = ['ask', `rstack guard could not check this (${e.message}).`]; } // when unsure, a person decides
    if (answer) console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: answer[0], permissionDecisionReason: answer[1] } }));
  } else if (mode === 'limit') { try { console.log(setLimit(...rest)); } catch (e) { console.error(e.message); process.exitCode = 1; } }
  else { console.error('usage: guard.mjs hook | limit <project> [folder]'); process.exitCode = 1; }
}
