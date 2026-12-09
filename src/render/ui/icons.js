import { ACTIONS, CAP, H, NEEDS_SIGB, SPACES } from '../../data/level1-config.js';
import { BOOKS, K_CALM } from '../../data/level2-config.js';
import { ICON_MAP, ICON_PAT, STAR } from '../../data/palette.js';
import { SFX, audio } from '../../engine/audio.js';
import { kFront, kSelect, kShh, kThrow } from '../../engine/collisions-l2.js';
import { $, shade } from '../../engine/utils.js';
import { act, callBoris } from '../../entities/level1-desk.js';
import { rows, toggleSpaces } from './hud-l1.js';

export function pixSvg(rows, map){
  const h = rows.length, w = rows[0].length; let s = '';
  rows.forEach((r, y) => { let x = 0; while (x < w){ const c = r[x]; if (c === '.'){ x++; continue; } let e = x; while (e < w && r[e] === c) e++; s += `<rect x="${x}" y="${y}" width="${e - x}" height="1" fill="${(map && map[c]) || 'currentColor'}"/>`; x = e; } });
  return `<svg viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true">${s}</svg>`;
}
export function starsHTML(n){ let s = ''; for (let i = 0; i < 3; i++) s += `<span class="${i < n ? 'on' : 'off'}">${pixSvg(STAR)}</span>`; return s; }

export function buildButtons(){
  const A = $('actions'), Sp = $('spaces');
  A.innerHTML = ACTIONS.map(a => `<button class="act${NEEDS_SIGB.includes(a.id) ? ' needsig' : ''}" id="btn-${a.id}" data-a="${a.id}" type="button"><span class="key">${a.key}</span>${pixSvg(ICON_PAT[a.id], ICON_MAP[a.id])}<b>${a.label}</b><small>${a.sub}</small></button>`).join('')
    + `<button class="act cart" id="btnCart" data-a="CART" type="button"><span class="key">C</span>${pixSvg(ICON_PAT.CART, ICON_MAP.CART)}<b>Vider le chariot</b><span class="meter"><i id="cartFill"></i></span><small class="cnt" id="cartTxt">0/${CAP}</small></button>`;
  Sp.innerHTML = '<div class="sp-title"><span>Orienter vers…</span></div>'
    + SPACES.map(s => `<button class="act" id="sp-${s.id}" data-s="${s.id}" type="button"><span class="key">${s.key}</span><span class="sw" style="background:${s.color}"></span><b>${s.label}</b></button>`).join('')
    + '<button class="act back" data-back="1" type="button"><span class="key">Échap</span><b>Annuler</b><small>revenir aux actions</small></button>';
  A.addEventListener('click', e => { const b = e.target.closest('button[data-a]'); if (b) act(b.dataset.a); });
  $('sBody').addEventListener('click', e => { if (e.target.closest('#btnBoris')) callBoris(); });
  $('btnBoris2').addEventListener('click', callBoris);
  Sp.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.back){ SFX.click(); toggleSpaces(false); } else if (b.dataset.s) act('ORIENT', b.dataset.s);
  });
}

export function heartsHTML(n, max = K_CALM){ const H = ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...']; let s = ''; for (let i = 0; i < max; i++) s += `<span class="${i < n ? 'on' : 'off'}">${pixSvg(H)}</span>`; return s; }
export function bookIcon(b){
  const rows = [];
  for (let y = 0; y < 9; y++){
    let r = '';
    for (let x = 0; x < 13; x++){
      const edge = x === 0 || y === 0 || y === 8 || x === 12;
      let ch = edge ? '#' : x === 1 ? 's' : 'c';
      if (!edge && x >= 4 && x <= 10 && y >= 2 && y <= 6){ const ic = b.ic.rows[y - 2][x - 4]; ch = ic === '.' ? 'w' : ic === '#' ? 'i' : ic; }
      else if (!edge && x >= 4 && x <= 10 && (y === 1 || y === 7)) ch = 'w';
      r += ch;
    }
    rows.push(r);
  }
  return pixSvg(rows, Object.assign({ c: b.color, s: shade(b.color, -.3), w: '#fffaf0', i: b.ic.c }, b.ic.map || {}));
}
export function kBuildButtons(){
  $('k2Books').innerHTML = BOOKS.map(b => `<button class="act book" id="kb-${b.id}" data-b="${b.id}" type="button" aria-pressed="false"><span class="key">${b.key}</span>${bookIcon(b)}<b>${b.label}</b></button>`).join('');
  $('k2Tools').innerHTML = `<button class="act k2throw-btn" id="k2Throw" type="button"><b>Lancer&#8239;!</b><small>au plus proche</small></button><button class="act" id="k2Shh" type="button"><span class="key">S</span><b>Chuuut&#8239;!</b><span class="meter"><i id="k2ShhFill"></i></span><small>fige les enfants</small></button>`;
  $('k2Books').addEventListener('click', e => { const b = e.target.closest('button[data-b]'); if (b) kSelect(b.dataset.b); });
  $('k2Throw').addEventListener('click', () => { audio(); kThrow(kFront()); });
  $('k2Shh').addEventListener('click', kShh);
}
