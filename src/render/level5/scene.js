import { H5, W } from '../../data/level1-config.js';
import { D5_DRIPS, D5_PLAYER_Y, D5_TORCHES, D5_WAVES } from '../../data/level5-config.js';
import { P } from '../../data/palette.js';
import { isNightMode } from '../../engine/jukebox.js';
import { S } from '../../engine/runtime.js';
import { RM, clamp, rnd } from '../../engine/utils.js';
import { D5, G } from '../../entities/state.js';
import { R, T, bg5C, ctx } from '../canvas.js';
import { drawFloats } from '../level1/scene.js';
import { d5Glow } from './bg-crypt.js';
import { drawBook5, drawCosmoLibrarian } from './sprites.js';
import { drawFungus5 } from './fungi.js';
import { drawBossBar5, drawPsycheBg5, drawPsycheTint5 } from './boss.js';
import { applyHD2DPost } from '../overlays/hd2d-post.js';
import { sqRenderOverlay } from '../overlays/quests-fx.js';

export function drawAtmosphere5(){
  // Vignettage gothique de crypte + fines scanlines 16-bit
  const vg = ctx.createRadialGradient(W * S * .5, H5 * S * .46, H5 * S * .36, W * S * .5, H5 * S * .5, W * S * .74);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(4,6,12,.34)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W * S, H5 * S);
  ctx.fillStyle = 'rgba(0,0,0,.036)';
  for (let y = 0; y < H5 * S; y += 2) ctx.fillRect(0, y, W * S, 1);
}
export function d5Render(){
  ctx.save();
  if (D5.shake > 0) ctx.translate(Math.round((rnd() - .5) * 3 * S), Math.round((rnd() - .5) * 3 * S));
  const psyche = !!D5_WAVES[D5.wave].psyche;
  if (psyche) drawPsycheBg5(); else ctx.drawImage(bg5C, 0, 0);

  // 0. Faisceau de clair de lune filtrant par le vitrail central
  ctx.save();
  const mg = ctx.createLinearGradient(160 * S, 36 * S, 160 * S, 276 * S);
  mg.addColorStop(0, 'rgba(130,176,245,.15)');
  mg.addColorStop(.55, 'rgba(110,158,230,.05)');
  mg.addColorStop(1, 'rgba(100,145,220,0)');
  ctx.fillStyle = mg;
  ctx.beginPath();
  ctx.moveTo(148 * S, 38 * S); ctx.lineTo(172 * S, 38 * S);
  ctx.lineTo(222 * S, 276 * S); ctx.lineTo(98 * S, 276 * S);
  ctx.closePath(); ctx.fill();
  ctx.restore();

  // 1. Torches murales gothiques animées + halos chauds vacillants
  for (const tc of D5_TORCHES){
    const fl = RM ? .5 : (Math.sin(G.clk * 9.5 + tc.ph) * .5 + Math.sin(G.clk * 16.3 + tc.ph * 2) * .5);
    const rad = 32 + fl * 4;
    d5Glow(tc.x, tc.y - 2, rad, `rgba(255,204,98,${(.32 + fl * .05).toFixed(3)})`, `rgba(255,134,42,${(.12 + fl * .02).toFixed(3)})`);

    // Flamme pixel-art multi-tons + braises montantes
    const fh = RM ? 0 : Math.round(fl);
    R(ctx, '#e84a1c', tc.x - 2, tc.y - 4 - fh, 4, 5 + fh);
    R(ctx, '#ff9d2e', tc.x - 2, tc.y - 3 - fh, 4, 4);
    R(ctx, '#ffe880', tc.x - 1, tc.y - 2 - fh, 2, 3);
    R(ctx, '#ffffff', tc.x - 1, tc.y - 1, 2, 1);
    if (!RM){
      for (let ei = 0; ei < 2; ei++){
        const sp = (G.clk * 1.15 + tc.ph + ei * .5) % 1;
        R(ctx, `rgba(255,216,118,${(1 - sp).toFixed(2)})`, tc.x + Math.sin(sp * 7 + tc.ph + ei) * 2.6, tc.y - 5 - sp * 12, 1, 1);
      }
    }
  }

  // 2. Gouttes d'eau tombant des stalactites
  if (!RM){
    for (const dr of D5_DRIPS){
      const cyc = (G.clk + dr.ph) % dr.spd;
      if (cyc < .35){
        R(ctx, 'rgba(170,228,255,.75)', dr.x, dr.y0, 1, 1);
      } else if (cyc < 1.35){
        const p = (cyc - .35) / 1.0;
        const dy = dr.y0 + p * p * (276 - dr.y0);
        R(ctx, 'rgba(150,218,248,.68)', dr.x, dy, 1, 2);
      } else if (cyc < 1.54){
        R(ctx, 'rgba(175,232,255,.52)', dr.x - 2, 276, 1, 1);
        R(ctx, 'rgba(175,232,255,.52)', dr.x + 2, 276, 1, 1);
      }
    }
  }

  // 3. Poussières flottantes dorées / lunaires en suspension
  for (let i = 0; i < 28; i++){
    const px = ((i * 47 + G.clk * 7) % W), py = 18 + ((i * 31 + Math.sin(G.clk + i) * 4) % 248);
    const warm = D5_TORCHES.some(tc => Math.abs(tc.x - px) < 30 && Math.abs(tc.y - py) < 30);
    R(ctx, warm ? 'rgba(255,226,146,.42)' : 'rgba(176,214,242,.20)', px, py, 1, 1);
  }

  // 4. Brume rampante douce au ras des dalles de la crypte
  { const mOff = RM ? 0 : (G.clk * 7) % 80;
    const mg2 = ctx.createLinearGradient(0, 266 * S, 0, 280 * S);
    mg2.addColorStop(0, 'rgba(140,185,205,0)');
    mg2.addColorStop(.55, 'rgba(135,180,198,.09)');
    mg2.addColorStop(1, 'rgba(120,165,185,.02)');
    ctx.fillStyle = mg2; ctx.fillRect(0, 266 * S, W * S, 14 * S);
    for (let mx = -80; mx < W + 80; mx += 80){
      R(ctx, 'rgba(165,205,225,.05)', mx + mOff, 272, 48, 4);
      R(ctx, 'rgba(135,185,185,.045)', mx - mOff * .7 + 26, 275, 54, 3);
    }
  }

  // 5. Les 5 livres patrimoniaux sur l'autel gothique
  for (const b of D5.books) drawBook5(b);

  // 6. Ondes HEPA ultrasoniques
  for (const w of D5.waves){
    d5Glow(w.x, w.y, Math.min(44, w.hw), 'rgba(140,224,255,.28)', 'rgba(100,190,235,.08)');
    R(ctx, 'rgba(130,218,248,.34)', w.x - w.hw, w.y - 4, w.hw * 2, 8);
    R(ctx, '#a6dcf0', w.x - w.hw, w.y - 2, w.hw * 2, 3);
    R(ctx, '#ffffff', w.x - w.hw + 4, w.y - 2, w.hw * 2 - 8, 1);
  }

  // 7. Jets de spray antifongique avec halo radial brillant
  for (const s of D5.sprays){
    d5Glow(s.x, s.y, 7, 'rgba(92,250,204,.38)', 'rgba(56,195,155,.10)');
    R(ctx, '#36ba96', s.x - 1, s.y - 3, 3, 7);
    R(ctx, '#dcfff4', s.x, s.y - 4, 1, 6);
    R(ctx, '#ffffff', s.x, s.y - 4, 1, 2);
  }

  // 8. Capsules bonus scellées avec halo radial (Tir Laser, Bombe, HEPA, Double-Jet)
  for (const c of D5.caps){
    const bg = c.kind === 'laser' ? '#d82b78' : c.kind === 'bomb' ? '#d97316' : c.kind === 'hepa' ? '#3d6fb6' : '#2ea67a';
    const g1 = c.kind === 'laser' ? 'rgba(255,95,185,.42)' : c.kind === 'bomb' ? 'rgba(255,175,65,.42)' : c.kind === 'hepa' ? 'rgba(110,185,255,.40)' : 'rgba(90,245,190,.40)';
    const ch = c.kind === 'laser' ? 'L' : c.kind === 'bomb' ? 'B' : c.kind === 'hepa' ? 'H' : '2';
    d5Glow(c.x, c.y, 11, g1, 'rgba(0,0,0,0)');
    R(ctx, P.ink, c.x - 5, c.y - 5, 10, 10);
    R(ctx, bg, c.x - 4, c.y - 4, 8, 8);
    R(ctx, 'rgba(255,255,255,.42)', c.x - 4, c.y - 4, 8, 1);
    T(ctx, ch, c.x, c.y + .4, 4.5, '#fffdf5', 'center', null, '700');
  }

  // 9. Faisceaux du Tir Laser (vertical + ligne horizontale complète)
  for (const l of D5.laserFx){
    const a = 1 - l.t / l.dur;
    const ly0 = D5_PLAYER_Y - 32;
    R(ctx, `rgba(255,95,185,${(a * .58).toFixed(2)})`, l.x - 4, l.y, 8, ly0 - l.y);
    R(ctx, `rgba(255,245,252,${a.toFixed(2)})`, l.x - 1, l.y, 2, ly0 - l.y);
    R(ctx, `rgba(255,80,175,${(a * .68).toFixed(2)})`, 0, l.y - 6, W, 12);
    R(ctx, `rgba(255,245,252,${a.toFixed(2)})`, 0, l.y - 2, W, 4);
  }

  // 10. Ondes de choc de Bombe (double anneau incandescent)
  for (const b of D5.bombFx){
    const p = b.t / b.dur, r = p * b.maxR, a = 1 - p;
    d5Glow(b.x, b.y, r * .9, `rgba(255,195,88,${(a * .35).toFixed(3)})`, 'rgba(255,100,30,0)');
    ctx.save();
    ctx.strokeStyle = `rgba(255,140,40,${(a * .75).toFixed(2)})`;
    ctx.lineWidth = Math.max(1, Math.round(4 * a)) * S;
    ctx.beginPath(); ctx.arc(b.x * S, b.y * S, r * S, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = `rgba(255,238,150,${a.toFixed(2)})`;
    ctx.lineWidth = Math.max(1, Math.round(2 * a)) * S;
    ctx.beginPath(); ctx.arc(b.x * S, b.y * S, r * .72 * S, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  // 11. Spores toxiques bioluminescentes à halo radial
  for (const sp of D5.spores){
    d5Glow(sp.x, sp.y, 7, 'rgba(182,255,94,.42)', 'rgba(120,210,60,.08)');
    R(ctx, '#121a14', sp.x - 2, sp.y - 2, 5, 5);
    R(ctx, '#b8ff60', sp.x - 1, sp.y - 1, 3, 3);
    R(ctx, '#f6ffe0', sp.x, sp.y - 1, 1, 1);
  }

  // 12. Champignons
  for (const e of D5.enemies) drawFungus5(e);

  // 13. Particules d'explosion antifongique
  for (const p of D5.parts) R(ctx, p.col, p.x, p.y, p.r, p.r);

  // 14. Bibliothécaire cosmonaute derrière les 5 ouvrages-abris
  drawCosmoLibrarian(D5.x, D5_PLAYER_Y);

  drawAtmosphere5();
  if (psyche) drawPsycheTint5();
  const boss = D5.enemies.find(e => e.kind === 'boss');
  if (boss) drawBossBar5(boss);
  if (D5.bannerT > 0){
    const a = clamp(D5.bannerT, 0, 1);
    T(ctx, D5_WAVES[D5.wave].title, 160, 148, 6, `rgba(255,244,210,${a.toFixed(2)})`, 'center', P.ink, '700');
  }
  sqRenderOverlay();
  drawFloats();
  ctx.restore();
  applyHD2DPost(5, isNightMode());
}
