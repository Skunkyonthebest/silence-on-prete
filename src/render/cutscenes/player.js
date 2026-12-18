// Lecteur cinéma HD (960×540) : illustrations peintes animées (Ken Burns + particules + letterbox)
import { $, fr } from '../../engine/utils.js';
import { getArt } from '../art.js';
import { csScene1, csScene2, csScene3 } from './scenes-1-3.js';
import { csScene4, csScene5, csScene6 } from './scenes-4-6.js';

const CS_HD_W = 960;
const CS_HD_H = 540;
const CS_FALLBACK = { 1: csScene1, 2: csScene2, 3: csScene3, 4: csScene4, 5: csScene5, 6: csScene6 };

// Trajectoires de caméra Ken Burns [zoomStart, zoomEnd, panXStart, panXEnd, panYStart, panYEnd] par niveau & beat
const CS_CAM = {
  1: [[1.02, 1.09, -0.02, 0.04, 0.0, -0.01], [1.08, 1.15, 0.06, 0.14, 0.01, -0.02], [1.12, 1.03, 0.08, 0.0, 0.02, 0.0]],
  2: [[1.02, 1.09, 0.02, -0.03, 0.0, 0.01], [1.09, 1.15, -0.06, -0.02, 0.0, -0.02], [1.12, 1.03, 0.04, 0.0, -0.01, 0.0]],
  3: [[1.02, 1.09, 0.0, 0.04, 0.0, -0.01], [1.08, 1.16, -0.04, 0.02, 0.02, -0.02], [1.12, 1.03, 0.06, 0.0, 0.0, 0.0]],
  4: [[1.02, 1.08, -0.04, 0.03, 0.0, 0.0], [1.08, 1.15, 0.08, 0.14, 0.02, -0.01], [1.13, 1.03, 0.08, 0.0, 0.0, 0.0]],
  5: [[1.02, 1.09, 0.0, 0.0, 0.02, -0.02], [1.08, 1.15, -0.03, 0.03, -0.01, -0.03], [1.12, 1.03, 0.0, 0.0, -0.01, 0.0]],
  6: [[1.02, 1.10, 0.0, 0.0, 0.02, -0.02], [1.09, 1.15, -0.03, 0.03, 0.0, -0.02], [1.13, 1.02, 0.0, 0.0, -0.02, 0.0]]
};

function drawHdGlowStar(g, x, y, r, col, alpha){
  g.save();
  g.globalAlpha = alpha;
  g.fillStyle = col;
  g.beginPath();
  g.moveTo(x, y - r);
  g.lineTo(x + r * 0.28, y - r * 0.28);
  g.lineTo(x + r, y);
  g.lineTo(x + r * 0.28, y + r * 0.28);
  g.lineTo(x, y + r);
  g.lineTo(x - r * 0.28, y + r * 0.28);
  g.lineTo(x - r, y);
  g.lineTo(x - r * 0.28, y - r * 0.28);
  g.closePath();
  g.fill();
  g.restore();
}

function drawHdParticles(g, cs){
  const t = cs.t, lv = cs.level, dark = cs.dark || cs.darkOral;
  g.save();
  if (lv === 6){
    // Pluie de confettis festifs (ou runes améthyste en mode Dark Oral)
    const cols = dark
      ? ['#d494ff', '#ffd36a', '#7ce8ff', '#ff74b0', '#9effa8']
      : ['#ffd36a', '#ff7b8a', '#74d6ff', '#8be890', '#fff4cc'];
    for (let i = 0; i < 42; i++){
      const sx = ((i * 67 + Math.sin(t * 1.9 + i) * 34 + t * (16 + (i % 5) * 6)) % (CS_HD_W + 40)) - 20;
      const sy = ((i * 41 + t * (58 + (i % 4) * 20)) % (CS_HD_H - 64)) + 32;
      g.save();
      g.translate(sx, sy);
      g.rotate(t * (2.5 + (i % 3)) + i);
      g.fillStyle = cols[i % cols.length];
      g.globalAlpha = 0.88;
      g.fillRect(-5, -2.5, 10, 5);
      g.restore();
    }
  } else {
    // Particules lumineuses flottantes (poussières d'or, étincelles magiques, lucioles)
    const colA = lv === 3 ? '#7effb8' : lv === 5 ? '#ffe88a' : dark ? '#d296ff' : '#ffe285';
    const colB = lv === 4 ? '#ff84b2' : lv === 2 ? '#8cf0d4' : '#fff6cc';
    for (let i = 0; i < 20; i++){
      const px = ((i * 93 + Math.sin(t * 1.2 + i * 1.7) * 38 + 40) % (CS_HD_W - 80)) + 40;
      const py = CS_HD_H - 54 - ((t * (22 + (i % 4) * 8) + i * 47) % (CS_HD_H - 110));
      const pulse = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(t * 3.5 + i));
      const r = 4 + (i % 3) * 2.5;
      drawHdGlowStar(g, px, py, r, i % 2 === 0 ? colA : colB, pulse);
    }
  }
  // Alerte mycologique rouge subtile au 3e temps du Niveau 4 (annonce du Niveau 5)
  if (lv === 4 && cs.beat >= 2){
    const pulse = 0.5 + 0.5 * Math.sin(t * 9);
    g.fillStyle = `rgba(230,38,64,${(0.06 + pulse * 0.14).toFixed(3)})`;
    g.fillRect(0, 32, CS_HD_W, CS_HD_H - 64);
  }
  g.restore();
}

