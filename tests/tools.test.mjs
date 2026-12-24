import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { ratio, suggest } from '../skills/accessibility/scripts/contrast.mjs';
import { fromPackageJson, fromRequirements, lookalike, plain } from '../skills/dependencies/scripts/check-packages.mjs';
import { decide, risk } from '../skills/guard/scripts/guard.mjs';
import { scan } from '../skills/security-audit/scripts/find-secrets.mjs';

const tool = p => fileURLToPath(new URL(`../skills/${p}`, import.meta.url)), box = mkdtempSync(join(tmpdir(), 'rstack-test-'));
const run = (p, args, options = {}) => spawnSync(process.execPath, [tool(p), ...args], { encoding: 'utf8', ...options });
after(() => rmSync(box, { recursive: true, force: true }));

test('contrast matches known WCAG values', () => {
  assert.equal(ratio('#000', '#ffffff'), 21);
  assert.equal(ratio('#777777', '#fff').toFixed(2), '4.48');
  assert.ok(ratio(suggest('#777777', '#ffffff', 4.5), '#ffffff') >= 4.5);
  assert.ok(ratio(suggest('#444444', '#222222', 4.5), '#222222') >= 4.5);
  const r = run('accessibility/scripts/contrast.mjs', ['#777777', '#ffffff']);
  assert.equal(r.status, 1); assert.match(r.stdout, /FAIL {2}4\.47:1/);
  assert.equal(run('accessibility/scripts/contrast.mjs', ['#777777', '#ffffff', '--large']).status, 0);
  assert.equal(run('accessibility/scripts/contrast.mjs', ['blue', '#fff']).status, 2);
});

test('package names are read from manifests, without private or local ones', () => {
  const pkg = JSON.stringify({ dependencies: { react: '^19', '@corp/ui': '1', local: 'file:../x', alias: 'npm:@scope/real@2', fork: 'someone/fork#main' }, devDependencies: { vitest: '*' } });
  assert.deepEqual(fromPackageJson(pkg, '@corp:registry=https://npm.corp.test/'), ['react', '@scope/real', 'vitest']);
  assert.deepEqual(fromRequirements('requests==2.0 # http\nFlask[async]>=3\n-r other.txt\ngit+https://x.test/y\n./local\n\nuvicorn'), ['requests', 'Flask', 'uvicorn']);
  assert.equal(lookalike('npm', 'loadsh'), 'lodash');
  for (const known of ['lodash', 'preact', 'nuxt']) assert.equal(lookalike('npm', known), undefined, known);
  assert.deepEqual([plain('npm', '@a/b@1.2'), plain('npm', 'react@19'), plain('pypi', 'Flask[async]>=3'), plain('pypi', 'Typing_Extensions')], ['@a/b', 'react', 'flask', 'typing-extensions']);
  assert.equal(lookalike('pypi', 'reqeusts'), 'requests');
  assert.match(run('dependencies/scripts/check-packages.mjs', ['--npm', 'left-pad', '--dry-run']).stdout, /Would send 1 name/);
});

// put together at run time, so that this file holds nothing that looks like a key
const fake = { aws: 'AKIA' + 'Q3EGRX7N'.repeat(2), stripe: 'sk_' + 'live_' + 'a1B2c3D4'.repeat(3), url: 'postgres://app:' + 'hunter2hunter2' + '@db.internal/x' };

test('secrets are found and never shown in full', () => {
  for (const [kind, value] of Object.entries(fake)) { const hit = scan(`const k = ${value}`); assert.ok(hit, kind); assert.ok(!hit.shown.includes(value.slice(5))); }
  assert.ok(scan(`password: "${'correct' + 'horsebattery'}"`));
  assert.ok(scan('x '.repeat(11000) + fake.aws), 'far into a long line');
  assert.ok(scan(`{password: "your_password_here", db_password: "${'hunter2' + 'hunter2x'}"}`), 'after a placeholder');
  const start = Date.now(); for (const s of ['a-', 'a', 'token ', 'a://b:']) scan(s.repeat(2e5 / s.length)); assert.ok(Date.now() - start < 2000, `slow on long lines: ${Date.now() - start} ms`);
  for (const fine of ['password = "your_password_here"', 'const token = process.env.TOKEN', 'apiKey: "${API_KEY_FROM_ENV}"', 'postgres://user:<password>@host/db', 'tokenizer = "a b"']) assert.equal(scan(fine), undefined, fine);
});

