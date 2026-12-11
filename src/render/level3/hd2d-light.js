// Éclairage HD-2D du Niveau 3 : lampe directionnelle, brume des brèches g, gouttes/reflets flaques & étincelles d'ampoules
import { H, W } from '../../data/level1-config.js';
import { MAP3, Q_COLS, Q_ROWS, Q_FREEZE } from '../../data/level3-config.js';
import { Q_PUDDLES, S } from '../../engine/runtime.js';
import { RM } from '../../engine/utils.js';
import { G, P3, Q } from '../../entities/state.js';
import { R, ctx, lg, lightC } from '../canvas.js';

// Liste statique des brèches spectrales (tuiles 'g') pour animer leur brume verte
const G_BREACHES = [];
for (let y = 0; y < Q_ROWS; y++){
  for (let x = 0; x < Q_COLS; x++){
    if (MAP3[y][x] === 'g') G_BREACHES.push({ x, y, ph: (x * 1.37 + y * 2.11) % 6.28 });
  }
}

let lampAngle = Math.PI / 2;

function targetLampAngle(){
  const f = P3.face || [0, 1];
  return Math.atan2(f[1], f[0]);
}

function stepLampAngle(){
  const tgt = targetLampAngle();
  if (RM){ lampAngle = tgt; return lampAngle; }
  let diff = tgt - lampAngle;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  lampAngle += diff * .22;
  return lampAngle;
}

export function qGlow(x, y, rad, c1, c2){
  ctx.globalCompositeOperation = 'lighter';
  const gr = ctx.createRadialGradient(x * S, y * S, 0, x * S, y * S, rad * S);
  gr.addColorStop(0, c1); gr.addColorStop(.5, c2); gr.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x * S, y * S, rad * S, 0, Math.PI * 2); ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
}

export function drawPuddlesHD2D(){
  for (let i = 0; i < Q_PUDDLES.length; i++){
    const pd = Q_PUDDLES[i];
    // Reflet lumineux doux ondulant sur l'eau
    const shimmer = .22 + .14 * Math.sin(G.clk * 2.4 + pd.ph);
    ctx.globalAlpha = shimmer;
    R(ctx, '#b8e4f0', pd.x - 2, pd.y - 1, 3, 1);
    R(ctx, '#ffe4a8', pd.x + 1, pd.y, 1, 1);

    // Goutte d'eau tombant du plafond puis ondelettes concentriques dans la flaque
    const cyc = (G.clk * .52 + pd.ph) % 2.8;
    if (cyc < .42 && !RM){
      const u = cyc / .42;
      const dy = Math.round(pd.y - 11 + u * 11);
      ctx.globalAlpha = .35 + u * .5;
      R(ctx, '#cfeef8', pd.x, dy, 1, u > .6 ? 2 : 1);
    } else if (cyc < 1.35){
      const u = (cyc - .42) / .93;
      const a = (1 - u) * .58;
      ctx.globalAlpha = a;
      const rw = Math.round(2 + u * 5);
      R(ctx, '#c8ecf6', pd.x - Math.floor(rw / 2), pd.y, rw, 1);
      if (u < .45){
        R(ctx, '#ffffff', pd.x - 1, pd.y - 1, 1, 1);
        R(ctx, '#ffffff', pd.x + 1, pd.y - 1, 1, 1);
      } else if (u < .85){
        const r2 = Math.max(1, rw - 2);
        ctx.globalAlpha = a * .55;
        R(ctx, '#9ad0e0', pd.x - Math.floor(r2 / 2), pd.y - 1, r2, 1);
        R(ctx, '#9ad0e0', pd.x - Math.floor(r2 / 2), pd.y + 1, r2, 1);
      }
    }
  }
  ctx.globalAlpha = 1;
}

