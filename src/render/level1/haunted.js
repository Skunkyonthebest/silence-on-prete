import { IDOL_X, IDOL_Y, NECRO, TOWER, TOWER_LIT, Y1_OFF } from '../../data/level1-config.js';
import { P } from '../../data/palette.js';
import { coolBeatHz, isNightMode } from '../../engine/jukebox.js';
import { S, WIN_ROWS } from '../../engine/runtime.js';
import { RM, clamp, lerp, shade } from '../../engine/utils.js';
import { gameMin, lostSlot } from '../../entities/level1-effects.js';
import { COOL, G } from '../../entities/state.js';
import { getArt } from '../art.js';
import { R, R2, T, casierPos, ctx, cv } from '../canvas.js';
import { drawWindowExterior, drawWindowGlassSheen } from './hd2d-window.js';

export function drawClockHands(){
  const m = gameMin(), ha = (m / 60 % 12) / 12 * Math.PI * 2, ma = (m % 60) / 60 * Math.PI * 2;
  if (getArt('l1Day')){
    ctx.save();
    ctx.fillStyle = isNightMode() ? '#dfd2b4' : '#f4ead0';
    ctx.beginPath(); ctx.arc(176 * S, 11 * S, 4.4 * S, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  for (let i = 1; i <= 8; i++) R2(ctx, P.ink, 176 + Math.sin(ma) * i * .55, 11 - Math.cos(ma) * i * .55, .5, .5);
  for (let i = 1; i <= 5; i++) R2(ctx, P.red, 176 + Math.sin(ha) * i * .55, 11 - Math.cos(ha) * i * .55, .5, .5);
  R2(ctx, '#e4b858', 175.5, 10.5, 1, 1);
}
export function drawDoor(){
  const hasArt = !!getArt(isNightMode() ? 'l1Night' : 'l1Day');
  if (hasArt && G.door < .02) return;
  const open = Math.round(G.door * 13), w = 15 - open;
  if (hasArt){
    R2(ctx, isNightMode() ? 'rgba(18,22,42,.55)' : 'rgba(160,204,232,.32)', 22 - open, 63, open * 2, 59);
    R2(ctx, '#58687a', 7 + w - .5, 63, 1, 59); R2(ctx, '#58687a', 22 + open, 63, 1, 59);
    return;
  }
  R(ctx, 'rgba(170,214,234,.42)', 7, 63, w, 59); R(ctx, '#465260', 7 + w - 1, 63, 1, 59);
  if (w > 4){ R(ctx, '#c8d6e4', 7 + w - 3, 88, 1, 12); R(ctx, 'rgba(255,255,255,.48)', 9, 67, 1, 9); }
  R(ctx, 'rgba(170,214,234,.42)', 22 + open, 63, w, 59); R(ctx, '#465260', 22 + open, 63, 1, 59);
  if (w > 4){ R(ctx, '#c8d6e4', 24 + open, 88, 1, 12); R(ctx, 'rgba(255,255,255,.48)', 25 + open, 67, 1, 9); }
}
export function drawCat(){ drawCatAt(268, 110, G.catWake > 0, G.catWig); }
export function drawCatAt(x, y, awake, wig){
  const k = '#0c0912', c = '#1f1a2b', m = '#312942', l = '#564b74'; // Pluton 2× façon Monkey Island
  const dance = isNightMode(), isAwake = awake || dance, bt = G.clk * coolBeatHz();
  const hop = dance && !RM ? Math.round(Math.abs(Math.sin(bt)) * 6) * .5 : 0;
  const sway = dance && !RM ? Math.round(Math.sin(bt * .5) * 2) * .5 : 0;
  const pawUp = dance && !RM && Math.sin(bt) > 0;
  const cx = x + sway, cy = y - hop;
  const br = (!isAwake && !RM && Math.sin(G.clk * 2.1) > .45) ? -.5 : 0;
  const earT = (!RM && (((G.clk * 1.1) % 6.2) < .14 || (dance && Math.sin(bt * 2) > .6))) ? .5 : 0;
  const hb = dance && !RM ? (pawUp ? -.5 : 0) : 0;
  R2(ctx, 'rgba(12,6,10,.38)', x + (hop ? 1 : 0), y + 7, hop ? 11 : 13.5, 1.5);
  // Corps fuselé 2× + ombre + reflet soyeux bleu nuit
  R2(ctx, k, cx + 2.5, cy + 2.5 + br, 11, 5.5 - br); R2(ctx, c, cx + 3, cy + 3 + br, 10, 4.5 - br);
  R2(ctx, m, cx + 4, cy + 2.5 + br, 8, 2); R2(ctx, l, cx + 5, cy + 2.5 + br, 5, 1);
  // Tête 2× expressive + oreilles pointues intérieures roses
  R2(ctx, k, cx - .5, cy + 1.5 + hb, 7, 5.5); R2(ctx, c, cx, cy + 2 + hb, 6, 4.5);
  R2(ctx, m, cx + 1, cy + 1.5 + hb, 4, 1.5);
  R2(ctx, k, cx - .5, cy - .5 + hb, 2.5, 2.5); R2(ctx, c, cx, cy + hb, 1.5, 2); R2(ctx, '#b87494', cx + .5, cy + .5 + hb, 1, 1);
  R2(ctx, k, cx + 4, cy - .5 + earT + hb, 2.5, 2.5 - earT); R2(ctx, c, cx + 4.5, cy + earT + hb, 1.5, 2 - earT); R2(ctx, '#b87494', cx + 4.5, cy + .5 + earT + hb, 1, 1);
  // Yeux vert émeraude brillants (façon bannière titre) + moustaches fines
  if (isAwake){
    R2(ctx, '#8ef058', cx + .5, cy + 3 + hb, 1.5, 1.5); R2(ctx, '#8ef058', cx + 3.5, cy + 3 + hb, 1.5, 1.5);
    R2(ctx, '#120a18', cx + 1, cy + 3 + hb, .5, 1.5); R2(ctx, '#120a18', cx + 4, cy + 3 + hb, .5, 1.5);
    R2(ctx, '#ffffff', cx + .5, cy + 3 + hb, .5, .5); R2(ctx, '#ffffff', cx + 3.5, cy + 3 + hb, .5, .5);
  } else {
    R2(ctx, '#7e7496', cx + .5, cy + 4, 1.5, .5); R2(ctx, '#7e7496', cx + 3.5, cy + 4, 1.5, .5);
  }
  R2(ctx, '#f29ea8', cx + 2.5, cy + 4.5 + hb, 1, .5);
  R2(ctx, 'rgba(220,214,236,.5)', cx - 1.5, cy + 4.5 + hb, 1.5, .5); R2(ctx, 'rgba(220,214,236,.5)', cx + 6, cy + 4.5 + hb, 1.5, .5);
  // Pattes + collier rubis & grelot doré
  if (dance && !RM){
    R2(ctx, c, cx - 1, cy + (pawUp ? 4 : 6), 2, 2); R2(ctx, c, cx + 5, cy + (pawUp ? 6 : 4), 2, 2);
  } else { R2(ctx, m, cx + .5, cy + 6.5, 3, 1); }
  R2(ctx, '#b82230', cx + 2, cy + 6, 4, 1); R2(ctx, '#ffe478', cx + 3.5, cy + 6, 1, 1); R2(ctx, '#ffffff', cx + 3.5, cy + 6, .5, .5);
  if (wig) drawItem('wig', cx + 3, cy + 1 + hb, wig);
  const tw = dance && !RM ? Math.round(Math.sin(bt * 1.5) * 2) * .5 + 1 : (Math.sin(G.clk * 2.2) > .55 ? 1 : 0);
  R2(ctx, k, cx + 10, cy + 6.5, 4.5, 1.5); R2(ctx, c, cx + 10.5, cy + 7, 3.5, .5);
  R2(ctx, k, cx + 13.5, cy + 5 - tw, 1.5, 2.5 + tw); R2(ctx, l, cx + 14, cy + 4.5 - tw, .5, 1.5);
  if (dance){
    const nk = (G.clk * 1.1) % 1; ctx.globalAlpha = 1 - nk * .85;
    T(ctx, Math.floor(G.clk * 2) % 2 ? '♫' : '♪', cx + 6 + Math.sin(bt) * 3, cy - 3 - nk * 8, 4.5, '#e8d8ff', 'center', '#16101e', '700');
    ctx.globalAlpha = 1;
  } else if (!isAwake){
    const k2 = (G.clk * .5) % 1; ctx.globalAlpha = 1 - k2;
    T(ctx, 'z', x + 7 + k2 * 4, y - 1 - k2 * 7, 3.5 + k2 * 2, '#fffdf5', 'center', '#16101e', '700');
    ctx.globalAlpha = 1;
  }
}
/* ---------- Décor hanté ---------- */
export function drawTower(){
  const X0 = TOWER.x, SY = TOWER.sy, TT = SY + 7, BASE = 94, night = isNightMode();
  const k = .15 + .02 * Math.sin(G.clk * .7), ox = y => X0 + Math.round((BASE - y) * k);
  const conH = night ? '#8e98b6' : '#c6d0de', con = night ? '#6c7694' : '#a8b4c4';
  const conD = night ? '#505874' : '#8c98aa', conS = night ? '#3c425c' : '#707c8e', win = night ? '#1c2036' : '#3a4860';
  for (let y = TT; y < BASE; y++){
    const x = ox(y);
    R2(ctx, conS, x - 7, y, 14, 1); R2(ctx, con, x - 7, y, 4.5, 1); R2(ctx, conH, x - 7, y, 1, 1);
    R2(ctx, conD, x - 2.5, y, 5.5, 1); R2(ctx, '#363c52', x + 6.5, y, .5, 1);
    if ((y - TT) % 3 === 2){ R2(ctx, win, x - 6, y, 2.5, 1); R2(ctx, win, x - 2, y, 4, 1); R2(ctx, win, x + 3.5, y, 2.5, 1); }
  }
  for (const [dx, row, green] of TOWER_LIT){
    const y = TT + 2 + row * 3; if (y >= BASE) continue;
    if (green && Math.sin(G.clk * 2.3 + row) < -.2) continue;
    R2(ctx, green ? '#8aff9a' : '#ffda78', ox(y) + dx * .85, y, 1, 1);
  }
  for (let y = TT - 2; y < TT; y++) R2(ctx, conS, ox(y) - 4.5, y, 9, 1);
  R2(ctx, conH, ox(SY) - 7, SY, 14, 1);
  for (let y = SY + 1; y < SY + 4; y++) R2(ctx, '#28344c', ox(y) - 9.5, y, 19, 1);
  R2(ctx, '#586c90', ox(SY + 1) - 8.5, SY + 1, 7, 1);
  R2(ctx, conH, ox(SY + 4) - 9.5, SY + 4, 19, 1); R2(ctx, conS, ox(SY + 5) - 7, SY + 5, 14, 1);
  const cx = ox(SY + 2), cyc = G.clk % 9.5;
  if (cyc > 5 && cyc < 7.6){
    const half = cyc < 5.2 || cyc > 7.4;
    R2(ctx, '#f6f0dc', cx - 3, SY + 2, 6, 1);
    if (!half){ R2(ctx, '#f6f0dc', cx - 2, SY + 1, 4, 1); R2(ctx, '#f6f0dc', cx - 2, SY + 3, 4, 1); R2(ctx, '#58d868', cx - 1, SY + 1, 2.5, 2.5); R2(ctx, '#15101c', cx, SY + 1, 1, 2.5); }
  } else { const off = Math.floor(G.clk * 1.5); for (let n = 0; n < 4; n++) R2(ctx, '#ffdf78', cx - 9 + ((off + n * 5) % 18), SY + 2, 1, 1); }
  for (let y = SY - 5; y < SY; y++) R2(ctx, '#686a72', ox(y), y, .5, 1);
  R2(ctx, '#8e929c', ox(SY - 1) - 1, SY - 1, 2.5, 1);
  if (G.clk % 1.6 < .8){ R2(ctx, 'rgba(255,70,50,.35)', ox(SY - 6) - 1, SY - 7, 2.5, 2.5); R2(ctx, '#ff5644', ox(SY - 6), SY - 6, 1, 1); }
  // Meneaux gothiques devant la tour pour l'intégrer derrière la vitre
  const mul = night ? '#282436' : '#58524a', mulH = night ? '#4c4660' : '#9c9282';
  R2(ctx, mul, 158, 53.5, 36, 1.5); R2(ctx, mulH, 158, 53.5, 36, .5);
  R2(ctx, mul, 158, 72, 36, 1.5); R2(ctx, mulH, 158, 72, 36, .5);
  R2(ctx, mul, 175.5, 36, 1.5, 58); R2(ctx, mulH, 175.5, 36, .5, 58);
}
export function drawRain(){
  const hasArt = !!getArt(isNightMode() ? 'l1Night' : 'l1Day');
  ctx.save(); ctx.beginPath();
  for (const [x, y, w] of WIN_ROWS) ctx.rect(x * S, y * S, w * S, S);
  ctx.rect(7 * S, 63 * S, 30 * S, 36 * S);
  ctx.clip();
  if (!hasArt) drawWindowExterior();
  ctx.save();
  if (hasArt) ctx.globalAlpha = isNightMode() ? .62 : .72;
  drawTower();
  ctx.restore();
  if (G.flash > .2){ ctx.fillStyle = 'rgba(245,250,255,.55)'; ctx.fillRect(0, 0, cv.width, cv.height); }
  for (let i = 0; i < 36; i++){
    const inWin = i < 22, sp = 98 + (i % 6) * 14, span = inWin ? 72 : 38;
    const yy = ((G.clk * sp + i * 29) % span);
    const x = inWin ? 159 + (i * 11) % 34 : 8 + (i * 7) % 28;
    const dx = Math.floor(yy / 17), ry = (inWin ? 23 : 62) + yy;
    R2(ctx, 'rgba(170,208,244,.38)', x - dx, ry, .5, 4);
    R2(ctx, 'rgba(235,246,255,.68)', x - dx, ry + 2, .5, 2);
  }
  if (!RM){
    for (let i = 0; i < 5; i++){
      const dy = (G.clk * (4 + i * 1.4) + i * 17) % 66;
      R2(ctx, 'rgba(230,246,255,.45)', 161 + i * 8, 28 + dy, .5, 1.5);
    }
  }
  drawWindowGlassSheen();
  ctx.restore();
}
export function drawRaven(){
  if ((COOL.ravenFly || 0) > .02) return;
  const x = 73, y = 2.5, k = '#0f0c18', b = '#241e38', hi = '#544a7c', blink = (G.clk % 4.3) < .14;
  R2(ctx, k, x + 1.5, y + 1.5, 6, 4.5); R2(ctx, b, x + 2, y + 2, 5, 3.5); R2(ctx, hi, x + 2.5, y + 2, 3, 1.5);
  R2(ctx, '#887eb8', x + 3.5, y + 2, 1.5, .5);
  R2(ctx, k, x - .5, y - .5, 3.5, 3.5); R2(ctx, b, x, y, 2.5, 2.5); R2(ctx, hi, x + .5, y, 1.5, 1);
  R2(ctx, '#423c36', x - 2.5, y + 1, 2.5, 1); R2(ctx, '#8c8276', x - 2, y + 1, 1.5, .5);
  R2(ctx, blink ? k : '#ffe694', x + .5, y + 1, 1, 1); if (!blink) R2(ctx, '#ffffff', x + .5, y + 1, .5, .5);
  R2(ctx, k, x + 6, y + 4.5, 3.5, 1.5); R2(ctx, b, x + 6.5, y + 5, 2.5, 1);
  R2(ctx, '#585046', x + 3, y + 6, .5, 1.5); R2(ctx, '#585046', x + 5, y + 6, .5, 1.5);
  if (G.ravenFlap > 0 && Math.floor(G.clk * 12) % 2){ R2(ctx, k, x + 2.5, y - 2, 5, 2.5); R2(ctx, hi, x + 3.5, y - 1.5, 3, 1); }
}
export function drawRavenSay(){
  if (G.ravenSay <= 0 || (COOL.ravenFly || 0) > .02) return;
  R(ctx, 'rgba(10,14,16,.4)', 85, 2, 36, 10);
  R(ctx, '#18101c', 84, 1, 36, 10); R(ctx, '#fffdf2', 85, 2, 34, 8); R(ctx, '#e2d4b0', 85, 9, 34, 1);
  R(ctx, '#18101c', 83, 5, 1, 1); R(ctx, '#18101c', 82, 6, 1, 1);
  T(ctx, 'Jamais plus.', 102, 6.2, 4.4, '#1a1018', 'center', null, '700');
}
export function drawSpider(){
  const x = 199, len = 14 + Math.round((Math.sin(G.clk * .6) + 1) * 8), y = 3 + len, k = '#14101c';
  R2(ctx, 'rgba(220,228,236,.28)', x, 4 - Y1_OFF, .5, len + Y1_OFF - 1);
  R2(ctx, k, x - 1, y, 2.5, 2); R2(ctx, '#3a3248', x - .5, y, 1, 1);
  R2(ctx, k, x - 2, y - .5, 1, .5); R2(ctx, k, x + 1.5, y - .5, 1, .5);
  R2(ctx, k, x - 2, y + 1, 1, .5); R2(ctx, k, x + 1.5, y + 1, 1, .5);
  R2(ctx, k, x - 1.5, y + 2, 1, .5); R2(ctx, k, x + 1, y + 2, 1, .5);
}
export function drawIdolGlow(){
  const a = (.38 + .58 * (.5 + .5 * Math.sin(G.clk * 1.7))).toFixed(2);
  R(ctx, `rgba(140,255,140,${(.12 * (+a)).toFixed(2)})`, IDOL_X + 1, IDOL_Y + 1, 5, 3);
  R(ctx, `rgba(175,255,125,${a})`, IDOL_X + 2, IDOL_Y + 2, 1, 1); R(ctx, `rgba(175,255,125,${a})`, IDOL_X + 4, IDOL_Y + 2, 1, 1);
}
export function drawTentacle(){
  const c = casierPos('C2'), cx = c.x - 6, cy = c.y - 12;
  R(ctx, `rgba(140,255,150,${(.1 + .08 * Math.sin(G.clk * 2.4)).toFixed(3)})`, cx, cy, 12, 17);
  if (G.tentT <= 0) return;
  const u = 1 - G.tentT / 2.6, L = Math.round(16 * Math.sin(Math.PI * clamp(u, 0, 1)));
  for (let i = 0; i < L; i++){
    const x = cx + 5 + Math.round(Math.sin(G.clk * 6 + i * .55) * 2.2 * (i / 16));
    R(ctx, '#6a4a8a', x, cy + 14 + i, i < L - 4 ? 2 : 1, 1);
    if (i % 3 === 1 && i < L - 3) R(ctx, '#d0a8e0', x + 1, cy + 14 + i, 1, 1);
  }
}
export function drawHeart(){
  // « Le Cœur révélateur » : une latte du parquet bat par moments (en Mode Nuit, la main l'ouvre)
  if (isNightMode()) return;
  const c = G.clk % 9;
  if (![0, .28, 1.1, 1.38].some(b => c >= b && c < b + .13)) return;
  R(ctx, '#cf8e52', 78, 151, 25, 4); R(ctx, '#f2c07a', 78, 151, 25, 1); R(ctx, 'rgba(140,14,14,.78)', 78, 155, 25, 1);
}

export function drawFlies(){
  for (const f of G.flies){
    if (f.t < 0) continue;
    const u = f.t / f.dur, x = lerp(f.x0, f.x1, u), y = lerp(f.y0, f.y1, u) - Math.sin(Math.PI * u) * f.arc;
    if (f.kind) drawItem(f.kind, x, y, f.color);
    else {
      const pu = Math.max(0, u - .08), tx = lerp(f.x0, f.x1, pu), ty = lerp(f.y0, f.y1, pu) - Math.sin(Math.PI * pu) * f.arc;
      R(ctx, 'rgba(255,244,205,.38)', tx, ty, 2, 1); R(ctx, P.ink, x - 3, y - 2, 7, 5);
      R(ctx, f.color, x - 2, y - 1, 5, 3); R(ctx, shade(f.color, .28), x - 2, y - 1, 5, 1); R(ctx, '#fff8e2', x - 1, y + 1, 4, 1);
    }
  }
}
export function drawItem(kind, x, y, color){
  x = Math.round(x); y = Math.round(y);
  if (kind === 'arm'){ R(ctx, 'rgba(35,26,20,.5)', x - 4, y + 1, 10, 1); R(ctx, '#5e5a48', x - 4, y - 1, 2, 2); R(ctx, '#9db38a', x - 2, y - 1, 5, 2); R(ctx, '#9db38a', x + 3, y - 2, 2, 3); R(ctx, '#6b8a5a', x + 5, y - 2, 1, 1); R(ctx, '#6b8a5a', x + 5, y, 1, 1); }
  else if (kind === 'roll'){ R(ctx, '#e6dcc2', x - 2, y - 2, 4, 4); R(ctx, '#bcae8c', x - 1, y - 1, 2, 2); R(ctx, '#e6dcc2', x + 2, y + 1, 3, 1); }
  else if (kind === 'wig'){ R(ctx, color, x - 4, y - 1, 8, 2); R(ctx, color, x - 3, y - 2, 6, 1); R(ctx, color, x - 4, y + 1, 1, 1); R(ctx, color, x + 3, y + 1, 1, 1); R(ctx, 'rgba(255,255,255,.25)', x - 2, y - 2, 2, 1); }
}
export function drawLost(){ for (const it of G.lost){ const s = lostSlot(it.i); drawItem(it.kind, s.x, s.y, it.color); } }
export function drawLostNecro(){
  const x = NECRO.x, y = NECRO.y + Math.round(Math.sin(G.clk * 1.6)), awake = G.necroT > 0, fl = Math.floor(G.clk * 7) % 3;
  R(ctx, `rgba(130,255,145,${(.13 + .07 * Math.sin(G.clk * 2.2) + (awake ? .24 : 0)).toFixed(2)})`, x - 2, y - 2, 12, 11);
  R(ctx, '#3a2448', x, y, 8, 6); R(ctx, '#261634', x, y, 1, 6); R(ctx, '#e8dcc0', x + 1, y + 6, 7, 1);
  R(ctx, '#f0c864', x + 7, y, 1, 1); R(ctx, '#f0c864', x + 7, y + 5, 1, 1); R(ctx, '#f0c864', x + 1, y, 1, 1); R(ctx, '#f0c864', x + 1, y + 5, 1, 1);
  if ((G.clk % 5.7) < .15 && !awake) R(ctx, '#5a3a6a', x + 3, y + 3, 3, 1);
  else { R(ctx, '#f0ead8', x + 3, y + 2, 3, 2); R(ctx, awake ? '#ff5a3a' : '#6ce46a', x + 4, y + 2, 1, 2); }
  ctx.save();
  const cg = ctx.createRadialGradient(43 * S, 85 * S, 1 * S, 43 * S, 85 * S, 16 * S), fA = .24 + .06 * Math.sin(G.clk * 11);
  cg.addColorStop(0, awake ? `rgba(130,255,140,${fA.toFixed(2)})` : `rgba(255,204,108,${fA.toFixed(2)})`);
  cg.addColorStop(.5, awake ? 'rgba(90,220,110,.08)' : 'rgba(255,164,68,.08)'); cg.addColorStop(1, 'rgba(255,164,68,0)');
  ctx.fillStyle = cg; ctx.fillRect(27 * S, 69 * S, 32 * S, 32 * S); ctx.restore();
  R(ctx, awake ? '#b6ff9a' : '#ffe68a', 42, 85 - (fl === 1 ? 1 : 0), 2, 2); R(ctx, awake ? '#5ac04a' : '#ff8a3a', 42 + (fl === 2 ? 1 : 0), 86, 1, 1); R(ctx, '#ffffff', 42, 85, 1, 1);
}
