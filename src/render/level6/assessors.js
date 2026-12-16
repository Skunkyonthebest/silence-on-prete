// Assesseurs du Jury 2× HD (Finances & Marchés publics en Jour / Dracula & Momie en Dark Library)
import { isNightMode } from '../../engine/jukebox.js';
import { RM } from '../../engine/utils.js';
import { G, P6 } from '../../entities/state.js';
import { R2 } from '../canvas.js';
import { p6Glow } from './bg-commission.js';

function drawAssessorHands(px, py, cuffCol, trimCol, skinCol, shadCol, phaseOff, ctx){
  let ly = py - 2, ry = py - 2;
  if (P6.phase === 'reveal' && P6.lastResult === 'win'){
    ly = py - 12 + Math.round(Math.sin(G.clk * 14 + phaseOff) * 4) / 2;
    ry = py - 12 - Math.round(Math.sin(G.clk * 14 + phaseOff) * 4) / 2;
  }
  for (const [hx, hy] of [[px - 16, ly], [px + 16, ry]]){
    R2(ctx, '#12080e', hx - 3.2, hy - 3.2, 7.4, 6.4);
    R2(ctx, cuffCol, hx - 2.2, hy - 3, 5.4, 2); R2(ctx, trimCol, hx - 1, hy - 2.2, 2.2, 1);
    R2(ctx, skinCol, hx - 2.2, hy - 1, 5.4, 3.2); R2(ctx, shadCol, hx - 2.2, hy + 1.2, 5.4, 1);
  }
}

function drawLeftAssessor6(px, py, blink, ctx){
  R2(ctx, '#120810', px - 15.5, py - 22.5, 31, 23.5);
  R2(ctx, '#1b2852', px - 14.5, py - 21.5, 29, 22.5);
  R2(ctx, '#2b4280', px - 12.5, py - 20.5, 21, 21.5); R2(ctx, '#4a6bc0', px - 11.5, py - 20.5, 6.5, 19.5);
  R2(ctx, '#f8f4ea', px - 4.2, py - 20.2, 8.4, 9.2); R2(ctx, '#dad2c4', px - 3.2, py - 13, 6.4, 2);
  for (const ox of [-3, -1, 1, 3]) R2(ctx, '#fffef8', px + ox, py - 19 + (Math.abs(ox) === 1 ? 0.8 : 0), 1.1, 1.1);
  R2(ctx, '#f4c848', px + 6, py - 15.2, 3.2, 2.2); R2(ctx, '#fff8c4', px + 6, py - 15.2, 1.2, 1);

  R2(ctx, '#140a08', px - 5.5, py - 44.5, 11, 5.5); R2(ctx, '#5c2e1c', px - 4.5, py - 43.5, 9, 4.2);
  R2(ctx, '#945234', px - 3.5, py - 43.5, 4.5, 2); R2(ctx, '#f4c848', px - 4.2, py - 40.2, 8.4, 1);
  R2(ctx, '#140a0c', px - 9.5, py - 40.5, 19, 19.5);
  R2(ctx, '#c88e66', px - 8.5, py - 37.5, 17, 15.5); R2(ctx, '#f4c6a0', px - 7.5, py - 37.5, 14, 14.5);
  R2(ctx, '#ffe2c2', px - 6.5, py - 36.5, 5.5, 5.5);
  R2(ctx, 'rgba(224,96,108,.36)', px - 6.2, py - 28.2, 3.2, 2); R2(ctx, 'rgba(224,96,108,.36)', px + 3, py - 28.2, 3.2, 2);
  R2(ctx, '#3a1c12', px - 9.5, py - 40.5, 19, 5.2); R2(ctx, '#683622', px - 8.5, py - 39.5, 15, 3.2); R2(ctx, '#9c5838', px - 6.5, py - 39.5, 6.5, 1);
  R2(ctx, '#3a1c12', px - 9.5, py - 36, 2.2, 10.2); R2(ctx, '#3a1c12', px + 7.3, py - 36, 2.2, 10.2);
  R2(ctx, '#2e1610', px - 7.2, py - 33.2, 6.2, 4.2); R2(ctx, '#2e1610', px + 1, py - 33.2, 6.2, 4.2);
  R2(ctx, '#824024', px - 7.2, py - 33.2, 6.2, 1); R2(ctx, '#824024', px + 1, py - 33.2, 6.2, 1);
  const look = P6.presMood === 'smug' ? 0.8 : 0;
  if (blink){ R2(ctx, '#8c6448', px - 6.2, py - 31.2, 4.2, 1); R2(ctx, '#8c6448', px + 2, py - 31.2, 4.2, 1); }
  else {
    R2(ctx, '#fffef8', px - 6.2, py - 32.2, 4.2, 2.2); R2(ctx, '#fffef8', px + 2, py - 32.2, 4.2, 2.2);
    R2(ctx, '#18101c', px - 5.2 + look, py - 32.2, 2.2, 2.2); R2(ctx, '#18101c', px + 3 + look, py - 32.2, 2.2, 2.2);
    R2(ctx, '#ffffff', px - 5 + look, py - 32, 0.8, 0.8); R2(ctx, '#ffffff', px + 3.2 + look, py - 32, 0.8, 0.8);
  }
  if (P6.presMood === 'happy') R2(ctx, '#c83a50', px - 3.2, py - 26.2, 6.4, 2.2);
  else R2(ctx, P6.presMood === 'smug' ? '#7e3038' : '#a84856', px - 2.2, py - 26.2, 4.4, 1.2);
  drawAssessorHands(px, py, '#2b4280', '#f4c848', '#f2c49e', '#c88e66', 1.2, ctx);
}

