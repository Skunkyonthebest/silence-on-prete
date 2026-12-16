import { isNightMode } from '../../engine/jukebox.js';
import { RM } from '../../engine/utils.js';
import { G, P6 } from '../../entities/state.js';
import { R } from '../canvas.js';
import { p6Glow } from './bg-commission.js';

function drawAssessorHands(px, py, cuffCol, trimCol, skinCol, shadCol, phaseOff, ctx){
  let lx = px - 16, ly = py - 2, rx = px + 16, ry = py - 2;
  if (P6.phase === 'reveal' && P6.lastResult === 'win'){
    ly = py - 12 + Math.round(Math.sin(G.clk * 14 + phaseOff) * 2);
    ry = py - 12 - Math.round(Math.sin(G.clk * 14 + phaseOff) * 2);
  }
  for (const [hx, hy] of [[lx, ly], [rx, ry]]){
    R(ctx, '#12080e', hx - 3, hy - 3, 7, 6);
    R(ctx, cuffCol, hx - 2, hy - 3, 5, 2); R(ctx, trimCol, hx - 1, hy - 2, 2, 1);
    R(ctx, skinCol, hx - 2, hy - 1, 5, 3); R(ctx, shadCol, hx - 2, hy + 1, 5, 1);
  }
}

function drawLeftAssessor6(px, py, blink, ctx){
  // Assesseure des Finances publiques : tailleur bleu marine, collier de perles, chignon & lunettes
  R(ctx, '#120810', px - 15, py - 22, 30, 23);
  R(ctx, '#1b2852', px - 14, py - 21, 28, 22);
  R(ctx, '#2b4280', px - 12, py - 20, 20, 21);
  R(ctx, '#4462ad', px - 11, py - 20, 6, 19);
  // Chemisier blanc + collier de perles + broche dorée
  R(ctx, '#f8f4ea', px - 4, py - 20, 8, 9);
  R(ctx, '#dad2c4', px - 3, py - 13, 6, 2);
  for (const ox of [-3, -1, 1, 3]) R(ctx, '#fffef8', px + ox, py - 19 + (Math.abs(ox) === 1 ? 1 : 0), 1, 1);
  R(ctx, '#f4c848', px + 6, py - 15, 3, 2); R(ctx, '#fff8c4', px + 6, py - 15, 1, 1);

  // Chignon haut + tête 4 tons + cheveux châtains
  R(ctx, '#140a08', px - 5, py - 44, 10, 5);
  R(ctx, '#5c2e1c', px - 4, py - 43, 8, 4); R(ctx, '#8e4c30', px - 3, py - 43, 4, 2);
  R(ctx, '#f4c848', px - 4, py - 40, 8, 1);
  R(ctx, '#140a0c', px - 9, py - 40, 18, 19);
  R(ctx, '#c88e66', px - 8, py - 37, 16, 15);
  R(ctx, '#f2c49e', px - 7, py - 37, 13, 14);
  R(ctx, '#ffdfbe', px - 6, py - 36, 5, 5);
  R(ctx, 'rgba(224,96,108,.36)', px - 6, py - 28, 3, 2);
  R(ctx, 'rgba(224,96,108,.36)', px + 3, py - 28, 3, 2);
  R(ctx, '#3a1c12', px - 9, py - 40, 18, 5);
  R(ctx, '#683622', px - 8, py - 39, 14, 3);
  R(ctx, '#945234', px - 6, py - 39, 6, 1);
  R(ctx, '#3a1c12', px - 9, py - 36, 2, 10); R(ctx, '#3a1c12', px + 7, py - 36, 2, 10);
  // Lunettes écaille + yeux
  R(ctx, '#2e1610', px - 7, py - 33, 6, 4); R(ctx, '#2e1610', px + 1, py - 33, 6, 4);
  R(ctx, '#7a3c22', px - 7, py - 33, 6, 1); R(ctx, '#7a3c22', px + 1, py - 33, 6, 1);
  const look = P6.presMood === 'smug' ? 1 : 0;
  if (blink){
    R(ctx, '#8c6448', px - 6, py - 31, 4, 1); R(ctx, '#8c6448', px + 2, py - 31, 4, 1);
  } else {
    R(ctx, '#fffef8', px - 6, py - 32, 4, 2); R(ctx, '#fffef8', px + 2, py - 32, 4, 2);
    R(ctx, '#18101c', px - 5 + look, py - 32, 2, 2); R(ctx, '#18101c', px + 3 + look, py - 32, 2, 2);
  }
  // Bouche expressive
  if (P6.presMood === 'happy') R(ctx, '#c83a50', px - 3, py - 26, 6, 2);
  else if (P6.presMood === 'smug') R(ctx, '#7e3038', px - 2, py - 26, 4, 1);
  else R(ctx, '#a84856', px - 2, py - 26, 4, 1);
  drawAssessorHands(px, py, '#2b4280', '#f4c848', '#f2c49e', '#c88e66', 1.2, ctx);
}

