import { isNightMode } from '../../engine/jukebox.js';
import { RM } from '../../engine/utils.js';
import { G, P6 } from '../../entities/state.js';
import { R } from '../canvas.js';
import { p6Glow } from './bg-commission.js';

function drawNormalPresident6(px, py, bob, blink, ctx){
  // Épaules & robe cérémonielle bordeaux 4 tons + col d'hermine
  R(ctx, '#14060c', px - 18, py - 24 + bob, 36, 25);
  R(ctx, '#441022', px - 17, py - 23 + bob, 34, 24);
  R(ctx, '#761b36', px - 15, py - 22 + bob, 24, 23);
  R(ctx, '#a42a4c', px - 14, py - 22 + bob, 8, 22);
  // Collet d'hermine & galons dorés sur les épaules
  R(ctx, '#f8f2e6', px - 16, py - 23 + bob, 32, 4);
  R(ctx, '#d4c8b4', px - 16, py - 20 + bob, 32, 1);
  for (let hx = -13; hx <= 13; hx += 6) R(ctx, '#181014', px + hx, py - 22 + bob, 1, 2);
  R(ctx, '#f4c848', px - 17, py - 23 + bob, 4, 2); R(ctx, '#f4c848', px + 13, py - 23 + bob, 4, 2);
  R(ctx, '#fff8c0', px - 16, py - 23 + bob, 2, 1); R(ctx, '#fff8c0', px + 14, py - 23 + bob, 2, 1);
  // Plastron blanc & nœud papillon rubis
  R(ctx, '#fffcf4', px - 5, py - 21 + bob, 10, 8);
  R(ctx, '#dcd4c4', px - 4, py - 15 + bob, 8, 2);
  R(ctx, '#16060c', px - 4, py - 20 + bob, 8, 4);
  R(ctx, '#ce2236', px - 3, py - 19 + bob, 6, 2); R(ctx, '#ff8494', px - 2, py - 19 + bob, 2, 1);
  // Écharpe tricolore en diagonale avec frange or
  for (let dy = 0; dy < 19; dy++){
    const sx = px - 12 + Math.round(dy * .42);
    R(ctx, '#1d4ba6', sx, py - 19 + dy + bob, 3, 1);
    R(ctx, '#f8f4ea', sx + 3, py - 19 + dy + bob, 3, 1);
    R(ctx, '#d82838', sx + 6, py - 19 + dy + bob, 3, 1);
  }
  R(ctx, '#f4c848', px - 4, py - 2 + bob, 8, 2);
  // Médaille de Président sur la poitrine droite
  R(ctx, '#16080c', px + 7, py - 16 + bob, 6, 7);
  R(ctx, '#c82034', px + 8, py - 15 + bob, 4, 2);
  R(ctx, '#f4c848', px + 8, py - 13 + bob, 4, 3); R(ctx, '#fffbe0', px + 9, py - 13 + bob, 1, 1);

  // Tête sculptée 4 tons + chevelure argentée
  R(ctx, '#16080c', px - 10, py - 43 + bob, 20, 21);
  R(ctx, '#c88c64', px - 9, py - 39 + bob, 18, 16);
  R(ctx, '#f2c29a', px - 8, py - 39 + bob, 15, 15);
  R(ctx, '#ffdcba', px - 7, py - 38 + bob, 6, 6);
  R(ctx, 'rgba(220,90,96,.38)', px - 7, py - 30 + bob, 3, 2);
  R(ctx, 'rgba(220,90,96,.38)', px + 4, py - 30 + bob, 3, 2);
  R(ctx, '#a6a098', px - 10, py - 43 + bob, 20, 6);
  R(ctx, '#e2dcd2', px - 9, py - 42 + bob, 18, 4);
  R(ctx, '#fffcf4', px - 6, py - 42 + bob, 7, 2);
  R(ctx, '#c8c2b8', px - 10, py - 38 + bob, 3, 8); R(ctx, '#c8c2b8', px + 7, py - 38 + bob, 3, 8);
  // Sourcils expressifs
  const browY = P6.presMood === 'happy' ? -36 : -35;
  R(ctx, '#f4eee4', px - 7, py + browY + bob, 5, 1);
  R(ctx, '#f4eee4', px + 2, py + browY + (P6.presMood === 'smug' ? -1 : 0) + bob, 5, 1);
  // Lorgnon doré brillant + yeux
  R(ctx, '#c88820', px - 7, py - 34 + bob, 6, 5); R(ctx, '#c88820', px + 1, py - 34 + bob, 6, 5);
  R(ctx, '#f4c848', px - 7, py - 34 + bob, 6, 1); R(ctx, '#f4c848', px + 1, py - 34 + bob, 6, 1);
  R(ctx, '#fffef8', px - 6, py - 33 + bob, 4, 3); R(ctx, '#fffef8', px + 2, py - 33 + bob, 4, 3);
  const look = P6.presMood === 'smug' ? -1 : 0;
  if (blink){
    R(ctx, '#8c6448', px - 6, py - 32 + bob, 4, 1); R(ctx, '#8c6448', px + 2, py - 32 + bob, 4, 1);
  } else {
    R(ctx, '#18101c', px - 5 + look, py - 32 + bob, 2, 2); R(ctx, '#18101c', px + 3 + look, py - 32 + bob, 2, 2);
    R(ctx, '#ffffff', px - 5 + look, py - 32 + bob, 1, 1); R(ctx, '#ffffff', px + 3 + look, py - 32 + bob, 1, 1);
  }
  if (!RM && (P6.presMood === 'smug' || Math.sin(G.clk * 3.5) > .82)){
    R(ctx, '#ffffff', px + 2, py - 33 + bob, 2, 1); R(ctx, '#fff8b0', px + 5, py - 34 + bob, 1, 1);
  }
  // Moustache impériale sculptée en croc
  R(ctx, '#16080c', px - 9, py - 29 + bob, 2, 2); R(ctx, '#16080c', px + 7, py - 29 + bob, 2, 2);
  R(ctx, '#16080c', px - 8, py - 28 + bob, 16, 4);
  R(ctx, '#b8b2a8', px - 7, py - 26 + bob, 14, 2);
  R(ctx, '#ded8ce', px - 7, py - 27 + bob, 14, 2);
  R(ctx, '#fffcf4', px - 6, py - 28 + bob, 5, 2); R(ctx, '#fffcf4', px + 1, py - 28 + bob, 5, 2);
  R(ctx, '#ded8ce', px - 9, py - 28 + bob, 2, 1); R(ctx, '#ded8ce', px + 7, py - 28 + bob, 2, 1);
  R(ctx, '#9a948a', px, py - 26 + bob, 1, 2);
  if (P6.presMood === 'happy') R(ctx, '#c83448', px - 2, py - 24 + bob, 4, 2);

  // Mains gantées de blanc du Président
  let lx = px - 22, ly = py - 2, rx = px + 22, ry = py - 2;
  if (P6.phase === 'reveal' && P6.lastResult === 'win'){
    ly = py - 14 + Math.round(Math.sin(G.clk * 14) * 2);
    ry = py - 14 - Math.round(Math.sin(G.clk * 14) * 2);
  }
  for (const [hx, hy] of [[lx, ly], [rx, ry]]){
    R(ctx, '#16060c', hx - 4, hy - 3, 8, 6);
    R(ctx, '#721a34', hx - 3, hy - 3, 6, 2); R(ctx, '#f4c848', hx - 2, hy - 2, 2, 1);
    R(ctx, '#faf6ee', hx - 3, hy - 1, 6, 3); R(ctx, '#d8d0c4', hx - 3, hy + 1, 6, 1);
  }
}

