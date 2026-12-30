#!/usr/bin/env node
// Checks that npm and PyPI packages exist, how old they are, and whether a name imitates a popular one.
// usage: check-packages.mjs [package.json | requirements.txt]... [--npm name...] [--pypi name...] [--skip a,b] [--dry-run]
import { existsSync, readFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const KNOWN = {
  npm: 'react react-dom preact next nuxt vue svelte express lodash axios typescript eslint prettier vite webpack jest vitest zod chalk commander dotenv moment dayjs uuid tailwindcss prisma mongoose redux rxjs playwright puppeteer openai fastify cors nodemon esbuild rollup'.split(' '),
  pypi: 'requests numpy pandas flask django fastapi pydantic sqlalchemy pytest scipy matplotlib pillow boto3 urllib3 httpx celery redis openai anthropic torch tensorflow transformers beautifulsoup4 selenium cryptography click rich uvicorn'.split(' '),
};
const YOUNG_DAYS = 30;

export function distance(a, b) { // edits between two names; a swap of neighbours counts as one
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== b[j - 1]));
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[a.length][b.length];
}
// drops versions; PyPI treats Flask and flask as one name
export const plain = (kind, name) => kind === 'npm' ? name.replace(/(.)@.*$/, '$1') : name.replace(/[\s[<>=!~;].*$/, '').toLowerCase().replace(/[-_.]+/g, '-');
export const lookalike = (kind, name) => name.length > 3 && !KNOWN[kind].includes(name) ? KNOWN[kind].find(k => k.length > 3 && distance(name, k) === 1) : undefined;

const isPublicNpmRegistry = url => {
  try { return new URL(url).hostname.toLowerCase() === 'registry.npmjs.org'; } catch { return false; }
};
const isLocalOrGitSpec = spec => /^(file|link|workspace|portal|git|github|https?)[:+]|^[\w.-]+\/[\w.-]+(#|$)/.test(spec);

export function fromPackageJson(text, npmrc = '') {
  const pkg = JSON.parse(text);
  const globalMatch = npmrc.match(/^\s*registry\s*=\s*(\S+)/gm);
  if (globalMatch) {
    const lastUrl = globalMatch.at(-1).split('=').slice(1).join('=').trim();
    if (!isPublicNpmRegistry(lastUrl)) return [];
  }
  const privateScopes = [...npmrc.matchAll(/^\s*(@[^:\s]+):registry\s*=\s*(\S+)/gm)]
    .filter(m => !isPublicNpmRegistry(m[2]))
    .map(m => m[1]);
  const out = [];
  for (const section of [pkg.dependencies, pkg.devDependencies, pkg.optionalDependencies, pkg.peerDependencies]) {
    if (!section || typeof section !== 'object') continue;
    for (const [name, spec] of Object.entries(section)) {
      if (typeof spec !== 'string' || isLocalOrGitSpec(spec)) continue;
      const target = spec.startsWith('npm:') ? plain('npm', spec.slice(4)) : name;
      if (privateScopes.includes(target.split('/')[0])) continue;
      out.push(target);
    }
  }
  return out;
}
export const fromRequirements = text => text.split(/\r?\n/)
  .map(l => l.replace(/(^|\s)#.*/, '').trim())
  .filter(l => l && !l.startsWith('-') && !/^[a-z+]+:\/\/|@\s*[a-z][a-z0-9+.-]*:\/\/|\s@\s|^[./]|\.(?:whl|tar\.gz|tgz|zip)$/i.test(l))
  .map(l => l.match(/^[A-Za-z0-9._-]+/)?.[0])
  .filter(Boolean);

async function look(kind, name) {
  const url = kind === 'npm' ? `https://registry.npmjs.org/${name.replace('/', '%2f')}` : `https://pypi.org/pypi/${encodeURIComponent(name)}/json`;
  let j;
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(20000) });
    if (r.status === 404) return { name, kind, level: 'missing', note: 'does not exist on the public registry' };
    if (!r.ok) return { name, kind, level: 'unknown', note: `registry answered ${r.status}` };
    j = await r.json();
  } catch (e) { return { name, kind, level: 'unknown', note: `could not read the registry's answer (${e.name})` }; }
  const first = kind === 'npm' ? j.time?.created : Object.values(j.releases ?? {}).flat().map(f => f.upload_time_iso_8601).sort()[0];
  const days = first ? Math.floor((Date.now() - new Date(first)) / 864e5) : null, twin = lookalike(kind, name), notes = [];
  if (days != null && days < YOUNG_DAYS) notes.push(`first published ${days} days ago`);
  if (twin) notes.push(`one typo away from "${twin}"`);
  return { name, kind, level: notes.length ? 'suspect' : 'ok', note: notes.join(', ') || (days == null ? '' : `first published ${first.slice(0, 10)}`) };
}

async function main(args) {
  const list = [], skipRaw = []; let kind = null, dry = false;
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--npm' || a === '--pypi') kind = a.slice(2);
    else if (a === '--dry-run') dry = true;
    else if (a === '--skip') {
      const next = args[++i];
      if (!next || next.startsWith('--')) throw new Error('--skip needs a comma-separated list of package names');
      next.split(',').map(s => s.trim()).filter(Boolean).forEach(n => skipRaw.push(n));
    }
    else if (a.startsWith('--')) throw new Error(`unknown option ${a}`);
    else if (existsSync(a) && basename(a) === 'package.json') { kind = null; const rc = join(dirname(a), '.npmrc'); fromPackageJson(readFileSync(a, 'utf8'), existsSync(rc) ? readFileSync(rc, 'utf8') : '').forEach(n => list.push(['npm', n])); }
    else if (existsSync(a) && a.endsWith('.txt')) { kind = null; fromRequirements(readFileSync(a, 'utf8')).forEach(n => list.push(['pypi', n])); }
    else if (kind) list.push([kind, a]);
    else if (!existsSync(a)) throw new Error(`no such file: ${a} (put names after --npm or --pypi)`);
    else throw new Error(`can't read ${a}: give a package.json or a requirements .txt file`);
  }
  const skipped = (k, n) => skipRaw.some(s => s === n || plain(k, s) === n);
  const todo = [...new Map(list.map(([k, n]) => [k, plain(k, n)]).filter(([k, n]) => !skipped(k, n)).map(x => [x.join(':'), x])).values()];
  if (!todo.length) { console.log('Nothing to check.'); return 0; }
  if (dry) { console.log(`Would send ${todo.length} name(s):\n${todo.map(([k, n]) => `  ${k}  ${n}`).join('\n')}`); return 0; }
  const found = []; for (let i = 0; i < todo.length; i += 8) found.push(...await Promise.all(todo.slice(i, i + 8).map(([k, n]) => look(k, n))));
  const count = l => found.filter(f => f.level === l).length;
  for (const f of found.filter(f => f.level !== 'ok')) console.log(`${f.level.toUpperCase().padEnd(8)} ${f.kind}  ${f.name}: ${f.note}`);
  console.log(`${found.length} checked: ${count('ok')} fine, ${count('suspect')} suspect, ${count('missing')} missing, ${count('unknown')} not checked`);
  return count('missing') || count('suspect') ? 1 : count('unknown') ? 2 : 0;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main(process.argv.slice(2)).then(c => { process.exitCode = c; }, e => { console.error(e.message); process.exitCode = 2; });
