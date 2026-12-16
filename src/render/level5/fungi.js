// Champignons 2× HD du Niveau 5 (Mérule, Psilocybe, Amanite, Mexicain, LSD)
import { RM } from '../../engine/utils.js';
import { G } from '../../entities/state.js';
import { R2, ctx } from '../canvas.js';
import { d5Glow } from './bg-crypt.js';
import { drawBossMycelium5 } from './boss.js';

const F5_INK = '#161018';
const SPECS = {
  merule: { g1: 'rgba(235,152,66,.26)', g2: 'rgba(180,96,32,.08)', capD: '#7a3b14', capM: '#cf6f28', capL: '#f8ad54', dot: '#ffe8b4', stem: '#ece0c0', stemS: '#bfa47a', eye: '#ffea6e' },
  psilocybe: { g1: 'rgba(186,108,255,.28)', g2: 'rgba(140,72,220,.08)', capD: '#532682', capM: '#8e4cd2', capL: '#c280ff', dot: '#f8d6ff', stem: '#f0e6f8', stemS: '#c3b2d6', eye: '#ffa4ff' },
  amanita: { g1: 'rgba(245,74,58,.26)', g2: 'rgba(215,48,38,.07)', capD: '#961e1a', capM: '#de382c', capL: '#ff6654', dot: '#fff8e2', stem: '#f4e8ce', stemS: '#cbbba0', eye: '#ffea6e' },
  mexican: { g1: 'rgba(255,196,62,.26)', g2: 'rgba(210,126,24,.08)', capD: '#8a4c10', capM: '#dc8c22', capL: '#ffd25c', dot: '#fff4c4', stem: '#f6e6c0', stemS: '#cfb584', eye: '#ff7038' }
};

