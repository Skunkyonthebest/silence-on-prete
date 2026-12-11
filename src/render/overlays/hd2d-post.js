// Post-traitement HD-2D pro (façon Octopath Traveler / Eastward) pour les Niveaux 1, 2 et 3 :
// vrai calque Bloom lumineux offscreen + étalonnage cinéma subtil sans jamais flouter les pixels nets.
import { RM } from '../../engine/utils.js';
import { COOL, G, K, SQ } from '../../entities/state.js';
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
  if (level !== 1 && level !== 2 && level !== 3) return;
  const cw = cv.width, ch = cv.height;
  if (!cw || !ch) return;

  // 1. Vrai Bloom lumineux offscreen (basse résolution 1/4 → 60 FPS fluide sur mobile et bureau)
  if (!RM){
    ensureBloomSize();
    bctx.save();
    bctx.globalCompositeOperation = 'source-over';
    bctx.clearRect(0, 0, bloomC.width, bloomC.height);
    // Extraction douce des hautes lumières (bougies, éclairs, lampe torche, lasers, ampoules, livre doré)
    if (hasFilter){
      bctx.filter = night
        ? 'brightness(1.06) contrast(1.52) blur(3.5px)'
        : level === 3
          ? 'brightness(1.08) contrast(1.48) blur(3.2px)'
          : 'brightness(1.04) contrast(1.42) blur(3px)';
    }
    bctx.drawImage(cv, 0, 0, bloomC.width, bloomC.height);
    if (hasFilter) bctx.filter = 'none';
    bctx.restore();

    // Intensité dynamique lors des éclairs, rayons laser, Cthulhu ou rugissement Venom
    const fxBoost = (SQ.beam || SQ.cthulhuAnim || SQ.venomAnim || SQ.necroFlash > .1) ? .11 : 0;
    const flashBoost = (G.flash > .08 || COOL.bolt || COOL.nightFlash > .1) ? .08 : 0;
    const baseAlpha = level === 3 ? .26 : night ? .30 : .20;

    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha = Math.min(.44, baseAlpha + fxBoost + flashBoost);
    ctx.drawImage(bloomC, 0, 0, cw, ch);
    ctx.restore();
  }

  // 2. Étalonnage couleur cinéma subtil (jour ambré / Dark Library velours-améthyste / 8e sous-sol ardoise-émeraude)
  ctx.save();
  if (level === 3){
    ctx.globalCompositeOperation = 'soft-light';
    ctx.fillStyle = 'rgba(72,148,128,.08)';
    ctx.fillRect(0, 0, cw, ch);
  } else if (night){
    ctx.globalCompositeOperation = 'soft-light';
    ctx.fillStyle = 'rgba(136,78,196,.10)';
    ctx.fillRect(0, 0, cw, ch);
  } else {
    ctx.globalCompositeOperation = 'soft-light';
    ctx.fillStyle = 'rgba(255,212,142,.06)';
    ctx.fillRect(0, 0, cw, ch);
  }
  ctx.restore();
}
