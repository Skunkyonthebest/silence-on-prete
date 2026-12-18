// Scènes cinématiques animées pour les Niveaux 4, 5 et 6 (320×180)
import {
  csConfetti, csDrawBoris, csDrawConservateur, csDrawHeroine,
  csDrawPluton, csDrawPresident, csDrawRaven, csR, csSparkle
} from './sprites.js';

export function csScene4(g, cs){
  const t = cs.t, dark = cs.dark;
  // Salle de réunion à 18 h 30 : écran de projection + table + chef-d'œuvre de chat colorié !
  csR(g, dark ? '#18112a' : '#2e3545', 0, 0, 320, 180);
  // Écran de vidéoprojecteur "CGCT · ALINÉA 42"
  csR(g, '#e8e2d2', 44, 22, 114, 62);
  csR(g, '#2a3a52', 48, 26, 106, 12);
  csR(g, '#c44536', 54, 44, 28, 30);
  csR(g, '#3a88a8', 88, 52, 24, 22);
  csR(g, '#4aa86c', 118, 40, 26, 34);
  // Table de réunion au premier plan
  csR(g, '#6a4830', 0, 112, 320, 68);
  csR(g, '#885f40', 0, 108, 320, 5);
  // Héroïne fière avec un clin d'œil discret
  csDrawHeroine(g, 92, 134, { t, cheer: cs.beat >= 1, bob: true });
  // Grand dessin de chat colorié brillant posé sur le dossier à droite !
  csR(g, '#fdf8ec', 164, 44, 110, 74);
  csR(g, '#28222e', 166, 46, 106, 70);
  csR(g, '#fdf8ec', 168, 48, 102, 66);
  // Chat arc-en-ciel colorié dans le cadre
  csR(g, '#f08a4b', 194, 72, 46, 32);
  csR(g, '#f6c453', 200, 58, 34, 22);
  csR(g, '#e45b78', 200, 50, 9, 10);
  csR(g, '#e45b78', 225, 50, 9, 10);
  csR(g, '#4db89c', 207, 65, 5, 5);
  csR(g, '#4db89c', 222, 65, 5, 5);
  csR(g, '#6b5ce7', 238, 76, 12, 18);
  csR(g, '#28222e', 214, 72, 6, 3);
  // Pluton curieux sous la table
  csDrawPluton(g, 138, 146, t, { dark });
  // Étincelles arc-en-ciel autour du coloriage + alerte rouge au beat 3 (N5!)
  for (let i = 0; i < 6; i++){
    csSparkle(g, 174 + i * 19, 44 + (i % 2) * 74, t + i, ['#ffd36a', '#ff7b8a', '#74d6ff'][i % 3]);
  }
  if (cs.beat >= 2 && Math.sin(t * 10) > 0){
    csR(g, 'rgba(255,64,84,.22)', 0, 16, 320, 148);
  }
}

export function csScene5(g, cs){
  const t = cs.t, dark = cs.dark;
  // Crypte gothique patrimoniale purifiée & baignée de rayons dorés
  csR(g, dark ? '#100c22' : '#142230', 0, 0, 320, 180);
  // 5 arches gothiques en arrière-plan
  for (let i = 0; i < 5; i++){
    const ax = 12 + i * 60;
    csR(g, '#233447', ax, 20, 52, 98);
    csR(g, dark ? '#181232' : '#192a3b', ax + 6, 28, 40, 90);
    // Rayon lumineux purifié
    csR(g, 'rgba(255,226,122,.10)', ax + 14, 24, 24, 100);
  }
  // Sol pierre
  csR(g, '#29394a', 0, 118, 320, 62);
  // 5 socles avec les ouvrages patrimoniaux sauvés (Mulhouse en or au centre !)
  const bCols = ['#9c3838', '#3c8c58', '#f2c14e', '#3a74a8', '#7c4ab8'];
  for (let i = 0; i < 5; i++){
    const bx = 42 + i * 54;
    csR(g, '#4a3022', bx, 108, 28, 16);
    csR(g, bCols[i], bx + 4, 96, 20, 12);
    csR(g, '#fff4cc', bx + 6, 98, 16, 3);
    if (i === 2){
      csR(g, 'rgba(255,215,90,.28)', bx - 4, 88, 36, 24);
      csSparkle(g, bx + 14, 90, t * 1.4, '#ffe27a');
    }
  }
  // Héroïne en combinaison de cosmonaute avec son spray fumant
  csDrawHeroine(g, 160, 148, { t, suit: true, hold: 'spray', cheer: true, bob: true });
  // Lucioles dorées inoffensives qui s'envolent
  for (let i = 0; i < 10; i++){
    const lx = (i * 33 + Math.sin(t * 2 + i) * 16 + 20) % 300 + 10;
    const ly = 114 - ((t * 18 + i * 17) % 86);
    csSparkle(g, lx, ly, t + i, i % 2 ? '#80ffe4' : '#ffe27a');
  }
}

export function csScene6(g, cs){
  const t = cs.t, dark = cs.dark || cs.darkOral;
  // Grand Final : cérémonie solennelle devant le jury + toute l'équipe de la médiathèque !
  csR(g, dark ? '#160c2b' : '#1b342b', 0, 0, 320, 180);
  // Tentures solennelles & bannière dorée
  csR(g, dark ? '#36185e' : '#7a2032', 0, 16, 46, 110);
  csR(g, dark ? '#36185e' : '#7a2032', 274, 16, 46, 110);
  csR(g, '#ffd36a', 82, 24, 156, 22);
  csR(g, dark ? '#241142' : '#142921', 85, 27, 150, 16);
  // Étoiles de la bannière
  for (let i = 0; i < 5; i++){
    csSparkle(g, 102 + i * 29, 35, t + i * 0.5, dark ? '#d094ff' : '#ffd36a');
  }
  // Tapis rouge & parquet
  csR(g, dark ? '#241838' : '#5e422e', 0, 114, 320, 66);
  csR(g, dark ? '#5b288f' : '#a8283a', 96, 114, 128, 66);
  csR(g, '#ffd36a', 96, 114, 3, 66);
  csR(g, '#ffd36a', 221, 114, 3, 66);
  // Toute l'équipe réunie : Boris, Conservateur, Président du jury, Corbeau, Pluton diplômé !
  csDrawBoris(g, 66, 134, t);
  csDrawConservateur(g, 252, 134, t, false);
  csDrawPresident(g, 198, 130, t);
  csDrawRaven(g, 214, 72 + Math.sin(t * 4) * 4, t);
  // Héroïne au centre brandissant son trophée / tampon d'or !
  csDrawHeroine(g, 150, 140, { t, hold: 'trophy', cheer: true, bob: true });
  // Pluton avec chapeau de diplômé à ses pieds
  csDrawPluton(g, 118, 144, t, { dark, gradCap: true });
  // Pluie de confettis festifs (ou runes améthyste en Dark Oral)
  csConfetti(g, t, dark, 34);
}
