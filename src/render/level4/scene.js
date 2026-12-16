import { BORIS } from '../../data/level1-config.js';
import { M4_COLORS, M4_ZONES, M_DEBATE } from '../../data/level4-config.js';
import { P } from '../../data/palette.js';
import { drawAuraPixels, getAuraInfo } from '../../engine/aura.js';
import { isNightMode } from '../../engine/jukebox.js';
import { S } from '../../engine/runtime.js';
import { RM, rnd } from '../../engine/utils.js';
import { G, M } from '../../entities/state.js';
import { R, T, bg4C, ctx } from '../canvas.js';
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
  ctx.drawImage(bg4C, 0, 0);
  mRenderScreen();
  mRenderColleagues();
  const b = M.curBeat || M_DEBATE[0];
  // 8. Grande table de réunion en acajou ciré (y = 129..163) avec reflet verni et sabots laiton
  R(ctx, 'rgba(0,0,0,.36)', 54, 163, 212, 6);
  R(ctx, P.ink, 57, 129, 206, 35);
  R(ctx, '#c48c5d', 58, 130, 204, 1);
  R(ctx, P.woodL, 58, 131, 204, 2);
  R(ctx, P.wood, 58, 133, 204, 23);
  // Vernis brillant + reflet doux du vidéoprojecteur sur le plateau
  { const tg = ctx.createLinearGradient(58 * S, 133 * S, 262 * S, 155 * S);
    tg.addColorStop(0, 'rgba(255,232,190,.06)');
    tg.addColorStop(.5, b.chart === 'hdmi' ? 'rgba(116,182,255,.15)' : 'rgba(255,244,205,.16)');
    tg.addColorStop(1, 'rgba(40,20,10,.08)');
    ctx.fillStyle = tg; ctx.fillRect(58 * S, 133 * S, 204 * S, 23 * S);
  }
  for (let gx = 66; gx < 254; gx += 26) R(ctx, 'rgba(72,40,22,.30)', gx, 139 + ((gx * 3) % 9), 16, 1);
  // Bandeau mouluré avec liseré laiton + pieds tournés à sabots dorés
  R(ctx, P.woodD, 58, 156, 204, 7);
  R(ctx, 'rgba(232,188,84,.48)', 60, 158, 200, 1);
  R(ctx, '#f0c85e', 60, 158, 2, 2); R(ctx, '#f0c85e', 258, 158, 2, 2);
  R(ctx, P.ink, 69, 163, 8, 21); R(ctx, P.woodD, 70, 163, 6, 20); R(ctx, P.woodL, 71, 163, 2, 18); R(ctx, '#d8aa44', 70, 181, 6, 2);
  R(ctx, P.ink, 243, 163, 8, 21); R(ctx, P.woodD, 244, 163, 6, 20); R(ctx, P.woodL, 245, 163, 2, 18); R(ctx, '#d8aa44', 244, 181, 6, 2);

  // Accessoires de table détaillés avec ombres portées
  // PC portable allumé (gauche)
  R(ctx, 'rgba(0,0,0,.24)', 75, 136, 18, 2);
  R(ctx, 'rgba(126,196,222,.14)', 76, 137, 16, 4);
  R(ctx, P.ink, 75, 125, 18, 11); R(ctx, '#3a4654', 76, 126, 16, 9);
  R(ctx, '#7ec4de', 78, 127, 12, 6); R(ctx, '#def6ff', 79, 128, 5, 2); R(ctx, '#4f9a5a', 85, 130, 4, 2);
  R(ctx, '#5c6b7a', 74, 135, 20, 2);
  // Carafe d'eau en verre & deux verres remplis
  R(ctx, 'rgba(0,0,0,.20)', 117, 142, 16, 1);
  R(ctx, '#9ecbe0', 118, 133, 5, 9); R(ctx, '#e6f8ff', 119, 134, 1, 7); R(ctx, '#68a6c4', 119, 138, 3, 3);
  R(ctx, '#cdeaf7', 125, 137, 3, 5); R(ctx, '#7bb8d4', 126, 139, 1, 2);
  R(ctx, '#cdeaf7', 130, 138, 3, 4); R(ctx, '#7bb8d4', 131, 140, 1, 1);
  // Dossier « Annexe 42 bis » avec ruban rouge & stylo-plume
  R(ctx, 'rgba(0,0,0,.22)', 149, 145, 22, 1);
  R(ctx, P.ink, 147, 137, 24, 8); R(ctx, '#f6ebd0', 148, 138, 22, 6);
  R(ctx, '#b23422', 150, 139, 8, 1); R(ctx, '#6b5a48', 150, 141, 15, 1); R(ctx, '#6b5a48', 150, 143, 11, 1);
  R(ctx, '#f0c85e', 171, 137, 1, 7);
  // Bloc-notes jaune & dossier bleu
  R(ctx, 'rgba(0,0,0,.18)', 177, 145, 10, 1);
  R(ctx, P.ink, 176, 138, 11, 7); R(ctx, '#ecc048', 177, 139, 9, 5); R(ctx, '#fffaf0', 178, 140, 7, 3);
  R(ctx, 'rgba(0,0,0,.18)', 212, 144, 15, 1);
  R(ctx, P.ink, 211, 137, 16, 7); R(ctx, '#fffaf0', 212, 138, 14, 5); R(ctx, '#3d6fb6', 213, 139, 6, 1); R(ctx, '#8a7a6a', 213, 141, 10, 1);
  // Tasse de café fumante
  R(ctx, 'rgba(0,0,0,.22)', 248, 144, 7, 1);
  R(ctx, P.ink, 247, 137, 8, 7); R(ctx, '#fffaf0', 248, 138, 6, 5); R(ctx, '#5a3620', 249, 138, 4, 1); R(ctx, '#fffaf0', 254, 139, 2, 3);
  if (!RM){
    const st = Math.floor(G.clk * 4) % 2;
    R(ctx, 'rgba(255,250,240,.62)', 250 + st, 134, 1, 2);
    R(ctx, 'rgba(255,250,240,.38)', 252 - st, 132, 1, 2);
  }

  // 9. Boris (bouge s'il parle ou si diapo HDMI)
  { const bx = M.borisAtProj ? 112 : 68, by = M.borisAtProj ? 116 : 172;
    const anim = M.borisAtProj || M.speaker === 'Boris' ? 1 + (Math.floor(G.clk * 7) % 2) : 0;
    drawPerson(BORIS, bx, by, { facing: 1, frame: anim, mood: M.borisAtProj ? 'angry' : 'ok', hold: M.borisAtProj ? null : 'books', books: ['#3a4654'] });
    if (M.borisAtProj) T(ctx, '!', bx, by - 27, 7, '#ff9a55', 'center', P.ink, '700');
  }

  // 10. Notre héroïne bibliothécaire assise au premier plan à droite, avec son carnet de coloriage vivant !
  { const hx = 250, hy = 184;
    R(ctx, 'rgba(0,0,0,.28)', hx - 10, hy - 1, 20, 3);
    R(ctx, P.ink, hx - 9, hy - 15, 18, 15);
    R(ctx, '#1b342a', hx - 8, hy - 14, 16, 13);
    R(ctx, '#2f5647', hx - 7, hy - 13, 14, 11);
    R(ctx, '#427560', hx - 6, hy - 13, 12, 2);
    R(ctx, '#f0c85e', hx - 7, hy - 12, 1, 1); R(ctx, '#f0c85e', hx + 6, hy - 12, 1, 1);
    drawAuraPixels(hx, hy - 14, getAuraInfo().level, false);
    const mood = M.heroAct === 'oops' ? 'angry' : (M.heroAct === 'happy' || M.combo >= 1.8) ? 'happy' : 'ok';
    drawHeroine(hx, hy, { facing: -1, frame: 0, mood, wave: M.heroAct === 'happy' && Math.floor(G.clk * 4) % 2 === 0 });
    // Carnet de coloriage secret sur la table (refermé discrètement quand on nous observe !)
    const hiding = M.watchPhase === 'look' && !M.watchCaught;
    R(ctx, 'rgba(0,0,0,.20)', 232, 152, 15, 1);
    R(ctx, P.ink, 231, 142, 15, 10);
    R(ctx, hiding ? '#4e5c48' : '#3d6fb6', 232, 143, 13, 8);
    if (hiding){
      R(ctx, '#e6d8b4', 234, 145, 9, 1); R(ctx, '#e6d8b4', 234, 147, 7, 1);
      R(ctx, '#f0c85e', 243, 144, 1, 6);
    } else {
      R(ctx, '#fffaf0', 233, 144, 11, 6);
      const curCol = (M4_COLORS[M.selColor - 1] || M4_COLORS[0]).hex;
      const prog = M4_ZONES.length ? M.colored / M4_ZONES.length : 0;
      R(ctx, prog > .15 ? '#de7933' : '#d8ccb0', 236, 145, 4, 3);
      R(ctx, prog > .45 ? '#2e2936' : '#d8ccb0', 235, 147, 6, 2);
      R(ctx, prog > .75 ? '#ec829c' : '#d8ccb0', 240, 147, 2, 2);
      const wig = M.heroAct === 'happy' && !RM ? Math.floor(G.clk * 12) % 2 : 0;
      R(ctx, P.ink, 228, 146 + wig, 5, 2); R(ctx, curCol, 229, 146 + wig, 3, 2);
    }
    // petits crayons posés près du carnet
    R(ctx, '#de7933', 226, 150, 4, 1); R(ctx, '#ec829c', 227, 152, 4, 1);
    if (M.heroAct === 'happy'){
      T(ctx, '★', hx - 12, hy - 26, 5.5, '#ffd36a', 'center', P.ink, '700');
    }
  }

  if (M.flash > 0){
    R(ctx, `rgba(220,48,64,${(M.flash * .48).toFixed(2)})`, 0, 0, 320, 188);
  }
  drawAtmosphere4();
  sqRenderOverlay();
  drawFloats();
  ctx.restore();
  applyHD2DPost(4, isNightMode());
}
