#!/usr/bin/env node
// Looks for keys and passwords in a folder (and, with --history, in past commits). Values are never printed in full.
// usage: find-secrets.mjs [folder|file]... [--history]
import { spawn, spawnSync } from 'node:child_process';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { basename, join, relative } from 'node:path';
import { createInterface } from 'node:readline';
import { pathToFileURL } from 'node:url';

const RULES = [
  ['private key', /-----BEGIN (?:[A-Z]+ )*PRIVATE KEY(?: BLOCK)?-----/],
  ['AWS key id', /\b(?:AKIA|ASIA)[A-Z2-7]{16}\b/],
  ['GitHub token', /\b(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{60,})/],
  ['Anthropic key', /\bsk-ant-[A-Za-z0-9_-]{20,}/],
  ['OpenAI key', /\bsk-(?:proj-|svcacct-)?[A-Za-z0-9_-]{32,}/],
  ['Stripe live key', /\b[sr]k_live_[A-Za-z0-9]{16,}/],
  ['Google API key', /\bAIza[A-Za-z0-9_-]{35}/],
  ['Slack token', /\bxox[abeoprs]-[A-Za-z0-9-]{10,}/],
  ['npm token', /\bnpm_[A-Za-z0-9]{36}\b/],
  ['Supabase secret key', /\bsb_secret_[A-Za-z0-9_-]{20,}/],
  ['address with a password', /\b[a-z][a-z0-9+.-]{1,20}:\/\/[^\s:/@'"`]{1,100}:([^\s@/'"`]{6,200})@/i],
  ['password or token in code', /(?:password|passwd|secret|token|api_?key)["']?\s{0,9}[:=]\s{0,9}["'`]([^\s"'`]{12,500})["'`]/i],
];
const HARMLESS = /example|placeholder|changeme|your[_-]|dummy|<[^>]*>|\*{3,}|\$\{|\{\{|process\.env|os\.environ|^x{6,}$/i;
const SKIP = new Set(['node_modules', '.git', 'dist', 'build', '.next', 'vendor', 'target', '.venv', 'venv', '__pycache__', 'coverage']);

export function scanAll(line) {
  const hits = [];
  for (const [kind, rule] of RULES) for (const m of line.matchAll(new RegExp(rule, 'g' + rule.flags))) {
    const value = m[1] ?? m[0];
    if (HARMLESS.test(value)) continue;
    hits.push({ kind, shown: kind === 'private key' ? '(hidden)' : `${m[1] ? '' : value.slice(0, 4)}… (${value.length} characters)` });
  }
  return hits;
}
export const scan = line => scanAll(line)[0];

function* files(target, skipped) {
  let st; try { st = statSync(target); } catch { skipped.push(target); return; }
  if (st.isFile()) { yield target; return; }
  let entries; try { entries = readdirSync(target, { withFileTypes: true }); } catch { skipped.push(target); return; }
  for (const e of entries) {
    const p = join(target, e.name);
    if (e.isDirectory()) { if (!SKIP.has(e.name)) yield* files(p, skipped); } else if (e.isFile()) yield p;
  }
}
async function history(root, report) { // reads git's output line by line, so a large repo doesn't fill memory
  const git = spawn('git', ['-C', root, 'log', '--all', '-p', '-U0', '--no-color', '--no-ext-diff', '--no-textconv', '--format=commit %h', '--', '.'], { stdio: ['ignore', 'pipe', 'inherit'] });
  const ended = new Promise((ok, no) => { git.on('error', no); git.on('close', ok); });
  let commit = '', file = '', inHeader = false;
  for await (const line of createInterface({ input: git.stdout, crlfDelay: Infinity })) {
    if (line.startsWith('commit ')) { commit = line.slice(7); inHeader = false; }
    else if (line.startsWith('diff --git ')) inHeader = true;
    else if (inHeader && line.startsWith('+++ ')) file = line.replace(/^\+\+\+ (b\/)?/, '');
    else if (line.startsWith('@@ ')) inHeader = false;
    else if (!inHeader && line.startsWith('+')) for (const hit of scanAll(line.slice(1))) report(`${commit} ${file}`, hit);
  }
  if (await ended) throw new Error('git log failed, so past commits were not fully searched');
}
async function main(args) {
  const unknown = args.find(a => a.startsWith('--') && a !== '--history'); if (unknown) throw new Error(`unknown option ${unknown}`);
  const roots = args.filter(a => !a.startsWith('--'));
  if (!roots.length) roots.push('.');
  const seen = new Set(), skipped = []; let read = 0;
  const report = (where, hit) => { if (!hit) return; const line = `${where}  ${hit.kind}  ${hit.shown}`; if (!seen.has(line)) { seen.add(line); console.log(line); } };
  for (const root of roots) {
    let st;
    try { st = statSync(root); } catch { throw new Error(`no such file or folder: ${root}`); }
    const label = f => st.isFile() ? basename(f) : relative(root, f).replaceAll('\\', '/');
    for (const f of files(root, skipped)) {
      let text; try { if (statSync(f).size < 5e6) text = readFileSync(f); } catch { /* listed below */ } if (!text) { skipped.push(f); continue; }
      if (text.subarray(0, 8000).includes(0)) continue; // binary
      read++; text.toString('utf8').split('\n').forEach((l, i) => { for (const hit of scanAll(l)) report(`${label(f)}:${i + 1}`, hit); });
    }
    if (args.includes('--history')) await history(st.isFile() ? join(root, '..') : root, report);
    else if (st.isDirectory() && spawnSync('git', ['-C', root, 'rev-parse'], { stdio: 'ignore' }).status === 0) console.log('Past commits were not searched. Add --history to include them.');
  }
  console.log(`${read} files read, ${seen.size} possible secrets. A pattern scan misses unusual formats.`);
  if (skipped.length) console.log(`Not read, because they are over 5 MB or locked: ${skipped.map(f => relative(roots[0], f) || basename(f)).join(', ')}`);
  return seen.size ? 1 : 0;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main(process.argv.slice(2)).then(c => { process.exitCode = c; }, e => { console.error(e.message); process.exitCode = 2; });
