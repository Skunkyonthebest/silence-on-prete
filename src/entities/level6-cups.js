import { P6_BASE_GRADE, P6_LIVES, P6_ROUNDS } from '../data/level6-config.js';
import { P6_DARK_ROUNDS, P6_HORROR_QUESTIONS } from '../data/level6-horror.js';
import { P6_QUESTIONS } from '../data/level6-questions.js';
import { SFX } from '../engine/audio.js';
import { getAuraInfo } from '../engine/aura.js';
import { coolPlayTrack } from '../engine/jukebox.js';
import { LEVEL } from '../engine/runtime.js';
import { RM, pick, rnd } from '../engine/utils.js';
import { float } from './level1-effects.js';
import { G, P6 } from './state.js';
import { banner } from '../render/ui/hud-l1.js';
import { p6Hud, p6SyncUI } from '../render/ui/hud-levels.js';

function shuffleArr(arr){
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--){
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function buildBalancedDeck(questions, cats){
  const buckets = shuffleArr(cats).map(c => shuffleArr(questions.filter(q => q.cat === c)));
  const out = [];
  const maxLen = Math.max(...buckets.map(b => b.length));
  for (let i = 0; i < maxLen; i++){
    for (const b of buckets) if (b[i]) out.push(b[i]);
  }
  return out;
}
export function p6Rounds(){
  return P6.darkOral ? P6_DARK_ROUNDS : P6_ROUNDS;
}
export function p6Confetti(x, y, n = 22){
  if (RM) return;
  const cols = P6.darkOral
    ? ['#d83860', '#b478ff', '#f4c848', '#8cff9e', '#e8d8ff']
    : ['#f4c848', '#fff4b0', '#e84a5f', '#7dff8a', '#9fd3e6', '#d8a8ff'];
  for (let i = 0; i < n; i++){
    const a = rnd() * Math.PI * 2, sp = 28 + rnd() * 76;
    P6.confetti.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 34, c: pick(cols), t: .95 + rnd() * .55 });
  }
}
export function p6Reset(){
  Object.assign(P6, {
    round: 0, promoted: 0, lives: P6_LIVES, score: 0, streak: 0, bestStreak: 0, mistakes: 0, attempts: 0,
    phase: 'pick', lastResult: null, win: false, darkOral: false,
    grade: P6_BASE_GRADE,
    deck: buildBalancedDeck(P6_QUESTIONS, ['Finances publiques locales', 'Monde des bibliothèques', 'Marchés publics']),
    deckIdx: 0,
    q: null, choices: [], pickedIdx: -1, explain: '',
    presMood: 'neutral', heroMood: 'normal',
    speech: P6_ROUNDS[0].intro,
    hint: 'Choisissez la seule bonne réponse parmi les 4 propositions (clic ou touches 1 à 4).',
    hintCls: 'tip',
    shake: 0, flash: 0, sealPulse: 0, gavelT: 0,
    confetti: [], catPurr: 0, catPets: 0
  });
  G.floats = [];
  p6StartRound(0, false);
}
export function p6EnterDarkLibrary(){
  P6.darkOral = true;
  P6.lives = P6_LIVES;
  P6.deck = buildBalancedDeck(P6_HORROR_QUESTIONS, ['Littérature d’horreur', 'Cinéma d’horreur']);
  P6.deckIdx = 0;
  if (P6.promoted > 0) P6.grade = P6_DARK_ROUNDS[P6.promoted - 1];
  P6.shake = RM ? 0 : .4;
  P6.flash = .5;
  coolPlayTrack(1, true);
  SFX.win();
  float('🌙 DARK LIBRARY !', 160, 74, '#d8a8ff', 6);
  banner('🌙 DARK LIBRARY · Oral occulte : littérature & cinéma d’horreur !');
  p6StartRound(P6.round, false);
}
export function p6StartRound(idx, announce = true){
  P6.round = idx;
  P6.attempts++;
  const rounds = p6Rounds();
  const spec = rounds[idx];
  if (!P6.deck || P6.deckIdx >= P6.deck.length){
    P6.deck = P6.darkOral
      ? buildBalancedDeck(P6_HORROR_QUESTIONS, ['Littérature d’horreur', 'Cinéma d’horreur'])
      : buildBalancedDeck(P6_QUESTIONS, ['Finances publiques locales', 'Monde des bibliothèques', 'Marchés publics']);
    P6.deckIdx = 0;
  }
  const q = P6.deck[P6.deckIdx++];
  const raw = [
    { text: q.a, ok: true, eliminated: false },
    ...q.w.map(text => ({ text, ok: false, eliminated: false }))
  ];
  const choices = shuffleArr(raw).map((c, i) => ({ ...c, letter: 'ABCD'[i] }));
  // Aura rang maximal (Nv. 3) : barre discrètement 1 mauvaise réponse sur les 4
  if (getAuraInfo().level >= 3){
    const wrongs = choices.filter(c => !c.ok);
    if (wrongs.length) pick(wrongs).eliminated = true;
  }
  P6.q = q;
  P6.choices = choices;
  P6.pickedIdx = -1;
  P6.explain = '';
  P6.phase = 'pick';
  P6.lastResult = null;
  P6.presMood = 'neutral';
  P6.heroMood = 'normal';
  P6.speech = q.q;
  P6.hint = `${q.cat} · Sélectionnez la bonne réponse (A–D ou touches 1 à 4).`;
  P6.hintCls = 'tip';
  if (announce){
    SFX.cupLift();
    banner(`${P6.darkOral ? '🌙 ' : ''}Échelon ${idx + 1} / ${rounds.length} · ${spec.tag}`);
  }
  p6SyncUI();
  p6Hud();
}
export function p6PickSlot(idx){
  if (LEVEL !== 6 || G.state !== 'play' || P6.phase !== 'pick') return;
  const choice = P6.choices && P6.choices[idx];
  if (!choice || choice.eliminated) return;
  const spec = p6Rounds()[P6.round];
  P6.phase = 'reveal';
  P6.pickedIdx = idx;
  P6.gavelT = .55;
  P6.explain = P6.q.exp;

  if (choice.ok){
    P6.lastResult = 'win';
    P6.promoted++;
    P6.streak++;
    P6.bestStreak = Math.max(P6.bestStreak, P6.streak);
    const mult = 1 + Math.min(1.5, (P6.streak - 1) * .25);
    const auraBonus = 1 + getAuraInfo().level * .15;
    const pts = Math.round((300 + P6.round * 150) * mult * auraBonus);
    P6.score += pts;
    P6.grade = spec;
    P6.presMood = 'happy';
    P6.heroMood = 'happy';
    P6.sealPulse = 1.6;
    P6.speech = spec.winLine;
    P6.hint = `✔ Bonne réponse ! ${P6.q.exp}`;
    P6.hintCls = 'ok';
    SFX.win();
    p6Confetti(160, 108, 26);
    float('+' + pts + ' · PROMUE !', 160, 88, '#ffd36a', 5.4);
    banner(`Promue : ${spec.short} !`);
  } else {
    P6.lastResult = 'lose';
    P6.lives = Math.max(0, P6.lives - 1);
    P6.mistakes++;
    P6.streak = 0;
    P6.presMood = 'smug';
    P6.heroMood = 'tired';
    P6.shake = RM ? 0 : .32;
    P6.flash = .45;
    const good = P6.choices.find(c => c.ok);
    const toDark = !P6.darkOral && P6.lives <= 0;
    P6.speech = toDark
      ? `3e erreur… Les lumières vacillent ! La Commission bascule en mode Dark Library (réponse attendue : ${good ? good.letter : ''}).`
      : `Réponse inexacte ! Le jury attendait la réponse ${good ? good.letter : ''}.`;
    P6.hint = `✘ ${P6.q.exp}`;
    P6.hintCls = 'err';
    SFX.err();
    float(toDark ? '🌙 DARK LIBRARY !' : 'Recours -1', 160, 96, toDark ? '#d8a8ff' : '#ff8e72', 5.2);
    banner(toDark ? '🌙 3 erreurs : bascule en Dark Library !' : P6.lives > 0 ? `Recours utilisé (${P6.lives} restant${P6.lives > 1 ? 's' : ''})` : 'Recours maudits épuisés…');
  }
  p6SyncUI();
  p6Hud();
}
