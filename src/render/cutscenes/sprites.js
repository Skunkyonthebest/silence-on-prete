// Sprites pixel art dédiés aux cinématiques de victoire (grille 320×180, scale ×2)
import { AGENT } from '../../data/palette.js';
import { shade } from '../../engine/utils.js';

export const CS_SCALE = 2;

export function csR(g, col, x, y, w, h){
  g.fillStyle = col;
  g.fillRect(Math.round(x) * CS_SCALE, Math.round(y) * CS_SCALE, Math.round(w) * CS_SCALE, Math.round(h) * CS_SCALE);
}

export function csSparkle(g, x, y, t, col = '#ffe27a'){
  const p = 0.5 + 0.5 * Math.sin(t * 6);
  const sz = p > 0.5 ? 2 : 1;
  csR(g, col, x, y - sz, 1, sz * 2 + 1);
  csR(g, col, x - sz, y, sz * 2 + 1, 1);
  csR(g, '#ffffff', x, y, 1, 1);
}

export function csConfetti(g, t, dark, count = 28){
  const cols = dark
    ? ['#c686ff', '#ffd36a', '#74e8ff', '#ff70a6', '#a8ff9e']
    : ['#ffd36a', '#ff7b8a', '#74d6ff', '#8be890', '#fff4cc'];
  for (let i = 0; i < count; i++){
    const sx = (i * 37 + Math.sin(t * 2 + i) * 14 + t * (8 + (i % 5) * 3)) % 320;
    const sy = ((i * 23 + t * (26 + (i % 4) * 9)) % 148) + 16;
    const w = (i % 3 === 0) ? 3 : 2;
    const h = Math.sin(t * 7 + i) > 0 ? 2 : 1;
    csR(g, cols[i % cols.length], sx, sy, w, h);
  }
}

export function csDrawHeroine(g, x, y, o = {}){
  const L = AGENT, t = o.t || 0, bob = Math.sin(t * 4) * (o.bob ? 1 : 0);
  const bx = Math.round(x), by = Math.round(y + bob);
  const ink = '#1a1018', sw = o.suit ? '#d9e3ec' : L.shirt, swS = o.suit ? '#9fb3c4' : L.shirtS;
  // Ombre au sol
  csR(g, 'rgba(10,8,16,.38)', bx - 8, by + 1, 16, 3);
  // Jambes & chaussures
  csR(g, ink, bx - 5, by - 9, 10, 9);
  csR(g, o.suit ? '#bccad6' : L.pants, bx - 4, by - 8, 3, 7);
  csR(g, o.suit ? '#bccad6' : L.pants, bx + 1, by - 8, 3, 7);
  csR(g, L.shoes, bx - 4, by - 2, 3, 2);
  csR(g, L.shoes, bx + 1, by - 2, 3, 2);
  // Torse (pull bordeaux ou combinaison cosmonaute)
  csR(g, ink, bx - 7, by - 20, 14, 12);
  csR(g, sw, bx - 6, by - 19, 12, 10);
  csR(g, swS, bx + 3, by - 19, 3, 10);
  if (!o.suit){
    csR(g, '#f8f4ea', bx - 3, by - 19, 2, 2);
    csR(g, '#f8f4ea', bx + 1, by - 19, 2, 2);
    csR(g, '#f2ca5c', bx, by - 17, 1, 2);
  } else {
    csR(g, '#3f7ea8', bx - 4, by - 16, 8, 3);
    csR(g, '#7fe0ff', bx - 2, by - 15, 2, 1);
  }
  // Bras levé / accessoire
  const raiseL = o.cheer || o.hold === 'mug' || o.hold === 'trophy';
  if (raiseL){
    csR(g, sw, bx - 9, by - 25, 3, 8);
    csR(g, L.skin, bx - 9, by - 27, 3, 2);
  } else {
    csR(g, sw, bx - 9, by - 18, 3, 7);
    csR(g, L.skin, bx - 9, by - 11, 3, 2);
  }
  if (o.cheer || o.hold === 'book' || o.hold === 'spray'){
    csR(g, sw, bx + 6, by - 24, 3, 8);
    csR(g, L.skin, bx + 6, by - 26, 3, 2);
  } else {
    csR(g, sw, bx + 6, by - 18, 3, 7);
    csR(g, L.skin, bx + 6, by - 11, 3, 2);
  }
  // Tête + carré bouclé
  const hy = by - 33;
  const hairD = shade(L.hair, -0.32), hairL = shade(L.hair, 0.24);
  if (o.suit){
    csR(g, '#9fb3c4', bx - 10, hy - 3, 20, 17);
    csR(g, '#d9e3ec', bx - 9, hy - 2, 18, 15);
  }
  csR(g, hairD, bx - 8, hy, 16, 13);
  csR(g, L.hair, bx - 7, hy + 1, 14, 11);
  csR(g, L.skin, bx - 5, hy + 3, 10, 9);
  csR(g, hairL, bx - 5, hy + 1, 4, 2);
  // Rose rouge dans les cheveux
  csR(g, '#b82442', bx - 7, hy, 4, 3);
  csR(g, '#ff7a96', bx - 6, hy, 2, 2);
  csR(g, '#5cb45a', bx - 4, hy + 2, 2, 1);
  // Lunettes œil-de-chat & sourire heureux
  csR(g, L.glassesC, bx - 4, hy + 5, 3, 3);
  csR(g, L.glassesC, bx + 1, hy + 5, 3, 3);
  csR(g, '#eaf6ff', bx - 3, hy + 6, 1, 1);
  csR(g, '#eaf6ff', bx + 2, hy + 6, 1, 1);
  csR(g, L.lips, bx - 2, hy + 10, 4, 1);
  if (o.suit){
    csR(g, 'rgba(148,226,255,.26)', bx - 7, hy + 2, 14, 10);
  }
  // Accessoires tenus
  if (o.hold === 'mug'){
    csR(g, '#f5ebd8', bx - 11, by - 31, 5, 5);
    csR(g, '#6a3c22', bx - 10, by - 31, 3, 1);
    const st = Math.sin(t * 5) * 1.5;
    csR(g, 'rgba(255,255,255,.65)', bx - 9 + st, by - 35, 1, 3);
    csR(g, 'rgba(255,255,255,.45)', bx - 8 - st, by - 38, 1, 2);
  } else if (o.hold === 'book'){
    csR(g, '#f5ebd8', bx + 4, by - 30, 10, 6);
    csR(g, '#2e8b57', bx + 3, by - 29, 12, 5);
    csR(g, '#fff7e0', bx + 5, by - 29, 8, 4);
  } else if (o.hold === 'spray'){
    csR(g, '#4cc4b0', bx + 7, by - 31, 5, 7);
    csR(g, '#f5ebd8', bx + 8, by - 33, 3, 2);
    csR(g, 'rgba(180,255,240,.6)', bx + 12, by - 33 + Math.sin(t * 9), 4, 2);
  } else if (o.hold === 'trophy'){
    csR(g, '#ffd36a', bx - 12, by - 35, 7, 6);
    csR(g, '#fff4b8', bx - 11, by - 34, 2, 3);
    csR(g, '#c48a20', bx - 10, by - 29, 3, 3);
    csR(g, '#6a3c22', bx - 11, by - 26, 5, 2);
  }
}

