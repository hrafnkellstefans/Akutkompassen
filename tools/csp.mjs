#!/usr/bin/env node
// Content-Security-Policy for the three app pages (Vuxna, Barn, Med hem).
// GitHub Pages cannot send headers, so the policy is a <meta> tag right after <meta charset>.
// Inline scripts are allowed by their SHA-256 hash, so any edit to an inline script changes the policy:
//   node tools/csp.mjs          writes the tag into each page
//   node tools/csp.mjs --check  changes nothing; fails if a page's policy is out of date (tests run this)
// Allowed outside this site: the open-count worker (popularity-config.js) and Cloudflare Web Analytics.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
export const PAGES = ['index.html', 'barn/index.html', 'medhem/index.html'];
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const endpoint = (/AK_POPULARITY_ENDPOINT\s*=\s*'([^']*)'/.exec(read('popularity-config.js')) || [])[1] || '';
const origin = endpoint ? new URL(endpoint).origin : '';

export function inlineHashes(html) {
  const out = [];
  for (const m of html.matchAll(/<script(\s[^>]*)?>([\s\S]*?)<\/script>/g)) {
    const attrs = m[1] || '';
    if (/\ssrc=/.test(attrs)) continue;
    const type = (/\stype="([^"]*)"/.exec(attrs) || [])[1];
    if (type && !/^(text\/javascript|module)$/i.test(type)) continue; // JSON data blocks never run
    out.push(`'sha256-${crypto.createHash('sha256').update(m[2], 'utf8').digest('base64')}'`);
  }
  return out;
}
export function policy(html) {
  return [
    "default-src 'self'",
    `script-src 'self' ${[...inlineHashes(html), 'https://static.cloudflareinsights.com'].join(' ')}`.replace(/\s+/g, ' '),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    `connect-src 'self' ${origin} https://cloudflareinsights.com`.replace(/\s+/g, ' '),
    "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-src 'none'",
  ].join('; ');
}
const TAG = /<meta http-equiv="Content-Security-Policy" content="[^"]*">/;
export function withPolicy(html) {
  const tag = `<meta http-equiv="Content-Security-Policy" content="${policy(html.replace(TAG, ''))}">`;
  if (TAG.test(html)) return html.replace(TAG, tag);
  if (!html.includes('<meta charset="utf-8">')) throw new Error('no <meta charset="utf-8">');
  return html.replace('<meta charset="utf-8">', '<meta charset="utf-8">' + tag);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const check = process.argv.includes('--check');
  const stale = [];
  for (const p of PAGES) {
    const html = read(p), next = withPolicy(html);
    if (next !== html) { stale.push(p); if (!check) fs.writeFileSync(path.join(root, p), next); }
  }
  if (check && stale.length) { console.error('CSP out of date in: ' + stale.join(', ') + ' – run node tools/csp.mjs'); process.exit(1); }
  console.log(check ? 'CSP up to date.' : `CSP written: ${stale.length ? stale.join(', ') : 'no changes'}.`);
}
