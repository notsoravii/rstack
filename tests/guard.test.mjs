import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { decide, risk } from '../skills/guard/scripts/guard.mjs';

const script = fileURLToPath(new URL('../skills/guard/scripts/guard.mjs', import.meta.url));
const run = args => spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' });
const box = mkdtempSync(join(tmpdir(), 'rstack-guard-'));
after(() => rmSync(box, { recursive: true, force: true }));

test('risk catches destructive git and uppercase PowerShell variants', () => {
  const risky = [
    'git restore --staged --worktree a.js',
    'git restore --worktree --staged .',
    'git push -fu origin main',
    'git push origin -d feat',
    'git push -d origin feat',
    'git clean --force',
    'git branch --delete --force feat',
    'git branch -fD x',
    'git branch -df x',
    'git switch -f main',
    'git switch --discard-changes main',
    'RM -RF x',
  ];
  for (const c of risky) assert.ok(risk(c), `should ask: ${c}`);
  assert.equal(risk('git restore --staged a.js'), undefined);
  assert.equal(risk('git branch -d feat'), undefined);
});

test('limit rejects a file and decide checks file_path when command is empty', () => {
  const proj = join(box, 'proj');
  mkdirSync(join(proj, 'src'), { recursive: true });
  const file = join(proj, 'note.txt');
  writeFileSync(file, 'hello');

  assert.notEqual(run(['limit', proj, 'note.txt']).status, 0);
  assert.equal(run(['limit', proj, 'src']).status, 0);
  const res = decide({ tool_input: { command: '', file_path: file }, cwd: proj }, proj);
  assert.equal(res?.[0], 'deny');
});