export function csDrawPluton(g, x, y, t, o = {}){
  const bx = Math.round(x), by = Math.round(y);
  const tail = Math.round(Math.sin(t * 5) * 2);
  csR(g, 'rgba(10,8,16,.35)', bx - 6, by + 1, 13, 2);
  // Queue & corps noir
  csR(g, '#16141d', bx + 5, by - 6 + tail, 2, 5);
  csR(g, '#16141d', bx + 6, by - 8 + tail, 2, 3);
  csR(g, '#16141d', bx - 5, by - 6, 10, 7);
  csR(g, '#262333', bx - 4, by - 5, 7, 4);
  // Tête & oreilles pointues
  csR(g, '#16141d', bx - 6, by - 12, 8, 7);
  csR(g, '#16141d', bx - 6, by - 14, 2, 2);
  csR(g, '#16141d', bx, by - 14, 2, 2);
  csR(g, '#523442', bx - 5, by - 13, 1, 1);
  csR(g, '#523442', bx + 1, by - 13, 1, 1);
  // Yeux dorés lumineux
  const eyeCol = o.dark ? '#9aff74' : '#ffd36a';
  if (!o.sleep){
    csR(g, eyeCol, bx - 5, by - 10, 2, 2);
    csR(g, eyeCol, bx - 1, by - 10, 2, 2);
  } else {
    csR(g, eyeCol, bx - 5, by - 9, 2, 1);
    csR(g, eyeCol, bx - 1, by - 9, 2, 1);
  }
  if (o.gradCap){
    csR(g, '#1d2238', bx - 7, by - 16, 10, 2);
    csR(g, '#ffd36a', bx + 2, by - 15, 1, 4);
  }
}

export function csDrawBoris(g, x, y, t){
  const bx = Math.round(x), by = Math.round(y);
  const wave = Math.sin(t * 6) > 0 ? -1 : 0;
  csR(g, 'rgba(10,8,16,.35)', bx - 7, by + 1, 14, 2);
  csR(g, '#2d3a4b', bx - 4, by - 8, 3, 8);
  csR(g, '#2d3a4b', bx + 1, by - 8, 3, 8);
  csR(g, '#2c7a7b', bx - 6, by - 19, 12, 11);
  csR(g, '#4fd1c5', bx - 2, by - 17, 4, 2);
  csR(g, '#f2c8a2', bx - 5, by - 29, 10, 10);
  csR(g, '#4b3621', bx - 5, by - 31, 10, 3);
  csR(g, '#1a1018', bx - 3, by - 25, 2, 2);
  csR(g, '#1a1018', bx + 1, by - 25, 2, 2);
  // Pouce levé
  csR(g, '#2c7a7b', bx + 6, by - 20 + wave, 4, 4);
  csR(g, '#f2c8a2', bx + 9, by - 23 + wave, 3, 4);
}

