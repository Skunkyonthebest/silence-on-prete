import { BORIS, H4, W } from '../../data/level1-config.js';
import { M4_COLORS, M4_ZONES, M_DEBATE } from '../../data/level4-config.js';
import { P } from '../../data/palette.js';
import { drawAuraPixels, getAuraInfo } from '../../engine/aura.js';
import { isNightMode } from '../../engine/jukebox.js';
import { S } from '../../engine/runtime.js';
import { RM, rnd } from '../../engine/utils.js';
import { G, M } from '../../entities/state.js';
import { getArt } from '../art.js';
import { R2, T, bg4C, ctx } from '../canvas.js';
import { drawHeroine, drawPerson } from '../level1/characters.js';
import { drawFloats } from '../level1/scene.js';
import { drawAtmosphere4 } from './bg-meeting.js';
import { mRenderColleagues } from './render-colleagues.js';
import { mRenderScreen } from './render-screen.js';
import { applyHD2DPost } from '../overlays/hd2d-post.js';
import { sqRenderOverlay } from '../overlays/quests-fx.js';

export function mRender() {
  ctx.save();
  if (M.shake > 0) ctx.translate(Math.round((rnd() * 2 - 1) * 2) * S, 0);
  const night = isNightMode();
  const art = getArt(night ? 'l4Night' : 'l4Day');
  if (art){
    ctx.drawImage(art, 0, 0, W * S, H4 * S);
    T(ctx, 'KAFKA·CHÂTEAU', 71, 72.4, 3.0, night ? '#ffe6a8' : '#321c0e', 'center', null, '700');
  } else {
    ctx.drawImage(bg4C, 0, 0);
  }
  mRenderScreen();
  mRenderColleagues();
  const b = M.curBeat || M_DEBATE[0];

  // Grande table de réunion 2× HD en acajou ciré (y = 129..163)
  R2(ctx, 'rgba(0,0,0,.38)', 54, 163, 212, 6);
  R2(ctx, '#180c08', 56.5, 128.5, 207, 35.5);
  R2(ctx, '#d49a68', 58, 129.5, 204, 1.5);
  R2(ctx, P.woodL, 58, 131, 204, 2);
  R2(ctx, P.wood, 58, 133, 204, 23);
  { const tg = ctx.createLinearGradient(58 * S, 133 * S, 262 * S, 155 * S);
    tg.addColorStop(0, 'rgba(255,232,190,.06)');
    tg.addColorStop(.5, b.chart === 'hdmi' ? 'rgba(116,182,255,.15)' : 'rgba(255,244,205,.16)');
    tg.addColorStop(1, 'rgba(40,20,10,.08)');
    ctx.fillStyle = tg; ctx.fillRect(58 * S, 133 * S, 204 * S, 23 * S);
  }
  for (let gx = 64; gx < 254; gx += 22) R2(ctx, 'rgba(68,36,18,.28)', gx, 138 + ((gx * 3) % 10), 16, 0.5);
  R2(ctx, P.woodD, 58, 156, 204, 7); R2(ctx, '#3a1e10', 58, 161.5, 204, 1.5);
  R2(ctx, 'rgba(240,196,92,.55)', 60, 158, 200, 0.8);
  R2(ctx, '#f4d068', 60, 157.5, 2, 2); R2(ctx, '#f4d068', 258, 157.5, 2, 2);
  for (const lx of [69, 243]){
    R2(ctx, '#180c08', lx, 163, 8, 21); R2(ctx, P.woodD, lx + 1, 163, 6, 20);
    R2(ctx, P.woodL, lx + 1.5, 163, 2, 18); R2(ctx, '#e2b64c', lx + 1, 180.5, 6, 2.5); R2(ctx, '#fff2b0', lx + 1.5, 181, 2, 1);
  }

  // Accessoires de table 2× HD
  // PC portable
  R2(ctx, 'rgba(0,0,0,.26)', 75, 136, 18, 2); R2(ctx, 'rgba(126,196,222,.16)', 76, 137, 16, 4);
  R2(ctx, P.ink, 74.5, 124.5, 19, 11.5); R2(ctx, '#384454', 75.5, 125.5, 17, 9.5);
  R2(ctx, '#7ec4de', 77.5, 126.5, 13, 6.5); R2(ctx, '#e8faff', 78.5, 127.5, 5.5, 2); R2(ctx, '#4f9a5a', 84.5, 129.5, 4.5, 2.5);
  R2(ctx, '#5c6b7a', 73.5, 135, 21, 2); R2(ctx, '#94a6b8', 74.5, 135, 19, 0.6);
  // Carafe d'eau & 2 verres
  R2(ctx, 'rgba(0,0,0,.20)', 117, 142, 16, 1);
  R2(ctx, '#7aaac4', 117.5, 132.5, 6, 9.5); R2(ctx, '#bfe4f5', 118, 133, 5, 8.5);
  R2(ctx, '#ffffff', 118.5, 134, 1, 6.5); R2(ctx, '#5898ba', 118.5, 137.5, 4, 3.5);
  R2(ctx, '#cdeaf7', 125, 137, 3, 5); R2(ctx, '#72b2d2', 125.5, 139, 2, 2.5);
  R2(ctx, '#cdeaf7', 130, 138, 3, 4); R2(ctx, '#72b2d2', 130.5, 140, 2, 1.5);
  // Dossier « Annexe 42 bis » & stylo-plume
  R2(ctx, 'rgba(0,0,0,.22)', 149, 145, 22, 1);
  R2(ctx, P.ink, 147, 137, 24, 8); R2(ctx, '#f8eed4', 147.8, 137.8, 22.4, 6.4);
  R2(ctx, '#b83222', 149.5, 139, 8.5, 1); R2(ctx, '#6b5a48', 149.5, 141, 15, 0.8); R2(ctx, '#6b5a48', 149.5, 142.8, 11, 0.8);
  R2(ctx, '#f4cc5e', 171, 137, 1.2, 7); R2(ctx, '#fff8c4', 171, 137, 0.6, 3);
  // Bloc-notes jaune & dossier bleu
  R2(ctx, 'rgba(0,0,0,.18)', 177, 145, 10, 1);
  R2(ctx, P.ink, 176, 138, 11, 7); R2(ctx, '#ecc048', 176.8, 138.8, 9.4, 5.4); R2(ctx, '#fffaf0', 178, 139.8, 7, 3.4);
  R2(ctx, 'rgba(0,0,0,.18)', 212, 144, 15, 1);
  R2(ctx, P.ink, 211, 137, 16, 7); R2(ctx, '#fffaf0', 211.8, 137.8, 14.4, 5.4); R2(ctx, '#3d6fb6', 213, 139, 6, 1); R2(ctx, '#8a7a6a', 213, 141, 10, 0.8);
  // Tasse de café fumante
  R2(ctx, 'rgba(0,0,0,.22)', 248, 144, 7, 1);
  R2(ctx, P.ink, 247, 137, 8, 7); R2(ctx, '#fffaf0', 247.8, 137.8, 6.4, 5.4);
  R2(ctx, '#5a3620', 248.8, 138, 4.4, 1.2); R2(ctx, '#fffaf0', 254, 139, 2, 3);
  if (!RM){
    const st = Math.floor(G.clk * 4) % 2;
    R2(ctx, 'rgba(255,250,240,.62)', 250 + st * .5, 134, 0.8, 2);
    R2(ctx, 'rgba(255,250,240,.38)', 252 - st * .5, 132, 0.8, 2);
  }

  // Boris (2× HD via drawPerson)
  { const bx = M.borisAtProj ? 112 : 68, by = M.borisAtProj ? 116 : 172;
    const anim = M.borisAtProj || M.speaker === 'Boris' ? 1 + (Math.floor(G.clk * 7) % 2) : 0;
    drawPerson(BORIS, bx, by, { facing: 1, frame: anim, mood: M.borisAtProj ? 'angry' : 'ok', hold: M.borisAtProj ? null : 'books', books: ['#3a4654'] });
    if (M.borisAtProj) T(ctx, '!', bx, by - 27, 7, '#ff9a55', 'center', P.ink, '700');
  }

  // Héroïne au premier plan droit + fauteuil club 2× HD + carnet de coloriage vivant
  { const hx = 250, hy = 184;
    R2(ctx, 'rgba(0,0,0,.30)', hx - 10, hy - 1, 20, 3);
    R2(ctx, P.ink, hx - 9.5, hy - 15.5, 19, 16);
    R2(ctx, '#1b342a', hx - 8.5, hy - 14.5, 17, 14);
    R2(ctx, '#2f5647', hx - 7.5, hy - 13.5, 15, 12);
    R2(ctx, '#477c66', hx - 6.5, hy - 13.5, 13, 2);
    R2(ctx, '#f4cc62', hx - 7.5, hy - 12, 1, 1); R2(ctx, '#f4cc62', hx + 6.5, hy - 12, 1, 1);
    drawAuraPixels(hx, hy - 14, getAuraInfo().level, false);
    const mood = M.heroAct === 'oops' ? 'angry' : (M.heroAct === 'happy' || M.combo >= 1.8) ? 'happy' : 'ok';
    drawHeroine(hx, hy, { facing: -1, frame: 0, mood, wave: M.heroAct === 'happy' && Math.floor(G.clk * 4) % 2 === 0 });
    const hiding = M.watchPhase === 'look' && !M.watchCaught;
    R2(ctx, 'rgba(0,0,0,.22)', 232, 152, 15, 1);
    R2(ctx, P.ink, 231, 142, 15, 10);
    R2(ctx, hiding ? '#4e5c48' : '#3d6fb6', 231.8, 142.8, 13.4, 8.4);
    if (hiding){
      R2(ctx, '#e6d8b4', 234, 145, 9, 1); R2(ctx, '#e6d8b4', 234, 147, 7, 1);
      R2(ctx, '#f0c85e', 243, 143.5, 1.2, 7);
    } else {
      R2(ctx, '#fffaf0', 232.8, 143.8, 11.4, 6.4);
      const curCol = (M4_COLORS[M.selColor - 1] || M4_COLORS[0]).hex;
      const prog = M4_ZONES.length ? M.colored / M4_ZONES.length : 0;
      R2(ctx, prog > .15 ? '#de7933' : '#d8ccb0', 236, 145, 4, 3);
      R2(ctx, prog > .45 ? '#2e2936' : '#d8ccb0', 235, 147, 6, 2);
      R2(ctx, prog > .75 ? '#ec829c' : '#d8ccb0', 240, 147, 2, 2);
      const wig = M.heroAct === 'happy' && !RM ? (Math.floor(G.clk * 12) % 2) * .6 : 0;
      R2(ctx, P.ink, 227.5, 145.8 + wig, 5.5, 2.2); R2(ctx, curCol, 228.5, 146.2 + wig, 3.5, 1.4);
    }
    R2(ctx, '#de7933', 226, 150, 4, 1); R2(ctx, '#ec829c', 227, 152, 4, 1);
    if (M.heroAct === 'happy') T(ctx, '★', hx - 12, hy - 26, 5.5, '#ffd36a', 'center', P.ink, '700');
  }

  if (M.flash > 0) R2(ctx, `rgba(220,48,64,${(M.flash * .48).toFixed(2)})`, 0, 0, 320, 188);
  drawAtmosphere4();
  sqRenderOverlay();
  drawFloats();
  ctx.restore();
  applyHD2DPost(4, night);
}