function drawRightAssessor6(px, py, blink, ctx){
  // Assesseur des Marchés publics : veste tweed vert forêt, cravate bordeaux, crâne dégarni & barbichette
  R(ctx, '#10140e', px - 15, py - 22, 30, 23);
  R(ctx, '#1e382a', px - 14, py - 21, 28, 22);
  R(ctx, '#2f5842', px - 12, py - 20, 20, 21);
  R(ctx, '#477a5e', px - 11, py - 20, 6, 19);
  // Chemise crème + cravate rayée bordeaux-or + pochette
  R(ctx, '#faf4e6', px - 4, py - 20, 8, 9);
  R(ctx, '#8e1c30', px - 1, py - 19, 2, 10); R(ctx, '#f4c848', px - 1, py - 16, 2, 1); R(ctx, '#f4c848', px - 1, py - 12, 2, 1);
  R(ctx, '#faf4e6', px + 6, py - 15, 4, 2); R(ctx, '#8e1c30', px + 6, py - 14, 4, 1);

  // Tête 4 tons + tempes poivre et sel + lunettes rondes laiton + barbichette
  R(ctx, '#140c0a', px - 9, py - 40, 18, 19);
  R(ctx, '#c48660', px - 8, py - 39, 16, 17);
  R(ctx, '#eab892', px - 7, py - 39, 13, 16);
  R(ctx, '#ffdcba', px - 5, py - 39, 6, 5);
  R(ctx, '#726c68', px - 9, py - 37, 2, 7); R(ctx, '#726c68', px + 7, py - 37, 2, 7);
  R(ctx, '#b4aea6', px - 9, py - 36, 1, 5); R(ctx, '#b4aea6', px + 8, py - 36, 1, 5);
  // Sourcils gris + lunettes laiton
  const browY = P6.presMood === 'happy' ? -35 : -34;
  R(ctx, '#928c84', px - 6, py + browY, 4, 1); R(ctx, '#928c84', px + 2, py + browY, 4, 1);
  R(ctx, '#b88424', px - 7, py - 33, 6, 4); R(ctx, '#b88424', px + 1, py - 33, 6, 4);
  const look = P6.presMood === 'smug' ? -1 : 0;
  if (blink){
    R(ctx, '#8c6448', px - 6, py - 31, 4, 1); R(ctx, '#8c6448', px + 2, py - 31, 4, 1);
  } else {
    R(ctx, '#fffef8', px - 6, py - 32, 4, 2); R(ctx, '#fffef8', px + 2, py - 32, 4, 2);
    R(ctx, '#18101c', px - 5 + look, py - 32, 2, 2); R(ctx, '#18101c', px + 3 + look, py - 32, 2, 2);
  }
  // Barbichette & moustache poivre et sel
  R(ctx, '#585250', px - 4, py - 27, 8, 5);
  R(ctx, '#8c8682', px - 3, py - 27, 6, 4);
  R(ctx, P6.presMood === 'happy' ? '#c83a50' : '#3a2c2c', px - 2, py - 26, 4, 1);
  drawAssessorHands(px, py, '#2f5842', '#d8b454', '#eab892', '#c48660', 2.4, ctx);
}

