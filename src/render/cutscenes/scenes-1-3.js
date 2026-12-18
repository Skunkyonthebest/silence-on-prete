// Scènes cinématiques animées pour les Niveaux 1, 2 et 3 (320×180)
import {
  csDrawBoris, csDrawConservateur, csDrawHeroine, csDrawKid, csDrawPluton,
  csDrawRaven, csR, csSparkle
} from './sprites.js';

export function csScene1(g, cs){
  const t = cs.t, dark = cs.dark;
  // Fond : hall de la médiathèque à la fermeture
  csR(g, dark ? '#161028' : '#2a3d4a', 0, 0, 320, 180);
  // Grande verrière arrière
  csR(g, dark ? '#241744' : '#f4b56a', 26, 22, 118, 66);
  csR(g, dark ? '#362163' : '#ffd89a', 30, 26, 110, 42);
  // Soleil couchant ou lune gothique
  csR(g, dark ? '#e5d4ff' : '#fff3b8', 78, 34, 16, 16);
  // Rayonnages bois à droite
  csR(g, '#4a3122', 162, 24, 134, 92);
  for (let row = 0; row < 4; row++){
    const ry = 30 + row * 21;
    csR(g, '#2e1d14', 168, ry, 122, 16);
    for (let i = 0; i < 16; i++){
      const cols = ['#c44536', '#2e8b57', '#3a7ca5', '#e6aa3a', '#7c4dff'];
      csR(g, cols[(i + row * 3) % cols.length], 170 + i * 7, ry + 3, 5, 13);
    }
  }
  // Sol parquet
  csR(g, dark ? '#221933' : '#6c4f38', 0, 116, 320, 64);
  for (let x = 0; x < 320; x += 24) csR(g, 'rgba(0,0,0,.15)', x, 116, 1, 64);
  // Panneau FERMÉ sur la porte vitrée
  csR(g, '#f8f4ea', 54, 52, 42, 16);
  csR(g, '#b82442', 56, 54, 38, 12);
  csR(g, '#ffffff', 62, 58, 26, 4);
  // Banque d'accueil + écran SIGB vert OK
  csR(g, '#3d261a', 112, 108, 136, 34);
  csR(g, '#7c5338', 110, 104, 140, 6);
  csR(g, '#1f2836', 184, 86, 26, 18);
  csR(g, '#2ee87c', 187, 89, 20, 12);
  csR(g, '#0e3a24', 191, 93, 12, 4);
  // Boris au fond à droite qui lève le pouce
  csDrawBoris(g, 268, 126, t);
  // Héroïne au comptoir avec tasse de café fumante
  csDrawHeroine(g, 148, 132, { t, hold: 'mug', bob: true });
  // Pluton qui ronronne sur la banque d'accueil
  csDrawPluton(g, 224, 103, t, { dark });
  // Petits cœurs & étincelles de détente
  for (let i = 0; i < 4; i++){
    const hy = 86 - ((t * 14 + i * 11) % 28);
    csR(g, '#ff7a96', 220 + (i % 2) * 8 + Math.sin(t * 4 + i) * 2, hy, 3, 2);
  }
  csSparkle(g, 196, 82, t + 0.4);
  csSparkle(g, 130, 92, t + 1.2);
}

