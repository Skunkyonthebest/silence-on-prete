import { P } from '../../data/palette.js';
import { RM } from '../../engine/utils.js';
import { G } from '../../entities/state.js';
import { R, ctx } from '../canvas.js';
import { d5Glow } from './bg-crypt.js';
import { drawBossMycelium5 } from './boss.js';

const SPECS = {
  merule: {
    g1: 'rgba(235,152,66,.24)', g2: 'rgba(180,96,32,.08)',
    capD: '#7a3b14', capM: '#c86c28', capL: '#f2a44e',
    dot: '#ffe3a8', stem: '#e8d4b0', stemS: '#bfa47a', eye: '#ffea6e'
  },
  psilocybe: {
    g1: 'rgba(186,108,255,.26)', g2: 'rgba(140,72,220,.08)',
    capD: '#532682', capM: '#8848c8', capL: '#b674f2',
    dot: '#f4ccff', stem: '#ece2f5', stemS: '#c3b2d6', eye: '#ffa4ff'
  },
  amanita: {
    g1: 'rgba(245,74,58,.24)', g2: 'rgba(215,48,38,.07)',
    capD: '#96201c', capM: '#d4362c', capL: '#f25c4c',
    dot: '#fff5dc', stem: '#f2e6ca', stemS: '#cbbba0', eye: '#ffea6e'
  },
  mexican: {
    g1: 'rgba(255,196,62,.25)', g2: 'rgba(210,126,24,.08)',
    capD: '#8a4c10', capM: '#d68822', capL: '#ffca54',
    dot: '#fff0b8', stem: '#f5e4bc', stemS: '#cfb584', eye: '#ff7038'
  }
};

export function drawFungus5(e){
  if (e.kind === 'boss'){
    drawBossMycelium5(e);
    return;
  }
  const bob = RM ? 0 : Math.sin(G.clk * 4.5 + e.phase) * .7;
  const X = Math.round(e.x), Y = Math.round(e.y + bob);
  const w = RM ? 0 : Math.floor(G.clk * 6 + e.phase) % 2;
  const flash = e.hitT > 0;

  if (e.kind === 'lsd'){
    const h = RM ? 290 : Math.round((G.clk * 140 + e.phase * 55) % 360);
    const h2 = (h + 130) % 360;
    d5Glow(X, Y - 1, 14, `hsla(${h},95%,62%,.28)`, `hsla(${h2},90%,55%,.09)`);
    R(ctx, P.ink, X - 6, Y - 7, 12, 2);
    R(ctx, P.ink, X - 7, Y - 5, 14, 6);
    R(ctx, flash ? '#fffdf5' : `hsl(${h},78%,36%)`, X - 6, Y - 4, 12, 4);
    R(ctx, flash ? '#fffdf5' : `hsl(${h},88%,56%)`, X - 5, Y - 6, 10, 5);
    R(ctx, flash ? '#fffdf5' : `hsl(${h2},95%,72%)`, X - 4, Y - 6, 5, 2);
    R(ctx, `hsl(${(h + 60) % 360},100%,84%)`, X - 4, Y - 4, 2, 2);
    R(ctx, `hsl(${(h + 200) % 360},100%,82%)`, X + 2, Y - 4, 2, 2);
    R(ctx, '#ffffff', X, Y - 6, 1, 1);
    R(ctx, '#281436', X - 5, Y, 10, 1);
    R(ctx, P.ink, X - 4, Y + 1, 8, 5 + w);
    R(ctx, '#f2e8ff', X - 3, Y + 1, 6, 4 + w);
    R(ctx, '#c8b2eb', X + 1, Y + 1, 2, 4 + w);
    R(ctx, P.ink, X - 2, Y + 2, 2, 2); R(ctx, P.ink, X + 1, Y + 2, 2, 2);
    R(ctx, `hsl(${h2},100%,72%)`, X - 2, Y + 2, 1, 1);
    R(ctx, `hsl(${h},100%,72%)`, X + 1, Y + 2, 1, 1);
    return;
  }

  const sp = SPECS[e.kind] || SPECS.merule;
  d5Glow(X, Y - 1, 12, sp.g1, sp.g2);

  // Chapeau spécifique selon l'espèce
  if (e.kind === 'psilocybe'){
    R(ctx, P.ink, X - 4, Y - 8, 8, 2);
    R(ctx, P.ink, X - 6, Y - 6, 12, 6);
    R(ctx, flash ? '#fffdf5' : sp.capD, X - 5, Y - 4, 10, 4);
    R(ctx, flash ? '#fffdf5' : sp.capM, X - 4, Y - 7, 8, 6);
    R(ctx, flash ? '#fffdf5' : sp.capL, X - 3, Y - 7, 4, 3);
    R(ctx, sp.dot, X - 2, Y - 4, 1, 2);
    R(ctx, sp.dot, X + 2, Y - 5, 1, 2);
  } else if (e.kind === 'mexican'){
    R(ctx, P.ink, X - 5, Y - 7, 10, 2);
    R(ctx, P.ink, X - 8, Y - 5, 16, 6);
    R(ctx, flash ? '#fffdf5' : sp.capD, X - 7, Y - 3, 14, 3);
    R(ctx, flash ? '#fffdf5' : sp.capM, X - 6, Y - 5, 12, 4);
    R(ctx, flash ? '#fffdf5' : sp.capL, X - 4, Y - 6, 6, 3);
    R(ctx, sp.dot, X - 5, Y - 2, 2, 1);
    R(ctx, sp.dot, X, Y - 2, 2, 1);
    R(ctx, sp.dot, X + 4, Y - 2, 2, 1);
  } else {
    R(ctx, P.ink, X - 6, Y - 7, 12, 2);
    R(ctx, P.ink, X - 7, Y - 5, 14, 6);
    R(ctx, flash ? '#fffdf5' : sp.capD, X - 6, Y - 4, 12, 4);
    R(ctx, flash ? '#fffdf5' : sp.capM, X - 5, Y - 6, 10, 5);
    R(ctx, flash ? '#fffdf5' : sp.capL, X - 4, Y - 6, 5, 2);
    R(ctx, sp.dot, X - 4, Y - 4, 2, 2);
    R(ctx, sp.dot, X + 2, Y - 4, 2, 2);
    R(ctx, sp.dot, X, Y - 6, 1, 1);
  }

  R(ctx, '#382a2a', X - 5, Y, 10, 1);
  R(ctx, P.ink, X - 4, Y + 1, 8, 5 + w);
  R(ctx, sp.stem, X - 3, Y + 1, 6, 4 + w);
  R(ctx, sp.stemS, X + 1, Y + 1, 2, 4 + w);
  if (e.kind === 'amanita') R(ctx, '#fff4d8', X - 4, Y + 1, 8, 1);
  R(ctx, P.ink, X - 2, Y + 2, 2, 2); R(ctx, P.ink, X + 1, Y + 2, 2, 2);
  R(ctx, sp.eye, X - 2, Y + 2, 1, 1); R(ctx, sp.eye, X + 1, Y + 2, 1, 1);
}
