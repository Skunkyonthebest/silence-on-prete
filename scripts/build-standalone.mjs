#!/usr/bin/env node
// Assemble index.html + src/render/styles/*.css + src/**/*.js en un HTML autonome jouable
import fs from 'node:fs';
import path from 'node:path';
import { minifyJs } from './minify-js.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const args = process.argv.slice(2);
const OUT_FILES = [
  path.join(ROOT, 'silence-on-prete.html'),
  ...args.filter(a => !a.startsWith('--')).map(p => path.resolve(p))
];

const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

// 1. Collecter et minifier les feuilles CSS dans l'ordre exact de index.html
const cssLinks = [...indexHtml.matchAll(/<link\s+rel="stylesheet"\s+href="(src\/[^"?]+)(?:\?[^"]*)?">/g)].map(m => m[1]);
const combinedCss = cssLinks
  .map(rel => fs.readFileSync(path.join(ROOT, rel), 'utf8'))
  .join('\n')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\s+/g, ' ')
  .replace(/\s*([{};,>~])\s*/g, '$1')
  .replace(/:\s+/g, ':')
  .trim();

// 2. Construire le graphe de dépendances des modules ES depuis src/main.js
const visited = new Set();
const order = [];

function visit(absPath) {
  const real = path.resolve(absPath);
  if (visited.has(real)) return;
  visited.add(real);
  const code = fs.readFileSync(real, 'utf8');
  for (const m of code.matchAll(/^(?:import|export)\s+[^;]+?from\s+['"]([^'"]+)['"];/gm)) {
    const dep = path.resolve(path.dirname(real), m[1]);
    visit(dep);
  }
  order.push(real);
}

// Charger runtime + data + state + utils en premier pour garantir l'initialisation des constantes
const seedFirst = [
  'src/engine/utils.js',
  'src/engine/runtime.js',
  'src/data/aura.js',
  'src/data/quests.js',
  'src/data/palette.js',
  'src/data/level1-config.js',
  'src/data/level1-patrons.js',
  'src/data/level2-config.js',
  'src/data/level3-config.js',
  'src/data/level4-config.js',
  'src/data/level5-config.js',
  'src/data/level6-config.js',
  'src/data/level6-questions.js',
  'src/data/level6-horror.js',
  'src/data/cutscenes.js',
  'src/entities/state.js',
  'src/render/canvas.js',
  'src/main.js'
];
for (const rel of seedFirst) visit(path.join(ROOT, rel));

function stripModuleSyntax(code) {
  return code
    .replace(/^import\s+[^;]+?from\s+['"][^'"]+['"];\n?/gm, '')
    .replace(/^export\s*\{[^}]*\}(?:\s*from\s*['"][^'"]+['"])?;\n?/gm, '')
    .replace(/^export\s+(?=(?:const|let|var|function)\b)/gm, '')
    .trim();
}

const AUDIO_MIMES = { '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4', '.ogg': 'audio/ogg', '.wav': 'audio/wav' };
function collectAudioTags(code) {
  if (args.includes('--no-embed-audio')) return '';
  const seen = new Set();
  const tags = [];
  for (const m of code.matchAll(/mp3:\s*['"](assets\/audio\/[^'"]+)['"]/g)) {
    const rel = m[1];
    if (seen.has(rel)) continue;
    seen.add(rel);
    const ext = path.extname(rel), base = rel.slice(0, -ext.length);
    const liteAbs = path.join(ROOT, `${base}-lite${ext}`);
    const fullAbs = path.join(ROOT, rel);
    const chosen = (!args.includes('--full-audio') && fs.existsSync(liteAbs)) ? liteAbs : fullAbs;
    if (!fs.existsSync(chosen)) continue;
    const mime = AUDIO_MIMES[ext.toLowerCase()] || 'audio/mpeg';
    const b64 = fs.readFileSync(chosen).toString('base64').replace(/.{1,120}/g, '$&\n').trim();
    tags.push(`<script type="text/plain" data-audio="${rel}" data-mime="${mime}">\n${b64}\n</script>`);
  }
  return tags.join('\n');
}

const ART_MIMES = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };
function collectArtTags(code) {
  const seen = new Set();
  const tags = [];
  for (const m of code.matchAll(/['"](assets\/art\/[^'"]+)['"]/g)) {
    const rel = m[1];
    if (seen.has(rel)) continue;
    seen.add(rel);
    const abs = path.join(ROOT, rel);
    if (!fs.existsSync(abs)) continue;
    const mime = ART_MIMES[path.extname(rel).toLowerCase()] || 'image/jpeg';
    const b64 = fs.readFileSync(abs).toString('base64').replace(/.{1,120}/g, '$&\n').trim();
    tags.push(`<script type="text/plain" data-art="${rel}" data-mime="${mime}">\n${b64}\n</script>`);
  }
  return tags.join('\n');
}

const rawJs = order.map(abs => stripModuleSyntax(fs.readFileSync(abs, 'utf8'))).join('\n');
const combinedJs = minifyJs(rawJs);
// Validation syntaxique immédiate du bundle assemblé
new Function(combinedJs);

const audioTags = collectAudioTags(combinedJs);
const artTags = collectArtTags(combinedJs);
const assetTags = [audioTags, artTags].filter(Boolean).join('\n');

// 3. Produire le fichier HTML autonome
let outHtml = indexHtml;
// Retirer les balises Google Fonts et liens PWA externes pour le rendu autonome hors ligne
outHtml = outHtml.replace(/<link[^>]*fonts\.(?:googleapis|gstatic)\.com[^>]*>\n?/g, '');
outHtml = outHtml.replace(/<link[^>]*href="(?:manifest\.webmanifest|assets\/icon\.svg)"[^>]*>\n?/g, '');
// Remplacer les <link rel="stylesheet" href="src/..."> par un unique <style>
let styleInjected = false;
outHtml = outHtml.replace(/<link\s+rel="stylesheet"\s+href="src\/[^"]+">\n?/g, () => {
  if (styleInjected) return '';
  styleInjected = true;
  return `<style>${combinedCss}</style>\n`;
});
// Remplacer <script type="module" src="src/main.js"></script> par les blocs audio/art paresseux + l'IIFE assemblée
outHtml = outHtml.replace(
  /<script\s+type="module"\s+src="src\/main\.js(?:\?[^"]*)?"><\/script>/,
  () => `${assetTags ? assetTags + '\n' : ''}<script>\n(() => {\n'use strict';\n${combinedJs}\n})();\n</script>`
);

const bytes = Buffer.byteLength(outHtml, 'utf8');
for (const dest of OUT_FILES) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, outHtml, 'utf8');
  console.log(`Construit : ${dest} (${order.length} modules JS, ${cssLinks.length} CSS, ${bytes} octets)`);
}