function drawRightAssessor6(px, py, blink, ctx){
  R2(ctx, '#10140e', px - 15.5, py - 22.5, 31, 23.5);
  R2(ctx, '#1e382a', px - 14.5, py - 21.5, 29, 22.5);
  R2(ctx, '#2f5842', px - 12.5, py - 20.5, 21, 21.5); R2(ctx, '#4c8466', px - 11.5, py - 20.5, 6.5, 19.5);
  R2(ctx, '#faf4e6', px - 4.2, py - 20.2, 8.4, 9.2);
  R2(ctx, '#8e1c30', px - 1, py - 19.2, 2.2, 10.2); R2(ctx, '#f4c848', px - 1, py - 16, 2.2, 1); R2(ctx, '#f4c848', px - 1, py - 12, 2.2, 1);
  R2(ctx, '#faf4e6', px + 6, py - 15.2, 4.2, 2.2); R2(ctx, '#8e1c30', px + 6, py - 14.2, 4.2, 1);

  R2(ctx, '#140c0a', px - 9.5, py - 40.5, 19, 19.5);
  R2(ctx, '#c48660', px - 8.5, py - 39.5, 17, 17.5); R2(ctx, '#ecba94', px - 7.5, py - 39.5, 14, 16.5);
  R2(ctx, '#ffe2c2', px - 5.5, py - 39.2, 6.5, 5.2);
  R2(ctx, '#726c68', px - 9.5, py - 37.2, 2.2, 7.2); R2(ctx, '#726c68', px + 7.3, py - 37.2, 2.2, 7.2);
  R2(ctx, '#beb8b0', px - 9.2, py - 36.2, 1, 5); R2(ctx, '#beb8b0', px + 8.2, py - 36.2, 1, 5);
  const browY = P6.presMood === 'happy' ? -35.2 : -34.2;
  R2(ctx, '#928c84', px - 6.2, py + browY, 4.2, 1); R2(ctx, '#928c84', px + 2, py + browY, 4.2, 1);
  R2(ctx, '#c8922c', px - 7.2, py - 33.2, 6.2, 4.2); R2(ctx, '#c8922c', px + 1, py - 33.2, 6.2, 4.2);
  const look = P6.presMood === 'smug' ? -0.8 : 0;
  if (blink){ R2(ctx, '#8c6448', px - 6.2, py - 31.2, 4.2, 1); R2(ctx, '#8c6448', px + 2, py - 31.2, 4.2, 1); }
  else {
    R2(ctx, '#fffef8', px - 6.2, py - 32.2, 4.2, 2.2); R2(ctx, '#fffef8', px + 2, py - 32.2, 4.2, 2.2);
    R2(ctx, '#18101c', px - 5.2 + look, py - 32.2, 2.2, 2.2); R2(ctx, '#18101c', px + 3 + look, py - 32.2, 2.2, 2.2);
    R2(ctx, '#ffffff', px - 5 + look, py - 32, 0.8, 0.8); R2(ctx, '#ffffff', px + 3.2 + look, py - 32, 0.8, 0.8);
  }
  R2(ctx, '#585250', px - 4.2, py - 27.2, 8.4, 5.2); R2(ctx, '#928c88', px - 3.2, py - 27.2, 6.4, 4.2);
  R2(ctx, P6.presMood === 'happy' ? '#c83a50' : '#3a2c2c', px - 2.2, py - 26.2, 4.4, 1.2);
  drawAssessorHands(px, py, '#2f5842', '#d8b454', '#eab892', '#c48660', 2.4, ctx);
}

