// Rendu HD-2D de « Call of Cthulhu » : éveil de l'affiche « Le Petit Cthulhu », portail abyssal & tentacules à ventouses
import { S } from '../../engine/runtime.js';
import { RM, clamp, lerp } from '../../engine/utils.js';
import { G, SQ } from '../../entities/state.js';
import { R, ctx } from '../canvas.js';

const MX = 160, MY = 19, CX = 191;

// 1. Animation sur le cadre « Le Petit Cthulhu » (yeux émeraude lumineux, portail marin bouillonnant, ailes qui battent)
export function drawCthulhuPosterFX(){
  const anim = SQ.cthulhuAnim;
  const pulse = SQ.cthulhuPulse || 0;
  if (!anim && pulse <= 0) return;

  const t = G.clk;
  const active = Boolean(anim);
  const strength = active ? Math.sin(clamp(anim.t / anim.dur, 0, 1) * Math.PI) : clamp(pulse, 0, 1);
  const shakeX = active && !RM ? Math.round(Math.sin(t * 42) * 1.1 * strength) : 0;

  ctx.save();
  // Halo volumétrique émeraude-turquoise débordant autour du cadre sur le mur
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const rg = ctx.createRadialGradient(CX * S, (MY + 19) * S, 4 * S, CX * S, (MY + 19) * S, (38 + strength * 14) * S);
  rg.addColorStop(0, `rgba(110,255,180,${(.36 * strength).toFixed(3)})`);
  rg.addColorStop(.52, `rgba(48,196,178,${(.18 * strength).toFixed(3)})`);
  rg.addColorStop(1, 'rgba(32,120,140,0)');
  ctx.fillStyle = rg;
  ctx.fillRect((MX - 24) * S, (MY - 16) * S, 110 * S, 76 * S);
  ctx.restore();

  // Portail marin abyssal qui s'ouvre dans la mer du tableau
  if (active){
    const open = clamp(Math.sin(clamp(anim.t / anim.dur, 0, 1) * Math.PI) * 1.35, 0, 1);
    const pw = Math.round(52 * open), ph = Math.round(10 * open);
    const px = CX - Math.floor(pw / 2) + shakeX, py = MY + 26 - Math.floor(ph / 2);
    R(ctx, '#0c2c38', px, py, pw, ph);
    R(ctx, '#1b6472', px + 2, py + 1, Math.max(0, pw - 4), Math.max(1, ph - 2));
    R(ctx, '#48d6c4', px + 4, py + Math.floor(ph / 2), Math.max(0, pw - 8), 1);
    // Vagues bouillonnantes & écume lumineuse
    for (let i = 0; i < 6; i++){
      const wx = MX + 4 + ((Math.floor(t * 24 + i * 11)) % 52);
      R(ctx, '#c8fff8', wx, MY + 23 + (i % 2), 3, 1);
    }
    // Ailes roses du Petit Cthulhu qui battent avec enthousiasme
    const flap = Math.floor(t * 14) % 2 ? -2 : 1;
    R(ctx, '#d45a9e', CX - 16 + shakeX, MY + 5 + flap, 6, 4);
    R(ctx, '#f48ec4', CX - 15 + shakeX, MY + 5 + flap, 3, 1);
    R(ctx, '#d45a9e', CX + 10 + shakeX, MY + 5 + flap, 6, 4);
    R(ctx, '#f48ec4', CX + 12 + shakeX, MY + 5 + flap, 3, 1);
    // Petits tentacules de la barbe qui frétillent
    for (let i = 0; i < 4; i++){
      const bx = CX - 5 + i * 3 + shakeX + Math.round(Math.sin(t * 18 + i * 1.4));
      R(ctx, '#6cc26a', bx, MY + 18, 2, 7);
      R(ctx, '#9ce892', bx, MY + 18, 1, 3);
      R(ctx, '#ffc0d4', bx, MY + 21, 1, 1);
    }
  }

  // Yeux émeraude lumineux du Petit Cthulhu (brillent aussi à chaque clic de la quête !)
  const ey = MY + 9;
  const glowA = (.55 + .45 * Math.sin(t * 16)) * clamp(strength * 1.2, .35, 1);
  R(ctx, `rgba(128,255,168,${(glowA * .45).toFixed(2)})`, CX - 6 + shakeX, ey - 1, 6, 6);
  R(ctx, `rgba(128,255,168,${(glowA * .45).toFixed(2)})`, CX + shakeX, ey - 1, 6, 6);
  R(ctx, '#6eff9e', CX - 5 + shakeX, ey, 4, 4);
  R(ctx, '#6eff9e', CX + 1 + shakeX, ey, 4, 4);
  R(ctx, '#ffffff', CX - 4 + shakeX, ey + 1, 2, 2);
  R(ctx, '#ffffff', CX + 2 + shakeX, ey + 1, 2, 2);

  // Bordure dorée du cadre qui scintille en émeraude pendant l'invocation
  if (active){
    const fa = (.45 + .35 * Math.sin(t * 12)) * strength;
    R(ctx, `rgba(120,255,180,${fa.toFixed(2)})`, MX, MY, 62, 1);
    R(ctx, `rgba(120,255,180,${fa.toFixed(2)})`, MX, MY + 37, 62, 1);
    R(ctx, `rgba(120,255,180,${fa.toFixed(2)})`, MX, MY, 1, 38);
    R(ctx, `rgba(120,255,180,${fa.toFixed(2)})`, MX + 61, MY, 1, 38);
  }
  ctx.restore();
}

