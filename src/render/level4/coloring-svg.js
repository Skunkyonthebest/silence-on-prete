import { M4_COLORS, M4_ZONES } from '../../data/level4-config.js';
import { audio } from '../../engine/audio.js';
import { getAuraInfo } from '../../engine/aura.js';
import { $, fr } from '../../engine/utils.js';
import { mSelectColor } from '../../entities/level4-coloring.js';
import { M } from '../../entities/state.js';

export function mBuildColoring(){
  const svg = $('m4CatSvg');
  if (svg){
    const NS = 'http://www.w3.org/2000/svg';
    svg.innerHTML = '';
    const gBg = document.createElementNS(NS, 'g');
    gBg.setAttribute('pointer-events', 'none');
    gBg.innerHTML = ''
      + '<rect x="3" y="3" width="214" height="144" fill="none" stroke="rgba(138,86,52,.22)" stroke-width="1" stroke-dasharray="4 3"/>'
      + '<path d="M 8,14 L 8,8 L 14,8 M 206,8 L 212,8 L 212,14 M 8,136 L 8,142 L 14,142 M 206,142 L 212,142 L 212,136" fill="none" stroke="#8a5634" stroke-width="1.2"/>'
      + '<circle cx="14" cy="48" r="1.4" fill="rgba(230,184,62,.55)"/><circle cx="48" cy="18" r="1.2" fill="rgba(230,184,62,.55)"/>'
      + '<path d="M 196,24 L 198,28 L 202,30 L 198,32 L 196,36 L 194,32 L 190,30 L 194,28 Z" fill="rgba(230,184,62,.45)"/>'
      + '<ellipse cx="112" cy="143" rx="88" ry="4" fill="rgba(35,26,20,.10)"/>';
    const gZones = document.createElementNS(NS, 'g');
    const gShade = document.createElementNS(NS, 'g');
    gShade.setAttribute('pointer-events', 'none');
    const gInk = document.createElementNS(NS, 'g');
    gInk.setAttribute('pointer-events', 'none');
    const gNums = document.createElementNS(NS, 'g');
    gNums.setAttribute('pointer-events', 'none');
    for (const z of M4_ZONES){
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', z.d);
      p.setAttribute('data-z', z.id);
      p.setAttribute('class', 'm4z');
      p.setAttribute('fill', '#f4ead2');
      p.setAttribute('stroke', '#231a14');
      p.setAttribute('stroke-width', '1.8');
      p.setAttribute('stroke-linejoin', 'round');
      gZones.appendChild(p);
      const t = document.createElementNS(NS, 'text');
      t.setAttribute('x', z.nx);
      t.setAttribute('y', z.ny);
      t.setAttribute('data-zn', z.id);
      t.setAttribute('class', 'm4z-num');
      t.textContent = String(z.c);
      gNums.appendChild(t);
    }
    gShade.innerHTML = ''
      + '<path d="M 56,31 Q 90,26 122,36" fill="none" stroke="rgba(255,253,245,.26)" stroke-width="2.4" stroke-linecap="round"/>'
      + '<path d="M 114,48 Q 124,62 110,72" fill="none" stroke="rgba(35,26,20,.14)" stroke-width="3" stroke-linecap="round"/>'
      + '<path d="M 130,84 Q 137,102 128,118" fill="none" stroke="rgba(35,26,20,.14)" stroke-width="3.2" stroke-linecap="round"/>'
      + '<path d="M 164,61 Q 170,69 166,84" fill="none" stroke="rgba(255,253,245,.24)" stroke-width="2" stroke-linecap="round"/>'
      + '<path d="M 178,118 A 11,11 0 0,1 196,116" fill="none" stroke="rgba(255,253,245,.26)" stroke-width="2" stroke-linecap="round"/>'
      + '<path d="M 180,136 A 14,14 0 0,0 202,130" fill="none" stroke="rgba(35,26,20,.15)" stroke-width="2.4" stroke-linecap="round"/>'
      + '<path d="M 28,136 Q 94,142 160,136" fill="none" stroke="rgba(35,26,20,.14)" stroke-width="2.4" stroke-linecap="round"/>'
      + '<circle cx="87.5" cy="82.5" r="2.1" fill="rgba(255,253,245,.34)"/>'
      + '<ellipse cx="64" cy="59" rx="4.5" ry="2.4" fill="rgba(236,130,156,.28)"/>'
      + '<ellipse cx="116" cy="59" rx="4.5" ry="2.4" fill="rgba(236,130,156,.28)"/>';
    gInk.innerHTML = ''
      + '<circle cx="74" cy="48" r="3.9" fill="#231a14"/>'
      + '<circle cx="72.6" cy="46.6" r="1.4" fill="#fffdf5"/>'
      + '<circle cx="75.3" cy="49.5" r=".7" fill="#fffdf5"/>'
      + '<circle cx="106" cy="48" r="3.9" fill="#231a14"/>'
      + '<circle cx="104.6" cy="46.6" r="1.4" fill="#fffdf5"/>'
      + '<circle cx="107.3" cy="49.5" r=".7" fill="#fffdf5"/>'
      + '<path d="M 69,43 Q 74,40 79,43 M 101,43 Q 106,40 111,43" fill="none" stroke="#231a14" stroke-width="1.1" stroke-linecap="round"/>'
      + '<path d="M 85,66 Q 87.5,70.5 90,66 Q 92.5,70.5 95,66" fill="none" stroke="#231a14" stroke-width="1.6" stroke-linecap="round"/>'
      + '<path d="M 73,59 L 45,55 M 73,63 L 44,64 M 74,67 L 48,72" fill="none" stroke="#231a14" stroke-width="1.3" stroke-linecap="round"/>'
      + '<path d="M 107,59 L 135,55 M 107,63 L 136,64 M 106,67 L 132,72" fill="none" stroke="#231a14" stroke-width="1.3" stroke-linecap="round"/>'
      + '<path d="M 73,131 L 73,126 M 79,131 L 79,126 M 101,131 L 101,126 M 107,131 L 107,126" fill="none" stroke="#231a14" stroke-width="1.3" stroke-linecap="round"/>'
      + '<path d="M 87,89 L 93,89 M 90,89 L 90,92" fill="none" stroke="#231a14" stroke-width="1.4" stroke-linecap="round"/>'
      + '<path d="M 178,115 Q 190,110 202,117 M 176,133 Q 190,138 204,132 M 181,120 Q 176,126 183,131 M 199,120 Q 204,126 197,131 M 174,124 Q 160,138 148,136" fill="none" stroke="#231a14" stroke-width="1.35" stroke-linecap="round"/>'
      + '<path d="M 24,138 Q 90,141 162,138" fill="none" stroke="rgba(35,26,20,.28)" stroke-width="1.2" stroke-dasharray="3 3" stroke-linecap="round"/>'
      + '<path d="M 18,125 L 14,129 L 18,132 M 170,125 L 173,129 L 170,132" fill="none" stroke="#231a14" stroke-width="1.3" stroke-linecap="round"/>';
    svg.appendChild(gBg);
    svg.appendChild(gZones);
    svg.appendChild(gShade);
    svg.appendChild(gInk);
    svg.appendChild(gNums);
  }
  const pal = $('m4Palette');
  if (pal){
    pal.innerHTML = M4_COLORS.map(c =>
      `<button class="m4pal-btn" type="button" data-col="${c.id}">`
      + `<span class="m4pal-dot" style="background:${c.hex}"></span>`
      + `<span class="m4pal-meta"><b>${c.id} · ${fr(c.name)}</b><small data-rem="${c.id}">0 rest.</small></span>`
      + `<span class="m4pal-k">${c.id}</span></button>`
    ).join('');
    for (const btn of pal.querySelectorAll('.m4pal-btn')){
      btn.addEventListener('click', () => { audio(); mSelectColor(+btn.getAttribute('data-col')); });
    }
  }
}
export function mSyncColoringUI(){
  const aura = typeof getAuraInfo === 'function' ? getAuraInfo().level : 0;
  const svg = $('m4CatSvg');
  if (svg){
    for (const z of M4_ZONES){
      const el = svg.querySelector(`[data-z="${z.id}"]`);
      const num = svg.querySelector(`[data-zn="${z.id}"]`);
      const isFilled = !!(M.filled && M.filled[z.id]);
      const col = M4_COLORS[z.c - 1];
      if (el){
        el.setAttribute('fill', isFilled ? col.hex : '#f4ead2');
        el.classList.toggle('filled', isFilled);
        el.classList.toggle('hint-aura', aura >= 1 && !isFilled && z.c === M.selColor);
      }
      if (num) num.classList.toggle('done', isFilled);
    }
  }
  const pal = $('m4Palette');
  if (pal){
    const rem = {};
    for (const c of M4_COLORS) rem[c.id] = 0;
    for (const z of M4_ZONES) if (!(M.filled && M.filled[z.id])) rem[z.c]++;
    for (const btn of pal.querySelectorAll('.m4pal-btn')){
      const id = +btn.getAttribute('data-col');
      const left = rem[id] || 0;
      btn.classList.toggle('sel', id === M.selColor);
      btn.classList.toggle('done', left === 0);
      const rEl = btn.querySelector('[data-rem]');
      if (rEl) rEl.textContent = left === 0 ? 'Fini ✓' : `${left} zone${left > 1 ? 's' : ''}`;
    }
  }
}
