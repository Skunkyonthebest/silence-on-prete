import { IDOL_X, IDOL_Y, NECRO, TOWER, TOWER_LIT, Y1_OFF } from '../../data/level1-config.js';
import { P } from '../../data/palette.js';
import { coolBeatHz, isNightMode } from '../../engine/jukebox.js';
import { S, WIN_ROWS } from '../../engine/runtime.js';
import { RM, clamp, lerp, shade } from '../../engine/utils.js';
import { gameMin, lostSlot } from '../../entities/level1-effects.js';
import { COOL, G } from '../../entities/state.js';
import { R, T, casierPos, ctx, cv } from '../canvas.js';
import { drawWindowExterior, drawWindowGlassSheen } from './hd2d-window.js';

export function drawClockHands(){
  const m = gameMin(), ha = (m / 60 % 12) / 12 * Math.PI * 2, ma = (m % 60) / 60 * Math.PI * 2;
  for (let i = 1; i <= 5; i++) R(ctx, P.ink, 176 + Math.round(Math.sin(ma) * i), 11 - Math.round(Math.cos(ma) * i), 1, 1);
  for (let i = 1; i <= 3; i++) R(ctx, P.red, 176 + Math.round(Math.sin(ha) * i), 11 - Math.round(Math.cos(ha) * i), 1, 1);
  R(ctx, '#e4b858', 176, 11, 1, 1);
}
export function drawDoor(){
  const open = Math.round(G.door * 13), w = 15 - open;
  // Vantail gauche : verre teinté, montant alu, poignée verticale et reflets diagonaux
  R(ctx, 'rgba(170,214,234,.42)', 7, 63, w, 59);
  R(ctx, '#465260', 7 + w - 1, 63, 1, 59);
  if (w > 4){
    R(ctx, '#c8d6e4', 7 + w - 3, 88, 1, 12); // poignée verticale
    R(ctx, 'rgba(255,255,255,.48)', 9, 67, 1, 9); R(ctx, 'rgba(255,255,255,.28)', 10, 65, 1, 4);
  }
  // Vantail droit
  R(ctx, 'rgba(170,214,234,.42)', 22 + open, 63, w, 59);
  R(ctx, '#465260', 22 + open, 63, 1, 59);
  if (w > 4){
    R(ctx, '#c8d6e4', 24 + open, 88, 1, 12);
    R(ctx, 'rgba(255,255,255,.48)', 25 + open, 67, 1, 9); R(ctx, 'rgba(255,255,255,.28)', 26 + open, 65, 1, 4);
  }
}
export function drawCat(){ drawCatAt(268, 110, G.catWake > 0, G.catWig); }
export function drawCatAt(x, y, awake, wig){
  const c = '#241e2e', d = '#120e1a', l = '#52486c';   // Pluton 16-bit, reflets bleu nuit & collier doré
  const dance = isNightMode();
  const isAwake = awake || dance;
  const bt = G.clk * coolBeatHz();
  const hop = dance && !RM ? Math.round(Math.abs(Math.sin(bt)) * 3) : 0;
  const sway = dance && !RM ? Math.round(Math.sin(bt * .5)) : 0;
  const pawUp = dance && !RM && Math.sin(bt) > 0;
  const cx = x + sway, cy = y - hop;
  const br = (!isAwake && !RM && Math.sin(G.clk * 2.1) > .45) ? -1 : 0; // douce respiration en dormant
  const earTwitch = (!RM && (((G.clk * 1.1) % 6.2) < .14 || (dance && Math.sin(bt * 2) > .6))) ? 1 : 0;
  R(ctx, 'rgba(14,8,10,.34)', x + (hop ? 1 : 0), y + 7, hop ? 11 : 13, 1);
  R(ctx, c, cx + 3, cy + 3 + br, 10, 5 - br); R(ctx, c, cx + 4, cy + 2 + br, 8, 1);
  R(ctx, l, cx + 5, cy + 2 + br, 5, 1);
  R(ctx, d, cx + 6, cy + 3 + br, 1, 2); R(ctx, d, cx + 8, cy + 3 + br, 1, 2); R(ctx, d, cx + 10, cy + 3 + br, 1, 2);
  // Tête + oreilles (qui frétillent sur le tempo)
  const hb = dance && !RM ? (pawUp ? -1 : 0) : 0;
  R(ctx, c, cx, cy + 2 + hb, 6, 5); R(ctx, c, cx + 1, cy + 1 + hb, 4, 1);
  R(ctx, c, cx, cy + hb, 2, 2); R(ctx, c, cx + 4, cy + earTwitch + hb, 2, 2 - earTwitch);
  R(ctx, '#7a5272', cx + 1, cy + 1 + hb, 1, 1); R(ctx, '#7a5272', cx + 4, cy + 1 + hb, 1, 1);
  // Pattes dansantes (levées en alternance) ou repliées + collier rouge & grelot doré
  if (dance && !RM){
    R(ctx, l, cx - 1, cy + (pawUp ? 4 : 6), 2, 2);
    R(ctx, l, cx + 5, cy + (pawUp ? 6 : 4), 2, 2);
  } else {
    R(ctx, l, cx + 1, cy + 6, 3, 1);
  }
  R(ctx, '#c42c38', cx + 3, cy + 6, 3, 1); R(ctx, '#ffe072', cx + 4, cy + 6, 1, 1);
  if (isAwake){
    R(ctx, '#ffea68', cx + 1, cy + 3 + hb, 1, 1); R(ctx, '#ffea68', cx + 4, cy + 3 + hb, 1, 1);
    R(ctx, '#ffffff', cx + 1, cy + 3 + hb, 1, 1); // éclat vif
  } else {
    R(ctx, '#685e7a', cx + 1, cy + 4, 1, 1); R(ctx, '#685e7a', cx + 4, cy + 4, 1, 1);
  }
  R(ctx, '#f29ea8', cx + 2, cy + 5 + hb, 2, 1);
  if (wig) drawItem('wig', cx + 3, cy + 1 + hb, wig);
  const tw = dance && !RM ? Math.round(Math.sin(bt * 1.5)) + 1 : (Math.sin(G.clk * 2.2) > .55 ? 1 : 0);
  R(ctx, c, cx + 9, cy + 7, 5, 1); R(ctx, d, cx + 13, cy + 6 - tw, 1, 2); R(ctx, l, cx + 13, cy + 5 - tw, 1, 1);
  if (dance){
    const nk = (G.clk * 1.1) % 1;
    ctx.globalAlpha = 1 - nk * .85;
    T(ctx, Math.floor(G.clk * 2) % 2 ? '♫' : '♪', cx + 6 + Math.sin(bt) * 3, cy - 3 - nk * 8, 4.5, '#e8d8ff', 'center', '#16101e', '700');
    ctx.globalAlpha = 1;
  } else if (!isAwake){
    const k = (G.clk * .5) % 1; ctx.globalAlpha = 1 - k;
    T(ctx, 'z', x + 7 + k * 4, y - 1 - k * 7, 3.5 + k * 2, '#fffdf5', 'center', '#16101e', '700');
    ctx.globalAlpha = 1;
  }
}
/* ---------- Décor hanté ---------- */
// La tour de l'Europe 16-bit… penchée comme la tour de Pise, et qui respire doucement.
export function drawTower(){
  const X0 = TOWER.x, SY = TOWER.sy, TT = SY + 7, BASE = 94;
  const k = .15 + .02 * Math.sin(G.clk * .7), ox = y => X0 + Math.round((BASE - y) * k);
  const conH = '#f2ede0', con = '#d6d0c0', conD = '#afa89a', conS = '#847e74', win = '#323c52';
  for (let y = TT; y < BASE; y++){                                            // un fût bien large : trois ailes, faces ombrées 4 tons
    const x = ox(y);
    R(ctx, conS, x - 8, y, 17, 1); R(ctx, con, x - 8, y, 5, 1); R(ctx, conH, x - 8, y, 1, 1);
    R(ctx, conD, x - 3, y, 7, 1); R(ctx, '#605c56', x + 8, y, 1, 1);
    if ((y - TT) % 3 === 2){ R(ctx, win, x - 7, y, 3, 1); R(ctx, win, x - 2, y, 5, 1); R(ctx, win, x + 5, y, 3, 1); }
  }
  for (const [dx, row, green] of TOWER_LIT){                                 // quelques fenêtres d'un vert pas très net
    const y = TT + 2 + row * 3; if (y >= BASE) continue;
    if (green && Math.sin(G.clk * 2.3 + row) < -.2) continue;
    R(ctx, green ? '#8aff9a' : '#ffda78', ox(y) + dx, y, 1, 1);
  }
  for (let y = TT - 2; y < TT; y++) R(ctx, conS, ox(y) - 5, y, 11, 1);        // col sous le restaurant
  // le restaurant tournant, en soucoupe 16-bit
  R(ctx, conH, ox(SY) - 8, SY, 17, 1);
  for (let y = SY + 1; y < SY + 4; y++) R(ctx, '#28344c', ox(y) - 11, y, 23, 1);
  R(ctx, '#586c90', ox(SY + 1) - 10, SY + 1, 8, 1);
  R(ctx, conH, ox(SY + 4) - 11, SY + 4, 23, 1); R(ctx, conS, ox(SY + 5) - 8, SY + 5, 17, 1);
  const cx = ox(SY + 2), cyc = G.clk % 9.5;
  if (cyc > 5 && cyc < 7.6){                                                   // … et parfois, la soucoupe ouvre un œil
    const half = cyc < 5.2 || cyc > 7.4;
    R(ctx, '#f6f0dc', cx - 3, SY + 2, 7, 1);
    if (!half){ R(ctx, '#f6f0dc', cx - 2, SY + 1, 5, 1); R(ctx, '#f6f0dc', cx - 2, SY + 3, 5, 1); R(ctx, '#58d868', cx - 1, SY + 1, 3, 3); R(ctx, '#15101c', cx, SY + 1, 1, 3); }
  } else { const off = Math.floor(G.clk * 1.5); for (let n = 0; n < 4; n++) R(ctx, '#ffdf78', cx - 11 + ((off + n * 6) % 23), SY + 2, 1, 1); }
  for (let y = SY - 6; y < SY; y++) R(ctx, '#686a72', ox(y), y, 1, 1);        // antenne
  R(ctx, '#8e929c', ox(SY - 1) - 1, SY - 1, 3, 1);
  if (G.clk % 1.6 < .8){ R(ctx, 'rgba(255,70,50,.35)', ox(SY - 7) - 1, SY - 8, 3, 3); R(ctx, '#ff5644', ox(SY - 7), SY - 7, 1, 1); }
  R(ctx, '#a6987e', 158, 61, 36, 1); R(ctx, '#f2e8d2', 158, 62, 36, 2);      // la traverse de la fenêtre reste devant
}
export function drawRain(){
  ctx.save(); ctx.beginPath();
  for (const [x, y, w] of WIN_ROWS) ctx.rect(x * S, y * S, w * S, S);
  ctx.rect(7 * S, 63 * S, 30 * S, 36 * S);
  ctx.clip();
  drawWindowExterior();
  drawTower();
  if (G.flash > .2){ ctx.fillStyle = 'rgba(245,250,255,.68)'; ctx.fillRect(0, 0, cv.width, cv.height); }
  for (let i = 0; i < 34; i++){
    const inWin = i < 20, sp = 98 + (i % 6) * 14, span = inWin ? 72 : 38;
    const yy = ((G.clk * sp + i * 29) % span);
    const x = inWin ? 159 + (i * 11) % 34 : 8 + (i * 7) % 28;
    const dx = Math.floor(yy / 17), ry = (inWin ? 23 : 62) + yy;
    R(ctx, 'rgba(170,208,244,.38)', x - dx, ry, 1, 4);
    R(ctx, 'rgba(235,246,255,.68)', x - dx, ry + 2, 1, 2);
  }
  // Quelques fines gouttelettes qui glissent lentement sur la vitre de la fenêtre
  if (!RM){
    for (let i = 0; i < 4; i++){
      const dy = (G.clk * (4 + i * 1.4) + i * 17) % 66;
      const gx = 162 + i * 9;
      R(ctx, 'rgba(230,246,255,.45)', gx, 28 + dy, 1, 2);
    }
  }
  drawWindowGlassSheen();
  ctx.restore();
}
export function drawRaven(){
  if ((COOL.ravenFly || 0) > .02) return;
  const x = 73, y = 3, k = '#14101e', hi = '#3c365c', blink = (G.clk % 4.3) < .14;
  R(ctx, k, x + 2, y + 2, 5, 4); R(ctx, hi, x + 3, y + 2, 3, 2); R(ctx, '#68608e', x + 4, y + 2, 1, 1);
  R(ctx, k, x, y, 3, 3); R(ctx, hi, x + 1, y, 2, 1); R(ctx, '#58524a', x - 2, y + 1, 2, 1); R(ctx, '#888074', x - 2, y + 1, 1, 1);
  R(ctx, blink ? k : '#ffe694', x + 1, y + 1, 1, 1);
  R(ctx, k, x + 6, y + 5, 3, 1); R(ctx, k, x + 7, y + 6, 2, 1);
  R(ctx, '#585046', x + 3, y + 6, 1, 1); R(ctx, '#585046', x + 5, y + 6, 1, 1);
  if (G.ravenFlap > 0 && Math.floor(G.clk * 12) % 2){ R(ctx, k, x + 3, y - 2, 4, 2); R(ctx, hi, x + 4, y - 2, 2, 1); R(ctx, k, x + 5, y - 3, 3, 1); }
}
export function drawRavenSay(){
  if (G.ravenSay <= 0 || (COOL.ravenFly || 0) > .02) return;
  R(ctx, 'rgba(10,14,16,.4)', 85, 2, 36, 10);
  R(ctx, '#18101c', 84, 1, 36, 10); R(ctx, '#fffdf2', 85, 2, 34, 8); R(ctx, '#e2d4b0', 85, 9, 34, 1);
  R(ctx, '#18101c', 83, 5, 1, 1); R(ctx, '#18101c', 82, 6, 1, 1);
  T(ctx, 'Jamais plus.', 102, 6.2, 4.4, '#1a1018', 'center', null, '700');
}
export function drawSpider(){
  const x = 199, len = 16 + Math.round((Math.sin(G.clk * .6) + 1) * 9), y = 3 + len, k = '#15121a';
  R(ctx, 'rgba(240,240,236,.7)', x, 4 - Y1_OFF, 1, len + Y1_OFF - 1);
  R(ctx, k, x - 1, y, 3, 2); R(ctx, k, x - 2, y, 1, 1); R(ctx, k, x + 2, y, 1, 1); R(ctx, k, x - 2, y + 2, 1, 1); R(ctx, k, x + 2, y + 2, 1, 1);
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
      // Traînée légère + mini-livre détaillé avec pages crème et reflet
      const pu = Math.max(0, u - .08);
      const tx = lerp(f.x0, f.x1, pu), ty = lerp(f.y0, f.y1, pu) - Math.sin(Math.PI * pu) * f.arc;
      R(ctx, 'rgba(255,244,205,.38)', tx, ty, 2, 1);
      R(ctx, P.ink, x - 3, y - 2, 7, 5);
      R(ctx, f.color, x - 2, y - 1, 5, 3);
      R(ctx, shade(f.color, .28), x - 2, y - 1, 5, 1);
      R(ctx, '#fff8e2', x - 1, y + 1, 4, 1);
    }
  }
}