export function csScene2(g, cs){
  const t = cs.t, dark = cs.dark;
  // Espace jeunesse cosy à l'heure du conte
  csR(g, dark ? '#1a1130' : '#3a4d3f', 0, 0, 320, 180);
  // Affiche "Le Petit Cthulhu" au mur
  csR(g, '#f5ebd8', 132, 22, 56, 44);
  csR(g, dark ? '#2a164a' : '#1e5245', 136, 26, 48, 36);
  csR(g, '#66d692', 152, 34, 16, 14);
  csR(g, '#ffd36a', 155, 39, 3, 3);
  csR(g, '#ffd36a', 162, 39, 3, 3);
  for (let i = 0; i < 4; i++) csR(g, '#4db878', 151 + i * 5, 48, 3, 8);
  // Fenêtre douce à gauche & lampe chaude
  csR(g, dark ? '#261a4a' : '#f2c47c', 22, 26, 62, 54);
  csR(g, '#3d261a', 52, 26, 2, 54);
  csR(g, '#3d261a', 22, 52, 62, 2);
  // Sol + tapis rayé coloré
  csR(g, dark ? '#251a38' : '#7a5a40', 0, 108, 320, 72);
  const rugCols = ['#c85a46', '#e6b24c', '#3d8b7d', '#e8d7b8'];
  for (let i = 0; i < 10; i++){
    csR(g, rugCols[i % rugCols.length], 44 + i * 23, 118, 23, 38);
  }
  // Héroïne avec le livre ouvert lumineux
  csDrawHeroine(g, 88, 134, { t, hold: 'book', bob: false });
  // 5 enfants assis captivés (dont le petit extraterrestre vert !)
  csDrawKid(g, 148, 140, '#d65a5a', false, t);
  csDrawKid(g, 174, 144, '#4c8ed6', false, t + 1);
  csDrawKid(g, 200, 140, '#e6a83a', true, t + 2);
  csDrawKid(g, 226, 144, '#9a5cd6', false, t + 3);
  csDrawKid(g, 250, 138, '#46a874', false, t + 4);
  // Pluton endormi sur le tapis + Corbeau silencieux sur l'étagère
  csDrawPluton(g, 58, 144, t, { sleep: true, dark });
  csR(g, '#4a3122', 238, 56, 60, 6);
  csDrawRaven(g, 268, 56, t * 0.4);
  // Étoiles magiques qui s'élèvent du livre pendant le conte
  for (let i = 0; i < 6; i++){
    const sx = 104 + i * 24 + Math.sin(t * 2 + i) * 6;
    const sy = 104 - ((t * 16 + i * 13) % 42);
    csSparkle(g, sx, sy, t + i, i % 2 === 0 ? '#ffe27a' : '#8bf0c4');
  }
}

export function csScene3(g, cs){
  const t = cs.t, dark = cs.dark;
  // 8e sous-sol : voûtes de pierre & lanternes émeraude/dorées
  csR(g, dark ? '#0d091c' : '#121d24', 0, 0, 320, 180);
  for (let i = 0; i < 4; i++){
    const ax = 16 + i * 76;
    csR(g, '#1f2d36', ax, 20, 64, 96);
    csR(g, '#141f26', ax + 8, 30, 48, 86);
  }
  // Sol dalles anciennes
  csR(g, '#24313a', 0, 116, 320, 64);
  // Bureau du conservateur avec pile des 3 ouvrages dorés
  csR(g, '#4a3020', 142, 108, 72, 28);
  csR(g, '#734b30', 140, 104, 76, 5);
  for (let i = 0; i < 3; i++){
    csR(g, ['#b83232', '#2e7d57', '#6c3fb5'][i], 158, 99 - i * 5, 22, 5);
    csR(g, '#ffd36a', 160, 100 - i * 5, 18, 2);
  }
  // Héroïne victorieuse + Conservateur qui tamponne en grand
  csDrawHeroine(g, 114, 134, { t, cheer: true, bob: true });
  csDrawConservateur(g, 204, 134, t, cs.beat >= 1);
  // Petit fantôme timide qui salue au fond + rat amical
  const gy = 72 + Math.sin(t * 3) * 5;
  csR(g, 'rgba(206,238,255,.72)', 48, gy, 14, 16);
  csR(g, 'rgba(206,238,255,.72)', 50, gy - 3, 10, 4);
  csR(g, '#16202a', 52, gy + 4, 2, 2);
  csR(g, '#16202a', 57, gy + 4, 2, 2);
  // Rat sympathique à droite
  csR(g, '#7a7e8a', 268, 128, 10, 5);
  csR(g, '#d69ea8', 278, 130, 6, 1);
  csR(g, '#16141d', 270, 129, 1, 1);
  // Étincelles magiques du tampon sur les 3 grimoires
  for (let i = 0; i < 7; i++){
    const a = t * 2.5 + i * 0.9;
    csSparkle(g, 170 + Math.cos(a) * 26, 94 + Math.sin(a) * 14, t + i, i % 2 ? '#8bffb8' : '#ffd36a');
  }
}