test('secrets are found in past commits', () => {
  const repo = join(box, 'repo'), git = (...a) => assert.equal(spawnSync('git', ['-C', repo, '-c', 'user.name=t', '-c', 'user.email=t@example.test', ...a]).status, 0, a.join(' '));
  mkdirSync(repo); git('init', '-q'); writeFileSync(join(repo, 'a.env'), `KEY=${fake.aws}\n`); git('add', '.'); git('commit', '-qm', 'one');
  assert.match(run('security-audit/scripts/find-secrets.mjs', [repo]).stdout, /a\.env:1 {2}AWS key id/);
  writeFileSync(join(repo, 'a.env'), 'KEY=\n'); git('commit', '-qam', 'two');
  const now = run('security-audit/scripts/find-secrets.mjs', [repo]); assert.equal(now.status, 0); assert.match(now.stdout, /Past commits were not searched/);
  const past = run('security-audit/scripts/find-secrets.mjs', [repo, '--history']); assert.equal(past.status, 1); assert.match(past.stdout, /a\.env {2}AWS key id/); assert.ok(!past.stdout.includes(fake.aws));
});

test('guard stops risky commands and lets ordinary ones through', () => {
  const risky = ['rm -rf src', 'rm src -rf', 'git push origin :main', 'git checkout -f main', 'find . -exec rm {} +', 'npx prisma migrate reset', 'supabase db reset', 'rails db:drop', 'cd x && rm -fr .', 'rm --recursive y', 'Remove-Item -Recurse -Force x', 'rd /s /q x', 'find . -name a -delete', 'git reset --hard HEAD~1', 'git -C x clean -fd', 'git checkout -- .', 'git checkout .', 'git restore a.js',
    'git push --force', 'git push -f origin main', 'git push origin +main', 'git push --force-with-lease', 'git branch -D x', 'git stash drop', 'psql -c "DROP TABLE users"', 'psql -c "TRUNCATE users"', 'psql -c "delete from users"', 'DELETE FROM users;', 'terraform destroy', 'kubectl -n a delete pod b', 'docker system prune', 'gh repo delete a/b', 'npm publish'];
  const fine = ['rm a.txt', 'rm -f my-report.txt', 'npm run db:migrate', 'git push origin HEAD', 'git checkout feature-f', 'ls -r', 'git status', 'git push -u origin feature-f', 'git push origin fix-force', 'git checkout -b x', 'git checkout main', 'git restore --staged a.js', 'git reset HEAD a', 'git clean -n', 'npm run build', "psql -c \"delete from users where id = 1\"", 'docker ps', 'git branch -d x', 'grep -r delete src', 'echo done'];
  for (const c of risky) assert.ok(risk(c), `should ask: ${c}`);
  for (const c of fine) assert.equal(risk(c), undefined, `should pass: ${c}`);
});

test('guard keeps edits inside the chosen folder', () => {
  const project = join(box, 'project'); mkdirSync(join(project, 'src'), { recursive: true }); mkdirSync(join(project, 'src-other'));
  const edit = file => decide({ tool_input: { file_path: file }, cwd: project }, project);
  assert.equal(edit(join(project, 'other.js')), undefined, 'no limit yet');
  assert.equal(run('guard/scripts/guard.mjs', ['limit', project, 'src']).status, 0);
  assert.equal(edit(join(project, 'src', 'new', 'a.js')), undefined);
  assert.equal(edit('src/a.js'), undefined);
  assert.equal(edit(join(project, 'src', '..notes')), undefined);
  for (const f of [join(project, 'other.js'), join(project, 'src-other', 'a.js'), join(project, 'src', '..', 'b.js'), '../x']) assert.equal(edit(f)?.[0], 'deny', f);
  assert.notEqual(run('guard/scripts/guard.mjs', ['limit', project, 'typo']).status, 0);
  run('guard/scripts/guard.mjs', ['limit', project]); assert.equal(edit(join(project, 'other.js')), undefined, 'cleared');
});

test('guard answers in the form Claude Code expects, and asks when it cannot tell', () => {
  const hook = input => { const r = run('guard/scripts/guard.mjs', ['hook'], { input, env: { ...process.env, CLAUDE_PROJECT_DIR: box } }); return r.stdout && JSON.parse(r.stdout).hookSpecificOutput; };
  assert.equal(hook(JSON.stringify({ tool_input: { command: 'ls' } })), '');
  assert.deepEqual(hook(JSON.stringify({ tool_input: { command: 'echo rstack-guard-check' } })), { hookEventName: 'PreToolUse', permissionDecision: 'deny', permissionDecisionReason: 'rstack guard is on' });
  assert.equal(hook(JSON.stringify({ tool_input: { command: 'rm -rf x' } })).permissionDecision, 'ask');
  assert.equal(hook('not json').permissionDecision, 'ask');
});