/* ---------- Gags : ce que les usagers perdent finit sur l'étagère du club ---------- */
export function drawItem(kind, x, y, color){
  x = Math.round(x); y = Math.round(y);
  if (kind === 'arm'){ R(ctx, 'rgba(35,26,20,.5)', x - 4, y + 1, 10, 1); R(ctx, '#5e5a48', x - 4, y - 1, 2, 2); R(ctx, '#9db38a', x - 2, y - 1, 5, 2); R(ctx, '#9db38a', x + 3, y - 2, 2, 3); R(ctx, '#6b8a5a', x + 5, y - 2, 1, 1); R(ctx, '#6b8a5a', x + 5, y, 1, 1); }
  else if (kind === 'roll'){ R(ctx, '#e6dcc2', x - 2, y - 2, 4, 4); R(ctx, '#bcae8c', x - 1, y - 1, 2, 2); R(ctx, '#e6dcc2', x + 2, y + 1, 3, 1); }
  else if (kind === 'wig'){ R(ctx, color, x - 4, y - 1, 8, 2); R(ctx, color, x - 3, y - 2, 6, 1); R(ctx, color, x - 4, y + 1, 1, 1); R(ctx, color, x + 3, y + 1, 1, 1); R(ctx, 'rgba(255,255,255,.25)', x - 2, y - 2, 2, 1); }
}
export function drawLost(){ for (const it of G.lost){ const s = lostSlot(it.i); drawItem(it.kind, s.x, s.y, it.color); } }
// le Necronomicon du club de lecture flotte au-dessus de l'étagère, à la lueur d'une bougie
export function drawLostNecro(){
  const x = NECRO.x, y = NECRO.y + Math.round(Math.sin(G.clk * 1.6)), awake = G.necroT > 0;
  // Halo mystique du grimoire
  R(ctx, `rgba(130,255,145,${(.13 + .07 * Math.sin(G.clk * 2.2) + (awake ? .24 : 0)).toFixed(2)})`, x - 2, y - 2, 12, 11);
  R(ctx, '#3a2448', x, y, 8, 6); R(ctx, '#261634', x, y, 1, 6); R(ctx, '#e8dcc0', x + 1, y + 6, 7, 1);
  R(ctx, '#f0c864', x + 7, y, 1, 1); R(ctx, '#f0c864', x + 7, y + 5, 1, 1); R(ctx, '#f0c864', x + 1, y, 1, 1); R(ctx, '#f0c864', x + 1, y + 5, 1, 1);
  if ((G.clk % 5.7) < .15 && !awake) R(ctx, '#5a3a6a', x + 3, y + 3, 3, 1);
  else { R(ctx, '#f0ead8', x + 3, y + 2, 3, 2); R(ctx, awake ? '#ff5a3a' : '#6ce46a', x + 4, y + 2, 1, 2); }
  // Flamme vacillante & halo radial chaud de la bougie sur le mur
  const fl = Math.floor(G.clk * 7) % 3;
  ctx.save();
  const cg = ctx.createRadialGradient(43 * S, 85 * S, 1 * S, 43 * S, 85 * S, 16 * S);
  const fA = .24 + .06 * Math.sin(G.clk * 11);
  cg.addColorStop(0, awake ? `rgba(130,255,140,${fA.toFixed(2)})` : `rgba(255,204,108,${fA.toFixed(2)})`);
  cg.addColorStop(.5, awake ? 'rgba(90,220,110,.08)' : 'rgba(255,164,68,.08)');
  cg.addColorStop(1, 'rgba(255,164,68,0)');
  ctx.fillStyle = cg; ctx.fillRect(27 * S, 69 * S, 32 * S, 32 * S);
  ctx.restore();
  R(ctx, awake ? '#b6ff9a' : '#ffe68a', 42, 85 - (fl === 1 ? 1 : 0), 2, 2);
  R(ctx, awake ? '#5ac04a' : '#ff8a3a', 42 + (fl === 2 ? 1 : 0), 86, 1, 1);
  R(ctx, '#ffffff', 42, 85, 1, 1);
}
