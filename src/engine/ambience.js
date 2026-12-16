// Nappes d'ambiance réalistes subtiles par niveau (pluie sur verrière, pluie fenêtre N2, 8e sous-sol)
import { getAC } from './audio.js';
import { ensureAudioGraph, getSfxVol, setRoomReverb } from './audio-fx.js';
import { isNightMode } from './jukebox.js';
import { LEVEL, muted } from './runtime.js';
import { G, P6 } from '../entities/state.js';

let ambAC = null;
let rainGain = null;
let rainFilter = null;
let humGain = null;
let humOsc = null;
let dripT = 5.5;
let fxAmbT = 3.2;

function initAmbience(ac){
  if (!ac || ambAC === ac) return;
  const dest = ensureAudioGraph(ac);
  if (!dest) return;
  try {
    ambAC = ac;
    // Boucle de bruit rose filtré (pluie douce / air de sous-sol)
    const rate = ac.sampleRate || 44100;
    const len = rate * 3;
    const buf = ac.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++){
      const d = buf.getChannelData(ch);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < len; i++){
        const w = Math.random() * 2 - 1;
        b0 = .997 * b0 + w * .029;
        b1 = .985 * b1 + w * .032;
        b2 = .950 * b2 + w * .048;
        d[i] = (b0 + b1 + b2 + w * .018) * .55;
      }
    }
    const src = ac.createBufferSource();
    src.buffer = buf;
    src.loop = true;

    rainFilter = ac.createBiquadFilter();
    rainFilter.type = 'bandpass';
    rainFilter.frequency.setValueAtTime(920, ac.currentTime);
    rainFilter.Q.setValueAtTime(.55, ac.currentTime);

    rainGain = ac.createGain();
    rainGain.gain.setValueAtTime(0, ac.currentTime);
    src.connect(rainFilter);
    rainFilter.connect(rainGain);
    rainGain.connect(dest);
    src.start();

    // Discret bourdonnement électrique pour les ampoules du 8e sous-sol (Niveau 3)
    humOsc = ac.createOscillator();
    humOsc.type = 'triangle';
    humOsc.frequency.setValueAtTime(100, ac.currentTime);
    const humLp = ac.createBiquadFilter();
    humLp.type = 'lowpass';
    humLp.frequency.setValueAtTime(170, ac.currentTime);
    humGain = ac.createGain();
    humGain.gain.setValueAtTime(0, ac.currentTime);
    humOsc.connect(humLp);
    humLp.connect(humGain);
    humGain.connect(dest);
    humOsc.start();
  } catch {
    ambAC = null;
  }
}

function playCellarDrip(ac){
  const dest = ensureAudioGraph(ac);
  if (!dest || muted || getSfxVol() <= .02) return;
  try {
    const t = ac.currentTime;
    const f0 = 1350 + Math.random() * 480;
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(f0 * .52, t + .065);
    g.gain.setValueAtTime(.0001, t);
    g.gain.linearRampToValueAtTime(.024, t + .008);
    g.gain.exponentialRampToValueAtTime(.0001, t + .09);
    o.connect(g); g.connect(dest);
    o.start(t); o.stop(t + .11);
  } catch {}
}

function playTorchCrackle(ac){
  const dest = ensureAudioGraph(ac);
  if (!dest || muted || getSfxVol() <= .02) return;
  try {
    const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(1900 + Math.random() * 1400, t);
    o.frequency.exponentialRampToValueAtTime(360, t + .032);
    g.gain.setValueAtTime(.0001, t);
    g.gain.linearRampToValueAtTime(.018, t + .004);
    g.gain.exponentialRampToValueAtTime(.0001, t + .038);
    o.connect(g); g.connect(dest);
    o.start(t); o.stop(t + .045);
  } catch {}
}

function playSparkSnap(ac){
  const dest = ensureAudioGraph(ac);
  if (!dest || muted || getSfxVol() <= .02) return;
  try {
    const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(2600 + Math.random() * 900, t);
    o.frequency.exponentialRampToValueAtTime(420, t + .055);
    g.gain.setValueAtTime(.0001, t);
    g.gain.linearRampToValueAtTime(.014, t + .005);
    g.gain.exponentialRampToValueAtTime(.0001, t + .065);
    o.connect(g); g.connect(dest);
    o.start(t); o.stop(t + .075);
  } catch {}
}

export function updateAmbience(dt){
  const ac = getAC();
  if (!ac || ac.state !== 'running') return;
  if (ambAC !== ac) initAmbience(ac);
  if (!rainGain || !rainFilter || !humGain) return;

  const active = G.state === 'play' && !muted && getSfxVol() > .01;
  const night = isNightMode();
  const dark6 = LEVEL === 6 && (night || P6.darkOral);
  const t = ac.currentTime;

  // Dosage réverbération de salle : plus ample dans les sous-sols/cryptes et en Dark Library
  setRoomReverb((LEVEL === 3 || LEVEL === 5) ? .38 : (night || dark6) ? .32 : LEVEL === 6 ? .26 : .20);

  let targetRain = 0, targetFreq = 900, targetHum = 0;
  if (active){
    if (LEVEL === 1){
      targetRain = night ? .058 : .026;
      targetFreq = night ? 740 : 1080;
    } else if (LEVEL === 2){
      targetRain = night ? .054 : .034;
      targetFreq = night ? 780 : 1180;
    } else if (LEVEL === 3){
      targetRain = .024;
      targetFreq = 290;
      targetHum = .012;
      dripT -= dt;
      if (dripT <= 0){ dripT = 4.5 + Math.random() * 6.5; playCellarDrip(ac); }
    } else if (LEVEL === 4){
      // Salle de réunion : léger souffle du vidéoprojecteur
      targetRain = .012;
      targetFreq = 520;
      targetHum = .009;
    } else if (LEVEL === 5){
      // Crypte patrimoniale : souffle souterrain, gouttes et torches crépitantes
      targetRain = .028;
      targetFreq = 340;
      targetHum = .008;
      dripT -= dt;
      if (dripT <= 0){ dripT = 5.0 + Math.random() * 7.0; playCellarDrip(ac); }
      fxAmbT -= dt;
      if (fxAmbT <= 0){ fxAmbT = 2.2 + Math.random() * 2.8; playTorchCrackle(ac); }
    } else if (LEVEL === 6){
      // Salle de Commission solennelle (ou atmosphère électrique en Dark Library)
      targetRain = dark6 ? .026 : .010;
      targetFreq = dark6 ? 320 : 420;
      targetHum = dark6 ? .014 : .004;
      if (dark6){
        fxAmbT -= dt;
        if (fxAmbT <= 0){ fxAmbT = 4.0 + Math.random() * 4.5; playSparkSnap(ac); }
      }
    }
  }
  try {
    rainGain.gain.setTargetAtTime(targetRain, t, .35);
    rainFilter.frequency.setTargetAtTime(targetFreq, t, .4);
    humGain.gain.setTargetAtTime(targetHum, t, .35);
  } catch {}
}
