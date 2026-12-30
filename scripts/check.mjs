#!/usr/bin/env node
// Checks every skill: name, description, length, links, bundled files, and the router table.
// usage: check.mjs [--against <folder>]...   (--against also looks for passages shared with another repo's Markdown)
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..'), skills = join(root, 'skills'), problems = [];
const bad = (where, what) => problems.push(`${where}: ${what}`);
function* markdown(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.name === 'node_modules' || e.name === '.git') continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* markdown(p); else if (e.isFile() && e.name.endsWith('.md')) yield p;
  }
}
const names = readdirSync(skills, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name);
const router = readFileSync(join(skills, 'rstack', 'SKILL.md'), 'utf8'), readme = readFileSync(join(root, 'README.md'), 'utf8');
let listed = 0;
for (const name of names) {
  const dir = join(skills, name), text = readFileSync(join(dir, 'SKILL.md'), 'utf8'), m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(text);
  if (!m) { bad(name, 'needs settings between --- lines at the top'); continue; }
  const field = k => new RegExp(`^${k}: (.*)$`, 'm').exec(m[1])?.[1] ?? '', description = field('description');
  if (field('name') !== name || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) bad(name, 'name must match its folder: lowercase words joined by hyphens');
  if (!description || description.length > 250) bad(name, `description is ${description.length} characters (1 to 250)`);
  if (/[<>]/.test(description) || /: /.test(description)) bad(name, 'description has a character that breaks YAML or is not allowed');
  if (field('disable-model-invocation') !== 'true') { listed += name.length + description.length; if (!/\b[Uu]se (when|for)\b/.test(description)) bad(name, 'description does not say when to use it'); }
  if (m[2].split('\n').length > 200) bad(name, 'body is longer than 200 lines');
  if (!['rstack', 'principles', 'guard'].includes(name) && !/^## Done when$/m.test(m[2])) bad(name, 'has no "Done when" section');
  if (!['rstack', 'principles'].includes(name) && !router.includes(`\`${name}\``)) bad(name, 'is missing from the rstack router');
  if (!readme.includes(`\`${name}\``)) bad(name, 'is missing from README.md');
  for (const [, file] of text.matchAll(/(?:\$\{CLAUDE_SKILL_DIR\}\/|`)((?:references|scripts)\/[\w.-]+\.\w+)/g)) if (!existsSync(join(dir, file))) bad(name, `mentions ${file}, which does not exist`);
  for (const sub of ['references', 'scripts']) if (existsSync(join(dir, sub))) for (const f of readdirSync(join(dir, sub))) if (!text.includes(`${sub}/${f}`)) bad(name, `never mentions ${sub}/${f}`);
}
for (const [, name] of router.matchAll(/`([a-z][a-z-]+)`/g)) if (!names.includes(name)) bad('rstack', `points to "${name}", which does not exist`);

const args = process.argv.slice(2), sources = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--against') {
    const dir = args[++i];
    if (!dir || dir.startsWith('--')) { console.error('--against needs a folder path'); process.exit(2); }
    if (!existsSync(dir) || !statSync(dir).isDirectory()) { console.error(`--against folder does not exist: ${dir}`); process.exit(2); }
    sources.push(dir);
  }
}
if (sources.length) {
  const SIZE = 8, runs = text => { const w = text.toLowerCase().match(/[a-z0-9']+/g) ?? []; return w.slice(0, Math.max(0, w.length - SIZE + 1)).map((_, i) => w.slice(i, i + SIZE).join(' ')); };
  const ours = new Map(); for (const f of markdown(skills)) for (const r of runs(readFileSync(f, 'utf8'))) ours.set(r, relative(root, f));
  let files = 0; const hits = new Set();
  for (const s of sources) for (const f of markdown(s)) { files++; for (const r of runs(readFileSync(f, 'utf8'))) if (ours.has(r) && !hits.has(r)) { hits.add(r); bad(ours.get(r), `shares "${r}" with ${relative(s, f)}`); } }
  console.log(`Compared ${ours.size} runs of ${SIZE} words with ${files} files: ${hits.size} shared.`);
}
problems.forEach(p => console.log(p));
console.log(`${names.length} skills, ${listed} characters of names and descriptions loaded per session, ${problems.length} problems`);
process.exitCode = problems.length ? 1 : 0;
