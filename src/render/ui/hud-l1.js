import { BUSY_LBL, B_FIX, B_WALK, CAP, STEP_LABEL } from '../../data/level1-config.js';
import { updateAuraHud } from '../../engine/aura.js';
import { LEVEL } from '../../engine/runtime.js';
import { $, fmtD, fr, hhmm } from '../../engine/utils.js';
import { borisPhase, mult } from '../../entities/level1-desk.js';
import { gameMin } from '../../entities/level1-effects.js';
import { D, G, HC } from '../../entities/state.js';

export function syncL1Bubble(p){
  const el = $('l1Bubble'); if (!el) return;
  const active = G.state === 'play' && (Boolean(G.cur) || G.idleT > 0);
  el.hidden = !active;
  if (!active) return;
  const target = p || G.cur;
  if (target) G.bubbleX = target.x;
  const px = G.bubbleX || 190;
  const st = $('stage'), sw = st ? st.clientWidth : 0;
  if (sw > 0){
    const bw = el.offsetWidth || Math.min(sw * .88, 320);
    const tx = (px / 320) * sw;
    const leftPx = Math.max(6, Math.min(Math.max(6, sw - bw - 6), tx - bw * .56));
    el.style.left = Math.round(leftPx) + 'px';
    el.style.setProperty('--tail', Math.round(Math.max(14, Math.min(bw - 14, tx - leftPx))) + 'px');
  }
}
export function setHint(text, kind){ const h = $('dHint'); h.textContent = text ? fr(text) : ''; h.className = 'hint l1-hint l1only' + (kind ? ' ' + kind : ''); }
export function renderChips(p){ $('dChips').innerHTML = p.done.map(s => `<span>✓ ${STEP_LABEL[s]}</span>`).join(''); }
export function dlgIdle(text){
  D.text = ''; D.shown = 0; G.idleT = 0;
  $('dName').textContent = 'Guichet'; $('dState').textContent = G.state === 'play' ? 'Libre' : 'Fermé';
  const s = $('dSpeech'); s.classList.add('muted'); s.textContent = fr(text);
  $('dChips').innerHTML = ''; setHint('', '');
  syncL1Bubble();
}
export function dlgBye(p, text){
  $('dName').textContent = p.name; $('dState').textContent = 'Départ';
  const s = $('dSpeech'); s.classList.remove('muted'); s.textContent = '';
  D.text = fr('« ' + text + ' »'); D.shown = 0; G.idleT = 2.0;
  $('dChips').innerHTML = ''; setHint('', '');
  syncL1Bubble(p);
}
export function rows(list){ return list.map(([k, v]) => `<div class="row"><span class="k">${k}</span><span class="v">${v}</span></div>`).join(''); }
export function deskDocs(p){
  const a = [];
  if (p.borrow) a.push(p.done.includes('PRET') ? `${p.borrow} PRÊTÉ${p.borrow > 1 ? 'S' : ''} ✓` : `${p.borrow} À EMPRUNTER`);
  if (p.ret) a.push(p.done.includes('RETOUR') ? `${p.ret} RENDU${p.ret > 1 ? 'S' : ''} ✓` : `${p.ret} À RENDRE`);
  return a.length ? a.join(' · ') : '—';
}
export function renderSigb(){
  const b = $('sBody'), p = G.cur;
  if (G.netDown){
    const ph = borisPhase();
    const st = { wait: 'SERVEUR INJOIGNABLE', call: 'APPEL EN COURS…', appear: 'BORIS APPARAÎT…', fix: 'INCANTATION EN COURS…', bye: 'RECONNEXION…' }[ph];
    b.innerHTML = '<div class="alert">PANNE RÉSEAU</div>' + rows([['SIGB', '<span class="bad">CONNEXION PERDUE</span>'], ['ÉTAT', fr(st)]])
      + (ph === 'wait' ? '<button class="sigb-call" id="btnBoris" type="button">APPELER BORIS<kbd>B</kbd></button>' : '');
    return;
  }
  if (!p){ b.innerHTML = `<div class="idle">${G.state === 'play' ? 'EN ATTENTE DE LECTEUR' : 'POSTE EN VEILLE'}<span class="cursor">_</span></div>`; return; }
  const nm = (p.sigbName || p.name).toUpperCase(), note = p.note ? `<div class="note">${fr(p.note)}</div>` : '';
  if (p.card.st === 'na'){ b.innerHTML = rows([['LECTEUR', '—'], ['CARTE', 'AUCUNE CARTE SCANNÉE'], ['DEMANDE', 'RENSEIGNEMENT']]) + (note || '<div class="note">Ni carte ni document présentés.</div>'); return; }
  if (p.card.st === 'none'){ b.innerHTML = '<div class="alert">AUCUN LECTEUR TROUVÉ</div>' + rows([['IDENTITÉ', nm], ['PIÈCE', 'PRÉSENTÉE AU GUICHET'], ['AU GUICHET', deskDocs(p)]]) + note; return; }
  const c = p.card;
  let val;
  if (c.st === 'ok') val = `<span class="ok">VALIDE JUSQU’AU ${fmtD(c.date)}</span>${c.fresh ? ' <span class="new">NOUVEAU</span>' : ''}${c.renewed ? ' <span class="new">RENOUVELÉE</span>' : ''}`;
  else if (c.st === 'soon') val = `<span class="warn">EXPIRE LE ${fmtD(c.date)}</span>`;
  else val = `<span class="bad">EXPIRÉE DEPUIS ${c.dateTxt ? c.dateTxt.toUpperCase() : 'LE ' + fmtD(c.date)}</span>`;
  const resa = p.resa ? (p.resa.done ? '<span class="ok">REMISE ✓</span>' : `<span class="warn">DISPO · CASIER ${p.resa.casier}</span><br><span class="dim">« ${p.resa.titre} »</span>`) : 'AUCUNE';
  b.innerHTML = rows([['LECTEUR', nm], ['CARTE', 'N° ' + p.no], ['VALIDITÉ', val], ['PRÊTS', p.loans + ' EN COURS'], ['RÉSERV.', resa], ['AU GUICHET', deskDocs(p)]]) + note;
}
export function toggleSpaces(open){
  if (G.state !== 'play') open = false;
  G.spacesOpen = !!open;
  $('actions').hidden = !!open; $('spaces').hidden = !open;
  updateHighlight();
}
export function updateHighlight(){
  document.querySelectorAll('.pulse').forEach(e => e.classList.remove('pulse'));
  const p = G.cur;
  if (!p || !p.tuto || G.busy > 0 || G.away > 0 || G.state !== 'play') return;
  const next = p.steps[0]; if (!next) return;
  const el = next === 'ORIENT' ? (G.spacesOpen ? $('sp-' + p.space) : $('btn-ORIENT')) : $('btn-' + next);
  if (el) el.classList.add('pulse');
}
let bannerT = 0;
export function banner(text){
  const b = $('banner');
  if (!b) return;
  if (LEVEL === 1 || LEVEL === 2){ b.hidden = true; clearTimeout(bannerT); return; }
  b.textContent = fr(text); b.hidden = false;
  b.classList.remove('show'); void b.offsetWidth; b.classList.add('show');
  clearTimeout(bannerT); bannerT = setTimeout(() => { b.hidden = true; }, 1900);
}

