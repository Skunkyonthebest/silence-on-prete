// Éclairage HD-2D du Niveau 1 : projections au sol, reflets parquet, lampe de banquier, plante, bougies & poussières HD
import { H1, W, Y1_OFF } from '../../data/level1-config.js';
import { isNightMode } from '../../engine/jukebox.js';
import { S } from '../../engine/runtime.js';
import { RM, lerp } from '../../engine/utils.js';
import { borisPhase } from '../../entities/level1-desk.js';
import { COOL, G } from '../../entities/state.js';
import { R, ctx } from '../canvas.js';
import { morningProgress } from './hd2d-window.js';

function lightningPower(){
  if (G.flash > .12) return Math.min(1, G.flash * 2);
  if (COOL.bolt && COOL.bolt.t > .15) return COOL.bolt.t / Math.max(.1, COOL.bolt.dur);
  return 0;
}

// 1. Plante verte animée en pot près de la porte (frémit au passage des usagers)
export function drawLivingProps1(){
  const px = 52, py = 126;
  const gust = RM ? 0 : Math.sin(G.clk * 2.1) * .5 + G.door * Math.sin(G.clk * 9) * 1.4;
  const sw = Math.round(gust);
  // Ombre douce au sol + pot en terre cuite 4 tons
  R(ctx, 'rgba(14,8,6,.36)', px - 5, py + 5, 11, 2);
  R(ctx, '#2c140a', px - 4, py, 9, 6);
  R(ctx, '#9e4c2a', px - 3, py + 1, 7, 4);
  R(ctx, '#c86c42', px - 3, py + 1, 3, 3);
  R(ctx, '#6e2e18', px + 2, py + 1, 2, 4);
  R(ctx, '#b65b34', px - 4, py, 9, 2);
  R(ctx, '#e08a58', px - 3, py, 5, 1);
  // Tiges & feuilles 4 tons animées par le courant d'air
  const fD = isNightMode() ? '#18382a' : '#1f5a32';
  const fM = isNightMode() ? '#285e42' : '#328846';
  const fL = isNightMode() ? '#4a8e64' : '#64be68';
  const fH = isNightMode() ? '#7ac094' : '#a4e888';
  R(ctx, fD, px, py - 8, 1, 8);
  // Feuille gauche
  R(ctx, fD, px - 6 + sw, py - 5, 6, 3); R(ctx, fM, px - 5 + sw, py - 5, 4, 2); R(ctx, fL, px - 4 + sw, py - 5, 2, 1);
  // Feuille droite
  R(ctx, fD, px + 1 + sw, py - 6, 6, 3); R(ctx, fM, px + 1 + sw, py - 6, 5, 2); R(ctx, fL, px + 2 + sw, py - 6, 3, 1);
  // Feuille haute gauche & sommet
  R(ctx, fD, px - 4 + sw, py - 11, 5, 4); R(ctx, fM, px - 3 + sw, py - 11, 4, 2); R(ctx, fH, px - 2 + sw, py - 11, 2, 1);
  R(ctx, fD, px + sw, py - 12, 4, 4); R(ctx, fM, px + sw, py - 12, 3, 2); R(ctx, fH, px + 1 + sw, py - 12, 1, 1);
}

// 2. Passe SOL HD-2D (sous les personnages) : projection verrière au soleil/lune + reflets parquet ciré
export function drawFloorLightHD2D(){
  const night = isNightMode(), u = morningProgress(), lp = lightningPower();
  const shift = night ? 10 : lerp(-14, 26, u); // décalage solaire 9h -> 12h30
  const xTop = 160 + shift * .35, xBot = 166 + shift;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  // A. Projection des 4 carreaux de la verrière sur le parquet (soleil doré le jour, clair de lune en Dark Library)
  const col = night
    ? `rgba(142,164,236,${(.14 + lp * .22).toFixed(3)})`
    : `rgba(255,224,152,${(.11 + lp * .14).toFixed(3)})`;
  ctx.fillStyle = col;
  const panes = [
    [0, 14, 142, 155], [18, 32, 142, 155],
    [2, 16, 158, 171], [20, 34, 158, 171]
  ];
  for (const [dx1, dx2, y1, y2] of panes){
    const s1 = (y1 - 142) / 30, s2 = (y2 - 142) / 30;
    const bx1 = lerp(xTop, xBot, s1), bx2 = lerp(xTop, xBot, s2);
    ctx.beginPath();
    ctx.moveTo((bx1 + dx1) * S, y1 * S);
    ctx.lineTo((bx1 + dx2) * S, y1 * S);
    ctx.lineTo((bx2 + dx2 + 5) * S, y2 * S);
    ctx.lineTo((bx2 + dx1 + 5) * S, y2 * S);
    ctx.closePath();
    ctx.fill();
  }

  // B. Reflets spéculaires fins sur les lames du parquet ciré dans la zone éclairée
  const glossCol = night ? 'rgba(186,204,255,.09)' : 'rgba(255,244,205,.12)';
  for (let i = 0; i < 7; i++){
    const gy = 143 + i * 4;
    const gx = Math.round(lerp(xTop, xBot, i / 7) + 4 + (i % 2) * 8);
    R(ctx, glossCol, gx, gy, 18 + (i % 3) * 6, 1);
  }

  // C. Reflet humide doux sur le parquet devant la porte vitrée (s'accentue quand la porte s'ouvre)
  const doorGlow = (.06 + G.door * .08 + lp * .12).toFixed(3);
  const dg = ctx.createLinearGradient(22 * S, 124 * S, 22 * S, 144 * S);
  dg.addColorStop(0, night ? `rgba(140,164,230,${doorGlow})` : `rgba(196,228,250,${doorGlow})`);
  dg.addColorStop(1, 'rgba(180,210,245,0)');
  ctx.fillStyle = dg;
  ctx.fillRect(6 * S, 124 * S, 36 * S, 20 * S);
  ctx.restore();
}

