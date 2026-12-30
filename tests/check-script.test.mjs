import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('../scripts/check.mjs', import.meta.url));
const run = args => spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' });
const box = mkdtempSync(join(tmpdir(), 'rstack-check-'));
after(() => rmSync(box, { recursive: true, force: true }));

test('check.mjs validates --against arguments', () => {
  const missingArg = run(['--against']);
  assert.equal(missingArg.status, 2);
  assert.match(missingArg.stderr, /needs a folder path/);

  const missingDir = run(['--against', join(box, 'nope')]);
  assert.equal(missingDir.status, 2);
  assert.match(missingDir.stderr, /does not exist/);
});
