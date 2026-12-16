import { H, H1, H4, H5, W } from '../data/level1-config.js';
import { LEVEL, S, setS } from './runtime.js';
import { $, clamp } from './utils.js';
import { bg2C, bg3C, bg4C, bg5C, bg6C, bgC, ctx, cv, dkC, drawLayers } from '../render/canvas.js';

export function fitStage(){
  const page = $('page'), stage = $('stage');
  const landscapePhone = window.innerHeight < 520 && window.innerWidth >= 560;
  if (window.innerWidth < 560 || window.innerHeight < 300 || (!landscapePhone && window.innerWidth < 700)){
    page.classList.remove('side'); stage.style.maxWidth = ''; return;
  }
  const trial = side => { page.classList.toggle('side', side); stage.style.maxWidth = ''; fitOnce(landscapePhone); return stage.getBoundingClientRect().width; };
  if (landscapePhone){ trial(true); return; }
  // on essaie les deux dispositions (commandes dessous / commandes à droite) et on garde la plus grande scène
  const under = trial(false);
  const minSideW = LEVEL === 1 ? 860 : 1000;
  const aside = (LEVEL !== 5 && window.innerWidth >= minSideW) ? trial(true) : 0;
  if (under >= aside) trial(false);
}
export function fitOnce(landscapePhone){
  const stage = $('stage');
  // on ne compte que les éléments placés sous la scène (même colonne), pas ceux d'une colonne voisine
  const sr = stage.getBoundingClientRect(), top = $('page').getBoundingClientRect().top;
  let bottom = sr.bottom;
  for (const el of $('game').children){
    if (el.classList.contains('overlay') || !el.offsetParent) continue;
    const r = el.getBoundingClientRect();
    if (r.right > sr.left && r.left < sr.right) bottom = Math.max(bottom, r.bottom);
  }
  const pad = landscapePhone ? 4 : (LEVEL === 1 || LEVEL === 3 || LEVEL === 5) ? 4 : 10;
  const other = (bottom - top) - sr.height + pad;
  const aspect = LEVEL === 5 ? (W / H5) : LEVEL === 4 ? (W / H4) : LEVEL === 1 ? (W / H1) : 2;
  const minW = landscapePhone ? 240 : LEVEL === 1 ? 680 : LEVEL === 4 ? 480 : 420;
  stage.style.maxWidth = Math.max(minW, Math.floor((window.innerHeight - other) * aspect)) + 'px';
}
export const refit = () => requestAnimationFrame(() => { fitStage(); resize(); });
export function resize(force){
  const w = cv.getBoundingClientRect().width || 960;
  const ns = clamp(Math.round(w * (window.devicePixelRatio || 1) / W / 2) * 2, 4, 8);
  const curH = LEVEL === 5 ? H5 : LEVEL === 4 ? H4 : LEVEL === 1 ? H1 : H;
  cv.style.aspectRatio = `${W} / ${curH}`;
  if (!force && ns === S && cv.width === W * ns && cv.height === curH * ns) return;
  const scaleChanged = force || ns !== S || bgC.width !== W * ns;
  setS(ns);
  cv.width = W * S; cv.height = curH * S;
  if (scaleChanged){
    for (const c of [dkC, bg2C, bg3C, bg6C]){ c.width = W * S; c.height = H * S; }
    bgC.width = W * S; bgC.height = H1 * S;
    bg4C.width = W * S; bg4C.height = H4 * S;
    bg5C.width = W * S; bg5C.height = H5 * S;
    drawLayers();
  }
  ctx.imageSmoothingEnabled = false;
}