// 3. Bougies gothiques vacillantes (allumées en Dark Library : étagère Necronomicon + comptoir)
export function drawCandlesHD2D(){
  if (!isNightMode()) return;
  const t = G.clk;
  // Chandelle sur le bord gauche du comptoir (en plus de celle déjà posée sur l'étagère à x=42, y=87)
  R(ctx, '#f0c864', 201, 116, 4, 1); R(ctx, '#9a6818', 202, 117, 2, 1);
  R(ctx, '#fff6dc', 202, 112, 2, 4); R(ctx, '#d4c094', 203, 113, 1, 3);
  const spots = [[42, 86], [202, 111]];
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < spots.length; i++){
    const [cx, cy] = spots[i];
    const fl = RM ? 0 : Math.sin(t * 14 + i * 2.7) * .5 + Math.sin(t * 23 + i) * .3;
    const fx = cx + (fl > .35 ? 1 : 0);
    // Flamme pixel art 3 tons
    R(ctx, '#ff7828', fx, cy - 2, 2, 2);
    R(ctx, '#ffe268', fx, cy - 1, 2, 1);
    R(ctx, '#ffffff', fx, cy - 1, 1, 1);
    // Halo radial chaud ambre-cramoisi
    const rad = (17 + fl * 3) * S;
    const cg = ctx.createRadialGradient((cx + 1) * S, (cy - 1) * S, 1 * S, (cx + 1) * S, (cy - 1) * S, rad);
    cg.addColorStop(0, `rgba(255,214,118,${(.36 + fl * .06).toFixed(3)})`);
    cg.addColorStop(.45, `rgba(232,102,52,${(.16 + fl * .03).toFixed(3)})`);
    cg.addColorStop(1, 'rgba(180,40,48,0)');
    ctx.fillStyle = cg;
    ctx.fillRect((cx - 18) * S, (cy - 19) * S, 38 * S, 38 * S);
  }
  ctx.restore();
}

