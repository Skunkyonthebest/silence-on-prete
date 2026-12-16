// Collègues 2× HD LucasArts du Niveau 4 (Direction, Le conservateur, Collègue) + cône de vigilance
import { P } from '../../data/palette.js';
import { S } from '../../engine/runtime.js';
import { RM } from '../../engine/utils.js';
import { G, M } from '../../entities/state.js';
import { R2, T, ctx } from '../canvas.js';

function drawChairBack(cx, cy, hw, hh, talking){
  if (talking){
    const sg = ctx.createRadialGradient(cx * S, (cy - 14) * S, 2 * S, cx * S, (cy - 14) * S, 22 * S);
    sg.addColorStop(0, 'rgba(255,226,144,.22)'); sg.addColorStop(1, 'rgba(255,226,144,0)');
    ctx.fillStyle = sg; ctx.fillRect((cx - 22) * S, (cy - 36) * S, 44 * S, 44 * S);
  }
  R2(ctx, '#120c10', cx - hw - 1, cy - hh - 1, hw * 2 + 2, hh + 2);
  R2(ctx, '#183026', cx - hw, cy - hh, hw * 2, hh);
  R2(ctx, '#284c3d', cx - hw + 1, cy - hh + 1, hw * 2 - 2, hh - 2);
  R2(ctx, '#467a64', cx - hw + 2, cy - hh + 1, hw * 2 - 4, 2);
  R2(ctx, '#f4cc62', cx - hw + 1, cy - hh + 2, 1.2, 1.2);
  R2(ctx, '#f4cc62', cx + hw - 2.2, cy - hh + 2, 1.2, 1.2);
}

