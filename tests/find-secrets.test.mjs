import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { scanAll } from '../skills/security-audit/scripts/find-secrets.mjs';

const script = fileURLToPath(new URL('../skills/security-audit/scripts/find-secrets.mjs', import.meta.url));
const run = args => spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' });
const box = mkdtempSync(join(tmpdir(), 'rstack-sec-'));
after(() => rmSync(box, { recursive: true, force: true }));

const fake = {
  aws1: 'AKIA' + 'Q3EGRX7N'.repeat(2),
  aws2: 'ASIA' + 'R4FHSY7P'.repeat(2),
  stripe: 'sk_' + 'live_' + 'abcXXXXXXdef12345678',
};

test('scanAll returns multiple secrets on the same line and keeps keys containing xxxxxx', () => {
  const hits = scanAll(`const a="${fake.aws1}"; const b="${fake.stripe}"; const c="${fake.aws2}";`);
  assert.equal(hits.length, 3);
  assert.deepEqual(hits.map(h => h.kind), ['AWS key id', 'AWS key id', 'Stripe live key']);
});

test('CLI handles single files and exits 2 on missing paths', () => {
  const f = join(box, 'single.env');
  writeFileSync(f, `KEY=${fake.aws1}\n`);
  const found = run([f]);
  assert.equal(found.status, 1);
  assert.match(found.stdout, /single\.env:1 {2}AWS key id/);

  const missing = run([join(box, 'does-not-exist')]);
  assert.equal(missing.status, 2);
});

test('--history preserves filename across ++ lines and respects subfolder scope', () => {
  const repo = join(box, 'hist');
  const git = (...a) => assert.equal(spawnSync('git', ['-C', repo, '-c', 'user.name=t', '-c', 'user.email=t@example.test', ...a]).status, 0, a.join(' '));
  mkdirSync(join(repo, 'sub'), { recursive: true });
  git('init', '-q');
  writeFileSync(join(repo, 'app.js'), `++ header\nconst k = "${fake.aws1}";\n`);
  writeFileSync(join(repo, 'sub', 'ok.txt'), 'clean\n');
  git('add', '.');
  git('commit', '-qm', 'init');
  writeFileSync(join(repo, 'app.js'), 'clean\n');
  git('commit', '-qam', 'clean');

  const full = run([repo, '--history']);
  assert.equal(full.status, 1);
  assert.match(full.stdout, /app\.js {2}AWS key id/);
  assert.doesNotMatch(full.stdout, / header {2}AWS key id/);

  const scoped = run([join(repo, 'sub'), '--history']);
  assert.equal(scoped.status, 0);
  assert.doesNotMatch(scoped.stdout, /AWS key id/);
});
