import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { fromPackageJson, fromRequirements } from '../skills/dependencies/scripts/check-packages.mjs';

const script = fileURLToPath(new URL('../skills/dependencies/scripts/check-packages.mjs', import.meta.url));
const run = args => spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' });
const box = mkdtempSync(join(tmpdir(), 'rstack-pkg-'));
after(() => rmSync(box, { recursive: true, force: true }));

test('fromPackageJson blocks private aliases, global private registries, and spoofed hostnames', () => {
  const pkg = JSON.stringify({
    dependencies: {
      'public-alias': 'npm:@corp/secret-internal@1.0.0',
      'public-ok': '^1.0.0',
      dup: '1.0.0',
      num: 123,
    },
    peerDependencies: {
      dup: 'workspace:*',
    },
  });
  assert.deepEqual(fromPackageJson(pkg, '@corp:registry=https://npm.corp.test/'), ['public-ok', 'dup']);
  assert.deepEqual(fromPackageJson(JSON.stringify({ dependencies: { internal: '1.0.0' } }), 'registry=https://npm.corp.test/'), []);
  assert.deepEqual(fromPackageJson(JSON.stringify({ dependencies: { '@corp/ui': '1.0.0' } }), '@corp:registry=https://evil.test/registry.npmjs.org/'), []);
});

test('fromRequirements skips no-space PEP 508 direct URLs and local archives', () => {
  assert.deepEqual(fromRequirements('requests==2.32\nfoo@https://evil.test/foo.whl\nbar@git+https://git.test/bar\nlocal.whl\npkg.tar.gz\nflask'), ['requests', 'flask']);
});

test('CLI handles --skip validation, PyPI normalization, and manifest switching', () => {
  assert.equal(run(['--npm', 'react', '--skip', '--dry-run']).status, 2);
  assert.equal(run(['--skip']).status, 2);

  const req = join(box, 'requirements.txt');
  writeFileSync(req, 'Flask==3.0\nTyping_Extensions==4.12\nrequests==2.32\n');
  const skipped = run([req, '--skip', 'Flask,Typing_Extensions', '--dry-run']);
  assert.equal(skipped.status, 0);
  assert.match(skipped.stdout, /Would send 1 name\(s\):\n {2}pypi {2}requests/);

  const pkg = join(box, 'package.json');
  writeFileSync(pkg, JSON.stringify({ dependencies: { zod: '^3' } }));
  const mixed = run(['--npm', 'lodash', pkg, '--dry-run']);
  assert.equal(mixed.status, 0);
  assert.match(mixed.stdout, /npm {2}lodash/);
  assert.match(mixed.stdout, /npm {2}zod/);
  assert.doesNotMatch(mixed.stdout, /package\.json/);
});
