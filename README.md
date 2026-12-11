# Silence, on prête !

Jeu pixel art **HD-2D** de médiathèque en 6 niveaux (Mode Bibliothèque normale & **Dark Library**), optimisé pour ordinateur et téléphone (PWA installable).

## Jouer en ligne
👉 **https://skunkyonthebest.github.io/silence-on-prete/**

## Architecture
- `index.html` + `manifest.webmanifest` : point d’entrée web et PWA.
- `src/engine/` : boucle de jeu, entrées, collisions, moteur audio cinéma (`audio-fx.js`, `ambience.js`, `jukebox.js`) et super-pouvoirs.
- `src/entities/` : logique et états des personnages/niveaux.
- `src/data/` : données pures du jeu (configuration, dialogues, quêtes, pistes audio).
- `src/render/` : rendu Canvas HD-2D, éclairage volumétrique, post-traitement Bloom (`overlays/hd2d-post.js`) et styles.
- `assets/audio/` : pistes originales haute qualité (`take-back-the-night.m4a`, `take-back-night-l2.m4a`).

## Commandes locales
- `npm run verify` : vérifie la syntaxe ESM et les règles d’architecture (`< 250` lignes/fichier, `src/data/` pur).
- `npm run dev` : lance un serveur local sur le port `8765`.
- `npm run build` : reconstruit la version HTML autonome de secours (`silence-on-prete.html`).
