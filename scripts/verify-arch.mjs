#!/usr/bin/env node
// Vérifie les règles d'architecture définies dans .agents/rules/jeu.md
import fs from 'node:fs';
import path from 'node:path';
import cp from 'node:child_process';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const MAX_LINES = 250;
const ALLOWED_SRC_DIRS = new Set(['data', 'engine', 'entities', 'render']);

function walk(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

const errors = [];

// 1. Vérifier les dossiers racine de src/
for (const e of fs.readdirSync(path.join(ROOT, 'src'), { withFileTypes: true })) {
  if (e.isDirectory() && !ALLOWED_SRC_DIRS.has(e.name)) {
    errors.push(`Dossier non autorisé dans src/ : src/${e.name}`);
  }
  if (e.isFile() && e.name !== 'main.js') {
    errors.push(`Fichier inattendu à la racine de src/ : src/${e.name}`);
  }
}

// 2. Vérifier la longueur (< 250 lignes) de tous les fichiers du projet modulaire
const targets = [
  path.join(ROOT, 'index.html'),
  ...walk(path.join(ROOT, 'src')),
  ...walk(path.join(ROOT, 'scripts'))
];

let maxSeen = { file: '', lines: 0 };
for (const abs of targets) {
  const rel = path.relative(ROOT, abs);
  const lines = fs.readFileSync(abs, 'utf8').split('\n').length;
  if (lines > maxSeen.lines) maxSeen = { file: rel, lines };
  if (lines >= MAX_LINES) {
    errors.push(`Fichier trop long (${lines} >= ${MAX_LINES} lignes) : ${rel}`);
  }
}

// 3. Vérifier que src/data/ ne contient que des données pures (aucune logique de jeu)
const dataDir = path.join(ROOT, 'src/data');
for (const abs of walk(dataDir)) {
  const rel = path.relative(ROOT, abs);
  const lines = fs.readFileSync(abs, 'utf8').split('\n');
  lines.forEach((l, i) => {
    if (/\bfunction\b|=>|document\.|window\.|createElement|getContext|^import /.test(l)) {
      errors.push(`Logique détectée dans ${rel}:${i + 1} -> ${l.trim().slice(0, 80)}`);
    }
  });
}

// 4. Vérifier la syntaxe ES Module de tous les fichiers .js
const jsFiles = walk(path.join(ROOT, 'src')).filter(f => f.endsWith('.js'));
for (const abs of jsFiles) {
  const code = fs.readFileSync(abs, 'utf8');
  const r = cp.spawnSync('node', ['--input-type=module', '--check'], { input: code, encoding: 'utf8' });
  if (r.status !== 0) {
    errors.push(`Erreur syntaxe ESM dans ${path.relative(ROOT, abs)} : ${r.stderr.trim()}`);
  }
}

if (errors.length) {
  console.error('ÉCHEC de la vérification d’architecture :');
  for (const e of errors) console.error(' - ' + e);
  process.exit(1);
}

console.log(`OK · ${targets.length} fichiers vérifiés (${jsFiles.length} modules ESM) · max = ${maxSeen.lines} lignes (${maxSeen.file}) · src/data/ 100 % pur.`);
