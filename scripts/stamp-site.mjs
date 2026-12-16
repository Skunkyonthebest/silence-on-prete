#!/usr/bin/env node
// Ajoute un paramètre ?v=<sha> sur les CSS, src/main.js et tous les imports ES relatifs dans _site/
import fs from 'node:fs';
import path from 'node:path';

const siteDir = process.argv[2] || '_site';
const ver = (process.argv[3] || process.env.GITHUB_SHA || Date.now().toString(36)).slice(0, 8);

const indexPath = path.join(siteDir, 'index.html');
const html = fs.readFileSync(indexPath, 'utf8')
  .replace(/(href|src)="(src\/[^"]+\.(?:css|js))(?:\?v=[^"]*)?"/g, `$1="$2?v=${ver}"`)
  .replace(/(src)="(assets\/art\/[^"]+\.(?:jpg|jpeg|png|webp))(?:\?v=[^"]*)?"/g, `$1="$2?v=${ver}"`);
fs.writeFileSync(indexPath, html, 'utf8');

let jsCount = 0;
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.js')) {
      const next = fs.readFileSync(full, 'utf8')
        .replace(/(\bfrom\s+['"])(\.\.?\/[^'"]+\.js)(?:\?v=[^'"]*)?(['"])/g, `$1$2?v=${ver}$3`)
        .replace(/(\bimport\s+['"])(\.\.?\/[^'"]+\.js)(?:\?v=[^'"]*)?(['"])/g, `$1$2?v=${ver}$3`)
        .replace(/(['"])(assets\/art\/[^'"]+\.(?:jpg|jpeg|png|webp))(?:\?v=[^'"]*)?(['"])/g, `$1$2?v=${ver}$3`);
      fs.writeFileSync(full, next, 'utf8');
      jsCount++;
    }
  }
}
walk(path.join(siteDir, 'src'));
console.log(`stamp-site: ${jsCount} modules ES + index.html horodatés (?v=${ver})`);
