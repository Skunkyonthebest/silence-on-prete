// Lecteur visuel de cinématique (Canvas 640×360 pixel-perfect + bandes cinéma + dialogue)
import { CUTSCENE_H, CUTSCENE_W } from '../../data/cutscenes.js';
import { $, fr } from '../../engine/utils.js';
import { CS_SCALE, csR } from './sprites.js';
import { csScene1, csScene2, csScene3 } from './scenes-1-3.js';
import { csScene4, csScene5, csScene6 } from './scenes-4-6.js';

const CS_SCENE_MAP = {
  1: csScene1,
  2: csScene2,
  3: csScene3,
  4: csScene4,
  5: csScene5,
  6: csScene6
};

export function renderCutsceneCanvas(cs){
  const el = $('csCanvas');
  if (!el) return;
  const g = el.getContext('2d');
  if (!g) return;
  const cw = CUTSCENE_W * CS_SCALE;
  const ch = CUTSCENE_H * CS_SCALE;
  if (el.width !== cw || el.height !== ch){
    el.width = cw;
    el.height = ch;
  }
  g.imageSmoothingEnabled = false;
  g.clearRect(0, 0, cw, ch);

  const fn = CS_SCENE_MAP[cs.level] || csScene1;
  fn(g, cs);

  // Ambiance Dark Library subtile si active
  if (cs.dark){
    g.fillStyle = 'rgba(92,40,148,.16)';
    g.fillRect(0, 0, cw, ch);
  }

  // Bandes noires cinéma (letterbox) haut & bas
  const barH = 14;
  csR(g, '#09080f', 0, 0, CUTSCENE_W, barH);
  csR(g, '#09080f', 0, CUTSCENE_H - barH, CUTSCENE_W, barH);
  csR(g, cs.dark ? '#8d55d6' : '#d8b468', 0, barH, CUTSCENE_W, 1);
  csR(g, cs.dark ? '#8d55d6' : '#d8b468', 0, CUTSCENE_H - barH - 1, CUTSCENE_W, 1);

  // Fondu d'entrée cinématique
  if (cs.fade > 0.01){
    g.fillStyle = `rgba(8,7,14,${Math.min(1, cs.fade).toFixed(3)})`;
    g.fillRect(0, 0, cw, ch);
  }
}

export function syncCutsceneDOM(spec, cs){
  if (!spec) return;
  const cur = spec.beats[cs.beat] || spec.beats[0];
  const fullText = fr((cs.darkOral && cur.darkText) ? cur.darkText : cur.text);
  const title = fr((cs.darkOral && spec.darkTitle) ? spec.darkTitle : spec.title);

  const cote = $('csCote');
  const eyebrow = $('csEyebrow');
  const titleEl = $('csTitle');
  const speaker = $('csSpeaker');
  const textEl = $('csText');
  const dots = $('csDots');
  const nextBtn = $('btnCsNext');

  if (cote) cote.textContent = spec.cote;
  if (eyebrow) eyebrow.textContent = fr(spec.eyebrow);
  if (titleEl) titleEl.textContent = title;
  if (speaker) speaker.textContent = fr(cur.speaker);
  if (textEl) textEl.textContent = fullText.slice(0, Math.floor(cs.shown));
  if (dots){
    dots.innerHTML = spec.beats.map((_, i) =>
      `<i class="${i === cs.beat ? 'on' : i < cs.beat ? 'done' : ''}"></i>`
    ).join('');
  }
  if (nextBtn){
    const isLast = cs.beat + 1 >= spec.beats.length;
    nextBtn.textContent = isLast ? 'Voir le bilan ▸' : 'Suivant ▸';
  }
}
