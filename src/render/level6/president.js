// Président du Jury 2× HD (Normal en robe d'hermine / Frankenstein électrique en Dark Library)
import { isNightMode } from '../../engine/jukebox.js';
import { RM } from '../../engine/utils.js';
import { G, P6 } from '../../entities/state.js';
import { R2 } from '../canvas.js';
import { p6Glow } from './bg-commission.js';

function drawNormalPresident6(px, py, bob, blink, ctx){
  R2(ctx, '#14060c', px - 18.5, py - 24.5 + bob, 37, 25.5);
  R2(ctx, '#441022', px - 17.5, py - 23.5 + bob, 35, 24.5);
  R2(ctx, '#761b36', px - 15.5, py - 22.5 + bob, 25, 23.5);
  R2(ctx, '#ad2e52', px - 14.5, py - 22.5 + bob, 8.5, 22.5);
  // Collet d'hermine & galons dorés
  R2(ctx, '#f8f2e6', px - 16.5, py - 23.5 + bob, 33, 4.2); R2(ctx, '#d4c8b4', px - 16.5, py - 20 + bob, 33, 1);
  for (let hx = -13; hx <= 13; hx += 6) R2(ctx, '#181014', px + hx, py - 22.2 + bob, 1.2, 2);
  R2(ctx, '#f4c848', px - 17.5, py - 23.5 + bob, 4.2, 2.2); R2(ctx, '#f4c848', px + 13.3, py - 23.5 + bob, 4.2, 2.2);
  R2(ctx, '#fff8c4', px - 16.5, py - 23.5 + bob, 2.2, 1); R2(ctx, '#fff8c4', px + 14.3, py - 23.5 + bob, 2.2, 1);
  // Plastron & nœud papillon rubis
  R2(ctx, '#fffcf4', px - 5.2, py - 21.2 + bob, 10.4, 8.2); R2(ctx, '#dcd4c4', px - 4.2, py - 15 + bob, 8.4, 2);
  R2(ctx, '#16060c', px - 4.2, py - 20.2 + bob, 8.4, 4.2);
  R2(ctx, '#ce2236', px - 3.2, py - 19.2 + bob, 6.4, 2.2); R2(ctx, '#ff8e9e', px - 2.2, py - 19.2 + bob, 2.2, 1);
  // Écharpe tricolore & médaille
  for (let dy = 0; dy < 19; dy++){
    const sx = px - 12 + Math.round(dy * .84) / 2;
    R2(ctx, '#1d4ba6', sx, py - 19 + dy + bob, 3, 1.2);
    R2(ctx, '#f8f4ea', sx + 3, py - 19 + dy + bob, 3, 1.2);
    R2(ctx, '#d82838', sx + 6, py - 19 + dy + bob, 3, 1.2);
  }
  R2(ctx, '#f4c848', px - 4.2, py - 2 + bob, 8.4, 2);
  R2(ctx, '#16080c', px + 7, py - 16.5 + bob, 6.2, 7.2);
  R2(ctx, '#c82034', px + 8, py - 15.5 + bob, 4.2, 2.2);
  R2(ctx, '#f4c848', px + 8, py - 13.3 + bob, 4.2, 3.2); R2(ctx, '#fffbe0', px + 9, py - 13 + bob, 1.2, 1.2);

  // Tête 2× HD 5 tons + chevelure argentée
  R2(ctx, '#16080c', px - 10.5, py - 43.5 + bob, 21, 21.5);
  R2(ctx, '#c48660', px - 9.5, py - 39.5 + bob, 19, 16.5);
  R2(ctx, '#f4c49c', px - 8.5, py - 39.5 + bob, 16, 15.5);
  R2(ctx, '#ffe2c2', px - 7.5, py - 38.5 + bob, 6.5, 6.5);
  R2(ctx, 'rgba(220,90,96,.38)', px - 7.2, py - 30.2 + bob, 3.2, 2); R2(ctx, 'rgba(220,90,96,.38)', px + 4, py - 30.2 + bob, 3.2, 2);
  R2(ctx, '#a6a098', px - 10.5, py - 43.5 + bob, 21, 6.2); R2(ctx, '#e4ded4', px - 9.5, py - 42.5 + bob, 19, 4.2);
  R2(ctx, '#fffcf4', px - 6.5, py - 42.5 + bob, 7.5, 2.2);
  R2(ctx, '#c8c2b8', px - 10.5, py - 38 + bob, 3.2, 8.2); R2(ctx, '#c8c2b8', px + 7.3, py - 38 + bob, 3.2, 8.2);
  const browY = P6.presMood === 'happy' ? -36.2 : -35.2;
  R2(ctx, '#f4eee4', px - 7.2, py + browY + bob, 5.2, 1.2);
  R2(ctx, '#f4eee4', px + 2, py + browY + (P6.presMood === 'smug' ? -1 : 0) + bob, 5.2, 1.2);
  // Lorgnon doré & yeux
  R2(ctx, '#c88820', px - 7.2, py - 34.2 + bob, 6.2, 5.2); R2(ctx, '#c88820', px + 1, py - 34.2 + bob, 6.2, 5.2);
  R2(ctx, '#f8d054', px - 7.2, py - 34.2 + bob, 6.2, 1); R2(ctx, '#f8d054', px + 1, py - 34.2 + bob, 6.2, 1);
  R2(ctx, '#fffef8', px - 6.2, py - 33.2 + bob, 4.2, 3.2); R2(ctx, '#fffef8', px + 2, py - 33.2 + bob, 4.2, 3.2);
  const look = P6.presMood === 'smug' ? -0.8 : 0;
  if (blink){ R2(ctx, '#8c6448', px - 6.2, py - 32 + bob, 4.2, 1); R2(ctx, '#8c6448', px + 2, py - 32 + bob, 4.2, 1); }
  else {
    R2(ctx, '#18101c', px - 5.2 + look, py - 32.2 + bob, 2.2, 2.2); R2(ctx, '#18101c', px + 3 + look, py - 32.2 + bob, 2.2, 2.2);
    R2(ctx, '#ffffff', px - 5 + look, py - 32 + bob, 0.9, 0.9); R2(ctx, '#ffffff', px + 3.2 + look, py - 32 + bob, 0.9, 0.9);
  }
  if (!RM && (P6.presMood === 'smug' || Math.sin(G.clk * 3.5) > .82)){
    R2(ctx, '#ffffff', px + 2, py - 33.2 + bob, 2.2, 1); R2(ctx, '#fff8b0', px + 5, py - 34.2 + bob, 1.2, 1);
  }
  // Moustache impériale sculptée
  R2(ctx, '#16080c', px - 9.5, py - 29.2 + bob, 2.4, 2.4); R2(ctx, '#16080c', px + 7.1, py - 29.2 + bob, 2.4, 2.4);
  R2(ctx, '#16080c', px - 8.5, py - 28.5 + bob, 17, 4.4);
  R2(ctx, '#b8b2a8', px - 7.5, py - 26.2 + bob, 15, 2.2); R2(ctx, '#e2dcd2', px - 7.5, py - 27.5 + bob, 15, 2.2);
  R2(ctx, '#fffcf4', px - 6.5, py - 28.2 + bob, 5.2, 2); R2(ctx, '#fffcf4', px + 1.3, py - 28.2 + bob, 5.2, 2);
  R2(ctx, '#e2dcd2', px - 9.2, py - 28.2 + bob, 2.2, 1.2); R2(ctx, '#e2dcd2', px + 7, py - 28.2 + bob, 2.2, 1.2);
  R2(ctx, '#9a948a', px - 0.5, py - 26.2 + bob, 1, 2);
  if (P6.presMood === 'happy') R2(ctx, '#c83448', px - 2.2, py - 24.2 + bob, 4.4, 2.2);

  let ly = py - 2, ry = py - 2;
  if (P6.phase === 'reveal' && P6.lastResult === 'win'){
    ly = py - 14 + Math.round(Math.sin(G.clk * 14) * 4) / 2;
    ry = py - 14 - Math.round(Math.sin(G.clk * 14) * 4) / 2;
  }
  for (const [hx, hy] of [[px - 22, ly], [px + 22, ry]]){
    R2(ctx, '#16060c', hx - 4.2, hy - 3.2, 8.4, 6.4);
    R2(ctx, '#721a34', hx - 3.2, hy - 3, 6.4, 2); R2(ctx, '#f4c848', hx - 2, hy - 2.2, 2.2, 1);
    R2(ctx, '#faf6ee', hx - 3.2, hy - 1, 6.4, 3.2); R2(ctx, '#d8d0c4', hx - 3.2, hy + 1.2, 6.4, 1);
  }
}