function drawFrankensteinPresident6(px, py, bob, blink, ctx){
  const surge = P6.gavelT > 0;
  const spark = !RM && (surge || ((G.clk * 2.4) % 1) > .84);
  // Halo vert-électrique + violet gothique derrière le Jury Frankenstein
  p6Glow(px, py - 25, surge ? 44 : 36, spark ? 'rgba(128,248,255,.34)' : 'rgba(104,232,126,.18)', 'rgba(126,64,224,.09)');

  // Épaules carrées massives + redingote sombre rapiécée 4 tons
  R(ctx, '#0b0810', px - 20, py - 25 + bob, 40, 26);
  R(ctx, '#20182b', px - 19, py - 24 + bob, 38, 25);
  R(ctx, '#342846', px - 17, py - 23 + bob, 26, 24);
  R(ctx, '#4b3b64', px - 16, py - 23 + bob, 9, 22);
  // Coutures discrètes sur les épaules
  R(ctx, '#140f1c', px - 18, py - 23 + bob, 36, 3);
  for (const sx of [-16, -13, 12, 15]) R(ctx, '#584a6c', px + sx, py - 23 + bob, 1, 2);
  // Plastron gris cendre & nœud papillon pourpre sombre
  R(ctx, '#cfc9d8', px - 5, py - 22 + bob, 10, 9);
  R(ctx, '#9c94aa', px - 4, py - 15 + bob, 8, 2);
  R(ctx, '#0e0610', px - 4, py - 21 + bob, 8, 4);
  R(ctx, '#7e122c', px - 3, py - 20 + bob, 6, 2); R(ctx, '#d8385c', px - 2, py - 20 + bob, 2, 1);
  // Écharpe officielle version Dark Library + médaille ternie
  for (let dy = 0; dy < 19; dy++){
    const sx = px - 13 + Math.round(dy * .42);
    R(ctx, '#1b2b66', sx, py - 20 + dy + bob, 3, 1);
    R(ctx, '#c6c2ce', sx + 3, py - 20 + dy + bob, 3, 1);
    R(ctx, '#8e162e', sx + 6, py - 20 + dy + bob, 3, 1);
  }
  R(ctx, '#bfa042', px - 5, py - 2 + bob, 8, 2);
  R(ctx, '#0e0810', px + 8, py - 16 + bob, 6, 7);
  R(ctx, '#7e142c', px + 9, py - 15 + bob, 4, 2);
  R(ctx, '#bfa042', px + 9, py - 13 + bob, 4, 3); R(ctx, '#92ff9e', px + 10, py - 13 + bob, 1, 1);

  // Cou vert
  R(ctx, '#0b140a', px - 7, py - 26 + bob, 14, 5);
  R(ctx, '#47723e', px - 6, py - 25 + bob, 12, 4);

  // Grande tête carrée à crâne plat de Frankenstein (peau verte 4 tons)
  R(ctx, '#0b140a', px - 11, py - 46 + bob, 22, 23);
  R(ctx, '#3b6232', px - 10, py - 41 + bob, 20, 17);
  R(ctx, '#6ea258', px - 9, py - 41 + bob, 17, 16);
  R(ctx, '#98cc7a', px - 8, py - 40 + bob, 7, 6);
  // Cheveux noirs plats en brosse avec frange dentelée
  R(ctx, '#0b0812', px - 11, py - 46 + bob, 22, 6);
  R(ctx, '#221b30', px - 9, py - 45 + bob, 14, 2);
  R(ctx, '#3a3052', px - 7, py - 45 + bob, 6, 1);
  for (let fx = -9; fx <= 8; fx += 4) R(ctx, '#0b0812', px + fx, py - 40 + bob, 2, 2);
  R(ctx, '#0b0812', px - 11, py - 40 + bob, 2, 6); R(ctx, '#0b0812', px + 9, py - 40 + bob, 2, 6);

  // 2 boulons métalliques iconiques au niveau des tempes
  for (const dir of [-1, 1]){
    const sx = dir < 0 ? px - 15 : px + 11;
    R(ctx, '#0a0c12', sx, py - 39 + bob, 4, 5);
    R(ctx, '#68788c', sx + (dir < 0 ? 1 : 0), py - 38 + bob, 3, 3);
    R(ctx, '#d8e8fa', sx + (dir < 0 ? 1 : 0), py - 38 + bob, 3, 1);
    const capX = dir < 0 ? px - 17 : px + 13;
    R(ctx, '#0a0c12', capX, py - 40 + bob, 4, 7);
    R(ctx, '#9ab0c8', capX + 1, py - 39 + bob, 2, 5);
    R(ctx, '#ffffff', capX + 1, py - 39 + bob, 1, 2);
  }

  // Cicatrice cousue en travers du front
  R(ctx, '#2b121a', px - 7, py - 38 + bob, 12, 1);
  for (const cx of [-6, -3, 0, 3]) R(ctx, '#140c12', px + cx, py - 39 + bob, 1, 3);

  // Arcade sourcilière lourde + yeux jaunes-ambre perçants
  const browY = P6.presMood === 'happy' ? -36 : -35;
  R(ctx, '#1c3218', px - 8, py + browY + bob, 16, 2);
  R(ctx, '#0c160c', px - 7, py - 34 + bob, 5, 4); R(ctx, '#0c160c', px + 2, py - 34 + bob, 5, 4);
  const eyeCol = spark ? '#96fbff' : '#f4e87c';
  const look = P6.presMood === 'smug' ? -1 : 0;
  if (blink){
    R(ctx, '#3b6232', px - 6, py - 32 + bob, 4, 1); R(ctx, '#3b6232', px + 2, py - 32 + bob, 4, 1);
  } else {
    R(ctx, eyeCol, px - 6, py - 33 + bob, 4, 3); R(ctx, eyeCol, px + 2, py - 33 + bob, 4, 3);
    R(ctx, '#160a14', px - 5 + look, py - 32 + bob, 2, 2); R(ctx, '#160a14', px + 3 + look, py - 32 + bob, 2, 2);
    R(ctx, '#ffffff', px - 5 + look, py - 33 + bob, 1, 1); R(ctx, '#ffffff', px + 3 + look, py - 33 + bob, 1, 1);
  }

  // Nez carré ombré + bouche cousue (sourire monstrueux si bonne réponse)
  R(ctx, '#3b6232', px - 1, py - 31 + bob, 2, 3); R(ctx, '#98cc7a', px - 1, py - 31 + bob, 1, 2);
  if (P6.presMood === 'happy'){
    R(ctx, '#140a10', px - 6, py - 27 + bob, 12, 3);
    R(ctx, '#f2f0d8', px - 5, py - 27 + bob, 2, 2); R(ctx, '#f2f0d8', px - 1, py - 27 + bob, 2, 2); R(ctx, '#f2f0d8', px + 3, py - 27 + bob, 2, 2);
  } else {
    R(ctx, '#182416', px - 6, py - 26 + bob, 12, 1);
    for (const mx of [-5, -2, 1, 4]) R(ctx, '#141e12', px + mx, py - 27 + bob, 1, 3);
  }

  // Étincelles électriques bleu-cyan sur les boulons des tempes
  if (spark){
    R(ctx, '#7ef4ff', px - 20, py - 40 + bob, 3, 1); R(ctx, '#ffffff', px - 18, py - 38 + bob, 2, 1);
    R(ctx, '#7ef4ff', px + 17, py - 37 + bob, 3, 1); R(ctx, '#ffffff', px + 16, py - 39 + bob, 2, 1);
    if (surge){
      const j = Math.floor(G.clk * 24) % 2;
      R(ctx, '#96fbff', px - 24, py - 42 + j + bob, 4, 1); R(ctx, '#ffffff', px - 22, py - 44 + j + bob, 2, 2);
      R(ctx, '#96fbff', px + 20, py - 42 - j + bob, 4, 1); R(ctx, '#ffffff', px + 21, py - 44 - j + bob, 2, 2);
    }
  }

  // Grandes mains vertes cousues de Frankenstein (applaudit si bonne réponse)
  let lx = px - 23, ly = py - 2, rx = px + 23, ry = py - 2;
  if (P6.phase === 'reveal' && P6.lastResult === 'win'){
    ly = py - 15 + Math.round(Math.sin(G.clk * 14) * 2);
    ry = py - 15 - Math.round(Math.sin(G.clk * 14) * 2);
  }
  for (const [hx, hy] of [[lx, ly], [rx, ry]]){
    R(ctx, '#0b120a', hx - 4, hy - 3, 8, 6);
    R(ctx, '#281e36', hx - 3, hy - 3, 6, 2); R(ctx, '#8ea498', hx - 1, hy - 2, 2, 1);
    R(ctx, '#6ea258', hx - 3, hy - 1, 6, 3); R(ctx, '#3b6232', hx - 3, hy + 1, 6, 1);
    R(ctx, '#1c3018', hx - 1, hy, 1, 2); R(ctx, '#1c3018', hx + 1, hy, 1, 2);
  }
}

export function drawPresident6(ctx){
  const px = 160, py = 89;
  const bob = P6.phase === 'shuffle' && !RM ? Math.round(Math.sin(G.clk * 16) * 1) : 0;
  const blink = !RM && (G.clk % 4.8) > 4.66;
  if (P6.darkOral || isNightMode()){
    drawFrankensteinPresident6(px, py, bob, blink, ctx);
  } else {
    drawNormalPresident6(px, py, bob, blink, ctx);
  }
}
