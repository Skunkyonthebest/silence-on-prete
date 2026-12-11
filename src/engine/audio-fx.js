// Bus audio cinéma : compresseur, réverbération douce par convolution, mixeur Musique/Effets et fondus fluides
import { store } from './utils.js';

let sfxVol = clampVol(store.get('sop.volSfx'), .85);
let musicVol = clampVol(store.get('sop.volMusic'), .85);

let graphAC = null;
let dryBus = null;
let wetSend = null;
let revNode = null;
let masterComp = null;

function clampVol(v, fb){
  if (v === null || v === undefined || v === '') return fb;
  const n = Number(v);
  return Number.isFinite(n) ? Math.max(0, Math.min(1, n)) : fb;
}

function buildImpulse(ac, dur = 1.35, decay = 2.8){
  const rate = ac.sampleRate || 44100;
  const len = Math.floor(rate * dur);
  const buf = ac.createBuffer(2, len, rate);
  for (let ch = 0; ch < 2; ch++){
    const d = buf.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < len; i++){
      const env = Math.pow(1 - i / len, decay);
      const wn = Math.random() * 2 - 1;
      lp = lp * .62 + wn * .38; // réverbération chaude et feutrée de salle de bibliothèque
      d[i] = lp * env * .55;
    }
  }
  return buf;
}

export function ensureAudioGraph(ac){
  if (!ac) return null;
  if (graphAC === ac && dryBus) return dryBus;
  try {
    graphAC = ac;
    masterComp = ac.createDynamicsCompressor();
    masterComp.threshold.setValueAtTime(-16, ac.currentTime);
    masterComp.knee.setValueAtTime(18, ac.currentTime);
    masterComp.ratio.setValueAtTime(4, ac.currentTime);
    masterComp.attack.setValueAtTime(.005, ac.currentTime);
    masterComp.release.setValueAtTime(.16, ac.currentTime);
    masterComp.connect(ac.destination);

    dryBus = ac.createGain();
    dryBus.gain.setValueAtTime(sfxVol, ac.currentTime);
    dryBus.connect(masterComp);

    wetSend = ac.createGain();
    wetSend.gain.setValueAtTime(.22, ac.currentTime);
    revNode = ac.createConvolver();
    revNode.buffer = buildImpulse(ac);
    dryBus.connect(wetSend);
    wetSend.connect(revNode);
    revNode.connect(masterComp);
    return dryBus;
  } catch {
    dryBus = null;
    return ac.destination;
  }
}

export function getSfxDest(ac){
  return ensureAudioGraph(ac) || (ac ? ac.destination : null);
}

export function setRoomReverb(amount){
  if (!graphAC || !wetSend) return;
  try {
    wetSend.gain.setTargetAtTime(Math.max(0, Math.min(.55, amount)), graphAC.currentTime, .18);
  } catch {}
}

export const getSfxVol = () => sfxVol;
export const getMusicVol = () => musicVol;

export function setSfxVol(v){
  sfxVol = clampVol(v, .85);
  store.set('sop.volSfx', Math.round(sfxVol * 100) / 100);
  if (graphAC && dryBus){
    try { dryBus.gain.setTargetAtTime(sfxVol, graphAC.currentTime, .04); } catch {}
  }
}

export function setMusicVol(v){
  musicVol = clampVol(v, .85);
  store.set('sop.volMusic', Math.round(musicVol * 100) / 100);
}

let fadeRaf = 0;
export function fadeMediaVolume(el, target, ms = 650, onDone){
  if (fadeRaf){ cancelAnimationFrame(fadeRaf); fadeRaf = 0; }
  if (!el){ if (onDone) onDone(); return; }
  const startV = Number.isFinite(el.volume) ? el.volume : 0;
  const endV = Math.max(0, Math.min(1, target));
  if (ms <= 0 || Math.abs(endV - startV) < .005){
    try { el.volume = endV; } catch {}
    if (onDone) onDone();
    return;
  }
  const t0 = performance.now();
  const step = now => {
    const u = Math.min(1, (now - t0) / ms);
    const ease = u * u * (3 - 2 * u);
    try { el.volume = Math.max(0, Math.min(1, startV + (endV - startV) * ease)); } catch {}
    if (u < 1) fadeRaf = requestAnimationFrame(step);
    else { fadeRaf = 0; if (onDone) onDone(); }
  };
  fadeRaf = requestAnimationFrame(step);
}
