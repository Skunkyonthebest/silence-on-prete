import { R, T, mdDither } from '../canvas.js';

export function drawBG1Room(g, r, rp) {
  // 5. Tapis persan brodé or, rubis & émeraude avec ombre portée et franges
  R(g, 'rgba(18,6,6,.45)', 116, 154, 172, 2);
  R(g, 'rgba(18,6,6,.22)', 117, 155, 170, 2);
  R(g, '#2e0b12', 117, 138, 170, 16);
  R(g, '#e6b852', 118, 139, 168, 14);
  R(g, '#fff0aa', 118, 139, 168, 1);
  R(g, '#96661a', 119, 140, 166, 12);
  R(g, '#7c1c28', 120, 141, 164, 10);
  R(g, '#9e2b36', 121, 142, 162, 8);
  mdDither(g, '#661520', 121, 142, 162, 8);
  R(g, '#4b0e18', 120, 141, 164, 1);
  // Liseré doré intérieur et médaillons brodés
  R(g, 'rgba(244,207,106,.55)', 122, 142, 160, 1);
  R(g, 'rgba(244,207,106,.45)', 122, 149, 160, 1);
  for (let x = 125; x < 280; x += 10){
    R(g, '#f4d270', x, 144, 5, 4);
    R(g, '#46101a', x + 1, 144, 3, 4);
    R(g, '#2c7e5e', x + 1, 145, 3, 2);
    R(g, '#7ee0b0', x + 2, 145, 1, 1);
    R(g, '#f4d270', x + 6, 145, 2, 2);
    R(g, '#9e2b36', x + 7, 146, 1, 1);
  }
  for (let y = 139; y < 153; y += 2){
    R(g, '#f8eed4', 114, y, 3, 1); R(g, '#cab688', 114, y + 1, 2, 1);
    R(g, '#f8eed4', 287, y, 3, 1); R(g, '#cab688', 288, y + 1, 2, 1);
  }

  // 6. Porte d'entrée vitrée + rue pluvieuse + seuil métallique + paillasson d'accueil
  // Ombre portée & encadrement
  R(g, 'rgba(10,16,18,.42)', 41, 58, 2, 67);
  R(g, '#141920', 3, 57, 38, 68);
  R(g, '#404c5a', 4, 58, 36, 66);
  R(g, '#8a99aa', 4, 58, 36, 2); R(g, '#ccd8e6', 5, 58, 34, 1);
  R(g, '#5c6b7c', 4, 60, 2, 62); R(g, '#252e3a', 38, 60, 2, 62);
  // Ciel d'orage profond + façades urbaines + lampadaire lumineux + arbre feuillu
  R(g, '#2a354e', 7, 63, 30, 12);
  mdDither(g, '#3d4c6b', 7, 71, 30, 7);
  R(g, '#3d4c6b', 7, 76, 30, 23);
  R(g, '#667796', 18, 65, 15, 3); R(g, '#8899b8', 20, 65, 10, 1);
  // Immeubles au loin + fenêtres chaudes
  R(g, '#222b40', 24, 75, 13, 24); R(g, '#1a2234', 24, 75, 13, 2);
  R(g, '#ffd97a', 26, 80, 2, 2); R(g, '#ffb85c', 30, 80, 2, 2);
  R(g, '#ffd97a', 26, 85, 2, 2); R(g, '#ffd97a', 32, 87, 2, 2);
  // Lampadaire extérieur & halo doré dans la pluie
  R(g, '#1b202a', 22, 81, 1, 18); R(g, '#ffea9e', 21, 79, 3, 2);
  R(g, 'rgba(255,224,132,.25)', 19, 77, 7, 6);
  // Arbre 4 tons plus organique
  R(g, '#203f26', 7, 69, 15, 14); R(g, '#2f5a35', 8, 70, 13, 11);
  R(g, '#467a48', 9, 71, 9, 7); R(g, '#68a260', 10, 72, 5, 3);
  R(g, '#361e12', 13, 83, 3, 16); R(g, '#5a361e', 13, 83, 1, 16);
  // Trottoir mouillé & flaques aux reflets de lampadaire
  R(g, '#6e6d70', 7, 99, 30, 23);
  mdDither(g, '#5b5b60', 7, 108, 30, 14);
  R(g, '#46474c', 7, 99, 30, 1);
  for (let x = 10; x < 37; x += 6) R(g, '#525258', x, 100, 1, 22);
  R(g, 'rgba(190,220,250,.48)', 9, 106, 11, 1);
  R(g, 'rgba(255,222,130,.42)', 20, 103, 5, 1); R(g, 'rgba(255,222,130,.28)', 21, 109, 4, 1);
  R(g, 'rgba(190,220,250,.42)', 23, 114, 12, 1); R(g, 'rgba(190,220,250,.32)', 12, 118, 9, 1);
  // Capteur de porte & seuil métallique biseauté
  R(g, '#12161c', 17, 60, 10, 2); R(g, '#ff4c3c', 21, 60, 2, 1);
  R(g, '#252e3a', 4, 122, 36, 2); R(g, '#8c99a8', 5, 123, 34, 1);
  // Seuil au sol + paillasson d'accueil tissé + petites traces de pluie
  R(g, '#4c5664', 5, 125, 34, 1); R(g, '#a6b4c4', 6, 125, 32, 1);
  R(g, 'rgba(18,8,6,.36)', 6, 134, 32, 2);
  R(g, '#3a2212', 6, 127, 32, 8);
  R(g, '#8c5e34', 7, 128, 30, 6);
  mdDither(g, '#704924', 7, 128, 30, 6);
  R(g, '#543218', 8, 129, 28, 1); R(g, '#543218', 8, 132, 28, 1);
  R(g, '#b8864e', 9, 128, 26, 1);
  // Traces humides discrètes sur le parquet devant le paillasson
  R(g, 'rgba(42,68,86,.32)', 16, 137, 4, 1); R(g, 'rgba(180,218,242,.22)', 17, 137, 2, 1);
  R(g, 'rgba(42,68,86,.26)', 25, 139, 3, 1);
  // Panneau lumineux « SORTIE » avec halo vert doux
  R(g, 'rgba(64,230,118,.12)', 5, 45, 34, 15);
  R(g, 'rgba(78,240,130,.18)', 8, 47, 28, 11);
  R(g, '#102218', 10, 49, 24, 9); R(g, '#1e8842', 11, 50, 22, 7); R(g, '#56d67a', 11, 50, 22, 1);
  R(g, '#15602e', 11, 56, 22, 1);
  T(g, 'SORTIE', 22, 53.7, 4.4, '#f4fff2', 'center', '#0f381c', '700');

  // 7. Affiche « Soirée Frissons » 16-bit avec cadre et détails plus nets
  R(g, 'rgba(8,14,14,.42)', 47, 35, 21, 29);
  R(g, '#16101c', 45, 33, 22, 30); R(g, '#442c5c', 46, 34, 20, 28);
  mdDither(g, '#241638', 46, 44, 20, 18);
  R(g, '#6a488c', 46, 34, 20, 1); R(g, '#1d122c', 46, 61, 20, 1);
  R(g, '#e4b858', 48, 36, 16, 2); R(g, '#fff4b8', 49, 36, 11, 1);
  // Œil hypnotique
  R(g, '#c8c4b8', 49, 42, 14, 5); R(g, '#fffdf4', 51, 41, 10, 7);
  R(g, '#288a48', 53, 42, 6, 5); R(g, '#6ae47a', 54, 42, 4, 4); R(g, '#120a18', 55, 42, 2, 5); R(g, '#ffffff', 54, 42, 1, 1);
  for (const [tx, ph] of [[49, 0], [53, 1], [57, 0], [61, 1]]) for (let i = 0; i < 8; i++){
    const ox = (i + ph) % 4 < 2 ? 0 : 1;
    R(g, '#2d7444', tx + ox, 50 + i, 2, 1);
    R(g, '#7be678', tx + ox, 50 + i, 1, 1);
  }
  R(g, '#a490c4', 48, 59, 16, 1);
  R(g, '#ff4e42', 55, 33, 2, 2); R(g, '#ffd0c2', 55, 33, 1, 1);

  // 8. Coin du « Club de lecture du Necronomicon »
  R(g, 'rgba(8,14,14,.42)', 41, 63, 30, 21);
  R(g, '#1e0c08', 39, 61, 31, 22); R(g, '#5a2c16', 40, 62, 29, 20); R(g, '#29143c', 41, 63, 27, 18);
  mdDither(g, '#3e1e58', 41, 63, 27, 10);
  R(g, '#e4b858', 41, 63, 27, 1); R(g, '#a67420', 41, 80, 27, 1);
  for (const [cx, cy] of [[41, 63], [67, 63], [41, 80], [67, 80]]) R(g, '#fff0a6', cx, cy, 1, 1);
  T(g, 'CLUB DE', 54.5, 67.3, 4.3, '#f8e8be', 'center', '#1a0c24', '700');
  T(g, 'LECTURE DU', 54.5, 72.2, 4.1, '#f8e8be', 'center', '#1a0c24', '700');
  T(g, 'NECRONOMICON', 54.5, 77.2, 3.6, '#9cf07c', 'center', '#142612', '700');
  // Étagère à consoles sculptées & bougeoir en laiton
  R(g, 'rgba(8,14,14,.36)', 41, 94, 27, 4);
  R(g, '#2a1208', 40, 91, 28, 4); R(g, '#8a502c', 41, 92, 26, 2); R(g, '#d09456', 41, 92, 26, 1);
  R(g, '#3e1e0e', 42, 95, 3, 3); R(g, '#6e3c1e', 42, 95, 2, 2);
  R(g, '#3e1e0e', 63, 95, 3, 3); R(g, '#6e3c1e', 63, 95, 2, 2);
  // Bougie fondue + gouttes de cire + bougeoir doré
  R(g, '#fff8e4', 42, 87, 2, 4); R(g, '#d4c29a', 43, 87, 1, 4); R(g, '#fff8e4', 44, 89, 1, 2);
  R(g, '#f0c864', 40, 91, 6, 1); R(g, '#9a6818', 41, 92, 4, 1); R(g, '#fff2b0', 41, 91, 2, 1);
}
