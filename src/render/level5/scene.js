import { H, W } from '../../data/level1-config.js';
import { D5_DRIPS, D5_TORCHES, D5_WAVES } from '../../data/level5-config.js';
import { P } from '../../data/palette.js';
import { S } from '../../engine/runtime.js';
import { RM, clamp, rnd } from '../../engine/utils.js';
import { D5, G } from '../../entities/state.js';
import { R, T, bg5C, ctx } from '../canvas.js';
import { drawFloats } from '../level1/scene.js';
import { d5Glow } from './bg-crypt.js';
import { drawBook5, drawCosmoLibrarian } from './sprites.js';
import { sqRenderOverlay } from '../overlays/quests-fx.js';

export function drawMushroom5(e){
  const bob = RM ? 0 : Math.sin(G.clk * 4.5 + e.phase) * .7;
  const X = Math.round(e.x), Y = Math.round(e.y + bob), w = Math.floor(G.clk * 6 + e.phase) % 2;
  const flash = e.hitT > 0;
  if (e.kind === 'boss'){
    // Boss Amanite Impériale (26x20) avec halo radial cramoisi, couronne sertie et lamelles
    const bp = RM ? 1 : .84 + .16 * Math.sin(G.clk * 5);
    d5Glow(X, Y, 24, `rgba(235,54,44,${(.28 * bp).toFixed(3)})`, `rgba(180,28,36,${(.09 * bp).toFixed(3)})`);
    R(ctx, P.ink, X - 6, Y - 13, 12, 4);
    R(ctx, '#e0b04a', X - 5, Y - 12, 2, 3); R(ctx, '#ffe078', X - 1, Y - 13, 2, 4); R(ctx, '#e0b04a', X + 3, Y - 12, 2, 3);
    R(ctx, '#ff4848', X - 1, Y - 11, 2, 1);
    R(ctx, P.ink, X - 13, Y - 9, 26, 12);
    R(ctx, flash ? '#fffdf5' : '#9e1c1c', X - 12, Y - 8, 24, 10);
    R(ctx, flash ? '#fffdf5' : '#cf2d27', X - 10, Y - 8, 17, 6);
    R(ctx, flash ? '#fffdf5' : '#f25442', X - 8, Y - 7, 8, 3);
    R(ctx, '#fff4d8', X - 9, Y - 6, 3, 3); R(ctx, '#fff4d8', X + 5, Y - 6, 3, 3); R(ctx, '#ffe694', X - 2, Y - 7, 4, 3);
    R(ctx, '#5c141c', X - 11, Y + 1, 22, 2);
    for (let gx = X - 9; gx <= X + 9; gx += 3) R(ctx, '#942c38', gx, Y + 1, 1, 2);
    R(ctx, P.ink, X - 7, Y + 3, 14, 8 + w);
    R(ctx, '#f0e4c6', X - 6, Y + 3, 12, 7 + w);
    R(ctx, '#cfc09b', X + 2, Y + 3, 4, 7 + w);
    R(ctx, P.ink, X - 5, Y + 5, 3, 2); R(ctx, P.ink, X + 2, Y + 5, 3, 2);
    R(ctx, '#ffea58', X - 4, Y + 5, 2, 1); R(ctx, '#ffea58', X + 2, Y + 5, 2, 1);
    R(ctx, '#5e1720', X - 2, Y + 8, 4, 1);
    R(ctx, P.ink, X - 12, Y - 17, 24, 4);
    R(ctx, '#26181c', X - 11, Y - 16, 22, 2);
    R(ctx, '#ff5c4d', X - 11, Y - 16, Math.round(22 * (e.hp / e.maxHp)), 2);
    R(ctx, '#ffc2aa', X - 11, Y - 16, Math.round(22 * (e.hp / e.maxHp)), 1);
    return;
  }
  const isAm = e.kind === 'amanita', isPf = e.kind === 'puff';
  const g1 = isAm ? 'rgba(245,74,58,.24)' : isPf ? 'rgba(186,108,255,.26)' : 'rgba(116,245,130,.24)';
  const g2 = isAm ? 'rgba(215,48,38,.07)' : isPf ? 'rgba(140,72,220,.08)' : 'rgba(68,195,92,.07)';
  const capD = flash ? '#fffdf5' : isAm ? '#96201c' : isPf ? '#532682' : '#246c38';
  const capM = flash ? '#fffdf5' : isAm ? '#d4362c' : isPf ? '#8848c8' : '#44ae56';
  const capL = flash ? '#fffdf5' : isAm ? '#f25c4c' : isPf ? '#b674f2' : '#76e080';
  const dot = isAm ? '#fff5dc' : isPf ? '#f4ccff' : '#dcff98';
  const eye = isAm ? '#ffea6e' : isPf ? '#ffa4ff' : '#d2ff72';

  // Halo bioluminescent radial doux (plus de carré dur)
  d5Glow(X, Y - 1, 12, g1, g2);
  // Chapeau organique arrondi avec reflet et lamelles
  R(ctx, P.ink, X - 6, Y - 7, 12, 2);
  R(ctx, P.ink, X - 7, Y - 5, 14, 6);
  R(ctx, capD, X - 6, Y - 4, 12, 4);
  R(ctx, capM, X - 5, Y - 6, 10, 5);
  R(ctx, capL, X - 4, Y - 6, 5, 2);
  R(ctx, dot, X - 4, Y - 4, 2, 2);
  R(ctx, dot, X + 2, Y - 4, 2, 2);
  R(ctx, dot, X, Y - 6, 1, 1);
  R(ctx, '#382a2a', X - 5, Y, 10, 1);
  // Pied ombré + collerette (pour amanite) + yeux brillants
  R(ctx, P.ink, X - 4, Y + 1, 8, 5 + w);
  R(ctx, '#f2e6ca', X - 3, Y + 1, 6, 4 + w);
  R(ctx, '#cbbba0', X + 1, Y + 1, 2, 4 + w);
  if (isAm) R(ctx, '#fff4d8', X - 4, Y + 1, 8, 1);
  R(ctx, P.ink, X - 2, Y + 2, 2, 2); R(ctx, P.ink, X + 1, Y + 2, 2, 2);
  R(ctx, eye, X - 2, Y + 2, 1, 1); R(ctx, eye, X + 1, Y + 2, 1, 1);
}
export function drawAtmosphere5(){
  // Vignettage gothique de crypte + fines scanlines 16-bit
  const vg = ctx.createRadialGradient(W * S * .5, H * S * .46, H * S * .36, W * S * .5, H * S * .5, W * S * .66);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(4,6,12,.34)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W * S, H * S);
  ctx.fillStyle = 'rgba(0,0,0,.036)';
  for (let y = 0; y < H * S; y += 2) ctx.fillRect(0, y, W * S, 1);
}
export function d5Render(){
  ctx.save();
  if (D5.shake > 0) ctx.translate(Math.round((rnd() - .5) * 3 * S), Math.round((rnd() - .5) * 3 * S));
  ctx.drawImage(bg5C, 0, 0);

  // 0. Faisceau de clair de lune filtrant par le vitrail central
  ctx.save();
  const mg = ctx.createLinearGradient(160 * S, 36 * S, 160 * S, 134 * S);
  mg.addColorStop(0, 'rgba(130,176,245,.15)');
  mg.addColorStop(.55, 'rgba(110,158,230,.05)');
  mg.addColorStop(1, 'rgba(100,145,220,0)');
  ctx.fillStyle = mg;
  ctx.beginPath();
  ctx.moveTo(148 * S, 38 * S); ctx.lineTo(172 * S, 38 * S);
  ctx.lineTo(202 * S, 134 * S); ctx.lineTo(118 * S, 134 * S);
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
        const dy = dr.y0 + p * p * (133 - dr.y0);
        R(ctx, 'rgba(150,218,248,.68)', dr.x, dy, 1, 2);
      } else if (cyc < 1.54){
        R(ctx, 'rgba(175,232,255,.52)', dr.x - 2, 133, 1, 1);
        R(ctx, 'rgba(175,232,255,.52)', dr.x + 2, 133, 1, 1);
      }
    }
  }

  // 3. Poussières flottantes dorées / lunaires en suspension
  for (let i = 0; i < 20; i++){
    const px = ((i * 47 + G.clk * 7) % W), py = 18 + ((i * 23 + Math.sin(G.clk + i) * 4) % 110);
    const warm = D5_TORCHES.some(tc => Math.abs(tc.x - px) < 30 && Math.abs(tc.y - py) < 30);
    R(ctx, warm ? 'rgba(255,226,146,.42)' : 'rgba(176,214,242,.20)', px, py, 1, 1);
  }

  // 4. Brume rampante douce au ras des dalles de la crypte
  { const mOff = RM ? 0 : (G.clk * 7) % 80;
    const mg2 = ctx.createLinearGradient(0, 122 * S, 0, 136 * S);
    mg2.addColorStop(0, 'rgba(140,185,205,0)');
    mg2.addColorStop(.55, 'rgba(135,180,198,.09)');
    mg2.addColorStop(1, 'rgba(120,165,185,.02)');
    ctx.fillStyle = mg2; ctx.fillRect(0, 122 * S, W * S, 14 * S);
    for (let mx = -80; mx < W + 80; mx += 80){
      R(ctx, 'rgba(165,205,225,.05)', mx + mOff, 128, 48, 4);
      R(ctx, 'rgba(135,185,185,.045)', mx - mOff * .7 + 26, 131, 54, 3);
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
    R(ctx, `rgba(255,95,185,${(a * .58).toFixed(2)})`, l.x - 4, l.y, 8, 100 - l.y);
    R(ctx, `rgba(255,245,252,${a.toFixed(2)})`, l.x - 1, l.y, 2, 100 - l.y);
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
  for (const e of D5.enemies) drawMushroom5(e);

  // 13. Particules d'explosion antifongique
  for (const p of D5.parts) R(ctx, p.col, p.x, p.y, p.r, p.r);

  // 14. Bibliothécaire cosmonaute avec son spray & lampe frontale
  drawCosmoLibrarian(D5.x, 132);

  drawAtmosphere5();
  if (D5.bannerT > 0){
    const a = clamp(D5.bannerT, 0, 1);
    T(ctx, D5_WAVES[D5.wave].title, 160, 82, 6, `rgba(255,244,210,${a.toFixed(2)})`, 'center', P.ink, '700');
  }
  sqRenderOverlay();
  drawFloats();
  ctx.restore();
}
