#!/usr/bin/env node
// WCAG contrast for pairs of hex colours, with the nearest passing text colour for pairs that fail.
// usage: contrast.mjs <text> <background> [<text> <background>]... [--large]
import { pathToFileURL } from 'node:url';

export function parse(hex) {
  const h = String(hex).trim().replace(/^#/, ''), full = h.length === 3 ? [...h].map(c => c + c).join('') : h;
  if (!/^[0-9a-f]{6}$/i.test(full)) throw new Error(`not a 3 or 6 digit hex colour: ${hex}`);
  return [0, 2, 4].map(i => parseInt(full.slice(i, i + 2), 16));
}
const toHex = rgb => '#' + rgb.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
const luminance = rgb => rgb.map(v => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4).reduce((n, v, i) => n + v * [0.2126, 0.7152, 0.0722][i], 0);
export function ratio(a, b) { const [x, y] = [luminance(parse(a)), luminance(parse(b))].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); }

/** Moves the text colour toward black or white in small steps and returns the closest one that reaches `need`. */
export function suggest(text, background, need) {
  const from = parse(text);
  for (let step = 0; step <= 100; step++) for (const end of [0, 255]) {
    const colour = toHex(from.map(v => v + (end - v) * step / 100));
    if (ratio(colour, background) >= need) return colour;
  }
}

function main(args) {
  const need = args.includes('--large') ? 3 : 4.5, colours = args.filter(a => a !== '--large');
  if (!colours.length || colours.length % 2) throw new Error('give pairs of colours: contrast.mjs <text> <background> [...] [--large]');
  let failed = 0;
  for (let i = 0; i < colours.length; i += 2) {
    const [text, background] = [colours[i], colours[i + 1]], r = ratio(text, background), pass = r >= need;
    if (!pass) failed++;
    // cut, don't round: 4.499 must not be shown as 4.5
    console.log(`${pass ? 'pass' : 'FAIL'}  ${(Math.floor(r * 100) / 100).toFixed(2)}:1  ${text} on ${background}${pass ? '' : `  (needs ${need}:1, try ${suggest(text, background, need)})`}`);
  }
  return failed ? 1 : 0;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) try { process.exitCode = main(process.argv.slice(2)); } catch (e) { console.error(e.message); process.exitCode = 2; }
