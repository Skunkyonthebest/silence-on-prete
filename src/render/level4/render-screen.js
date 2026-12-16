import { M_DAY, M_DEBATE, M_END, M_OPEN } from '../../data/level4-config.js';
import { P } from '../../data/palette.js';
import { coolBeatHz, isNightMode } from '../../engine/jukebox.js';
import { S } from '../../engine/runtime.js';
import { RM } from '../../engine/utils.js';
import { G, M } from '../../entities/state.js';
import { R, R2, T, ctx } from '../canvas.js';

export function mRenderScreen() {
  // 1. Ambiance lumineuse douce (halos chauds des suspensions + faisceau crépusculaire de la fenêtre)
  for (const lx of [74, 236]){
    const pulse = RM ? 1 : .94 + .06 * Math.sin(G.clk * 2.4 + lx);
    const gr = ctx.createRadialGradient(lx * S, 15 * S, 2 * S, lx * S, 52 * S, 64 * S);
    gr.addColorStop(0, `rgba(255,232,168,${(.22 * pulse).toFixed(3)})`);
    gr.addColorStop(.52, `rgba(255,208,126,${(.07 * pulse).toFixed(3)})`);
    gr.addColorStop(1, 'rgba(255,190,100,0)');
    ctx.fillStyle = gr;
    ctx.fillRect((lx - 64) * S, 8 * S, 128 * S, 112 * S);
  }
  { const wg = ctx.createLinearGradient(12 * S, 56 * S, 78 * S, 136 * S);
    wg.addColorStop(0, 'rgba(116,162,238,.16)'); wg.addColorStop(.6, 'rgba(116,162,238,.05)'); wg.addColorStop(1, 'rgba(116,162,238,0)');
    ctx.fillStyle = wg;
    ctx.beginPath();
    ctx.moveTo(12 * S, 24 * S); ctx.lineTo(46 * S, 24 * S);
    ctx.lineTo(84 * S, 158 * S); ctx.lineTo(12 * S, 158 * S);
    ctx.closePath(); ctx.fill();
  }
  // Étoiles scintillantes par la fenêtre + douce lueur de lune
  for (const [sx, sy, ph] of [[17, 29, .2], [24, 34, 1.8], [32, 28, 3.1], [42, 39, 4.5], [19, 43, 2.6], [30, 44, .9]]){
    const a = RM ? .75 : .40 + .60 * Math.sin(G.clk * 2.4 + ph);
    R(ctx, `rgba(255,248,214,${a.toFixed(2)})`, sx, sy, 1, 1);
  }
  // Vapeur chaude qui s'élève du thermos sur la desserte
  if (!RM){
    const vst = Math.floor(G.clk * 3) % 2;
    R(ctx, 'rgba(255,250,240,.42)', 20 + vst, 101, 1, 2);
    R(ctx, 'rgba(255,250,240,.24)', 21 - vst, 98, 1, 2);
  }

  // 2. Aiguilles de l'horloge murale (17h00 -> 18h30)
  const mins = M_OPEN + Math.min(M.t, M_DAY) * (M_END - M_OPEN) / M_DAY;
  const ah = ((mins / 60) % 12) / 12 * Math.PI * 2 - Math.PI / 2, am = (mins % 60) / 60 * Math.PI * 2 - Math.PI / 2;
  for (let i = 1; i <= 3; i++) R(ctx, P.ink, 256 + Math.round(Math.cos(ah) * i), 38 + Math.round(Math.sin(ah) * i), 1, 1);
  for (let i = 1; i <= 5; i++) R(ctx, P.red, 256 + Math.round(Math.cos(am) * i), 38 + Math.round(Math.sin(am) * i), 1, 1);
  R(ctx, '#f0c85e', 256, 38, 1, 1);

  // 3. Fenêtres lointaines qui veillent dans le tableau « Le Château » de Kafka
  if (Math.sin(G.clk * 2.1) > -.3) R(ctx, '#ffd884', 65, 39, 1, 1);
  if (Math.sin(G.clk * 1.5 + 2) > 0) R(ctx, '#ffd884', 72, 41, 1, 1);
  if (Math.sin(G.clk * 2.7 + 4) > .1) R(ctx, '#ff9a55', 64, 46, 1, 1);

  // 4. Contenu animé haute-précision du vidéoprojecteur (99, 25, 122×75)
  const b = M.curBeat || M_DEBATE[0];
  if (b.chart === 'hdmi'){
    R(ctx, '#123378', 99, 25, 122, 75);
    R(ctx, '#184296', 101, 27, 118, 71);
    for (let yy = 27; yy < 98; yy += 3) R(ctx, 'rgba(255,255,255,.06)', 99, yy, 122, 1);
    if (!RM){
      const scanY = 27 + Math.floor((G.clk * 28) % 68);
      R(ctx, 'rgba(140,205,255,.14)', 101, scanY, 118, 3);
    }
    const mire = ['#eef2f7', '#ffe26a', '#5cd6e8', '#62cf72', '#d962b8', '#e04f44', '#2a58c8'];
    for (let i = 0; i < mire.length; i++) R(ctx, mire[i], 106 + i * 15, 90, 15, 5);
    if (RM || Math.floor(G.clk * 5) % 2){
      R(ctx, '#0c1f4a', 128, 41, 64, 17);
      R(ctx, '#ffcf6a', 129, 42, 62, 15);
      T(ctx, 'NO SIGNAL', 160, 50, 6.6, '#123378', 'center', null, '700');
    }
    T(ctx, 'PROTOCOLE KLAMM · HDMI 2', 160, 69, 4.4, '#e8f0ff', 'center', null, '700');
    T(ctx, 'RECHERCHE SOURCE…', 160, 79, 3.4, '#9ec0ff', 'center');
  } else {
    R(ctx, '#fcf7e8', 99, 25, 122, 75);
    R(ctx, '#224739', 99, 25, 122, 12); R(ctx, '#56a662', 99, 36, 122, 1);
    R(ctx, P.brass, 102, 28, 4, 5); R(ctx, '#fff3c4', 103, 29, 2, 3);
    T(ctx, (b.title || 'DÉBAT').toUpperCase(), 162, 31.4, 4.7, '#ffe48a', 'center', null, '700');
    const ch = b.chart;
    if (ch === 'bars'){
      for (let gy = 46; gy <= 80; gy += 8) R(ctx, 'rgba(35,26,20,.10)', 111, gy, 98, 1);
      const cols = [['#3d6fb6', '#72a4e4'], ['#4f9a5a', '#82cc8c'], ['#d9a234', '#fad472'], ['#c94436', '#ef786a'], ['#7c4c9c', '#b27ed2']];
      for (let i = 0; i < 5; i++){
        const bh = 13 + Math.round(16 * (.5 + .5 * Math.sin(G.clk * 1.4 + i * 1.1)));
        const bx = 115 + i * 18;
        R(ctx, 'rgba(0,0,0,.13)', bx + 2, 87 - bh, 11, bh);
        R(ctx, cols[i][0], bx, 86 - bh, 11, bh);
        R(ctx, cols[i][1], bx, 86 - bh, 3, bh);
        R(ctx, '#fffdf5', bx, 86 - bh, 11, 1);
      }
      R(ctx, P.ink, 110, 42, 1, 45); R(ctx, P.ink, 110, 86, 100, 1);
      T(ctx, 'DEWEY 133.4 vs VOIRIE', 160, 93, 3.4, '#6b5a48', 'center', null, '700');
    } else if (ch === 'pie'){
      const pcx = 132, pcy = 65, pr = 16;
      for (let dy = -pr; dy <= pr; dy++){
        const hw = Math.floor(Math.sqrt(pr * pr - dy * dy));
        R(ctx, 'rgba(0,0,0,.15)', pcx - hw + 2, pcy + dy + 2, hw * 2 + 1, 1);
        for (let dx = -hw; dx <= hw; dx++){
          const ang = Math.atan2(dy, dx);
          const col = ang < -0.5 ? '#3d6fb6' : ang < 1.1 ? '#e4b44a' : '#dc5440';
          R(ctx, col, pcx + dx, pcy + dy, 1, 1);
        }
      }
      R(ctx, 'rgba(255,255,255,.26)', pcx - 9, pcy - 10, 7, 2); R(ctx, 'rgba(255,255,255,.18)', pcx - 11, pcy - 8, 4, 2);
      R(ctx, '#fcf7e8', pcx, pcy - pr, 1, pr * 2); R(ctx, '#fcf7e8', pcx, pcy, pr, 1);
      R(ctx, P.ink, 158, 49, 52, 3);
      R(ctx, '#e4b44a', 158, 58, 4, 3); R(ctx, '#5a4a3a', 165, 59, 40, 2);
      R(ctx, '#dc5440', 158, 66, 4, 3); R(ctx, '#5a4a3a', 165, 67, 34, 2);
      R(ctx, '#3d6fb6', 158, 74, 4, 3); R(ctx, '#5a4a3a', 165, 75, 44, 2);
      T(ctx, 'CGCT · ART. L.2122', 184, 88, 3.4, '#8c2b52', 'center', null, '700');
    } else if (ch === 'kafka'){
      R(ctx, P.brassD, 111, 44, 35, 42); R(ctx, '#222238', 112, 45, 33, 40); R(ctx, '#dce4ee', 112, 68, 33, 17);
      R(ctx, '#14111c', 119, 54, 6, 14); R(ctx, '#14111c', 125, 50, 8, 18); R(ctx, '#14111c', 133, 57, 5, 11);
      R(ctx, '#ffd880', 128, 56, 2, 2); R(ctx, '#ff9a55', 121, 59, 1, 2);
      R(ctx, P.ink, 152, 47, 56, 3); R(ctx, '#6b5a48', 152, 55, 48, 2); R(ctx, '#6b5a48', 152, 62, 52, 2); R(ctx, '#6b5a48', 152, 69, 36, 2);
      R(ctx, '#a8321f', 154, 76, 52, 11); R(ctx, '#fff0d8', 155, 77, 50, 9); R(ctx, '#a8321f', 156, 78, 48, 7);
      T(ctx, 'FORMULAIRE B-12', 180, 81.8, 3.7, '#fffaf0', 'center', null, '700');
    } else if (ch === 'necro'){
      R(ctx, 'rgba(0,0,0,.20)', 146, 45, 30, 38);
      R(ctx, '#1e102b', 144, 43, 32, 39); R(ctx, '#3a224d', 145, 44, 30, 37);
      R(ctx, P.brass, 145, 44, 3, 37); R(ctx, P.brass, 172, 44, 3, 3); R(ctx, P.brass, 172, 78, 3, 3);
      const pulse = RM ? .85 : .65 + .35 * Math.sin(G.clk * 4);
      R(ctx, `rgba(140,255,140,${(.30 * pulse).toFixed(2)})`, 151, 54, 18, 13);
      R(ctx, '#9be07a', 154, 57, 12, 6); R(ctx, '#dcffc8', 156, 58, 8, 4); R(ctx, P.ink, 159, 57, 2, 6);
      T(ctx, 'CHAPITRE 011 · CROQUETTES', 160, 90, 3.7, '#3a224d', 'center', null, '700');
    } else {
      for (let i = 0; i < 20; i++){
        const yy = 66 + Math.round(Math.sin(G.clk * 3 + i * .45) * 10);
        R(ctx, '#d9523f', 112 + i * 5, yy, 4, 2);
      }
    }
    const lx = 154 + Math.round(Math.sin(G.clk * 2.6) * 28), ly = 64 + Math.round(Math.cos(G.clk * 3.1) * 13);
    R(ctx, 'rgba(255,58,42,.40)', lx - 1, ly - 1, 4, 4);
    R(ctx, '#ff4838', lx, ly, 2, 2); R(ctx, '#ffd0c8', lx, ly, 1, 1);
  }

  // 5. Faisceau volumétrique du vidéoprojecteur + poussières dorées en suspension
  ctx.save();
  const pbG = ctx.createLinearGradient(160 * S, 15 * S, 160 * S, 102 * S);
  pbG.addColorStop(0, b.chart === 'hdmi' ? 'rgba(110,175,255,.18)' : 'rgba(255,248,215,.17)');
  pbG.addColorStop(1, b.chart === 'hdmi' ? 'rgba(110,175,255,.02)' : 'rgba(255,248,215,.02)');
  ctx.fillStyle = pbG;
  ctx.beginPath();
  ctx.moveTo(156 * S, 15 * S); ctx.lineTo(164 * S, 15 * S);
  ctx.lineTo(222 * S, 101 * S); ctx.lineTo(98 * S, 101 * S);
  ctx.closePath(); ctx.fill();
  ctx.restore();
  if (!RM){
    for (let i = 0; i < 10; i++){
      const t = (G.clk * .24 + i * .15) % 1;
      const my = 20 + t * 76;
      const spread = 6 + t * 46;
      const mx = 160 + Math.sin(G.clk * 1.1 + i * 2.3) * spread;
      R(ctx, `rgba(255,246,210,${(Math.sin(t * Math.PI) * .48).toFixed(2)})`, mx, my, 1, 1);
    }
  }
  // Boîtier du vidéoprojecteur suspendu au plafond (2× HD)
  R2(ctx, P.ink, 157, 3, 6, 7); R2(ctx, '#333640', 152, 10, 16, 5); R2(ctx, '#767e92', 152, 10, 16, 1);
  R2(ctx, '#a8dcf0', 157, 14, 6, 1.2); R2(ctx, b.chart === 'hdmi' ? '#ff5a4f' : '#7dff8a', 165, 12, 2, 1);

  // 6. Pluton 2× HD sur son coussin capitonné (danse en Mode Nuit)
  { const dance = isNightMode();
    const bt = G.clk * coolBeatHz();
    const hop = dance && !RM ? Math.round(Math.abs(Math.sin(bt)) * 6) / 2 : 0;
    const sway = dance && !RM ? Math.round(Math.sin(bt * .5) * 2) / 2 : 0;
    const pawUp = dance && !RM && Math.sin(bt) > 0;
    const px = 38 + sway, py = 156 - hop;
    const awake = dance || M.catMeow > 0 || M.catPurr > 0 || M.speaker === 'Pluton';
    const tailWag = RM ? 0 : Math.round(Math.sin(dance ? bt * 1.6 : G.clk * 3.2) * (dance ? 4 : 2)) / 2;
    const breath = !awake && !RM && Math.sin(G.clk * 2.1) > .4 ? -0.5 : 0;
    R2(ctx, '#0e0a12', px + 4, py - 7, 3.5, 2.5); R2(ctx, '#0e0a12', px + 6, py - 9.5 + tailWag, 2.5, 3.5);
    R2(ctx, '#3a2e46', px + 6.5, py - 9 + tailWag, 1, 2);
    R2(ctx, '#0e0a12', px - 8.5, py - 6.5 + breath, 16, 8.8 - breath);
    R2(ctx, '#241d2c', px - 7, py - 5.5 + breath, 13, 6.2 - breath);
    R2(ctx, '#463a56', px - 5, py - 5 + breath, 7, 2.2);
    R2(ctx, '#f4e8c8', px - 7, py - 3, 4, 3);
    R2(ctx, '#f4e8c8', px - 3, py - (dance && !pawUp ? 2 : 0), 3, 2);
    R2(ctx, '#f4e8c8', px - 8, py - (dance && pawUp ? 2 : 0), 3, 2);
    R2(ctx, '#0e0a12', px - 10.5, py - 10.5, 8, 7.5); R2(ctx, '#2a2234', px - 9.5, py - 9.5, 6, 5.5);
    R2(ctx, '#423652', px - 8.5, py - 9.2, 3.5, 2);
    R2(ctx, '#0e0a12', px - 10, py - 12.5, 2.5, 2.5); R2(ctx, '#0e0a12', px - 5, py - 12.5, 2.5, 2.5);
    R2(ctx, '#e2829c', px - 9.2, py - 11.5, 1.2, 1.2); R2(ctx, '#e2829c', px - 4.4, py - 11.5, 1.2, 1.2);
    const blink = !awake && Math.floor(G.clk * .7) % 5 === 0;
    if (awake){
      R2(ctx, '#ffd652', px - 9.2, py - 8.2, 2.2, 2.2); R2(ctx, '#ffd652', px - 5.2, py - 8.2, 2.2, 2.2);
      R2(ctx, '#120c16', px - 8.2, py - 8.2, 1, 2.2); R2(ctx, '#120c16', px - 4.8, py - 8.2, 1, 2.2);
      R2(ctx, '#ffffff', px - 9, py - 8.2, 0.8, 0.8); R2(ctx, '#ffffff', px - 5, py - 8.2, 0.8, 0.8);
      R2(ctx, '#f298ac', px - 7, py - 5.2, 1.8, (M.catMeow > 0 || M.speaker === 'Pluton') ? 1.8 : 1);
      const ph = (G.clk * 1.4) % 1;
      const sym = (dance || M.catMeow > 0) ? (Math.floor(G.clk * 2) % 2 ? '♫' : '♪') : M.speaker === 'Pluton' ? '!' : '♥';
      T(ctx, sym, px - 3, py - 14 - ph * 8, 5, sym === '♥' ? '#e66480' : dance ? '#e8d8ff' : '#ffd24a', 'center', P.ink, '700');
    } else {
      if (!blink){ R2(ctx, '#d2a83c', px - 9, py - 7, 1.4, 0.8); R2(ctx, '#d2a83c', px - 5, py - 7, 1.4, 0.8); }
      const k = (G.clk * .5) % 1; ctx.globalAlpha = 1 - k;
      T(ctx, 'z', px + 4 + k * 4, py - 8 - k * 6, 4, '#fffdf5', 'center', P.ink, '700');
      ctx.globalAlpha = 1;
    }
  }
}
