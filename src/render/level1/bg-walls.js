import { W, Y1_OFF } from '../../data/level1-config.js';
import { S } from '../../engine/runtime.js';
import { R, mdDither } from '../canvas.js';

export function drawBG1Walls(g, r, rp) {
  // 1. Haut du hall : papier peint sombre damassé sous corniche sculptée avec corbeaux
  R(g, '#162d2a', 0, 0, W, Y1_OFF + 4);
  mdDither(g, '#1e3c37', 0, 9, W, 9);
  for (let x = 3; x < W; x += 8){
    R(g, 'rgba(8,18,16,.36)', x, 5, 2, Y1_OFF);
    R(g, 'rgba(170,226,204,.08)', x + 2, 5, 1, Y1_OFF);
  }
  // Corniche de plafond en acajou sculpté + frise denticulée laiton + corbeaux
  R(g, '#140805', 0, 0, W, 1);
  R(g, '#452010', 0, 1, W, 2);
  R(g, '#7d4421', 0, 2, W, 1);
  R(g, '#c88b45', 0, 3, W, 1);
  R(g, '#2e140a', 0, 4, W, 2);
  for (let x = 1; x < W; x += 6){
    R(g, '#f0c864', x, 4, 3, 1);
    R(g, '#a87420', x, 5, 3, 1);
    R(g, '#180a06', x + 4, 4, 2, 2);
  }
  R(g, '#140805', 0, 6, W, 1);
  // Corbeaux architecturaux espacés sous la corniche
  for (const bx of [18, 86, 160, 238, 304]){
    R(g, '#180a06', bx - 2, 7, 5, 4);
    R(g, '#5c2f17', bx - 1, 7, 3, 3);
    R(g, '#a46834', bx - 1, 7, 1, 2);
    R(g, '#e4b858', bx, 8, 1, 1);
  }
  mdDither(g, 'rgba(8,14,18,.38)', 0, 7, W, 5);
  // Chaînes en fer forgé de l'enseigne « ACCUEIL » prolongées jusqu'au plafond
  for (const cx of [220, 266]){
    R(g, '#140d12', cx, 5, 1, Y1_OFF + 3);
    for (let cy = 6; cy < Y1_OFF + 4; cy += 2) R(g, cy % 4 === 0 ? '#9aa6b8' : '#586272', cx, cy, 1, 1);
  }

  g.save();
  g.translate(0, Y1_OFF * S);

  // 2. Mur victorien damassé 16-bit : dégradé 6 tons + trame ordonnée + fleurons
  R(g, '#213f3a', 0, 0, W, 16);
  mdDither(g, '#2b514a', 0, 10, W, 8);
  R(g, '#2b514a', 0, 16, W, 22);
  mdDither(g, '#37645a', 0, 32, W, 8);
  R(g, '#37645a', 0, 38, W, 24);
  mdDither(g, '#437568', 0, 56, W, 8);
  R(g, '#437568', 0, 62, W, 22);
  mdDither(g, '#4f8575', 0, 78, W, 8);
  R(g, '#4f8575', 0, 84, W, 13);
  for (let x = 3; x < W; x += 8){
    R(g, 'rgba(10,24,20,.26)', x, 0, 2, 96);
    R(g, 'rgba(186,242,220,.10)', x + 2, 0, 1, 96);
    for (let y = 7 + ((x >> 3) % 2) * 8; y < 92; y += 16){
      // Motif losange damassé (fleuron discret)
      R(g, 'rgba(16,38,32,.26)', x + 5, y - 1, 1, 4);
      R(g, 'rgba(16,38,32,.26)', x + 4, y, 3, 2);
      R(g, 'rgba(202,248,228,.11)', x + 5, y, 1, 1);
    }
  }
  // Ombre douce de coin sur les côtés du hall
  for (let i = 0; i < 14; i++){
    const a = ((14 - i) / 14 * .22).toFixed(3);
    R(g, `rgba(8,16,18,${a})`, i, 0, 1, 96);
    R(g, `rgba(8,16,18,${a})`, W - 1 - i, 0, 1, 96);
  }

  // 3. Lambris sculpté acajou & laiton : cimaise moulurée, panneaux à plate-bande, plinthe
  R(g, '#1a0c07', 0, 95, W, 1);
  R(g, '#f2ca70', 0, 96, W, 1);
  R(g, '#c48640', 0, 97, W, 1);
  R(g, '#7e4824', 0, 98, W, 1);
  R(g, '#2e150a', 0, 99, W, 1); // ombre sous cimaise
  R(g, '#68381c', 0, 100, W, 20);
  mdDither(g, '#4f2813', 0, 114, W, 6);
  // Fin grain horizontal du bois sur le lambris
  for (let y = 100; y < 120; y += 3) R(g, 'rgba(255,210,150,.05)', 0, y, W, 1);
  for (let x = 2; x < W; x += 18){
    // Montant vertical entre panneaux
    R(g, '#4e2612', x - 1, 100, 1, 19);
    R(g, '#8a502c', x - 2, 100, 1, 19);
    // Cadre en creux biseauté
    R(g, '#261008', x, 101, 15, 1); R(g, '#261008', x, 101, 1, 16);
    R(g, '#7d4624', x + 1, 102, 13, 14);
    R(g, '#9a5b32', x + 2, 103, 11, 1); R(g, '#9a5b32', x + 2, 103, 1, 12);
    R(g, '#603217', x + 3, 104, 9, 10);
    R(g, '#743f20', x + 4, 105, 7, 8);
    R(g, '#4d2611', x + 2, 114, 11, 2);
    R(g, '#c6884a', x + 1, 116, 14, 1); R(g, '#c6884a', x + 14, 101, 1, 16);
    // Rosette laiton centrée
    R(g, '#40220a', x + 6, 107, 4, 4);
    R(g, '#d8a642', x + 7, 108, 2, 2);
    R(g, '#fff0a8', x + 7, 108, 1, 1);
  }
  // Plinthe moulurée + occlusion ambiante au sol
  R(g, '#1e0d07', 0, 119, W, 1);
  R(g, '#522914', 0, 120, W, 2);
  R(g, '#8a522a', 0, 120, W, 1);
  R(g, '#34180b', 0, 122, W, 2);
  R(g, '#140805', 0, 124, W, 1);

  // 4. Parquet chêne riche à lames décalées + grain de bois + perspective chaude
  const floorTones = [
    ['#8a5429', '#7d4a23', '#955d30'], ['#986032', '#8b552a', '#a36938'],
    ['#a66b38', '#985f30', '#b27440'], ['#b3743f', '#a56836', '#be7e47'],
    ['#be7d45', '#b0713c', '#c8874e'], ['#c7864c', '#b97942', '#d08f54'],
    ['#cf8e52', '#c18047', '#d8975a']
  ];
  for (let i = 0; i < 13; i++){
    const y = 124 + i * 4;
    const pal = floorTones[Math.min(floorTones.length - 1, Math.floor(i / 2))];
    let x = -((i * 17) % 23);
    let idx = i;
    while (x < W){
      const len = 20 + ((idx * 13 + i * 7) % 19);
      const col = pal[(idx + i) % 3];
      const px = Math.max(0, x), pw = Math.min(W, x + len) - px;
      if (pw > 0){
        R(g, col, px, y, pw, 4);
        // Chanfrein supérieur lumineux & joint inférieur sombre
        R(g, 'rgba(28,12,5,.28)', px, y, pw, 1);
        R(g, 'rgba(255,232,184,.16)', px, y + 1, pw, 1);
        // Grain de bois discret et petits nœuds
        if (pw > 8 && (idx + i) % 2 === 0){
          R(g, 'rgba(92,46,18,.18)', px + 3, y + 2, Math.min(pw - 5, 9), 1);
        }
        if (pw > 12 && (idx * 3 + i) % 5 === 0){
          R(g, 'rgba(72,34,12,.28)', px + Math.floor(pw * .6), y + 2, 2, 1);
        }
      }
      if (x > 0 && x < W){
        R(g, '#532c13', x, y, 1, 4);
        R(g, 'rgba(255,230,180,.18)', x + 1, y + 1, 1, 2);
      }
      x += len; idx++;
    }
  }
  // Occlusion ambiante sous le mur et la bibliothèque
  R(g, 'rgba(18,8,5,.32)', 0, 125, W, 2);
  mdDither(g, 'rgba(18,8,5,.26)', 0, 126, W, 4);
  R(g, 'rgba(14,6,4,.35)', 68, 124, 84, 3);

  // Reflet froid de la fenêtre d'orage sur le parquet (avant le tapis)
  g.save();
  const wg = g.createLinearGradient(170 * S, 124 * S, 232 * S, 176 * S);
  wg.addColorStop(0, 'rgba(168,205,238,.18)');
  wg.addColorStop(.55, 'rgba(180,214,242,.10)');
  wg.addColorStop(1, 'rgba(180,214,242,0)');
  g.fillStyle = wg;
  g.beginPath();
  g.moveTo(156 * S, 124 * S); g.lineTo(196 * S, 124 * S);
  g.lineTo(256 * S, 176 * S); g.lineTo(202 * S, 176 * S);
  g.closePath(); g.fill();
  g.restore();

}