function drawDraculaAssessor6(px, py, blink, ctx){
  p6Glow(px, py - 26, 26, 'rgba(216,36,68,.20)', 'rgba(92,16,44,.05)');
  R2(ctx, '#09050c', px - 16.5, py - 36.5, 33, 18.5); R2(ctx, '#1a1224', px - 15.5, py - 35.5, 31, 16.5);
  R2(ctx, '#7e1228', px - 13.5, py - 34.5, 27, 14.5);
  R2(ctx, '#c42646', px - 12.5, py - 33.5, 6.2, 11.5); R2(ctx, '#c42646', px + 6.3, py - 33.5, 6.2, 11.5);
  R2(ctx, '#0a070e', px - 15.5, py - 22.5, 31, 23.5); R2(ctx, '#1c1628', px - 14.5, py - 21.5, 29, 22.5);
  R2(ctx, '#322846', px - 12.5, py - 20.5, 19, 21.5); R2(ctx, '#ebe8f4', px - 4.2, py - 20.2, 8.4, 10.2);
  R2(ctx, '#8e142c', px - 2.2, py - 19.2, 4.4, 5.2); R2(ctx, '#ff3458', px - 1, py - 18.2, 2.2, 2.2); R2(ctx, '#fff2b0', px - 0.8, py - 18, 1, 1);

  R2(ctx, '#0b0810', px - 9.5, py - 41.5, 19, 20.5); R2(ctx, '#a6a4ba', px - 8.5, py - 38.5, 17, 16.5);
  R2(ctx, '#e2e2ee', px - 7.5, py - 38.5, 14, 15.5); R2(ctx, '#f8f8ff', px - 6.5, py - 37.5, 5.5, 5.5);
  R2(ctx, '#0a0812', px - 9.5, py - 41.5, 19, 5.2); R2(ctx, '#282040', px - 7.5, py - 40.5, 11, 2.2);
  R2(ctx, '#0a0812', px - 2.2, py - 36.2, 4.4, 2.2); R2(ctx, '#0a0812', px - 1, py - 34.2, 2, 1.2);
  R2(ctx, '#0a0812', px - 9.5, py - 37.2, 2.2, 8.2); R2(ctx, '#0a0812', px + 7.3, py - 37.2, 2.2, 8.2);
  R2(ctx, '#140c18', px - 7.2, py - 34.2, 5.2, 1); R2(ctx, '#140c18', px + 2, py - 34.2, 5.2, 1);
  if (blink){ R2(ctx, '#681224', px - 6.2, py - 32.2, 4.2, 1); R2(ctx, '#681224', px + 2, py - 32.2, 4.2, 1); }
  else {
    R2(ctx, '#1a060c', px - 6.2, py - 33.2, 4.2, 3.2); R2(ctx, '#1a060c', px + 2, py - 33.2, 4.2, 3.2);
    R2(ctx, '#ff2e4c', px - 5.2, py - 32.2, 2.2, 2.2); R2(ctx, '#ff2e4c', px + 3, py - 32.2, 2.2, 2.2);
    R2(ctx, '#fff6c4', px - 5, py - 32, 1, 1); R2(ctx, '#fff6c4', px + 3.2, py - 32, 1, 1);
  }
  R2(ctx, '#380a16', px - 4.2, py - 26.2, 8.4, P6.presMood === 'happy' ? 3.2 : 2.2);
  R2(ctx, '#ffffff', px - 3.2, py - 25.5, 1.1, 2.2); R2(ctx, '#ffffff', px + 2.1, py - 25.5, 1.1, 2.2);
  drawAssessorHands(px, py, '#1c1628', '#b82240', '#dcdce8', '#a6a4ba', 1.2, ctx);
}