// 4. Passe VOLUMÉTRIQUE HD-2D (par-dessus les personnages) : faisceaux, bloom lampes, éclairs, poussières HD
export function drawAtmosphereHD2D(){
  const t = G.clk, night = isNightMode(), u = morningProgress(), lp = lightningPower();
  const shift = night ? 10 : lerp(-14, 26, u);
  ctx.save();

  // A. Faisceau volumétrique de la verrière (oblique évolutif 9h->12h30, argenté en Dark Library)
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const wg = ctx.createLinearGradient(176 * S, 38 * S, (182 + shift) * S, 174 * S);
  if (night){
    wg.addColorStop(0, `rgba(154,176,246,${(.15 + lp * .28).toFixed(3)})`);
    wg.addColorStop(.55, `rgba(136,154,232,${(.07 + lp * .16).toFixed(3)})`);
    wg.addColorStop(1, 'rgba(120,140,220,0)');
  } else {
    wg.addColorStop(0, `rgba(255,232,172,${(.15 + lp * .22).toFixed(3)})`);
    wg.addColorStop(.52, `rgba(232,238,248,${(.08 + lp * .12).toFixed(3)})`);
    wg.addColorStop(1, 'rgba(255,236,190,0)');
  }
  ctx.fillStyle = wg;
  ctx.beginPath();
  ctx.moveTo(159 * S, 44 * S); ctx.lineTo(193 * S, 44 * S);
  ctx.lineTo((214 + shift) * S, 176 * S); ctx.lineTo((162 + shift) * S, 176 * S);
  ctx.closePath(); ctx.fill();

  // B. Suspensions vertes (chaudes le jour, affaiblies & vacillantes en Dark Library)
  for (let i = 0; i < 3; i++){
    const lx = [46, 148, 296][i];
    const flick = night ? (.05 + (.03 * Math.sin(t * 9 + i * 3.1)) * (Math.sin(t * 2.3 + i) > -.4 ? 1 : .2)) : (.16 + .035 * Math.sin(t * 2.6 + i * 2.1));
    const p = RM ? (night ? .05 : .16) : Math.max(.02, flick);
    const lg = ctx.createRadialGradient(lx * S, (13 - Y1_OFF) * S, 1 * S, lx * S, (22 - Y1_OFF) * S, 28 * S);
    lg.addColorStop(0, `rgba(255,242,175,${(p + (night ? .03 : .10)).toFixed(3)})`);
    lg.addColorStop(.48, `rgba(255,216,124,${(p * .52).toFixed(3)})`);
    lg.addColorStop(1, 'rgba(255,204,104,0)');
    ctx.fillStyle = lg;
    ctx.fillRect((lx - 28) * S, -Y1_OFF * S, 56 * S, 56 * S);
  }

  // C. Bloom additif de la lampe verte de banquier sur le comptoir (x=219, y=109)
  const bp = night ? .30 : .20;
  const bg = ctx.createRadialGradient(219 * S, 109 * S, 1 * S, 219 * S, 112 * S, 20 * S);
  bg.addColorStop(0, `rgba(182,255,196,${bp})`);
  bg.addColorStop(.42, `rgba(255,226,136,${(bp * .55).toFixed(3)})`);
  bg.addColorStop(1, 'rgba(110,220,140,0)');
  ctx.fillStyle = bg;
  ctx.fillRect(199 * S, 90 * S, 40 * S, 40 * S);

  // D. Lueur dynamique de l'écran CRT SIGB
  const crtCol = G.netDown
    ? (borisPhase() === 'fix' ? [110, 255, 130, .20] : [255, 76, 56, (Math.floor(t * 3) % 2 ? .22 : .07)])
    : [255, 192, 86, .16];
  const cg = ctx.createRadialGradient(256 * S, 108 * S, 2 * S, 256 * S, 110 * S, 22 * S);
  cg.addColorStop(0, `rgba(${crtCol[0]},${crtCol[1]},${crtCol[2]},${crtCol[3]})`);
  cg.addColorStop(1, `rgba(${crtCol[0]},${crtCol[1]},${crtCol[2]},0)`);
  ctx.fillStyle = cg;
  ctx.fillRect(234 * S, 88 * S, 44 * S, 44 * S);

  // E. Reflets directionnels d'éclair sur les arêtes du comptoir & des meubles
  if (lp > .22){
    const ra = (lp * .42).toFixed(3);
    R(ctx, `rgba(220,234,255,${ra})`, 201, 117, 84, 1);
    R(ctx, `rgba(220,234,255,${(lp * .28).toFixed(3)})`, 70, 25, 78, 1);
    R(ctx, `rgba(220,234,255,${(lp * .24).toFixed(3)})`, 204, 48, 72, 1);
  }
  ctx.restore();

  // F. Très léger vignettage chaleureux (en mode Jour ; Dark Library a son propre vignettage)
  if (!night){
    const vg = ctx.createRadialGradient((W * .52) * S, 82 * S, 98 * S, (W * .5) * S, 82 * S, 198 * S);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(8,14,16,.24)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, -Y1_OFF * S, W * S, H1 * S);
  }

  // G. Poussières HD-2D (sous-pixels doux dérivant dans les faisceaux lumineux)
  if (!RM){
    for (let i = 0; i < 16; i++){
      const phase = (t * (.055 + (i % 3) * .018) + i * .073) % 1;
      const inLamp = i >= 11;
      const dx = inLamp
        ? [46, 148, 296, 236, 42][i - 11] + Math.sin(t * 1.1 + i * 2.1) * 11
        : 162 + phase * (44 + shift * .5) + Math.sin(t * 1.2 + i * 1.9) * 8;
      const dy = inLamp
        ? (i >= 14 ? 98 : 4) + phase * 26
        : 46 + phase * 116;
      const al = (.18 + .28 * Math.sin(t * 2.4 + i * 1.7));
      const px = dx * S, py = dy * S, r = (i % 3 === 0 ? 1.15 : .85) * Math.max(1, S * .32);
      ctx.fillStyle = night
        ? (inLamp ? `rgba(255,216,138,${al.toFixed(2)})` : `rgba(204,194,255,${al.toFixed(2)})`)
        : (inLamp ? `rgba(255,242,182,${al.toFixed(2)})` : `rgba(255,244,206,${al.toFixed(2)})`);
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}
