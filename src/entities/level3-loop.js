import { Q_CFG, Q_LINES, Q_LIVES } from '../data/level3-config.js';
import { P } from '../data/palette.js';
import { SFX, audio } from '../engine/audio.js';
import { getAuraInfo, notifyParentMedals, syncMedalsFromProgress, unlockMedal } from '../engine/aura.js';
import { q3tile, qCollide, qCorner, qMove, walkG, walkP, walkR } from '../engine/collisions-l3.js';
import { LEVEL, Q_START, setLast } from '../engine/runtime.js';
import { setLevel, show } from '../engine/screens.js';
import { $, RM, fr, mmss, pick, rnd, store } from '../engine/utils.js';
import { float, updateFloats } from './level1-effects.js';
import { qBulbs, qFiche, qFrighten, qGo, qHeldDir, qHint, qRats, qReset, qSay, qStartMission } from './level3-actors.js';
import { G, P3, Q } from './state.js';
import { banner } from '../render/ui/hud-l1.js';
import { qHud } from '../render/ui/hud-levels.js';
import { starsHTML } from '../render/ui/icons.js';

export function qRun(dt){
  if (P3.bufT > 0){ P3.bufT = Math.max(0, P3.bufT - dt); if (P3.bufT === 0) P3.bufDir = null; }
  const hd = qHeldDir();
  if (hd){ P3.want = hd; P3.stopReq = false; P3.auto = false; }
  else if (!P3.auto) P3.stopReq = true;
  qCorner(P3);
  qMove(P3, dt, walkP);
  if (P3.moving){ P3.anim += dt; if (P3.dir) P3.face = P3.dir; }
  if (Q.inv > 0) Q.inv -= dt;
  if (Q.auraShieldCd > 0) Q.auraShieldCd = Math.max(0, Q.auraShieldCd - dt);
  const aura = getAuraInfo().level;
  const tx = Math.round(P3.x), ty = Math.round(P3.y);
  for (const pg of Q.pages) if (!pg.got && pg.x === tx && pg.y === ty){ pg.got = true; Q.pagesGot++; Q.score += 10; SFX.page(); }
  const ratBringing = Q.rats.some(r => r.carrying);
  if (!Q.carrying && Q.book && Math.hypot(P3.x - Q.book.x, P3.y - Q.book.y) < (ratBringing ? .85 : .5)){
    Q.carrying = true; SFX.pickup();
    if (ratBringing){
      for (const r of Q.rats) r.carrying = false;
      Q.score += 50;
      float('+50 Rat chercheur !', P3.x * 8 + 4, P3.y * 8 - 6, '#ffd36a', 5.5);
    } else {
      float('Livre trouvé !', P3.x * 8 + 4, P3.y * 8 - 6, '#ffd36a', 5.5);
    }
    qSay(pick(Q_LINES.pick)); qHint('Rapportez le livre au bureau du conservateur, en bas à gauche.'); qFiche();
  }
  if (Q.carrying && 'oS'.includes(q3tile(tx, ty))) return qDeliver();
  // lanternes : les fantômes ont peur de la lumière
  for (const l of Q.lanterns) if (!l.got && l.x === tx && l.y === ty){ l.got = true; qFrighten(); }
  if (Q.fright > 0) Q.fright -= dt;
  if (Q.freeze > 0) Q.freeze -= dt;
  if (!Q.escTip && Q.mission === 0 && Q.missionT > 7){ Q.escTip = true; qHint('Astuce : les lanternes dans les coins font fuir les fantômes. Espace (ou le bouton au centre de la croix) : le tampon du conservateur fige tout le monde.'); }
  const cfg = Q_CFG[Math.min(Q.mission, 2)];
  for (const g of Q.ghosts){
    g.anim += dt;
    if (g.mode === 'home'){ if (Q.missionT >= g.release && Q.fright <= 0) g.mode = 'leave'; else continue; }
    if (Q.freeze > 0) continue;                                    // tamponnés : ils ne bougent plus
    const afraidAura = aura >= 2 && g.i !== 0 && Q.fright <= 0 && Math.hypot(g.x - P3.x, g.y - P3.y) < 3.6 ? .78 : 1;
    g.speed = cfg.gs * (Q.fright > 0 && g.mode === 'roam' ? .55 : 1) * afraidAura;
    qMove(g, dt, walkG);
  }
  if (Q.freeze <= 0) qRats(dt);
  qBulbs(dt); qCollide();
}
export function qCaught(kind){
  Q.lives--; Q.caught++; Q.phase = 'caught'; Q.phaseT = 1.8; Q.shake = RM ? 0 : .3;
  float(kind === 'ghost' ? 'Hou !' : 'Couic !', P3.x * 8 + 4, P3.y * 8 - 4, P.red, 6);
  SFX.angry();
  if (Q.carrying){
    // le livre tombe là où l'on vous a attrapé (ou retourne sur son rayon si ce n'est pas un couloir)
    const tx = Math.round(P3.x), ty = Math.round(P3.y), here = walkR(q3tile(tx, ty));
    Q.carrying = false; Q.book.x = here ? tx : Q.book.home.x; Q.book.y = here ? ty : Q.book.home.y;
    qHint('Vous avez lâché le livre : il vous attend là où l’on vous a attrapé.');
  } else if (Q.book){
    for (const r of Q.rats) if (r.carrying){
      r.carrying = false;
      const rx = Math.round(r.x), ry = Math.round(r.y), ok = walkR(q3tile(rx, ry));
      Q.book.x = ok ? rx : Q.book.home.x; Q.book.y = ok ? ry : Q.book.home.y;
    }
  }
  qSay(Q.lives > 0 ? pick(Q_LINES.caught) : Q_LINES.over);
  qFiche();
}
export function qRespawn(){
  Q.phase = 'run'; Q.inv = 3; Q.fright = 0; Q.freeze = 0;
  Object.assign(P3, { x: Q_START.x, y: Q_START.y, dir: null, want: null, bufDir: null, bufT: 0, justTurned: false, face: [0, 1], auto: false, stopReq: false });
  Q.ghosts.forEach((g, i) => Object.assign(g, { x: g.home.x, y: g.home.y, dir: [0, -1], want: null, mode: 'home', release: Q.missionT + 2.5 + i * 2.5 }));
  Q.rats.forEach((r, i) => Object.assign(r, { state: 'hidden', t: 3 + i * 2 + rnd() * 2, carrying: false }));
}
export function qDeliver(){
  Q.carrying = false; Q.book = null;
  const pts = 500 + Math.max(0, Math.round((120 - Q.missionT) * 5));
  Q.score += pts; Q.bestLap = Q.bestLap === null ? Q.missionT : Math.min(Q.bestLap, Q.missionT);
  Q.mission++; Q.phase = 'deliver'; Q.phaseT = 3.2;
  float('+' + pts, 40, 100, P.green, 7);
  qSay(Q_LINES.win[Q.mission - 1]); qFiche(); SFX.ok();
  for (let i = 0; i < 16; i++) Q.sparks.push({ x: 28, y: 100, vx: rnd() * 60 - 30, vy: -20 - rnd() * 30, t: 0, life: .9, c: rnd() < .5 ? '#ffd36a' : '#bfe0ff' });
  qHint(Q.mission < 3 ? 'Ouvrage rapporté. Le conservateur prépare déjà la demande suivante…' : 'Les trois ouvrages sont rapportés !');
}
export function qAmbience(dt){
  if (Q.phase !== 'run' && Q.phase !== 'intro') return;
  Q.nextDrip -= dt; if (Q.nextDrip <= 0){ Q.nextDrip = 3 + rnd() * 5; SFX.drip(); }
  Q.nextCreak -= dt; if (Q.nextCreak <= 0){ Q.nextCreak = 7 + rnd() * 8; SFX.creak(); }
  Q.nextDraft -= dt; if (Q.nextDraft <= 0){ Q.nextDraft = 12 + rnd() * 10; SFX.draft(); }
  if (Q.phase === 'run'){ Q.nextSigh -= dt; if (Q.nextSigh <= 0){ Q.nextSigh = 18 + rnd() * 12; float('Pfff…', 28, 92, P.paper, 4.5); SFX.sigh(); } }
}
export function qUpdate(dt){
  G.clk += dt;
  if (G.state === 'play'){
    Q.t += dt; Q.phaseT -= dt;
    if (Q.phase === 'intro'){
      Q.introT += dt;
      // le geste magique raté, puis le vieux registre
      if (!Q.sparked && Q.introT > .3){ Q.sparked = true; SFX.fizzle(); float('Pschhh…', 40, 88, '#9be07a', 4.5);
        for (let i = 0; i < 18; i++) Q.sparks.push({ x: 35, y: 100, vx: rnd() * 50 - 25, vy: -10 - rnd() * 40, t: 0, life: .5 + rnd() * .5, c: pick(['#ffe27a', '#9be07a', '#fff4c0']) }); }
      if (!Q.tapped && Q.introT > 1.4){ Q.tapped = true; Q.staff = .7; SFX.tap(); float('tap… tap…', 22, 100, P.paper, 4.2); }
      if (Q.phaseT <= 0) qGo();
    } else if (Q.phase === 'run'){ Q.missionT += dt; qRun(dt); }
    else if (Q.phase === 'caught' && Q.phaseT <= 0){ if (Q.lives <= 0) qEnd(false); else qRespawn(); }
    else if (Q.phase === 'deliver' && Q.phaseT <= 0){ if (Q.mission >= 3) qEnd(true); else qStartMission(); }
    qAmbience(dt);
  }
  if (G.state !== 'pause'){
    updateFloats(dt);
    for (const arr of [Q.sparks, Q.dust]) for (const p of arr){ p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 40 * dt; }
    Q.sparks = Q.sparks.filter(p => p.t < p.life); Q.dust = Q.dust.filter(p => p.t < p.life);
    for (const k of ['shake', 'staff']) if (Q[k] > 0) Q[k] = Math.max(0, Q[k] - dt);
  }
  if (Q.sayText && Q.sayShown < Q.sayText.length){ Q.sayShown = Math.min(Q.sayText.length, Q.sayShown + dt * 55); $('q3Speech').textContent = Q.sayText.slice(0, Math.floor(Q.sayShown)); }
  qHud();
}
export function start3(){
  audio(); setLevel(3); qReset(); G.state = 'play'; show(null);
  qStartMission(); setLast(performance.now());
}
export function qEnd(win){
  if (G.state !== 'play') return;
  G.state = 'end'; Q.phase = 'done';
  if (win) Q.score += Q.lives * 300;
  const stars = win ? 1 + (Q.lives >= 3 ? 1 : 0) + (Q.lives >= 4 && Q.t <= 240 ? 1 : 0) : 0;
  const best = store.get('sop.n3') || { stars: 0, score: 0 }, record = Q.score > (best.score || 0);
  store.set('sop.n3', { stars: Math.max(stars, best.stars || 0), score: Math.max(Q.score, best.score || 0) });
  if (win && (Q.lives >= 4 || stars >= 3)) unlockMedal('maitre_sous_sol');
  syncMedalsFromProgress(); notifyParentMedals();
  $('endCote').textContent = 'N3 · RÉS'; $('endEyebrow').textContent = 'Bilan du 8e sous-sol'; $('endSecret').hidden = true;
  $('endTitle').textContent = fr(win ? 'Les trois ouvrages sont rapportés' : 'Dossier classé sans suite');
  $('endStars').innerHTML = starsHTML(stars);
  $('endMsg').textContent = fr(win
    ? 'Le conservateur ne l’admettra jamais, mais il est impressionné. Il ne reste plus qu’à survivre à la réunion d’équipe de 17 h !'
    : 'Le conservateur a classé votre dossier. Redescendez quand vous voulez, il sera toujours là.');
  const st = [
    ['Score', Q.score.toLocaleString('fr-FR') + (record && Q.score ? ' · record' : '')], ['Ouvrages rapportés', Q.mission + ' / 3'],
    ['Vies restantes', Math.max(0, Q.lives) + ' / ' + Q_LIVES], ['Attrapé', Q.caught + ' fois'],
    ['Pages ramassées', Q.pagesGot + ' / ' + Q.pagesTotal], ['Temps total', mmss(Q.t)],
    ['Ouvrage le plus rapide', Q.bestLap === null ? '—' : mmss(Q.bestLap)], ['Ampoules grillées', Q.bulbsOut],
    ['Fantômes renvoyés', Q.banished], ['Tampons utilisés', Q.stampsUsed]
  ];
  $('endStats').innerHTML = st.map(([k, v]) => `<div><dt>${fr(k)}</dt><dd>${fr(String(v))}</dd></div>`).join('');
  const g = $('endGoal'); g.className = 'goal ' + (win ? 'ok' : 'ko');
  g.textContent = fr(win ? 'Objectif rempli : les trois ouvrages sont entre les mains du conservateur.' : `Objectif manqué : ${Q.mission} ${Q.mission > 1 ? 'ouvrages rapportés' : 'ouvrage rapporté'} sur 3.`);
  $('endNext').innerHTML = fr('Niveau suivant : <b>La réunion</b>, le dernier.'); $('btnNext').hidden = false;
  banner(win ? 'Mission accomplie !' : 'Plus de vies…');
  SFX.end();
  setTimeout(() => { if (G.state === 'end' && LEVEL === 3) show('ovEnd'); }, 1600);
}
export function qBuildPad(){}