export function csDrawConservateur(g, x, y, t, stamp){
  const bx = Math.round(x), by = Math.round(y);
  const arm = stamp ? Math.round(Math.abs(Math.sin(t * 7)) * 4) : 0;
  csR(g, 'rgba(10,8,16,.38)', bx - 8, by + 1, 16, 3);
  // Robe / costume bureaucrate-mage
  csR(g, '#283654', bx - 7, by - 21, 14, 21);
  csR(g, '#3d5178', bx - 5, by - 20, 10, 19);
  csR(g, '#ffd36a', bx - 1, by - 20, 2, 18);
  // Barbe blanche & visage
  csR(g, '#f0c8a8', bx - 5, by - 30, 10, 9);
  csR(g, '#eef0f5', bx - 6, by - 24, 12, 8);
  csR(g, '#d0d7e2', bx - 4, by - 19, 8, 4);
  csR(g, '#ffd36a', bx - 4, by - 28, 3, 2);
  csR(g, '#ffd36a', bx + 1, by - 28, 3, 2);
  // Chapeau pointu étoilé
  csR(g, '#1c2640', bx - 9, by - 32, 18, 3);
  csR(g, '#283654', bx - 6, by - 39, 12, 7);
  csR(g, '#283654', bx - 3, by - 45, 6, 6);
  csR(g, '#ffd36a', bx - 1, by - 37, 2, 2);
  // Bras avec gros tampon doré
  csR(g, '#283654', bx - 11, by - 19 - arm, 4, 6);
  csR(g, '#b83232', bx - 14, by - 15 - arm, 6, 4);
  csR(g, '#ffd36a', bx - 13, by - 19 - arm, 4, 4);
}

export function csDrawKid(g, x, y, shirt, alien, t){
  const bx = Math.round(x), by = Math.round(y);
  const nod = Math.sin(t * 3 + x) > 0.4 ? 1 : 0;
  csR(g, 'rgba(10,8,16,.3)', bx - 5, by + 1, 10, 2);
  csR(g, shirt, bx - 4, by - 8, 8, 8);
  csR(g, alien ? '#7de88a' : '#f4cca6', bx - 4, by - 15 + nod, 8, 7);
  if (alien){
    csR(g, '#7de88a', bx - 3, by - 18 + nod, 1, 3);
    csR(g, '#7de88a', bx + 2, by - 18 + nod, 1, 3);
    csR(g, '#111', bx - 3, by - 13 + nod, 2, 3);
    csR(g, '#111', bx + 1, by - 13 + nod, 2, 3);
  } else {
    csR(g, '#523424', bx - 4, by - 16 + nod, 8, 3);
    csR(g, '#1a1018', bx - 2, by - 12 + nod, 1, 2);
    csR(g, '#1a1018', bx + 1, by - 12 + nod, 1, 2);
  }
}

export function csDrawRaven(g, x, y, t){
  const bx = Math.round(x), by = Math.round(y);
  const flap = Math.sin(t * 7) > 0 ? 1 : 0;
  csR(g, '#14151f', bx - 4, by - 5, 8, 5);
  csR(g, '#2a2e46', bx - 3, by - 4 - flap, 5, 3);
  csR(g, '#14151f', bx + 2, by - 8, 4, 4);
  csR(g, '#ffd36a', bx + 6, by - 7, 3, 2);
  csR(g, '#ffffff', bx + 4, by - 7, 1, 1);
}

export function csDrawPresident(g, x, y, t){
  const bx = Math.round(x), by = Math.round(y);
  const bob = Math.sin(t * 3) > 0 ? -1 : 0;
  csR(g, 'rgba(10,8,16,.38)', bx - 8, by + 1, 16, 3);
  csR(g, '#1f2536', bx - 7, by - 21, 14, 21);
  csR(g, '#f8f4ea', bx - 2, by - 20, 4, 8);
  csR(g, '#b82442', bx - 1, by - 19, 2, 7);
  csR(g, '#f0c4a0', bx - 5, by - 31 + bob, 10, 10);
  csR(g, '#c9ced6', bx - 6, by - 33 + bob, 12, 4);
  csR(g, '#1a1018', bx - 3, by - 27 + bob, 2, 2);
  csR(g, '#1a1018', bx + 1, by - 27 + bob, 2, 2);
}