function drawFrankensteinPresident6(px, py, bob, blink, ctx){
  const surge = P6.gavelT > 0, spark = !RM && (surge || ((G.clk * 2.4) % 1) > .84);
  p6Glow(px, py - 25, surge ? 44 : 36, spark ? 'rgba(128,248,255,.34)' : 'rgba(104,232,126,.18)', 'rgba(126,64,224,.09)');

  // Redingote rapiécée 2× HD
  R2(ctx, '#0b0810', px - 20.5, py - 25.5 + bob, 41, 26.5);
  R2(ctx, '#20182b', px - 19.5, py - 24.5 + bob, 39, 25.5);
  R2(ctx, '#362a4a', px - 17.5, py - 23.5 + bob, 27, 24.5);
  R2(ctx, '#50406c', px - 16.5, py - 23.5 + bob, 9.5, 22.5);
  R2(ctx, '#140f1c', px - 18.5, py - 23.5 + bob, 37, 3);
  for (const sx of [-16, -13, 12, 15]) R2(ctx, '#685880', px + sx, py - 23.5 + bob, 1, 2.2);
  R2(ctx, '#cfc9d8', px - 5.2, py - 22.2 + bob, 10.4, 9.2); R2(ctx, '#9c94aa', px - 4.2, py - 15 + bob, 8.4, 2);
  R2(ctx, '#0e0610', px - 4.2, py - 21.2 + bob, 8.4, 4.2);
  R2(ctx, '#7e122c', px - 3.2, py - 20.2 + bob, 6.4, 2.2); R2(ctx, '#e03e64', px - 2.2, py - 20.2 + bob, 2.2, 1);
  for (let dy = 0; dy < 19; dy++){
    const sx = px - 13 + Math.round(dy * .84) / 2;
    R2(ctx, '#1b2b66', sx, py - 20 + dy + bob, 3, 1.2);
    R2(ctx, '#c6c2ce', sx + 3, py - 20 + dy + bob, 3, 1.2);
    R2(ctx, '#8e162e', sx + 6, py - 20 + dy + bob, 3, 1.2);
  }
  R2(ctx, '#bfa042', px - 5, py - 2 + bob, 8.4, 2);
  R2(ctx, '#0e0810', px + 8, py - 16.5 + bob, 6.2, 7.2); R2(ctx, '#7e142c', px + 9, py - 15.5 + bob, 4.2, 2.2);
  R2(ctx, '#bfa042', px + 9, py - 13.3 + bob, 4.2, 3.2); R2(ctx, '#92ff9e', px + 10, py - 13 + bob, 1.2, 1.2);

  // Cou & tête carrée verte 2× HD
  R2(ctx, '#0b140a', px - 7.5, py - 26.5 + bob, 15, 5.5); R2(ctx, '#47723e', px - 6.5, py - 25.5 + bob, 13, 4.2);
  R2(ctx, '#0b140a', px - 11.5, py - 46.5 + bob, 23, 23.5);
  R2(ctx, '#3b6232', px - 10.5, py - 41.5 + bob, 21, 17.5);
  R2(ctx, '#6ea258', px - 9.5, py - 41.5 + bob, 18, 16.5);
  R2(ctx, '#9ed480', px - 8.5, py - 40.5 + bob, 7.5, 6.5);
  R2(ctx, '#0b0812', px - 11.5, py - 46.5 + bob, 23, 6.2); R2(ctx, '#221b30', px - 9.5, py - 45.5 + bob, 15, 2.2);
  R2(ctx, '#3e3458', px - 7.5, py - 45.5 + bob, 6.5, 1);
  for (let fx = -9; fx <= 8; fx += 4) R2(ctx, '#0b0812', px + fx, py - 40.5 + bob, 2, 2.2);
  R2(ctx, '#0b0812', px - 11.5, py - 40.5 + bob, 2.2, 6.2); R2(ctx, '#0b0812', px + 9.3, py - 40.5 + bob, 2.2, 6.2);

  // Boulons métalliques aux tempes
  for (const dir of [-1, 1]){
    const sx = dir < 0 ? px - 15.5 : px + 11.3, capX = dir < 0 ? px - 17.5 : px + 13.3;
    R2(ctx, '#0a0c12', sx, py - 39.2 + bob, 4.2, 5.2); R2(ctx, '#68788c', sx + (dir < 0 ? 1 : 0), py - 38.2 + bob, 3.2, 3.2);
    R2(ctx, '#e2f0ff', sx + (dir < 0 ? 1 : 0), py - 38.2 + bob, 3.2, 1);
    R2(ctx, '#0a0c12', capX, py - 40.2 + bob, 4.2, 7.2); R2(ctx, '#9eb4cc', capX + 1, py - 39.2 + bob, 2.2, 5.2);
    R2(ctx, '#ffffff', capX + 1, py - 39.2 + bob, 1, 2.2);
  }
  // Cicatrice & yeux perçants
  R2(ctx, '#2b121a', px - 7.2, py - 38.2 + bob, 12.4, 1);
  for (const cx of [-6, -3, 0, 3]) R2(ctx, '#140c12', px + cx, py - 39.2 + bob, 1, 3);
  const browY = P6.presMood === 'happy' ? -36.2 : -35.2;
  R2(ctx, '#1c3218', px - 8.5, py + browY + bob, 17, 2.2);
  R2(ctx, '#0c160c', px - 7.2, py - 34.2 + bob, 5.2, 4.2); R2(ctx, '#0c160c', px + 2, py - 34.2 + bob, 5.2, 4.2);
  const eyeCol = spark ? '#96fbff' : '#f6ec80', look = P6.presMood === 'smug' ? -0.8 : 0;
  if (blink){ R2(ctx, '#3b6232', px - 6.2, py - 32.2 + bob, 4.2, 1); R2(ctx, '#3b6232', px + 2, py - 32.2 + bob, 4.2, 1); }
  else {
    R2(ctx, eyeCol, px - 6.2, py - 33.2 + bob, 4.2, 3.2); R2(ctx, eyeCol, px + 2, py - 33.2 + bob, 4.2, 3.2);
    R2(ctx, '#160a14', px - 5.2 + look, py - 32.2 + bob, 2.2, 2.2); R2(ctx, '#160a14', px + 3 + look, py - 32.2 + bob, 2.2, 2.2);
    R2(ctx, '#ffffff', px - 5 + look, py - 33 + bob, 0.9, 0.9); R2(ctx, '#ffffff', px + 3.2 + look, py - 33 + bob, 0.9, 0.9);
  }
  R2(ctx, '#3b6232', px - 1, py - 31.2 + bob, 2.2, 3.2); R2(ctx, '#9ed480', px - 1, py - 31.2 + bob, 1, 2);
  if (P6.presMood === 'happy'){
    R2(ctx, '#140a10', px - 6.2, py - 27.2 + bob, 12.4, 3.2);
    for (const tx of [-5, -1, 3]) R2(ctx, '#f2f0d8', px + tx, py - 27.2 + bob, 2.2, 2.2);
  } else {
    R2(ctx, '#182416', px - 6.2, py - 26.2 + bob, 12.4, 1);
    for (const mx of [-5, -2, 1, 4]) R2(ctx, '#141e12', px + mx, py - 27.2 + bob, 1, 3);
  }
  if (spark){
    R2(ctx, '#7ef4ff', px - 20.5, py - 40.2 + bob, 3.2, 1); R2(ctx, '#ffffff', px - 18.5, py - 38.2 + bob, 2.2, 1);
    R2(ctx, '#7ef4ff', px + 17.3, py - 37.2 + bob, 3.2, 1); R2(ctx, '#ffffff', px + 16.3, py - 39.2 + bob, 2.2, 1);
    if (surge){
      const j = (Math.floor(G.clk * 24) % 2) * .8;
      R2(ctx, '#96fbff', px - 24.5, py - 42.2 + j + bob, 4.2, 1.2); R2(ctx, '#ffffff', px - 22.5, py - 44.2 + j + bob, 2.2, 2);
      R2(ctx, '#96fbff', px + 20.3, py - 42.2 - j + bob, 4.2, 1.2); R2(ctx, '#ffffff', px + 21.3, py - 44.2 - j + bob, 2.2, 2);
    }
  }
  let ly = py - 2, ry = py - 2;
  if (P6.phase === 'reveal' && P6.lastResult === 'win'){
    ly = py - 15 + Math.round(Math.sin(G.clk * 14) * 4) / 2;
    ry = py - 15 - Math.round(Math.sin(G.clk * 14) * 4) / 2;
  }
  for (const [hx, hy] of [[px - 23, ly], [px + 23, ry]]){
    R2(ctx, '#0b120a', hx - 4.2, hy - 3.2, 8.4, 6.4);
    R2(ctx, '#281e36', hx - 3.2, hy - 3, 6.4, 2); R2(ctx, '#8ea498', hx - 1, hy - 2.2, 2.2, 1);
    R2(ctx, '#6ea258', hx - 3.2, hy - 1, 6.4, 3.2); R2(ctx, '#3b6232', hx - 3.2, hy + 1.2, 6.4, 1);
    R2(ctx, '#1c3018', hx - 1.2, hy, 1, 2); R2(ctx, '#1c3018', hx + 1, hy, 1, 2);
  }
}

export function drawPresident6(ctx){
  const px = 160, py = 89;
  const bob = P6.phase === 'shuffle' && !RM ? Math.round(Math.sin(G.clk * 16) * 2) / 2 : 0;
  const blink = !RM && (G.clk % 4.8) > 4.66;
  if (P6.darkOral || isNightMode()) drawFrankensteinPresident6(px, py, bob, blink, ctx);
  else drawNormalPresident6(px, py, bob, blink, ctx);
}