export function renderCutsceneCanvas(cs){
  const el = $('csCanvas');
  if (!el) return;
  const g = el.getContext('2d');
  if (!g) return;
  if (el.width !== CS_HD_W || el.height !== CS_HD_H){
    el.width = CS_HD_W;
    el.height = CS_HD_H;
  }
  g.clearRect(0, 0, CS_HD_W, CS_HD_H);

  const img = getArt('cs' + cs.level);
  if (img){
    const camSet = CS_CAM[cs.level] || CS_CAM[1];
    const [z0, z1, x0, x1, y0, y1] = camSet[Math.min(cs.beat, camSet.length - 1)];
    const p = Math.min(1, cs.beatT / 4.8);
    // Lissage sinusoïdal doux (ease in-out)
    const e = p * p * (3 - 2 * p);
    const zoom = z0 + (z1 - z0) * e;
    const panX = x0 + (x1 - x0) * e;
    const panY = y0 + (y1 - y0) * e;
    const dw = CS_HD_W * zoom;
    const dh = CS_HD_H * zoom;
    const dx = (CS_HD_W - dw) * 0.5 - panX * CS_HD_W * 0.5;
    const dy = (CS_HD_H - dh) * 0.5 - panY * CS_HD_H * 0.5;

    g.save();
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = 'high';
    g.drawImage(img, dx, dy, dw, dh);
    g.restore();

    // Vignette cinéma douce pour faire ressortir les couleurs
    const vig = g.createRadialGradient(CS_HD_W * 0.5, CS_HD_H * 0.48, CS_HD_H * 0.32, CS_HD_W * 0.5, CS_HD_H * 0.5, CS_HD_W * 0.65);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(8,6,14,0.44)');
    g.fillStyle = vig;
    g.fillRect(0, 0, CS_HD_W, CS_HD_H);
  } else {
    // Repli pixel art instantané si l'image HD est encore en chargement
    g.save();
    g.scale(1.5, 1.5);
    g.imageSmoothingEnabled = false;
    (CS_FALLBACK[cs.level] || csScene1)(g, cs);
    g.restore();
  }

  // Ambiance Dark Library si active
  if (cs.dark || cs.darkOral){
    g.fillStyle = 'rgba(104,42,168,.19)';
    g.fillRect(0, 0, CS_HD_W, CS_HD_H);
  }

  drawHdParticles(g, cs);

  // Bandes noires cinéma (letterbox) + liseré doré / améthyste
  const barH = 30;
  g.fillStyle = '#09080f';
  g.fillRect(0, 0, CS_HD_W, barH);
  g.fillRect(0, CS_HD_H - barH, CS_HD_W, barH);
  g.fillStyle = (cs.dark || cs.darkOral) ? '#9a62e6' : '#d8b468';
  g.fillRect(0, barH, CS_HD_W, 2);
  g.fillRect(0, CS_HD_H - barH - 2, CS_HD_W, 2);

  // Flash doux au changement de plan + fondu d'entrée
  if (cs.beat > 0 && cs.beatT < 0.35){
    g.fillStyle = `rgba(255,244,212,${((1 - cs.beatT / 0.35) * 0.22).toFixed(3)})`;
    g.fillRect(0, barH, CS_HD_W, CS_HD_H - barH * 2);
  }
  if (cs.fade > 0.01){
    g.fillStyle = `rgba(8,7,14,${Math.min(1, cs.fade).toFixed(3)})`;
    g.fillRect(0, 0, CS_HD_W, CS_HD_H);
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