export function mRenderColleagues() {
  // --- Direction (gauche, x=86, y=132) ---
  { const x = 86, y = 132, talking = M.speaker === 'Direction';
    const bob = talking && !RM ? (Math.floor(G.clk * 5) % 2) * .6 : 0;
    const mouth = talking && !RM && Math.floor(G.clk * 9) % 2 === 0;
    const blink = !RM && ((G.clk + .4) % 4.6) > 4.45;
    drawChairBack(x, y, 8.5, 17, talking);
    R2(ctx, '#140e18', x - 7.5, y - 11.5 + bob, 15, 12.5);
    R2(ctx, '#22304c', x - 6.5, y - 10.5 + bob, 13, 11.5);
    R2(ctx, '#3a527a', x - 5.5, y - 10.5 + bob, 3.5, 9.5);
    R2(ctx, '#182236', x + 3, y - 10.5 + bob, 3.5, 9.5);
    R2(ctx, '#f7efe0', x - 2, y - 10.5 + bob, 4, 6.5);
    R2(ctx, '#a8321f', x - 0.5, y - 9.5 + bob, 1.2, 5.5); R2(ctx, '#ea6048', x - 0.5, y - 9.5 + bob, 1, 2);
    R2(ctx, '#140e18', x - 5.5, y - 21.5 + bob, 11, 11.5);
    R2(ctx, '#f2c6a2', x - 4.5, y - 19.5 + bob, 9, 9.5); R2(ctx, '#ffe0c2', x - 4, y - 19 + bob, 3.5, 4);
    R2(ctx, '#d4a17d', x + 2, y - 18.5 + bob, 2.5, 7.5);
    R2(ctx, '#4c321c', x - 5.5, y - 22.5 + bob, 11, 4.5); R2(ctx, '#8a6240', x - 4, y - 22 + bob, 5.5, 2);
    R2(ctx, '#b2a89c', x - 5, y - 19 + bob, 1.2, 2.5); R2(ctx, '#b2a89c', x + 3.8, y - 19 + bob, 1.2, 2.5);
    if (blink){
      R2(ctx, '#7a543c', x - 3.2, y - 15 + bob, 2.2, 0.8); R2(ctx, '#7a543c', x + 1, y - 15 + bob, 2.2, 0.8);
    } else {
      R2(ctx, '#ffffff', x - 3.2, y - 16 + bob, 2.2, 2); R2(ctx, '#ffffff', x + 1, y - 16 + bob, 2.2, 2);
      R2(ctx, P.ink, x - 2.6, y - 16 + bob, 1.4, 2); R2(ctx, P.ink, x + 1.4, y - 16 + bob, 1.4, 2);
      R2(ctx, '#ffffff', x - 2.6, y - 16 + bob, 0.6, 0.6); R2(ctx, '#ffffff', x + 1.4, y - 16 + bob, 0.6, 0.6);
    }
    R2(ctx, '#e8bc54', x - 4, y - 17 + bob, 3.8, 0.8); R2(ctx, '#e8bc54', x + 0.2, y - 17 + bob, 3.8, 0.8);
    R2(ctx, '#c08a68', x - 0.8, y - 13.8 + bob, 1.6, 1);
    R2(ctx, mouth ? '#8a3a32' : '#b86c5a', x - 1.2, y - 12 + bob, 2.4, mouth ? 1.8 : 0.8);
    if (talking){
      R2(ctx, '#f2c6a2', x + 7, y - 8 - bob, 3, 2);
      R2(ctx, '#8a9aa8', x + 9, y - 11 - bob, 2, 4);
      R2(ctx, 'rgba(255,69,58,.45)', x + 9, y - 13 - bob, 3, 3);
      R2(ctx, '#ff453a', x + 10, y - 12 - bob, 1, 1);
    }
  }

  // --- Le conservateur (centre, x=158, y=134) ---
  { const x = 158, y = 134, talking = M.speaker === 'Le conservateur';
    const nod = talking && !RM ? (Math.floor(G.clk * 5) % 2) * .6 : 0;
    const mouth = talking && !RM && Math.floor(G.clk * 8) % 2 === 0;
    const blink = !RM && ((G.clk + 1.9) % 5.2) > 5.05;
    drawChairBack(x, y, 9.5, 19, talking);
    R2(ctx, '#140e1c', x - 8.5, y - 12.5 + nod, 17, 13.5);
    R2(ctx, '#48366a', x - 7.5, y - 11.5 + nod, 15, 12.5);
    R2(ctx, '#6a5298', x - 6.5, y - 11.5 + nod, 4.5, 10.5);
    R2(ctx, '#302248', x + 4, y - 11.5 + nod, 3.5, 10.5);
    R2(ctx, '#ecc056', x - 3.2, y - 11.5 + nod, 1, 10.5); R2(ctx, '#ecc056', x + 2.2, y - 11.5 + nod, 1, 10.5);
    R2(ctx, '#b23422', x - 1, y - 10 + nod, 2, 5.5); R2(ctx, '#f4cc5e', x - 1, y - 8 + nod, 2, 1);
    R2(ctx, '#140e1c', x - 5.5, y - 21.5 + nod, 11, 10.5);
    R2(ctx, '#eccaa8', x - 4.5, y - 20.5 + nod, 9, 7.5); R2(ctx, '#cfa986', x + 2, y - 19.5 + nod, 2.5, 5.5);
    R2(ctx, '#f6f6ee', x - 4.5, y - 15 + nod, 9, 4); R2(ctx, '#dfdfd5', x - 3.5, y - 11 + nod, 7, 3); R2(ctx, '#c8c8be', x - 2, y - 8 + nod, 4, 2);
    R2(ctx, '#f6f6ee', x - 4, y - 19 + nod, 3, 1); R2(ctx, '#f6f6ee', x + 1, y - 19 + nod, 3, 1);
    if (blink){
      R2(ctx, '#8a6d56', x - 3, y - 17 + nod, 2, 0.8); R2(ctx, '#8a6d56', x + 1, y - 17 + nod, 2, 0.8);
    } else {
      R2(ctx, '#ffffff', x - 3.2, y - 18 + nod, 2.2, 2); R2(ctx, '#ffffff', x + 1, y - 18 + nod, 2.2, 2);
      R2(ctx, P.ink, x - 2.6, y - 18 + nod, 1.4, 2); R2(ctx, P.ink, x + 1.4, y - 18 + nod, 1.4, 2);
      R2(ctx, '#ffffff', x - 2.6, y - 18 + nod, 0.6, 0.6); R2(ctx, '#ffffff', x + 1.4, y - 18 + nod, 0.6, 0.6);
    }
    R2(ctx, '#deb24a', x - 4, y - 16 + nod, 3.8, 0.8); R2(ctx, '#deb24a', x + 0.2, y - 16 + nod, 3.8, 0.8);
    if (mouth) R2(ctx, '#7a2c2c', x - 1, y - 14 + nod, 2, 1.8);
    R2(ctx, '#18183c', x - 8.5, y - 22.5 + nod, 17, 2.5); R2(ctx, '#464896', x - 7.5, y - 22 + nod, 15, 1.2);
    for (let i = 0; i < 8; i++){
      const w = 10 - i, ox = i > 4 ? i - 4 : 0;
      R2(ctx, '#343678', x - Math.floor(w / 2) + ox, y - 23 - i + nod, w, 1.2);
      R2(ctx, '#5c60b8', x - Math.floor(w / 2) + ox, y - 23 - i + nod, 2, 1);
    }
    R2(ctx, '#ecc056', x - 4, y - 23 + nod, 8, 1);
    R2(ctx, '#ffe892', x + 2, y - 30 + nod, 1.8, 1); R2(ctx, '#ffe892', x - 1, y - 26 + nod, 1, 1);
    R2(ctx, '#fffaf0', x - 2, y - 25 + nod, 4, 2); R2(ctx, P.red, x - 2, y - 25 + nod, 4, 0.8);
    if (talking){
      R2(ctx, '#5c3c1e', x + 9, y - 18 - nod, 2, 14);
      R2(ctx, '#9be87a', x + 8.8, y - 20 - nod, 2.4, 2.2); R2(ctx, '#e6ffd8', x + 9, y - 20 - nod, 1, 1);
      R2(ctx, 'rgba(155,232,122,.42)', x + 8, y - 21 - nod, 4, 4);
    }
  }

  // --- Collègue (droite, x=224, y=133) ---
  { const x = 224, y = 133, talking = M.speaker === 'Collègue';
    const bob = talking && !RM ? (Math.floor(G.clk * 6) % 2) * .6 : 0;
    const mouth = talking && !RM && Math.floor(G.clk * 9) % 2 === 0;
    const blink = !RM && ((G.clk + 3.1) % 4.3) > 4.15;
    drawChairBack(x, y, 7.5, 17, talking);
    R2(ctx, '#160c14', x - 6.5, y - 11.5 + bob, 13, 12.5);
    R2(ctx, '#be5d80', x - 5.5, y - 10.5 + bob, 11, 11.5);
    R2(ctx, '#df84a6', x - 4.5, y - 10.5 + bob, 3.5, 9.5);
    R2(ctx, '#923e5e', x + 3, y - 10.5 + bob, 2.5, 9.5);
    R2(ctx, '#fffaf0', x - 2, y - 10.5 + bob, 4, 5.5);
    R2(ctx, '#f4de96', x - 2, y - 9 + bob, 1, 1); R2(ctx, '#f4de96', x, y - 8 + bob, 1, 1); R2(ctx, '#f4de96', x + 1, y - 9 + bob, 1, 1);
    R2(ctx, '#160c14', x - 5.5, y - 20.5 + bob, 11, 10.5);
    R2(ctx, '#cc9064', x - 4.5, y - 18.5 + bob, 9, 8.5); R2(ctx, '#e2a87c', x - 4, y - 18 + bob, 3.5, 4);
    R2(ctx, '#ab744b', x + 2, y - 17.5 + bob, 2.5, 6.5);
    R2(ctx, '#221410', x - 5.5, y - 21.5 + bob, 11, 4.5); R2(ctx, '#543a2c', x - 4, y - 21 + bob, 5.5, 2);
    R2(ctx, '#221410', x - 5.5, y - 17 + bob, 2, 7.5); R2(ctx, '#221410', x + 3.5, y - 17 + bob, 2, 7.5);
    if (blink){
      R2(ctx, '#5c3a24', x - 3, y - 15 + bob, 2, 0.8); R2(ctx, '#5c3a24', x + 1, y - 15 + bob, 2, 0.8);
    } else {
      R2(ctx, '#ffffff', x - 3.2, y - 16 + bob, 2.2, 2); R2(ctx, '#ffffff', x + 1, y - 16 + bob, 2.2, 2);
      R2(ctx, P.ink, x - 2.6, y - 16 + bob, 1.4, 2); R2(ctx, P.ink, x + 1.4, y - 16 + bob, 1.4, 2);
      R2(ctx, '#ffffff', x - 2.6, y - 16 + bob, 0.6, 0.6); R2(ctx, '#ffffff', x + 1.4, y - 16 + bob, 0.6, 0.6);
    }
    R2(ctx, 'rgba(235,120,130,.46)', x - 4, y - 13 + bob, 2, 1); R2(ctx, 'rgba(235,120,130,.46)', x + 2, y - 13 + bob, 2, 1);
    R2(ctx, mouth ? '#8f2e48' : '#b8506a', x - 1.2, y - 12 + bob, 2.4, mouth ? 1.8 : 0.8);
    if (talking){
      R2(ctx, P.ink, x - 11, y - 13 - bob, 5, 7); R2(ctx, '#3d6fb6', x - 10.2, y - 12.2 - bob, 3.4, 5.4);
      R2(ctx, '#f0c85e', x - 10.2, y - 12.2 - bob, 1, 5.4); R2(ctx, '#fffaf0', x - 9, y - 11 - bob, 2, 1);
    }
  }

  // Regard suspicieux vers le carnet de coloriage
  if (M.watchPhase === 'warn' || M.watchPhase === 'look'){
    const wx = M.watchWho === 'Direction' ? 86 : 158, wy = 116;
    const pulse = RM ? 1 : (.65 + .35 * Math.sin(G.clk * 14));
    if (M.watchPhase === 'look'){
      ctx.save();
      const col = M.watchCaught ? `rgba(225,48,60,${(.36 * pulse).toFixed(2)})` : `rgba(255,196,64,${(.26 * pulse).toFixed(2)})`;
      const cg = ctx.createLinearGradient(wx * S, wy * S, 242 * S, 152 * S);
      cg.addColorStop(0, col); cg.addColorStop(1, 'rgba(255,90,64,0)');
      ctx.fillStyle = cg;
      ctx.beginPath(); ctx.moveTo(wx * S, wy * S); ctx.lineTo(222 * S, 166 * S); ctx.lineTo(264 * S, 140 * S); ctx.closePath(); ctx.fill();
      ctx.restore();
      T(ctx, M.watchCaught ? '!!' : '👀', wx, wy - 20, 7, M.watchCaught ? '#ff4a5a' : '#ffe066', 'center', P.ink, '700');
    } else {
      T(ctx, '!', wx, wy - 20, 7.5, '#ffd36a', 'center', P.ink, '700');
    }
  }
}
