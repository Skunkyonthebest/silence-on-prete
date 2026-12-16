// Post-traitement HD-2D pro (façon Octopath Traveler / Eastward) pour les Niveaux 1 à 6 :
// vrai calque Bloom lumineux offscreen + étalonnage cinéma subtil sans jamais flouter les pixels nets.
import { RM } from '../../engine/utils.js';
import { COOL, D5, G, M, P6, SQ } from '../../entities/state.js';
import { ctx, cv } from '../canvas.js';

const bloomC = document.createElement('canvas');
const bctx = bloomC.getContext('2d');
let hasFilter = null;

function ensureBloomSize(){
  const bw = Math.max(80, Math.round(cv.width / 4));
  const bh = Math.max(45, Math.round(cv.height / 4));
  if (bloomC.width !== bw || bloomC.height !== bh){
    bloomC.width = bw;
    bloomC.height = bh;
  }
  if (hasFilter === null) hasFilter = typeof bctx.filter === 'string';
}

export function applyHD2DPost(level, night){
  if (level < 1 || level > 6) return;
  const cw = cv.width, ch = cv.height;
  if (!cw || !ch) return;

  // 1. Vrai Bloom lumineux offscreen (basse résolution 1/4 → 60 FPS fluide sur mobile et bureau)
  if (!RM){
    ensureBloomSize();
    bctx.save();
    bctx.globalCompositeOperation = 'source-over';
    bctx.clearRect(0, 0, bloomC.width, bloomC.height);
    // Extraction douce des hautes lumières (bougies, éclairs, lampe torche, projecteur, torches, lustre)
    if (hasFilter){
      bctx.filter = night
        ? 'brightness(1.06) contrast(1.52) blur(3.5px)'
        : (level === 3 || level === 5)
          ? 'brightness(1.08) contrast(1.48) blur(3.2px)'
          : 'brightness(1.04) contrast(1.42) blur(3px)';
    }
    bctx.drawImage(cv, 0, 0, bloomC.width, bloomC.height);
    if (hasFilter) bctx.filter = 'none';
    bctx.restore();

    // Intensité dynamique lors des éclairs, rayons laser, Cthulhu, Venom, alertes ou coups de marteau
    const fxBoost = (SQ.beam || SQ.cthulhuAnim || SQ.venomAnim || SQ.necroFlash > .1) ? .11 : 0;
    const lvlFlash = (level === 4 && M.flash > .08) || (level === 5 && D5.shake > .08) || (level === 6 && (P6.flash > .08 || P6.gavelT > .15));
    const flashBoost = (G.flash > .08 || COOL.bolt || COOL.nightFlash > .1 || lvlFlash) ? .08 : 0;
    const baseAlpha = level === 3 ? .26 : level === 5 ? (night ? .28 : .23) : level === 4 ? (night ? .25 : .17) : night ? .30 : .20;

    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha = Math.min(.44, baseAlpha + fxBoost + flashBoost);
    ctx.drawImage(bloomC, 0, 0, cw, ch);
    ctx.restore();
  }

  // 2. Étalonnage couleur cinéma subtil (jour ambré / Dark Library velours-améthyste / cryptes ardoise-émeraude)
  ctx.save();
  ctx.globalCompositeOperation = 'soft-light';
  if (level === 3 || (level === 5 && !night)){
    ctx.fillStyle = level === 3 ? 'rgba(72,148,128,.08)' : 'rgba(92,138,176,.07)';
  } else if (night){
    ctx.fillStyle = 'rgba(136,78,196,.10)';
  } else {
    ctx.fillStyle = level === 6 ? 'rgba(255,216,132,.07)' : 'rgba(255,212,142,.06)';
  }
  ctx.fillRect(0, 0, cw, ch);
  ctx.restore();
}