export function drawFungus5(e){
  if (e.kind === 'boss') return drawBossMycelium5(e);
  const bob = RM ? 0 : Math.sin(G.clk * 4.5 + e.phase) * .7;
  const X = Math.round(e.x * 2) / 2, Y = Math.round((e.y + bob) * 2) / 2;
  const w = RM ? 0 : (Math.floor(G.clk * 6 + e.phase) % 2) * .8;
  const flash = e.hitT > 0;

  if (e.kind === 'lsd'){
    const h = RM ? 290 : Math.round((G.clk * 140 + e.phase * 55) % 360), h2 = (h + 130) % 360;
    d5Glow(X, Y - 1, 14, `hsla(${h},95%,62%,.28)`, `hsla(${h2},90%,55%,.09)`);
    R2(ctx, F5_INK, X - 6, Y - 7.5, 12, 2.5); R2(ctx, F5_INK, X - 7.5, Y - 5.5, 15, 6.5);
    R2(ctx, flash ? '#fffdf5' : `hsl(${h},78%,36%)`, X - 6.5, Y - 4.5, 13, 4.5);
    R2(ctx, flash ? '#fffdf5' : `hsl(${h},90%,58%)`, X - 5.5, Y - 6.5, 11, 5.5);
    R2(ctx, flash ? '#fffdf5' : `hsl(${h2},95%,74%)`, X - 4.5, Y - 6.5, 5.5, 2.2);
    R2(ctx, `hsl(${(h + 60) % 360},100%,86%)`, X - 4.5, Y - 4.2, 2.2, 2.2);
    R2(ctx, `hsl(${(h + 200) % 360},100%,84%)`, X + 2, Y - 4.2, 2.2, 2.2);
    R2(ctx, '#ffffff', X - 0.5, Y - 6.2, 1.2, 1.2);
    R2(ctx, '#281436', X - 5.5, Y, 11, 1.2);
    R2(ctx, F5_INK, X - 4.5, Y + 1, 9, 5.5 + w);
    R2(ctx, '#f2e8ff', X - 3.5, Y + 1, 7, 4.5 + w); R2(ctx, '#c8b2eb', X + 1, Y + 1, 2.5, 4.5 + w);
    R2(ctx, F5_INK, X - 2.5, Y + 2, 2.2, 2.2); R2(ctx, F5_INK, X + 0.8, Y + 2, 2.2, 2.2);
    R2(ctx, `hsl(${h2},100%,74%)`, X - 2.2, Y + 2.2, 1.2, 1.2); R2(ctx, `hsl(${h},100%,74%)`, X + 1, Y + 2.2, 1.2, 1.2);
    return;
  }

  const sp = SPECS[e.kind] || SPECS.merule;
  d5Glow(X, Y - 1, 12, sp.g1, sp.g2);

  if (e.kind === 'psilocybe'){
    R2(ctx, F5_INK, X - 4.5, Y - 8.5, 9, 2.5); R2(ctx, F5_INK, X - 6.5, Y - 6.5, 13, 7);
    R2(ctx, flash ? '#fffdf5' : sp.capD, X - 5.5, Y - 4.5, 11, 4.5);
    R2(ctx, flash ? '#fffdf5' : sp.capM, X - 4.5, Y - 7.5, 9, 6.5);
    R2(ctx, flash ? '#fffdf5' : sp.capL, X - 3.5, Y - 7.5, 4.5, 3);
    R2(ctx, sp.dot, X - 2.2, Y - 4.5, 1.2, 2.2); R2(ctx, sp.dot, X + 1.8, Y - 5.2, 1.2, 2.2);
  } else if (e.kind === 'mexican'){
    R2(ctx, F5_INK, X - 5.5, Y - 7.5, 11, 2.5); R2(ctx, F5_INK, X - 8.5, Y - 5.5, 17, 6.5);
    R2(ctx, flash ? '#fffdf5' : sp.capD, X - 7.5, Y - 3.5, 15, 3.5);
    R2(ctx, flash ? '#fffdf5' : sp.capM, X - 6.5, Y - 5.5, 13, 4.5);
    R2(ctx, flash ? '#fffdf5' : sp.capL, X - 4.5, Y - 6.5, 6.5, 3);
    R2(ctx, sp.dot, X - 5.5, Y - 2.2, 2.2, 1.2); R2(ctx, sp.dot, X - 0.5, Y - 2.2, 2.2, 1.2); R2(ctx, sp.dot, X + 4, Y - 2.2, 2.2, 1.2);
  } else {
    R2(ctx, F5_INK, X - 6.5, Y - 7.5, 13, 2.5); R2(ctx, F5_INK, X - 7.5, Y - 5.5, 15, 6.5);
    R2(ctx, flash ? '#fffdf5' : sp.capD, X - 6.5, Y - 4.5, 13, 4.5);
    R2(ctx, flash ? '#fffdf5' : sp.capM, X - 5.5, Y - 6.5, 11, 5.5);
    R2(ctx, flash ? '#fffdf5' : sp.capL, X - 4.5, Y - 6.5, 5.5, 2.2);
    R2(ctx, sp.dot, X - 4.5, Y - 4.2, 2.2, 2.2); R2(ctx, sp.dot, X + 2, Y - 4.2, 2.2, 2.2); R2(ctx, sp.dot, X - 0.5, Y - 6.2, 1.4, 1.4);
  }

  R2(ctx, '#302222', X - 5.5, Y, 11, 1.2);
  for (let gx = -4; gx <= 4; gx += 2) R2(ctx, '#584444', X + gx, Y, 0.8, 1);
  R2(ctx, F5_INK, X - 4.5, Y + 1, 9, 5.5 + w);
  R2(ctx, sp.stem, X - 3.5, Y + 1, 7, 4.5 + w); R2(ctx, sp.stemS, X + 1, Y + 1, 2.5, 4.5 + w);
  if (e.kind === 'amanita') R2(ctx, '#fff6de', X - 4.2, Y + 1, 8.4, 1.2);
  R2(ctx, F5_INK, X - 2.5, Y + 2, 2.2, 2.2); R2(ctx, F5_INK, X + 0.8, Y + 2, 2.2, 2.2);
  R2(ctx, sp.eye, X - 2.2, Y + 2.2, 1.2, 1.2); R2(ctx, sp.eye, X + 1, Y + 2.2, 1.2, 1.2);
  R2(ctx, '#ffffff', X - 2.2, Y + 2.2, 0.5, 0.5); R2(ctx, '#ffffff', X + 1, Y + 2.2, 0.5, 0.5);
}