// 2. Grands tentacules pixel-art verts à ventouses roses jaillissant du tableau pour attraper & aspirer les enfants
export function drawCthulhuTentacles(){
  const anim = SQ.cthulhuAnim;
  if (!anim) return;
  const t = G.clk;

  ctx.save();
  for (let idx = 0; idx < anim.entries.length; idx++){
    const e = anim.entries[idx];
    const lt = anim.t - e.delay;
    if (lt <= 0 || lt > 1.72) continue;

    // Calcul de l'extrémité actuelle du tentacule selon la phase (jaillissement -> enroulement -> aspiration)
    let tx, ty, reach = 1;
    if (lt < .46){
      const u = clamp(lt / .46, 0, 1);
      reach = u;
      tx = lerp(e.px, e.sx, u);
      ty = lerp(e.py, e.sy - 8, u);
    } else if (lt < 1.56){
      tx = e.kid.x;
      ty = e.kid.y - 8;
    } else {
      const u = 1 - clamp((lt - 1.56) / .16, 0, 1);
      reach = u;
      tx = lerp(e.px, e.px + (e.sx - e.px) * .12, u);
      ty = lerp(e.py, e.py + 12, u);
    }

    // Courbe articulée en 18 segments pixel-art 4 tons + ventouses roses
    const segs = 18;
    const ctrlX = (e.px + tx) * .5 + Math.sin(t * 9 + idx * 2.1) * 14 * reach;
    const ctrlY = (e.py + ty) * .5 - 10 + Math.cos(t * 7 + idx) * 6;
    for (let i = 0; i <= segs; i++){
      const u = i / segs;
      const omt = 1 - u;
      const px = Math.round(omt * omt * e.px + 2 * omt * u * ctrlX + u * u * tx);
      const py = Math.round(omt * omt * e.py + 2 * omt * u * ctrlY + u * u * ty);
      const rad = Math.max(1, Math.round(lerp(3.2, 1.3, u)));
      R(ctx, '#1b3826', px - rad - 1, py - rad, rad * 2 + 2, rad * 2 + 1);
      R(ctx, '#3e8c48', px - rad, py - rad + 1, rad * 2, Math.max(1, rad * 2 - 1));
      R(ctx, '#6cc26a', px - rad, py - rad + 1, Math.max(1, rad * 2 - 1), Math.max(1, rad));
      R(ctx, '#a6f29a', px - rad + 1, py - rad + 1, Math.max(1, rad - 1), 1);
      if (i % 3 === 1 && i > 1 && i < segs - 1){
        R(ctx, '#ff98bc', px, py + Math.max(0, rad - 1), 2, 1);
        R(ctx, '#ffe0ec', px, py + Math.max(0, rad - 1), 1, 1);
      }
    }

    // Anneaux d'enroulement autour de l'enfant pendant la capture & la montée
    if (lt >= .46 && lt < 1.56 && !e.taken){
      const kx = Math.round(e.kid.x), ky = Math.round(e.kid.y - 7);
      R(ctx, '#1b3826', kx - 5, ky - 2, 11, 5);
      R(ctx, '#58b45a', kx - 4, ky - 1, 9, 3);
      R(ctx, '#a6f29a', kx - 3, ky - 1, 6, 1);
      R(ctx, '#ff98bc', kx - 2, ky + 1, 2, 1);
      R(ctx, '#ff98bc', kx + 2, ky + 1, 2, 1);
    }
  }

  // Bulles marines translucides qui s'échappent de l'affiche
  for (const b of anim.bubbles){
    const bx = Math.round(b.x), by = Math.round(b.y);
    R(ctx, 'rgba(130,248,236,.52)', bx, by, b.r + 1, b.r + 1);
    R(ctx, 'rgba(255,255,255,.85)', bx, by, 1, 1);
  }
  ctx.restore();
}