export function setT(id, v){ if (HC[id] !== v){ HC[id] = v; $(id).textContent = v; } }
export function setW(id, v){ const k = id + ':w'; if (HC[k] !== v){ HC[k] = v; $(id).style.width = v; } }
export const satisfaction = () => G.notes.length ? Math.round(G.notes.reduce((a, b) => a + b, 0) / G.notes.length) : 100;
export function hud(){
  const m = gameMin(); setT('hTime', hhmm(m)); setT('sClock', hhmm(m));
  setT('hScore', G.score.toLocaleString('fr-FR')); setT('hServed', String(G.served)); setT('hAngry', String(G.angry));
  const sat = satisfaction(); setT('hSatN', G.notes.length ? sat + ' %' : '—'); setW('hSat', sat + '%');
  const sc = sat >= 75 ? 'var(--green)' : sat >= 50 ? 'var(--brass)' : 'var(--red)';
  if (HC.satc !== sc){ HC.satc = sc; $('hSat').style.background = sc; }
  setT('hCombo', '×' + mult().toFixed(1).replace('.', ','));
  let lbl = G.state === 'play' ? 'Guichet ouvert' : G.state === 'pause' ? 'En pause' : 'Guichet fermé', pr = 0;
  if (G.away > 0){ lbl = 'Rangement du chariot…'; pr = 1 - G.away / G.awayMax; }
  else if (G.busy > 0){ lbl = BUSY_LBL[G.busyKind] || '…'; pr = 1 - G.busy / G.busyMax; }
  else if (G.netDown && G.state === 'play'){ const ph = borisPhase(); lbl = ph === 'wait' ? 'Panne réseau' : ph === 'appear' ? 'Boris apparaît…' : 'Incantation…'; pr = ph === 'fix' ? (G.boris.t - B_WALK) / (B_FIX - B_WALK) : 0; }
  setT('busyLbl', lbl); setW('busyBar', Math.round(pr * 100) + '%');
  const busy = G.busy > 0 || G.away > 0;
  if (HC.busy !== busy){ HC.busy = busy; $('actions').classList.toggle('busy', busy); $('spaces').classList.toggle('busy', busy); }
  setT('cartTxt', G.chariot + '/' + CAP); setW('cartFill', (G.chariot / CAP * 100) + '%');
  const cs = G.chariot >= CAP ? 'full' : G.chariot >= 7 ? 'warn' : '';
  if (HC.cs !== cs){ HC.cs = cs; const b = $('btnCart'); b.classList.toggle('full', cs === 'full'); b.classList.toggle('warn', cs === 'warn'); }
  updateAuraHud();
  syncL1Bubble();
}