export function qLightHD2D(){
  const ang = stepLampAngle();
  const px = P3.x * 8 + 4, py = P3.y * 8 + 4;
  const hasLantern = Q.fright > 0;

  lg.globalCompositeOperation = 'source-over';
  lg.clearRect(0, 0, W, H);
  // Pénombre gothique contrastée (allées lisibles tout en gardant le mystère du 8e sous-sol)
  lg.fillStyle = 'rgba(7,13,18,.72)';
  lg.fillRect(0, 0, W, H);

  lg.globalCompositeOperation = 'destination-out';
  const hole = (x, y, rad, a) => {
    const gr = lg.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, `rgba(0,0,0,${a})`);
    gr.addColorStop(.40, `rgba(0,0,0,${(a * .84).toFixed(3)})`);
    gr.addColorStop(.75, `rgba(0,0,0,${(a * .34).toFixed(3)})`);
    gr.addColorStop(1, 'rgba(0,0,0,0)');
    lg.fillStyle = gr; lg.beginPath(); lg.arc(x, y, rad, 0, Math.PI * 2); lg.fill();
  };

  // Ampoules du plafond
  for (const b of Q.bulbs) if (b.int > 0){
    const flk = .96 + .04 * Math.sin(G.clk * 6.5 + b.x * 2.1);
    hole(b.x * 8 + 4, b.y * 8 + 4, 40 * flk, b.int);
  }

  // Halo doux autour de la bibliothécaire + cône de lampe torche directionnel
  hole(px, py, hasLantern ? 44 : 28, .94);
  const coneLen = hasLantern ? 78 : 56;
  const spread = hasLantern ? .68 : .48;
  const cx = px + Math.cos(ang) * 2, cy = py + Math.sin(ang) * 2;
  const cg = lg.createRadialGradient(cx, cy, 4, cx, cy, coneLen);
  cg.addColorStop(0, 'rgba(0,0,0,.92)');
  cg.addColorStop(.55, 'rgba(0,0,0,.64)');
  cg.addColorStop(1, 'rgba(0,0,0,0)');
  lg.fillStyle = cg;
  lg.beginPath();
  lg.moveTo(cx, cy);
  lg.arc(cx, cy, coneLen, ang - spread, ang + spread);
  lg.closePath();
  lg.fill();

  // Bureau du conservateur, crypte centrale, brèches spectrales, lanternes & livre
  hole(30, 124, 42, .96);
  hole(160, 68, 26, .40);
  for (const g of G_BREACHES) hole(g.x * 8 + 4, g.y * 8 + 4, 11, .28);
  for (const l of Q.lanterns || []) if (!l.got) hole(l.x * 8 + 4, l.y * 8 + 4, 15, .52);
  if (Q.book && !Q.carrying) hole(Q.book.x * 8 + 4, Q.book.y * 8 + 4, 18, .68);

  lg.globalCompositeOperation = 'source-over';
  ctx.drawImage(lightC, 0, 0, W * S, H * S);
}

export function drawBulbsHD2D(){
  for (const b of Q.bulbs){
    const x = b.x * 8 + 3, y = b.y * 8 + 3;
    const hot = b.on && b.heat > 8;
    const flk = hot ? (.75 + .25 * Math.sin(G.clk * 31 + b.x * 5)) : (.93 + .07 * Math.sin(G.clk * 9 + b.x * 3));
    if (b.on){
      qGlow(x + 1, y + 1, hot ? 18 : 16, `rgba(255,216,132,${(.24 * b.int * flk).toFixed(3)})`, `rgba(255,172,78,${(.08 * b.int * flk).toFixed(3)})`);
      qGlow(x + 1, y + 1, 5, `rgba(255,248,205,${(.58 * b.int).toFixed(3)})`, `rgba(255,214,124,${(.20 * b.int).toFixed(3)})`);
    }
    R(ctx, '#14130f', x + 1, y - 3, 1, 2); R(ctx, '#967a3c', x, y - 1, 2, 1);
    R(ctx, b.on ? (hot ? '#fff9d8' : `rgba(255,246,196,${(.65 + .35 * b.int).toFixed(2)})`) : '#3a3c38', x, y, 2, 2);
    if (b.on) R(ctx, '#ffffff', x, y, 1, 1);

    // Fines étincelles dorées quand l'ampoule grésille avant de griller
    if (hot && !RM){
      for (let i = 0; i < 3; i++){
        const sp = (G.clk * (3.4 + i * 1.1) + b.x * .7 + i * 1.9) % 1;
        if (sp < .55){
          const u = sp / .55;
          const dir = i === 0 ? -1 : i === 1 ? 1 : ((Math.floor(G.clk * 7) % 2) ? 1 : -1);
          const sx = Math.round(x + 1 + dir * u * (3.5 + i * 1.5));
          const sy = Math.round(y + 1 + u * u * 7 - u * 1.2);
          ctx.globalAlpha = (1 - u) * .92;
          R(ctx, i === 0 ? '#ffffff' : '#ffe278', sx, sy, 1, 1);
        }
      }
      ctx.globalAlpha = 1;
    }
  }
}