function drawMummyAssessor6(px, py, blink, ctx){
  p6Glow(px, py - 26, 26, 'rgba(134,242,158,.18)', 'rgba(220,176,68,.06)');
  R2(ctx, '#14100a', px - 15.5, py - 22.5, 31, 23.5);
  R2(ctx, '#6e5e44', px - 14.5, py - 21.5, 29, 22.5); R2(ctx, '#a6926c', px - 13.5, py - 20.5, 26, 21.5);
  for (let by = 0; by < 20; by += 4){
    R2(ctx, '#e4d6b0', px - 13.5, py - 20.5 + by, 25, 2.2);
    R2(ctx, '#463a28', px - 13.5, py - 18.2 + by, 25, 1);
  }
  R2(ctx, '#1a1208', px - 8.2, py - 20.2, 16.4, 6.2); R2(ctx, '#e0ac30', px - 7.2, py - 19.2, 14.4, 4.2);
  R2(ctx, '#2468b4', px - 5.2, py - 18.2, 10.4, 2.2); R2(ctx, '#fff6b2', px - 1, py - 19.2, 2.2, 4.2);
  const sway = RM ? 0 : Math.round(Math.sin(G.clk * 3.4) * 2) / 2;
  R2(ctx, '#dfd0aa', px + 13 + sway, py - 16, 3.2, 8.2); R2(ctx, '#a6926c', px + 14 + sway, py - 11, 2.2, 4);

  R2(ctx, '#14100a', px - 9.5, py - 41.5, 19, 20.5); R2(ctx, '#7e6c4e', px - 8.5, py - 40.5, 17, 18.5);
  for (let hy = 0; hy < 18; hy += 3){
    R2(ctx, hy % 6 === 0 ? '#f2e6c8' : '#d2c29a', px - 8.5, py - 40.5 + hy, 16, 2);
    R2(ctx, '#50422e', px - 8.5, py - 38.5 + hy, 17, 1);
  }
  R2(ctx, '#f8eed2', px - 7.2, py - 39.2, 11.4, 2);
  R2(ctx, '#120e0a', px - 7.2, py - 34.2, 14.4, 4.2);
  if (blink){ R2(ctx, '#4a7a42', px - 5.2, py - 32.2, 3.2, 1); R2(ctx, '#4a7a42', px + 2, py - 32.2, 3.2, 1); }
  else {
    const ec = P6.presMood === 'happy' ? '#ffe870' : '#94ff8c';
    R2(ctx, ec, px - 5.2, py - 33.2, 3.2, 2.2); R2(ctx, ec, px + 2, py - 33.2, 3.2, 2.2);
    R2(ctx, '#ffffff', px - 4.2, py - 33, 1.1, 1.1); R2(ctx, '#ffffff', px + 3, py - 33, 1.1, 1.1);
  }
  if (P6.presMood === 'happy') R2(ctx, '#1a120a', px - 3.2, py - 26.2, 6.4, 2.2);
  drawAssessorHands(px, py, '#a6926c', '#d8a428', '#dfd0aa', '#8c7a58', 2.4, ctx);
}

export function drawAssessors6(ctx){
  const py = 89;
  const blinkL = !RM && ((G.clk + 1.7) % 5.2) > 5.06;
  const blinkR = !RM && ((G.clk + 3.1) % 4.5) > 4.36;
  if (P6.darkOral || isNightMode()){
    drawDraculaAssessor6(100, py, blinkL, ctx);
    drawMummyAssessor6(220, py, blinkR, ctx);
  } else {
    drawLeftAssessor6(100, py, blinkL, ctx);
    drawRightAssessor6(220, py, blinkR, ctx);
  }
}