function drawDraculaAssessor6(px, py, blink, ctx){
  // Comte Dracula : grand col de cape pointu cramoisi, teint pâle, pointe de veuve, yeux rouges & crocs
  p6Glow(px, py - 26, 26, 'rgba(216,36,68,.20)', 'rgba(92,16,44,.05)');
  // Grand col de cape relevé derrière la tête
  R(ctx, '#09050c', px - 16, py - 36, 32, 18);
  R(ctx, '#1a1224', px - 15, py - 35, 30, 16);
  R(ctx, '#7e1228', px - 13, py - 34, 26, 14);
  R(ctx, '#b82240', px - 12, py - 33, 6, 11); R(ctx, '#b82240', px + 6, py - 33, 6, 11);
  // Smoking noir + jabot blanc + broche rubis
  R(ctx, '#0a070e', px - 15, py - 22, 30, 23);
  R(ctx, '#1c1628', px - 14, py - 21, 28, 22);
  R(ctx, '#2e2540', px - 12, py - 20, 18, 21);
  R(ctx, '#ebe8f4', px - 4, py - 20, 8, 10);
  R(ctx, '#8e142c', px - 2, py - 19, 4, 5);
  R(ctx, '#ff3458', px - 1, py - 18, 2, 2); R(ctx, '#fff2b0', px - 1, py - 18, 1, 1);

  // Visage pâle vampirique + coiffure noire à pointe de veuve
  R(ctx, '#0b0810', px - 9, py - 41, 18, 20);
  R(ctx, '#a6a4ba', px - 8, py - 38, 16, 16);
  R(ctx, '#dcdce8', px - 7, py - 38, 13, 15);
  R(ctx, '#f6f6ff', px - 6, py - 37, 5, 5);
  R(ctx, '#0a0812', px - 9, py - 41, 18, 5);
  R(ctx, '#241c38', px - 7, py - 40, 10, 2);
  R(ctx, '#0a0812', px - 2, py - 36, 4, 2); R(ctx, '#0a0812', px - 1, py - 34, 2, 1);
  R(ctx, '#0a0812', px - 9, py - 37, 2, 8); R(ctx, '#0a0812', px + 7, py - 37, 2, 8);
  // Sourcils obliques + yeux rouge rubis brillants
  R(ctx, '#140c18', px - 7, py - 34, 5, 1); R(ctx, '#140c18', px + 2, py - 34, 5, 1);
  if (blink){
    R(ctx, '#681224', px - 6, py - 32, 4, 1); R(ctx, '#681224', px + 2, py - 32, 4, 1);
  } else {
    R(ctx, '#1a060c', px - 6, py - 33, 4, 3); R(ctx, '#1a060c', px + 2, py - 33, 4, 3);
    R(ctx, '#ff2e4c', px - 5, py - 32, 2, 2); R(ctx, '#ff2e4c', px + 3, py - 32, 2, 2);
    R(ctx, '#fff2b8', px - 5, py - 32, 1, 1); R(ctx, '#fff2b8', px + 3, py - 32, 1, 1);
  }
  // Bouche + 2 crocs blancs acérés
  R(ctx, '#380a16', px - 4, py - 26, 8, P6.presMood === 'happy' ? 3 : 2);
  R(ctx, '#ffffff', px - 3, py - 25, 1, 2); R(ctx, '#ffffff', px + 2, py - 25, 1, 2);
  drawAssessorHands(px, py, '#1c1628', '#b82240', '#dcdce8', '#a6a4ba', 1.2, ctx);
}

function drawMummyAssessor6(px, py, blink, ctx){
  // La Momie : bandelettes de lin vieilli 4 tons, amulette scarabée or/lapis, yeux émeraude brillants
  p6Glow(px, py - 26, 26, 'rgba(134,242,158,.18)', 'rgba(220,176,68,.06)');
  // Torse emmailloté + bandelette qui pend + pectoral égyptien or & lapis
  R(ctx, '#14100a', px - 15, py - 22, 30, 23);
  R(ctx, '#6e5e44', px - 14, py - 21, 28, 22);
  R(ctx, '#a6926c', px - 13, py - 20, 25, 21);
  for (let by = 0; by < 20; by += 4){
    R(ctx, '#dfd0aa', px - 13, py - 20 + by, 24, 2);
    R(ctx, '#463a28', px - 13, py - 18 + by, 24, 1);
  }
  // Pectoral égyptien or & bleu lapis
  R(ctx, '#1a1208', px - 8, py - 20, 16, 6);
  R(ctx, '#d8a428', px - 7, py - 19, 14, 4);
  R(ctx, '#2468b4', px - 5, py - 18, 10, 2);
  R(ctx, '#fff4a8', px - 1, py - 19, 2, 4);
  // Bandelette flottante sur le côté droit
  const sway = RM ? 0 : Math.round(Math.sin(G.clk * 3.4));
  R(ctx, '#dfd0aa', px + 13 + sway, py - 16, 3, 8);
  R(ctx, '#a6926c', px + 14 + sway, py - 11, 2, 4);

  // Tête entièrement bandée + fente d'ombre + yeux luisants émeraude-or
  R(ctx, '#14100a', px - 9, py - 41, 18, 20);
  R(ctx, '#7e6c4e', px - 8, py - 40, 16, 18);
  for (let hy = 0; hy < 18; hy += 3){
    R(ctx, hy % 6 === 0 ? '#eee2c2' : '#cfc098', px - 8, py - 40 + hy, 15, 2);
    R(ctx, '#50422e', px - 8, py - 38 + hy, 16, 1);
  }
  // Bandelette diagonale sur le front
  R(ctx, '#f6eccf', px - 7, py - 39, 11, 2);
  // Fente sombre autour des yeux + yeux luisants
  R(ctx, '#120e0a', px - 7, py - 34, 14, 4);
  if (blink){
    R(ctx, '#4a7a42', px - 5, py - 32, 3, 1); R(ctx, '#4a7a42', px + 2, py - 32, 3, 1);
  } else {
    const ec = P6.presMood === 'happy' ? '#ffe870' : '#94ff8c';
    R(ctx, ec, px - 5, py - 33, 3, 2); R(ctx, ec, px + 2, py - 33, 3, 2);
    R(ctx, '#ffffff', px - 4, py - 33, 1, 1); R(ctx, '#ffffff', px + 3, py - 33, 1, 1);
  }
  if (P6.presMood === 'happy') R(ctx, '#1a120a', px - 3, py - 26, 6, 2);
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
