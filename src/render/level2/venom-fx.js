// Rendu HD-2D Comics Venom : énorme mâchoire symbiote, crocs blancs, langue serpentante & ondes « SHUUUT !! »
import { K_LIB } from '../../data/level2-config.js';
import { S } from '../../engine/runtime.js';
import { RM, clamp } from '../../engine/utils.js';
import { G, SQ } from '../../entities/state.js';
import { R, T, ctx } from '../canvas.js';

export function drawVenomRoarFX(){
  const anim = SQ.venomAnim;
  if (!anim) return;
  const t = anim.t, u = clamp(t / anim.dur, 0, 1);
  // Ouverture explosive (0..0.24s), maintien rugissant (0.24..1.25s), refermeture rapide (1.25..1.65s)
  const open = u < .16 ? u / .16 : u > .76 ? clamp((1 - u) / .24, 0, 1) : 1;
  const hx = K_LIB.x - 2, hy = K_LIB.y - 20;
  const jit = RM ? 0 : Math.round(Math.sin(G.clk * 48) * open);

  ctx.save();
  // 1. Cône d'ondes soniques rouge & noir symbiote traversant la salle vers la gauche
  if (t >= .18){
    const blast = clamp((t - .18) / 1.15, 0, 1);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const cg = ctx.createLinearGradient((hx - 14) * S, hy * S, 0, hy * S);
    cg.addColorStop(0, `rgba(255,42,78,${(.34 * open).toFixed(3)})`);
    cg.addColorStop(.55, `rgba(176,22,68,${(.16 * open).toFixed(3)})`);
    cg.addColorStop(1, 'rgba(90,10,40,0)');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.moveTo((hx - 14) * S, (hy - 9) * S);
    ctx.lineTo(0, (hy - 62) * S);
    ctx.lineTo(0, (hy + 58) * S);
    ctx.lineTo((hx - 14) * S, (hy + 14) * S);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // 4 arcs soniques noirs & cramoisis qui foncent vers la gauche
    for (let i = 0; i < 4; i++){
      const p = (blast * 1.45 + i * .26) % 1;
      const rx = (hx - 18 - p * 270) * S;
      const rad = (14 + p * 54) * S;
      const al = Math.max(0, (1 - p) * open);
      ctx.strokeStyle = `rgba(16,8,24,${(al * .68).toFixed(2)})`;
      ctx.lineWidth = Math.max(2, S * 2.2);
      ctx.beginPath(); ctx.arc(rx, hy * S, rad, Math.PI * .65, Math.PI * 1.35); ctx.stroke();
      ctx.strokeStyle = `rgba(255,64,96,${(al * .82).toFixed(2)})`;
      ctx.lineWidth = Math.max(1.5, S * 1.1);
      ctx.beginPath(); ctx.arc(rx - 2 * S, hy * S, rad, Math.PI * .68, Math.PI * 1.32); ctx.stroke();
    }

    // Pages volantes emportées par le souffle
    for (const pg of anim.pages){
      if (pg.x < -8) continue;
      const flip = Math.floor(G.clk * 18 + pg.ph) % 2;
      R(ctx, '#18101c', Math.round(pg.x) - 1, Math.round(pg.y) - 1, flip ? 5 : 4, flip ? 4 : 5);
      R(ctx, '#fffaf0', Math.round(pg.x), Math.round(pg.y), flip ? 3 : 2, flip ? 2 : 3);
    }

    // Lettrage comics géant « SHUUUT !! » jaillissant devant la mâchoire
    const tx = hx - 58 - Math.round(blast * 26);
    const ty = hy - 22 + jit;
    T(ctx, 'SHUUUT !!', tx + 1, ty + 1, 10.5, '#0b0610', 'center', '#0b0610', '900');
    T(ctx, 'SHUUUT !!', tx, ty, 10.5, '#ff3052', 'center', '#ffffff', '900');
  }

  // 2. Vrilles d'encre symbiote noire ondulant derrière la bibliothécaire
  for (let i = 0; i < 5; i++){
    const ang = -1.2 + i * .58 + Math.sin(G.clk * 11 + i * 1.7) * .25;
    const len = Math.round((14 + (i % 2) * 6) * open);
    for (let s = 0; s < len; s += 2){
      const vx = Math.round(hx + 6 + Math.cos(ang) * s + Math.sin(G.clk * 14 + s * .4) * 2);
      const vy = Math.round(hy + Math.sin(ang) * s);
      R(ctx, '#0b0712', vx, vy, s < 7 ? 3 : 2, 2);
      if (s % 4 === 0) R(ctx, '#38305a', vx, vy, 1, 1);
    }
  }

  // 3. Énorme tête & mâchoire symbiote Venom (orientée à gauche vers les enfants)
  const jawH = Math.max(4, Math.round(24 * open));
  const jx = hx - 20, jy = hy - Math.floor(jawH * .5) + jit;
  // Crâne noir massif + reflets bleu-encre
  R(ctx, '#09060e', hx - 12, jy - 10, 26, jawH + 16);
  R(ctx, '#161128', hx - 10, jy - 9, 22, 6);
  R(ctx, '#3a3066', hx - 6, jy - 8, 12, 2);
  R(ctx, '#685ca0', hx - 4, jy - 8, 5, 1);
  // Mâchoire supérieure & inférieure projetées vers la gauche
  R(ctx, '#09060e', jx - 2, jy - 4, 24, 6);
  R(ctx, '#09060e', jx, jy + jawH - 2, 22, 6);
  R(ctx, '#282046', jx, jy - 3, 18, 1);
  // Intérieur géant de la bouche cramoisi profond
  R(ctx, '#480616', jx, jy + 1, 22, Math.max(2, jawH - 2));
  R(ctx, '#8e0c28', jx + 2, jy + 2, 18, Math.max(1, jawH - 4));
  R(ctx, '#c4183c', jx + 5, jy + 3, 12, Math.max(1, Math.floor(jawH * .45)));

  // Deux rangées de crocs blancs acérés façon Venom
  for (let i = 0; i < 6; i++){
    const fx = jx + i * 3 + (i % 2);
    const fh = (i % 2 === 0 ? 4 : 3) * (open > .4 ? 1 : 0);
    if (fh > 0){
      R(ctx, '#d4e2f4', fx, jy + 1, 2, fh);
      R(ctx, '#ffffff', fx, jy + 1, 1, fh);
      R(ctx, '#d4e2f4', fx + 1, jy + jawH - fh - 1, 2, fh);
      R(ctx, '#ffffff', fx + 1, jy + jawH - fh - 1, 1, fh);
    }
  }

  // Longue langue rouge vif serpentante sortant de la gueule
  if (open > .35){
    const tLen = Math.round(18 * open);
    for (let s = 0; s < tLen; s++){
      const lx = jx + 6 - s;
      const ly = jy + Math.floor(jawH * .5) + Math.round(Math.sin(G.clk * 22 + s * .45) * 2.4);
      R(ctx, '#6e0820', lx, ly - 1, 2, 4);
      R(ctx, '#ff264e', lx, ly, 2, 2);
      if (s % 2 === 0) R(ctx, '#ff8aa2', lx, ly, 1, 1);
    }
  }

  // Yeux blancs plissés emblématiques de Venom
  R(ctx, '#b8dcff', hx - 9, jy - 6, 7, 4);
  R(ctx, '#ffffff', hx - 8, jy - 6, 6, 3);
  R(ctx, '#09060e', hx - 9, jy - 3, 3, 2);
  R(ctx, '#ffffff', hx + 1, jy - 5, 5, 3);
  R(ctx, '#09060e', hx + 3, jy - 3, 3, 1);
  ctx.restore();
}
