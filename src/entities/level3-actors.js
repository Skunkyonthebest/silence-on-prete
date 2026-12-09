import { GHOST_TINTS, MAP3, Q_CFG, Q_COLS, Q_FREEZE, Q_FRIGHT, Q_LANTERNS, Q_LINES, Q_LIVES, Q_ROWS, Q_STAMPS, Q_TITLES } from '../data/level3-config.js';
import { P } from '../data/palette.js';
import { SFX } from '../engine/audio.js';
import { getAuraInfo, unlockMedal } from '../engine/aura.js';
import { ghostAI, qMove, ratAI, walkR } from '../engine/collisions-l3.js';
import { Q_BULBS, Q_DIST, Q_HOLES, Q_HOME, Q_START, qHeld, qPad } from '../engine/runtime.js';
import { $, RM, fr, pick, rint, rnd } from '../engine/utils.js';
import { float } from './level1-effects.js';
import { G, P3, Q } from './state.js';
import { banner } from '../render/ui/hud-l1.js';

export function qReset(){
  const titles = Q_TITLES.slice().sort(() => rnd() - .5).slice(0, 3);
  Object.assign(Q, {
    mission: 0, titles, cotes: titles.map(() => 'Rés. ' + pick(['4°', '8°', '12°']) + ' ' + rint(100, 999)),
    lives: Q_LIVES, score: 0, t: 0, missionT: 0, phase: 'brief', phaseT: 0, introT: 0, sparked: false, tapped: false,
    ghosts: [], rats: [], book: null, carrying: false, pages: [], pagesGot: 0, pagesTotal: 0, caught: 0, bulbsOut: 0, bestLap: null,
    inv: 0, sparks: [], dust: [], shake: 0, staff: 0, sayText: '', sayShown: 0,
    lanterns: [], fright: 0, freeze: 0, stamps: Q_STAMPS, stampsUsed: 0, banished: 0, escTip: false, lanternTip: false,
    nextDrip: 2, nextCreak: 5, nextDraft: 10, nextSigh: 16, flickTip: false,
    auraShieldCd: 0, ratAllyTip: false,
    bulbs: Q_BULBS.map(b => ({ x: b.x, y: b.y, heat: 0, on: true, int: 1 })), usedSpots: []
  });
  Object.assign(P3, { x: Q_START.x, y: Q_START.y, dir: null, want: null, bufDir: null, bufT: 0, justTurned: false, anim: 0, face: [0, 1] });
  G.floats = [];
  qSay('Hmm ? Qui descend dans mon sous-sol sans formulaire ?');
  qHint('');
  qFiche();
}
export function qSay(text){ Q.sayText = fr('« ' + text + ' »'); Q.sayShown = 0; const s = $('q3Speech'); if (s) s.textContent = ''; }
export function qHint(text){ const h = $('q3Hint'); if (h) h.textContent = text ? fr(text) : ''; }
export function qFiche(){
  const delivered = Q.phase === 'deliver' || Q.mission >= 3, i = delivered ? Math.max(0, Q.mission - 1) : Math.min(Q.mission, 2);
  $('q3Num').textContent = `Ouvrage ${i + 1} sur 3`;
  if (Q.phase === 'brief'){ $('q3Title').textContent = 'Le conservateur vous le dira…'; $('q3Cote').textContent = 'Cote —'; $('q3Status').textContent = '—'; return; }
  $('q3Title').textContent = fr('« ' + Q.titles[i] + ' »');
  $('q3Cote').textContent = 'Cote ' + Q.cotes[i] + ' · 8e sous-sol';
  $('q3Status').textContent = fr(delivered ? 'Rapporté ✓' : Q.carrying ? 'En main : retour au bureau !' : 'À trouver dans les rayonnages');
}
export function qStartMission(){
  const cfg = Q_CFG[Q.mission];
  Object.assign(Q, { phase: 'intro', phaseT: 3.8, introT: 0, sparked: false, tapped: false, missionT: 0, carrying: false, inv: 0 });
  Object.assign(P3, { x: Q_START.x, y: Q_START.y, dir: null, want: null, bufDir: null, bufT: 0, justTurned: false, face: [0, 1], auto: false, stopReq: false });
  // l'ouvrage demandé : loin du bureau, et pas au même endroit que les précédents
  const cands = [];
  for (let y = 0; y < Q_ROWS; y++) for (let x = 0; x < Q_COLS; x++)
    if (MAP3[y][x] === '.' && Q_DIST[y][x] >= 20 && !Q.usedSpots.some(s => Math.abs(s.x - x) + Math.abs(s.y - y) < 12)) cands.push({ x, y });
  const spot = cands.length ? pick(cands) : { x: 37, y: 6 };
  Q.usedSpots.push(spot);
  Q.book = { x: spot.x, y: spot.y, home: spot, color: pick(['#6b2a2a', '#2a4a6b', '#4a5a2a', '#5a3a6a']) };
  // des pages éparpillées, à ramasser en bonus
  const floors = [];
  for (let y = 0; y < Q_ROWS; y++) for (let x = 0; x < Q_COLS; x++) if (MAP3[y][x] === '.' && Q_DIST[y][x] >= 5 && !(x === spot.x && y === spot.y)) floors.push({ x, y });
  Q.pages = floors.sort(() => rnd() - .5).slice(0, 20).map(p => ({ x: p.x, y: p.y, got: false }));
  Q.lanterns = Q_LANTERNS.map(l => ({ x: l.x, y: l.y, got: false }));
  Q.pages = Q.pages.filter(pg => !Q_LANTERNS.some(l => l.x === pg.x && l.y === pg.y));
  Q.pagesTotal += Q.pages.length;
  Q.fright = 0; Q.freeze = 0; Q.stamps = Q_STAMPS; Q.auraShieldCd = 0;
  Q.ghosts = Array.from({ length: cfg.ghosts }, (_, i) => qMakeGhost(i, cfg));
  Q.rats = Array.from({ length: cfg.rats }, (_, i) => ({ kind: 'rat', state: 'hidden', t: 8 + i * 5 + rnd() * 3, speed: cfg.rs, onCenter: ratAI, ally: false, carrying: false, sniffCd: 0 }));
  Q.bulbs.forEach(b => { b.heat = 0; b.on = true; });
  qSay(Q_LINES.intro[Q.mission] + ' Il me faut « ' + Q.titles[Q.mission] + ' ». Cote ' + Q.cotes[Q.mission] + '.');
  qFiche();
  qHint(Q.mission === 0 ? 'Maintenez une flèche pour avancer, relâchez pour vous arrêter. Le livre brille d’un halo doré, quelque part dans le noir.' : 'Nouvel ouvrage, nouvel emplacement. Il y a plus de monde dans les rayonnages…');
  banner(`Ouvrage ${Q.mission + 1} sur 3`);
}
export function qMakeGhost(i, cfg){
  const h = Q_HOME[i % Q_HOME.length];
  return { kind: 'ghost', i, x: h.x, y: h.y, home: h, dir: [0, -1], want: null, speed: cfg.gs, mode: 'home', release: 3 + i * 3, tint: GHOST_TINTS[i % 4], anim: rnd() * 3, onCenter: ghostAI };
}
export function qGo(){ if (Q.phase !== 'intro') return; Q.phase = 'run'; Q.phaseT = 0; }
export function qWant(d){ P3.want = d; P3.bufDir = d; P3.bufT = .28; P3.stopReq = false; if (Q.phase === 'intro' && Q.introT > .6) qGo(); }
// Commandes : on avance tant qu'une direction est maintenue (clavier ou croix), on s'arrête en la relâchant.
// Le glissé du doigt, lui, lance un déplacement continu façon Pac-Man (un simple toucher l'arrête).
export const qHeldDir = () => qPad || (qHeld.length ? qHeld[qHeld.length - 1].d : null);
// Tolérance de virage (corner buffering) :
// - anticipe un virage pressé juste avant un croisement (mémorisation 280 ms),
// - rattrape un virage pressé juste après avoir dépassé un croisement (jusqu'à 0,48 case).
export function qFrighten(){
  Q.fright = Q_FRIGHT; SFX.lantern();
  float('Lanterne !', P3.x * 8 + 4, P3.y * 8 - 6, '#ffcf6a', 5.5);
  for (const g of Q.ghosts) if (g.mode === 'roam' && g.dir) g.dir = [-g.dir[0], -g.dir[1]];     // demi-tour, comme dans Pac-Man
  for (const r of Q.rats) if (!r.ally && (r.state === 'out' || r.state === 'warn')){
    if (r.state === 'out') for (let i = 0; i < 6; i++) Q.dust.push({ x: r.x * 8 + 4, y: r.y * 8 + 4, vx: rnd() * 16 - 8, vy: rnd() * 16 - 8, t: 0, life: .5, c: '#8a8270' });
    r.state = 'hidden'; r.t = Q_FRIGHT + 3 + rnd() * 4;
  }
  if (!Q.lanternTip){ Q.lanternTip = true; qHint('La lanterne effraie les fantômes : touchez-les pour les renvoyer dans leur crypte ! Les rats, eux, rentrent dans leurs trous.'); }
}
export function qBanish(g){
  Object.assign(g, { x: g.home.x, y: g.home.y, dir: [0, -1], want: null, mode: 'home', release: Q.missionT + 6 });
  Q.score += 200; Q.banished++; SFX.banish();
  float('+200', P3.x * 8 + 4, P3.y * 8 - 6, '#bfe0ff', 6);
  for (let i = 0; i < 10; i++) Q.sparks.push({ x: P3.x * 8 + 4, y: P3.y * 8 + 4, vx: rnd() * 40 - 20, vy: -rnd() * 30, t: 0, life: .6, c: '#d6ecff' });
}
export function qStamp(){
  if (Q.phase !== 'run' || G.state !== 'play') return;
  if (Q.stamps <= 0){ float('Plus de tampons', P3.x * 8 + 4, P3.y * 8 - 6, P.paper, 4.5); return; }
  if (Q.freeze > 0) return;
  Q.stamps--; Q.stampsUsed++; Q.freeze = Q_FREEZE; SFX.stamp(); Q.shake = RM ? 0 : .15;
  for (const g of Q.ghosts) if (g.mode !== 'home') float('CLASSÉ', g.x * 8 + 4, g.y * 8 - 2, '#ff6a55', 4.2);
  for (const r of Q.rats) if (r.state === 'out' && !r.ally) float('CLASSÉ', r.x * 8 + 4, r.y * 8 - 2, '#ff6a55', 4.2);
  qSay(pick(['Classé sans suite ! Et que ça ne bouge plus.', 'Tamponné. Suivant.', 'Dossier suspendu. Personne ne bouge.']));
}
export function qRats(dt){
  const aura = getAuraInfo().level;
  const nowAlly = aura >= 2;
  if (nowAlly && !Q.ratAllyTip){
    Q.ratAllyTip = true;
    float('Rats apprivoisés !', P3.x * 8 + 4, P3.y * 8 - 8, '#ffd36a', 5.5);
    qHint(aura >= 3 ? 'Votre Aura soumet les rats : ils vont chercher et rapporter l’ouvrage demandé !' : 'Votre Aura apaise les rats : ils flairent l’ouvrage demandé pour vous guider.');
  }
  for (const r of Q.rats){
    r.ally = nowAlly;
    if (r.sniffCd > 0) r.sniffCd = Math.max(0, r.sniffCd - dt);
    r.t -= dt;
    if (r.state === 'hidden' && r.ally && !Q.carrying && Q.book) r.t = Math.min(r.t, 2.5);
    if (r.state === 'hidden' && r.t <= 0 && Q.fright > 0 && !r.ally) r.t = 1;       // pas de rat ennemi tant que la lanterne brille
    if (r.state === 'hidden' && r.t <= 0){
      const far = Q_HOLES.filter(h => Math.hypot(h.x - P3.x, h.y - P3.y) >= (r.ally ? 4 : 10));
      r.hole = pick(far.length ? far : Q_HOLES); r.state = 'warn'; r.t = 1.4;
      const d = Math.hypot(r.hole.x - P3.x, r.hole.y - P3.y); SFX.scratch(.09 * Math.max(.15, 1 - d / 26));
    } else if (r.state === 'warn'){
      if (rnd() < dt * 12) Q.dust.push({ x: r.hole.x * 8 + 3 + rnd() * 3, y: r.hole.y * 8 + 2 + rnd() * 3, vx: rnd() * 10 - 5, vy: -8 - rnd() * 6, t: 0, life: .6, c: r.ally ? '#ffd36a' : '#8a8270' });
      if (r.t <= 0) Object.assign(r, { state: 'out', t: r.ally ? 9 : 5 + rnd() * 2, x: r.hole.x, y: r.hole.y, dir: null, want: null, scr: .5, carrying: false });
    } else if (r.state === 'out'){
      qMove(r, dt, walkR);
      if (r.ally && !Q.carrying && Q.book){
        if (r.carrying){
          Q.book.x = r.x; Q.book.y = r.y;
          r.t = Math.max(r.t, 2);
        } else if (Math.hypot(r.x - Q.book.x, r.y - Q.book.y) < .65){
          if (aura >= 3 && !Q.rats.some(o => o.carrying)){
            r.carrying = true; SFX.pickup();
            unlockMedal('ami_betes');
            float('Rat chercheur !', r.x * 8 + 4, r.y * 8 - 6, '#ffd36a', 5);
          } else if (r.sniffCd <= 0){
            r.sniffCd = 3.5; SFX.page();
            float('Couic ! Ici !', r.x * 8 + 4, r.y * 8 - 6, '#ffd36a', 4.8);
            for (let i = 0; i < 6; i++) Q.sparks.push({ x: r.x * 8 + 4, y: r.y * 8 + 4, vx: rnd() * 26 - 13, vy: -rnd() * 22, t: 0, life: .6, c: '#ffd36a' });
          }
        }
      }
      r.scr -= dt;
      if (r.scr <= 0){ r.scr = 1.1; const d = Math.hypot(r.x - P3.x, r.y - P3.y); if (d < 10) SFX.scratch(.07 * (1 - d / 10)); }
      if (!r.carrying && r.t <= 0 && Math.abs(r.x - Math.round(r.x)) < .05 && Math.abs(r.y - Math.round(r.y)) < .05){
        for (let i = 0; i < 6; i++) Q.dust.push({ x: r.x * 8 + 4, y: r.y * 8 + 4, vx: rnd() * 16 - 8, vy: rnd() * 16 - 8, t: 0, life: .5, c: '#8a8270' });
        r.state = 'hidden'; r.t = r.ally ? 4 : 7 + rnd() * 5;
      }
    }
  }
}
export function qBulbs(dt){
  for (const b of Q.bulbs){
    const d = Math.hypot(P3.x - b.x, P3.y - b.y);
    if (d < 3.5) b.heat += dt; else b.heat = Math.max(0, b.heat - dt * .5);
    if (b.on && b.heat > 12){ b.on = false; Q.bulbsOut++; SFX.bulbPop(); float('Pfzzt !', b.x * 8 + 4, b.y * 8 - 2, P.paper, 4.5); }
    if (!b.on && b.heat < 1.5) b.on = true;
    if (b.on && b.heat > 8 && !Q.flickTip){ Q.flickTip = true; qHint('Une ampoule grésille : si vous traînez ici, elle va griller. Avancez !'); }
    b.int = !b.on ? 0 : b.heat > 8 ? (RM ? .55 : (Math.sin(G.clk * 23 + b.x * 3) > .15 ? .85 : .2)) : .92 + .08 * Math.sin(G.clk * 5 + b.x);
  }
}
