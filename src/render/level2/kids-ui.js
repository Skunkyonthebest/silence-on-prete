// Éléments d'interface et chariot 2× HD du Niveau 2 (bulle de souhait, viseur, bibliothécaire, chariot rouge)
import { BOOKS, K_LIB, K_MAX } from '../../data/level2-config.js';
import { AGENT } from '../../data/palette.js';
import { drawAuraPixels, getAuraInfo } from '../../engine/aura.js';
import { RM, shade } from '../../engine/utils.js';
import { BOOK } from '../../entities/level2-kids.js';
import { G, K } from '../../entities/state.js';
import { R2, ctx } from '../canvas.js';
import { drawHeroine } from '../level1/characters.js';
import { drawLibShadowHD2D, drawSelectedBinGlow } from './hd2d-actors.js';

export function kDrawWish(k){
  const b = BOOK[k.wish], bx = Math.round(k.x) - 5, by = k.top - 12;
  R2(ctx, 'rgba(20,10,20,.30)', bx + 1, by + 1, 11, 10);
  R2(ctx, '#1c1018', bx + 0.5, by, 10, 10); R2(ctx, '#1c1018', bx, by + 0.5, 11, 9);
  R2(ctx, '#fffdf5', bx + 0.5, by + 0.5, 10, 9);
  R2(ctx, '#ffffff', bx + 1, by + 0.5, 9, 1);
  R2(ctx, '#e4d6b4', bx + 0.5, by + 8.5, 10, 1);
  R2(ctx, '#1c1018', bx + 3, by + 10, 2, 1); R2(ctx, '#fffdf5', bx + 3, by + 9.5, 1.5, 1);
  b.ic.rows.forEach((row, j) => {
    for (let i = 0; i < row.length; i++){
      const ch = row[i];
      if (ch !== '.') R2(ctx, ch === '#' ? b.ic.c : b.ic.map[ch], bx + 2 + i, by + 2 + j, 1, 1);
    }
  });
  R2(ctx, b.color, bx + 2, by + 7, 7, 1.2);
  R2(ctx, shade(b.color, .34), bx + 2, by + 7, 2.5, 0.6);
}

export function kDrawTarget(k, strong){
  const pulse = strong ? (Math.floor(G.clk * 8) % 2) : 0;
  const c = strong ? (pulse ? '#fff6a6' : '#f4c048') : 'rgba(244,196,80,.72)';
  const x1 = Math.round(k.x) - 7 - pulse, x2 = Math.round(k.x) + 6 + pulse;
  const y1 = k.top - 14 - pulse, y2 = Math.round(k.y) + 1 + pulse;
  if (strong){
    for (const [cx, cy] of [[x1 + 0.5, y1 + 0.5], [x2 - 2, y1 + 0.5], [x1 + 0.5, y2 + 0.5], [x2 - 2, y2 + 0.5]]){
      R2(ctx, 'rgba(20,10,18,.45)', cx, cy, 3, 1);
    }
  }
  R2(ctx, c, x1, y1, 3, 1); R2(ctx, c, x1, y1, 1, 3);
  R2(ctx, c, x2 - 2, y1, 3, 1); R2(ctx, c, x2, y1, 1, 3);
  R2(ctx, c, x1, y2, 3, 1); R2(ctx, c, x1, y2 - 2, 1, 3);
  R2(ctx, c, x2 - 2, y2, 3, 1); R2(ctx, c, x2, y2 - 2, 1, 3);
}

export function kDrawLib(){
  const recoil = K.throwT > 0 ? -1 : K.hurt > 0 ? 1 : 0;
  const breath = RM ? 0 : (Math.sin(G.clk * 2.4) > .65 ? -0.5 : 0);
  const x = K_LIB.x + recoil, y = K_LIB.y + (K.hurt > 0 ? -1 : 0);
  drawLibShadowHD2D();
  drawAuraPixels(x, y - 13, getAuraInfo().level, false);
  drawHeroine(x, y, { facing: -1, mood: K.hurt > 0 ? 'angry' : K.combo >= 3 ? 'happy' : 'ok',
    hold: G.state === 'end' && K.win ? 'books' : null, books: ['#c46b8a', '#3d6fb6'] });
  if (K.throwT > 0){
    R2(ctx, '#1b111c', x - 10.5, y - 15.5 + breath, 3, 4);
    R2(ctx, AGENT.shirt, x - 10, y - 15 + breath, 2, 3);
    R2(ctx, shade(AGENT.shirt, .24), x - 10, y - 15 + breath, 2, 1);
    R2(ctx, '#1b111c', x - 11.5, y - 18.5 + breath, 3, 3.5);
    R2(ctx, AGENT.skin, x - 11, y - 18 + breath, 2, 2.5);
  }
}

// Chariot rouge 2× HD 5 tons : poignée chromée, piles de livres biseautées, écusson et roulettes
export function kDrawBin(){
  const bx = 297, by = 126;
  R2(ctx, 'rgba(20,10,18,.40)', bx - 1, by + 19, 20.5, 2.5);
  R2(ctx, '#1c1824', bx + 17.5, by + 2.5, 3, 7);
  R2(ctx, '#4a5868', bx + 18, by + 3, 2, 6); R2(ctx, '#e2ecf6', bx + 18, by + 3, 1, 5);
  BOOKS.forEach((b, i) => {
    const sel = b.id === K.sel && G.state === 'play' ? -1.5 : 0;
    const n = K_MAX, tx = bx + 2 + i * 3, ty = by + 6 - n * 2 + sel;
    R2(ctx, '#1a0e16', tx - 0.5, ty - 0.5, 4, n * 2 + 2.5);
    R2(ctx, b.color, tx, ty, 3, n * 2 + 2);
    R2(ctx, shade(b.color, .30), tx, ty, 1, n * 2 + 1.5);
    R2(ctx, shade(b.color, -.26), tx + 2, ty, 1, n * 2 + 1.5);
    R2(ctx, '#fffaf0', tx + 0.5, ty + 1.5, 2, 2);
    R2(ctx, shade(b.color, .15), tx + 1, ty + 2, 1, 1);
  });
  drawSelectedBinGlow(bx, by);
  R2(ctx, '#1e0a0e', bx - 1.5, by + 4.5, 21, 15);
  R2(ctx, '#7e2018', bx - 1, by + 5, 20, 14);
  R2(ctx, '#dc4e3a', bx, by + 6, 18, 12);
  R2(ctx, '#ffa48a', bx, by + 6, 18, 1); R2(ctx, '#f26a52', bx, by + 7, 18, 2);
  R2(ctx, '#b43424', bx, by + 14.5, 18, 3.5); R2(ctx, '#8c2218', bx, by + 17, 18, 1);
  R2(ctx, '#882018', bx + 2, by + 9, 14, 5); R2(ctx, '#dc4e3a', bx + 2.5, by + 9.5, 13, 4);
  R2(ctx, '#f47a62', bx + 2.5, by + 13, 13, 0.5);
  R2(ctx, '#1c1018', bx + 6.5, by + 8.5, 5, 5);
  R2(ctx, '#fffaf0', bx + 7, by + 9, 4, 4); R2(ctx, '#e8b644', bx + 7.5, by + 9.5, 3, 3);
  R2(ctx, '#fff8c4', bx + 8, by + 10, 1, 1);
  for (const wx of [bx + 2, bx + 13]){
    R2(ctx, '#140c14', wx, by + 18, 3, 3);
    R2(ctx, '#4c5668', wx + 0.5, by + 18.5, 2, 2);
    R2(ctx, '#dce6f2', wx + 1, by + 19, 1, 1);
  }
}
