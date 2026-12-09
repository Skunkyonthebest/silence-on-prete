---
trigger: always_on
description: Règles d’architecture et d’organisation modulaire du code de jeu (moteur, entités, données, rendu Canvas, taille maximale des fichiers).
---

# Règles d’architecture du jeu

- **Ne mets pas tout dans `main.ts` ou `index.html`.**
- **Range le code dans ces dossiers :**
  - `src/engine/` : la boucle du jeu, le clavier/manette, les collisions.
  - `src/entities/` : le joueur, les ennemis, leurs états (`idle`, `walk`, `attack`, `hit`).
  - `src/data/` : les chiffres du jeu (vitesse, vie, niveaux) sans code de jeu.
  - `src/render/` : l’affichage sur le Canvas.
- **Garde des fichiers courts (moins de 250 lignes).**
