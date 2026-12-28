#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import https from 'node:https';
import http from 'node:http';

const root = process.cwd();
const filesToScan = [
  'src/data/sources.ts',
  'src/data/periods.ts',
  'src/data/garments.ts',
  'src/data/designers.ts',
  'landing/src/data/landingData.ts',
];

const urlRegex = /https?:\/\/[^\s'"`<>]+/g;
const urls = new Set();

function trimTrailingUnbalanced(url) {
  let clean = url.replace(/[.,;]+$/, '');
  while (clean.endsWith(')')) {
    const opens = (clean.match(/\(/g) || []).length;
    const closes = (clean.match(/\)/g) || []).length;
    if (closes > opens) {
      clean = clean.slice(0, -1);
    } else {
      break;
    }
  }
  return clean;
}

for (const rel of filesToScan) {
  const full = path.join(root, rel);
  if (!fs.existsSync(full)) continue;
  const content = fs.readFileSync(full, 'utf8');
  const matches = content.match(urlRegex) || [];
  for (const m of matches) {
    urls.add(trimTrailingUnbalanced(m));
  }
}

function checkUrl(targetUrl, redirectsLeft = 4) {
  return new Promise((resolve) => {
    const mod = targetUrl.startsWith('https') ? https : http;
    const req = mod.get(
      targetUrl,
      {
        headers: {
          'User-Agent': 'ModorLinkChecker/1.5 (+https://modor.pages.dev)',
          Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        },
        timeout: 12000,
      },
      (res) => {
        res.resume();
        const code = res.statusCode || 0;
        if (code >= 300 && code < 400 && res.headers.location && redirectsLeft > 0) {
          const next = res.headers.location.startsWith('http')
            ? res.headers.location
            : new URL(res.headers.location, targetUrl).toString();
          return checkUrl(next, redirectsLeft - 1).then(resolve);
        }
        resolve({ url: targetUrl, status: code });
      }
    );
    req.on('error', (err) => resolve({ url: targetUrl, status: 0, error: err.message }));
    req.on('timeout', () => {
      req.destroy();
      resolve({ url: targetUrl, status: 0, error: 'timeout' });
    });
  });
}

const list = Array.from(urls);
console.log(`Vérification de ${list.length} URL externes uniques...`);
const warnings = [];
const failures = [];

for (const u of list) {
  const res = await checkUrl(u);
  if (res.status >= 200 && res.status < 400) {
    console.log(`  OK (${res.status}): ${u}`);
  } else if (res.status === 403 || res.status === 429) {
    // Certains pare-feu (BnF Gallica, Met, Wikimedia rate-limit) renvoient 403/429 aux requêtes automatisées
    warnings.push(res);
    console.log(`  WARN (${res.status}): ${u}`);
  } else {
    failures.push(res);
    console.error(`  FAIL (${res.status || res.error}): ${u}`);
  }
  await new Promise((r) => setTimeout(r, 250));
}

console.log(`\nRésumé : ${list.length - warnings.length - failures.length} OK, ${warnings.length} avertissements anti-bot (403/429), ${failures.length} erreurs franches.`);
if (failures.length > 0) {
  process.exitCode = 1;
}
