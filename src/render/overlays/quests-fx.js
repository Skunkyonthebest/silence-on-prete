import { H, H1, H4, W, Y1_OFF } from '../../data/level1-config.js';
import { P } from '../../data/palette.js';
import { coolBeatHz } from '../../engine/jukebox.js';
import { LEVEL, S } from '../../engine/runtime.js';
import { RM, clamp } from '../../engine/utils.js';
import { COOL, G, P6, SQ } from '../../entities/state.js';
import { R, T, ctx } from '../canvas.js';
import { drawSaucer } from '../level2/ambient.js';
import { drawNightOverlay } from './night-fx.js';

export function sqDrawLine(x0, y0, x1, y1, w, col){
  ctx.save();
  ctx.strokeStyle = col;
  ctx.lineWidth = w * S;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x0 * S, y0 * S);
  ctx.lineTo(x1 * S, y1 * S);
  ctx.stroke();
  ctx.restore();
}
export function sqDrawAllyRaven(r){
  const x = Math.round(r.x), y = Math.round(r.y), flap = Math.floor(G.clk * 16) % 2;
  R(ctx, 'rgba(184,150,255,.32)', x - 7, y - 4, 14, 9);
  R(ctx, '#241846', x - 3, y - 1, 7, 4); R(ctx, '#5c44a8', x - 2, y - 1, 5, 2);
  R(ctx, '#ffe07c', x - 5, y, 2, 1); R(ctx, '#ffe878', x - 2, y, 1, 1);
  if (flap){
    R(ctx, '#241846', x - 4, y - 5, 9, 4); R(ctx, '#7a5fd6', x - 3, y - 4, 7, 2);
  } else {
    R(ctx, '#241846', x - 5, y + 1, 10, 3); R(ctx, '#7a5fd6', x - 4, y + 1, 8, 1);
  }
  if (r.carryColor){
    R(ctx, '#181018', x - 3, y + 3, 6, 4);
    R(ctx, r.carryColor, x - 2, y + 4, 4, 2);
  }
}
export function sqRenderOverlay(){
  // Métamorphose Monde de la Nuit / Synthwave / Gothique lorsque la musique joue !
  drawNightOverlay();
  // Grimoire occulte caché (N2 & N5)
  if (G.state === 'play' && !SQ.grimoireHit[LEVEL]){
    const gPos = LEVEL === 2 ? { x: 156, y: 66 } : LEVEL === 5 ? { x: 22, y: 126 } : null;
    if (gPos){
      const p = .55 + .45 * Math.sin(G.clk * 4.5);
      R(ctx, `rgba(120,255,140,${(p * .34).toFixed(2)})`, gPos.x - 2, gPos.y - 2, 11, 9);
      R(ctx, '#182418', gPos.x, gPos.y, 7, 5);
      R(ctx, '#3e6e42', gPos.x + 1, gPos.y + 1, 5, 3);
      R(ctx, '#9cf07c', gPos.x + 3, gPos.y + 2, 1, 1);
    }
  }
  // Soucoupe volante bonus furtive (uniquement au Niveau 1)
  if (LEVEL === 1 && SQ.ufo){
    const u = SQ.ufo, uy = Math.round(u.y + Math.sin(u.t * 5) * 2.5), ux = Math.round(u.x);
    if (!u.hit){
      const p = .4 + .4 * Math.sin(G.clk * 8);
      R(ctx, `rgba(110,255,210,${(p * .28).toFixed(2)})`, ux - 10, uy - 5, 20, 10);
      R(ctx, `rgba(150,255,190,${(p * .22).toFixed(2)})`, ux - 4, uy + 3, 8, 9);
    }
    if (typeof drawSaucer === 'function') drawSaucer(ux, uy);
  }
  // Corbeau allié en plein vol (pouvoir L'Ami des Animaux !)
  if (SQ.allyRaven) sqDrawAllyRaven(SQ.allyRaven);
  // Niveau 6 : patte dorée de Pluton au-dessus du bon gobelet (pouvoir L'Ami des Animaux)
  if (LEVEL === 6 && SQ.p6PawT > 0 && typeof P6 !== 'undefined' && P6.phase === 'pick' && P6.cups){
    const winCup = P6.cups.find(c => c.hasSeal);
    if (winCup){
      const a = Math.min(1, SQ.p6PawT * 1.3), bob = Math.round(Math.sin(G.clk * 10) * 2);
      ctx.save(); ctx.globalAlpha = a;
      T(ctx, '🐾', Math.round(winCup.x), Math.round(winCup.y - 34 + bob), 7, '#ffe875', 'center', P.ink, '700');
      ctx.restore();
    }
  }
  // Vision Rayons X au Niveau 6 (révèle le Sceau d'Or à travers le gobelet)
  if (LEVEL === 6 && SQ.xrayT > 0 && typeof P6 !== 'undefined' && P6.cups){
    const winCup = P6.cups.find(c => c.hasSeal);
    if (winCup){
      const a = Math.min(1, SQ.xrayT * 1.4) * (.65 + .35 * Math.sin(G.clk * 14));
      const cx = Math.round(winCup.x), cy = Math.round(winCup.y - 11);
      ctx.save(); ctx.globalAlpha = a;
      R(ctx, 'rgba(255,60,90,.35)', cx - 9, cy - 9, 18, 18);
      R(ctx, '#ffe875', cx - 5, cy - 5, 10, 10);
      R(ctx, '#fffdf0', cx - 3, cy - 3, 6, 6);
      R(ctx, '#d92b44', cx - 1, cy - 1, 2, 2);
      ctx.restore();
    }
  }
  // Rayons laser oculaires façon Superman !
  if (SQ.beam){
    const b = SQ.beam, a = clamp(b.t / b.dur, 0, 1);
    ctx.save();
    ctx.globalAlpha = Math.min(1, a * 1.4);
    for (const [tx, ty] of b.targets){
      for (const [ex, ey] of b.from){
        sqDrawLine(ex, ey, tx, ty, 3.8 * a + 1.2, 'rgba(255,30,60,.36)');
        sqDrawLine(ex, ey, tx, ty, 1.8 * a + .8, '#ff2644');
        sqDrawLine(ex, ey, tx, ty, .85, '#fff6cc');
      }
      const r = Math.round(3 + (1 - a) * 9);
      R(ctx, 'rgba(255,60,80,.42)', tx - r, ty - r, r * 2, r * 2);
      R(ctx, '#fff4b8', tx - 2, ty - 2, 4, 4);
    }
    for (const [ex, ey] of b.from){
      R(ctx, 'rgba(255,40,70,.6)', ex - 2, ey - 2, 5, 5);
      R(ctx, '#fff8d4', ex - 1, ey - 1, 2, 2);
    }
    ctx.restore();
  }
  // Tas de poussière de zombie au sol (Malédiction du Necronomicon)
  for (const d of SQ.dustPiles){
    const a = clamp(1 - Math.max(0, d.t - (d.dur - 1.5)) / 1.5, 0, 1);
    ctx.globalAlpha = a;
    R(ctx, '#4a5444', d.x - 7, d.y - 1, 14, 2);
    R(ctx, '#7e8c74', d.x - 5, d.y - 3, 10, 2);
    R(ctx, '#a6b29a', d.x - 3, d.y - 4, 6, 1);
    R(ctx, '#d4dac8', d.x - 1, d.y - 5, 2, 1);
  }
  ctx.globalAlpha = 1;
  // Aura verte occulte sur les zombies figés avant qu'ils tombent en poussière
  for (const c of SQ.zCurses){
    if (c.lvl !== LEVEL) continue;
    const pulse = .45 + .45 * Math.sin(G.clk * 22);
    for (const ent of c.targets){
      const ex = Math.round(ent.x), ey = Math.round(ent.y);
      R(ctx, `rgba(110,255,120,${(pulse * .36).toFixed(2)})`, ex - 8, ey - 26, 16, 26);
      R(ctx, `rgba(180,255,150,${(pulse * .6).toFixed(2)})`, ex - 6 + ((Math.floor(G.clk * 14) + ex) % 10), ey - 24 + ((Math.floor(G.clk * 18)) % 18), 2, 2);
    }
  }
  // Flash vert occulte du Necronomicon
  if (SQ.necroFlash > 0){
    R(ctx, `rgba(92,230,112,${(SQ.necroFlash * .45).toFixed(2)})`, 0, LEVEL === 1 ? -Y1_OFF : 0, W, LEVEL === 1 ? H1 : LEVEL === 4 ? H4 : H);
  }
  // Notes de musique (Juke-box Aura de Cool Attitude)
  for (const n of SQ.notes){
    const k = clamp(1 - n.t / n.dur, 0, 1);
    ctx.globalAlpha = Math.min(1, k * 1.4);
    T(ctx, n.glyph, Math.round(n.x), Math.round(n.y), 6.2, n.c, 'center', P.ink, '700');
  }
  ctx.globalAlpha = 1;
  // Cendres cosmiques, plumes et étincelles
  for (const a of SQ.ash){
    const k = clamp(1 - a.t / a.dur, 0, 1);
    ctx.globalAlpha = k;
    R(ctx, a.c, Math.round(a.x), Math.round(a.y), a.s, a.s);
  }
  ctx.globalAlpha = 1;
}