export function drawAtmosphere3HD2D(){
  const px = P3.x * 8 + 4, py = P3.y * 8 + 4;
  const hasLantern = Q.fright > 0;

  // Faisceau lumineux chaud directionnel devant la bibliothécaire
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const len = (hasLantern ? 66 : 48) * S;
  const spread = hasLantern ? .58 : .42;
  const sx = px * S, sy = py * S;
  const bg = ctx.createRadialGradient(sx, sy, 2 * S, sx, sy, len);
  bg.addColorStop(0, hasLantern ? 'rgba(255,212,118,.24)' : 'rgba(255,226,156,.16)');
  bg.addColorStop(.55, hasLantern ? 'rgba(255,172,72,.10)' : 'rgba(255,198,112,.06)');
  bg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(sx, sy);
  ctx.arc(sx, sy, len, lampAngle - spread, lampAngle + spread);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Lueur chaleureuse du bureau du conservateur
  const sp = .78 + .22 * Math.sin(G.clk * 3.2);
  qGlow(18, 120, 28, 'rgba(255,205,120,.15)', 'rgba(255,175,85,.05)');
  qGlow(35, 100, 11, `rgba(126,238,116,${(.22 * sp).toFixed(3)})`, 'rgba(90,210,120,.04)');

  // Brume émeraude animée sur les brèches spectrales 'g' (passages fantômes lisibles d'un coup d'œil)
  for (const g of G_BREACHES){
    const gx = g.x * 8 + 4, gy = g.y * 8 + 4;
    const pulse = .65 + .35 * Math.sin(G.clk * 2.6 + g.ph);
    qGlow(gx, gy, 8.5, `rgba(110,255,180,${(.13 * pulse).toFixed(3)})`, 'rgba(60,210,160,.03)');
    if (!RM){
      const wisp = (G.clk * .45 + g.ph) % 1;
      const wx = gx - 2 + Math.round(Math.sin(G.clk * 2.2 + g.ph) * 2.2);
      const wy = Math.round(gy + 3 - wisp * 7);
      ctx.globalAlpha = Math.sin(wisp * Math.PI) * .52;
      R(ctx, '#a6ffd4', wx, wy, 2, 1);
    }
  }
  ctx.globalAlpha = 1;

  // Brume spectrale et âmes errantes de la crypte centrale
  const cp = .75 + .25 * Math.sin(G.clk * 2.2);
  qGlow(160, 68, 32, `rgba(110,255,175,${(.17 * cp).toFixed(3)})`, `rgba(80,220,185,${(.06 * cp).toFixed(3)})`);
  for (let i = 0; i < 5; i++){
    const phase = (G.clk * .35 + i * .23) % 1;
    const mx = 147 + ((i * 7 + Math.sin(G.clk * 1.6 + i) * 3) % 26), my = 78 - phase * 15;
    ctx.globalAlpha = Math.sin(phase * Math.PI) * .48;
    R(ctx, '#b8ffe0', mx, my, 1, 1);
  }
  ctx.globalAlpha = 1;

  // Grains de poussière flottants dans les faisceaux
  for (let i = 0; i < 16; i++){
    const dx = ((i * 53 + G.clk * (2.4 + (i % 3))) % (W - 16)) + 8;
    const dy = ((i * 37 + Math.sin(G.clk * .8 + i) * 5) % (H - 16)) + 8;
    ctx.globalAlpha = .11 + .08 * Math.sin(G.clk * 2 + i * 1.4);
    R(ctx, i % 3 === 0 ? '#ffe8b0' : '#c8e4d8', dx, dy, 1, 1);
  }
  ctx.globalAlpha = 1;

  // Onde du tampon rouge quand tout est figé
  if (Q.freeze > 0){
    const pr = 1 - Math.min(1, Q.freeze / Q_FREEZE);
    const rad = (10 + (pr * 3 % 1) * 55) * S;
    ctx.save();
    ctx.strokeStyle = `rgba(220,76,58,${(.32 * (1 - (pr * 3 % 1))).toFixed(3)})`;
    ctx.lineWidth = Math.max(1.5, S * .55);
    ctx.beginPath(); ctx.arc(sx, sy, rad, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  // Vignettage gothique doux + fines scanlines 16-bit
  const vg = ctx.createRadialGradient(W * S * .5, H * S * .5, H * S * .34, W * S * .5, H * S * .5, W * S * .68);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(4,8,12,.34)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W * S, H * S);
  ctx.fillStyle = 'rgba(0,0,0,.034)';
  for (let y = 0; y < H * S; y += 2) ctx.fillRect(0, y, W * S, 1);
}
