# Silence, on prête !

Jeu pixel art 16-bit de médiathèque en **6 niveaux**, jouable au clavier, à la souris et sur mobile, avec deux ambiances :
- **Bibliothèque normale** : accueil calme, usagers classiques et objets secrets à repérer pour débloquer l’Aura Cool Attitude et les 3 super-pouvoirs.
- **Monde de la Nuit (Gothique)** : dès qu’une musique Cool Attitude tourne, la médiathèque bascule au clair de lune (brume nocturne, chauves-souris, interface velours bordeaux & or vieilli), tout le monde danse, les super-pouvoirs s’éveillent (recharge −25 %) et les créatures de la nuit (Vampire, Loup-garou, Momie, Frankenstein, mini-monstres au Niveau 2) débarquent.

## Architecture du projet

Respecte les règles définies dans `.agents/rules/jeu.md` (chaque fichier `< 250` lignes) :

- `index.html` — Squelette HTML minimal chargeant `src/main.js`.
- `src/main.js` — Point d’entrée modulaire (24 lignes).
- `src/data/` — Données pures (vitesses, vies, niveaux, dialogues, palettes, pistes, quêtes) sans logique de jeu.
- `src/engine/` — Boucle du jeu, entrées clavier/souris/tactile, collisions, audio, Aura, juke-box et super-pouvoirs.
- `src/entities/` — État partagé et entités des 6 niveaux (usagers, enfants, rats/fantômes, réunion, champignons, gobelets).
- `src/render/` — Rendu Canvas 2D 16-bit, effets nocturnes gothiques, HUD/icônes et feuilles CSS modulaires.
- `scripts/` — `verify-arch.mjs` (vérification automatique de l’architecture) et `build-standalone.mjs` (assemblage autonome `silence-on-prete.html`).

## Commandes

```bash
# Vérifier les règles d'architecture (< 250 lignes, src/data pur, syntaxe ESM)
npm run verify

# Reconstruire la version autonome silence-on-prete.html
npm run build

# Lancer un serveur local statique pour tester index.html
npm run dev
```
