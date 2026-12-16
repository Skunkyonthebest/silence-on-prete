import { P } from '../../data/palette.js';
import { S } from '../../engine/runtime.js';
import { RM } from '../../engine/utils.js';
import { G, M } from '../../entities/state.js';
import { R, T, ctx } from '../canvas.js';

export function mRenderColleagues() {
  // 7. Rangée arrière : 3 collègues expressifs 16-bit dans des fauteuils club en cuir vert
  const drawChairBack = (cx, cy, hw, hh, talking) => {
    if (talking){
      const sg = ctx.createRadialGradient(cx * S, (cy - 14) * S, 2 * S, cx * S, (cy - 14) * S, 22 * S);
      sg.addColorStop(0, 'rgba(255,226,144,.22)'); sg.addColorStop(1, 'rgba(255,226,144,0)');
      ctx.fillStyle = sg; ctx.fillRect((cx - 22) * S, (cy - 36) * S, 44 * S, 44 * S);
    }
    R(ctx, P.ink, cx - hw - 1, cy - hh - 1, hw * 2 + 2, hh + 2);
    R(ctx, '#1b342a', cx - hw, cy - hh, hw * 2, hh);
    R(ctx, '#2a4d3f', cx - hw + 1, cy - hh + 1, hw * 2 - 2, hh - 2);
    R(ctx, '#3f6e5b', cx - hw + 2, cy - hh + 1, hw * 2 - 4, 2);
    R(ctx, '#f0c85e', cx - hw + 1, cy - hh + 2, 1, 1); R(ctx, '#f0c85e', cx + hw - 2, cy - hh + 2, 1, 1);
  };

  // --- Direction (gauche, x=86, y=132) ---
  { const x = 86, y = 132, talking = M.speaker === 'Direction';
    const bob = talking && !RM ? Math.floor(G.clk * 5) % 2 : 0;
    const mouth = talking && !RM && Math.floor(G.clk * 9) % 2 === 0;
    const blink = !RM && ((G.clk + .4) % 4.6) > 4.45;
    drawChairBack(x, y, 8, 17, talking);
    R(ctx, P.ink, x - 7, y - 11 + bob, 14, 12);
    R(ctx, '#24324d', x - 6, y - 10 + bob, 12, 11);
    R(ctx, '#384e74', x - 5, y - 10 + bob, 3, 9);
    R(ctx, '#1b263b', x + 3, y - 10 + bob, 3, 9);
    R(ctx, '#f7efe0', x - 2, y - 10 + bob, 4, 6);
    R(ctx, '#a8321f', x, y - 9 + bob, 1, 5); R(ctx, '#df5642', x, y - 9 + bob, 1, 2);
    R(ctx, P.ink, x - 5, y - 21 + bob, 10, 11);
    R(ctx, '#f2c6a2', x - 4, y - 19 + bob, 8, 9); R(ctx, '#d4a17d', x + 2, y - 18 + bob, 2, 7);
    R(ctx, '#5c3f26', x - 5, y - 22 + bob, 10, 4); R(ctx, '#86603e', x - 4, y - 22 + bob, 5, 2);
    R(ctx, '#a89f94', x - 5, y - 19 + bob, 1, 2); R(ctx, '#a89f94', x + 4, y - 19 + bob, 1, 2);
    if (blink){
      R(ctx, '#7a543c', x - 3, y - 15 + bob, 2, 1); R(ctx, '#7a543c', x + 1, y - 15 + bob, 2, 1);
    } else {
      R(ctx, P.ink, x - 3, y - 16 + bob, 2, 2); R(ctx, '#ffffff', x - 3, y - 16 + bob, 1, 1);
      R(ctx, P.ink, x + 1, y - 16 + bob, 2, 2); R(ctx, '#ffffff', x + 1, y - 16 + bob, 1, 1);
    }
    R(ctx, '#e6b850', x - 4, y - 17 + bob, 4, 1); R(ctx, '#e6b850', x, y - 17 + bob, 4, 1);
    R(ctx, '#c08a68', x - 1, y - 14 + bob, 2, 1);
    R(ctx, mouth ? '#8a3a32' : '#b86c5a', x - 1, y - 12 + bob, 2, mouth ? 2 : 1);
    if (talking){
      R(ctx, '#f2c6a2', x + 7, y - 8 - bob, 3, 2);
      R(ctx, '#8a9aa8', x + 9, y - 11 - bob, 2, 4);
      R(ctx, 'rgba(255,69,58,.45)', x + 9, y - 13 - bob, 3, 3);
      R(ctx, '#ff453a', x + 10, y - 12 - bob, 1, 1);
    }
  }

  // --- Le conservateur (centre, x=158, y=134) ---
  { const x = 158, y = 134, talking = M.speaker === 'Le conservateur';
    const nod = talking && !RM ? Math.floor(G.clk * 5) % 2 : 0;
    const mouth = talking && !RM && Math.floor(G.clk * 8) % 2 === 0;
    const blink = !RM && ((G.clk + 1.9) % 5.2) > 5.05;
    drawChairBack(x, y, 9, 19, talking);
    R(ctx, P.ink, x - 8, y - 12 + nod, 16, 13);
    R(ctx, '#48366a', x - 7, y - 11 + nod, 14, 12);
    R(ctx, '#634e8e', x - 6, y - 11 + nod, 4, 10);
    R(ctx, '#32244a', x + 4, y - 11 + nod, 3, 10);
    R(ctx, '#e6b850', x - 3, y - 11 + nod, 1, 10); R(ctx, '#e6b850', x + 2, y - 11 + nod, 1, 10);
    R(ctx, '#b23422', x - 1, y - 10 + nod, 2, 5); R(ctx, '#f0c456', x - 1, y - 8 + nod, 2, 1);
    R(ctx, P.ink, x - 5, y - 21 + nod, 10, 10);
    R(ctx, '#eccaa8', x - 4, y - 20 + nod, 8, 7); R(ctx, '#cfa986', x + 2, y - 19 + nod, 2, 5);
    R(ctx, '#f6f6ee', x - 4, y - 15 + nod, 8, 4); R(ctx, '#dfdfd5', x - 3, y - 11 + nod, 6, 3); R(ctx, '#c8c8be', x - 2, y - 8 + nod, 4, 2);
    R(ctx, '#f6f6ee', x - 4, y - 19 + nod, 3, 1); R(ctx, '#f6f6ee', x + 1, y - 19 + nod, 3, 1);
    if (blink){
      R(ctx, '#8a6d56', x - 3, y - 17 + nod, 2, 1); R(ctx, '#8a6d56', x + 1, y - 17 + nod, 2, 1);
    } else {
      R(ctx, P.ink, x - 3, y - 18 + nod, 2, 2); R(ctx, '#ffffff', x - 3, y - 18 + nod, 1, 1);
      R(ctx, P.ink, x + 1, y - 18 + nod, 2, 2); R(ctx, '#ffffff', x + 1, y - 18 + nod, 1, 1);
    }
    R(ctx, '#d4aa44', x - 4, y - 16 + nod, 4, 1); R(ctx, '#d4aa44', x, y - 16 + nod, 4, 1);
    if (mouth) R(ctx, '#7a2c2c', x - 1, y - 14 + nod, 2, 2);
    R(ctx, '#23234f', x - 8, y - 22 + nod, 16, 2); R(ctx, '#42428c', x - 7, y - 22 + nod, 14, 1);
    for (let i = 0; i < 8; i++){
      const w = 10 - i, ox = i > 4 ? i - 4 : 0;
      R(ctx, '#38387a', x - Math.floor(w / 2) + ox, y - 23 - i + nod, w, 1);
      R(ctx, '#5656aa', x - Math.floor(w / 2) + ox, y - 23 - i + nod, 2, 1);
    }
    R(ctx, '#e8bc52', x - 4, y - 23 + nod, 8, 1);
    R(ctx, '#ffe892', x + 2, y - 30 + nod, 2, 1); R(ctx, '#ffe892', x - 1, y - 26 + nod, 1, 1);
    R(ctx, '#fffaf0', x - 2, y - 25 + nod, 4, 2); R(ctx, P.red, x - 2, y - 25 + nod, 4, 1);
    if (talking){
      R(ctx, '#6b4a2a', x + 9, y - 18 - nod, 2, 14);
      R(ctx, '#9be87a', x + 9, y - 20 - nod, 2, 2); R(ctx, '#e6ffd8', x + 9, y - 20 - nod, 1, 1);
      R(ctx, 'rgba(155,232,122,.42)', x + 8, y - 21 - nod, 4, 4);
    }
  }

  // --- Collègue (droite, x=224, y=133) ---
  { const x = 224, y = 133, talking = M.speaker === 'Collègue';
    const bob = talking && !RM ? Math.floor(G.clk * 6) % 2 : 0;
    const mouth = talking && !RM && Math.floor(G.clk * 9) % 2 === 0;
    const blink = !RM && ((G.clk + 3.1) % 4.3) > 4.15;
    drawChairBack(x, y, 7, 17, talking);
    R(ctx, P.ink, x - 6, y - 11 + bob, 12, 12);
    R(ctx, '#be5d80', x - 5, y - 10 + bob, 10, 11);
    R(ctx, '#da7ea0', x - 4, y - 10 + bob, 3, 9);
    R(ctx, '#964261', x + 3, y - 10 + bob, 2, 9);
    R(ctx, '#fffaf0', x - 2, y - 10 + bob, 4, 5);
    R(ctx, '#f4de96', x - 2, y - 9 + bob, 1, 1); R(ctx, '#f4de96', x, y - 8 + bob, 1, 1); R(ctx, '#f4de96', x + 1, y - 9 + bob, 1, 1);
    R(ctx, P.ink, x - 5, y - 20 + bob, 10, 10);
    R(ctx, '#cc9064', x - 4, y - 18 + bob, 8, 8); R(ctx, '#ab744b', x + 2, y - 17 + bob, 2, 6);
    R(ctx, '#261812', x - 5, y - 21 + bob, 10, 4); R(ctx, '#4d3528', x - 4, y - 21 + bob, 5, 2);
    R(ctx, '#261812', x - 5, y - 17 + bob, 2, 7); R(ctx, '#261812', x + 3, y - 17 + bob, 2, 7);
    if (blink){
      R(ctx, '#5c3a24', x - 3, y - 15 + bob, 2, 1); R(ctx, '#5c3a24', x + 1, y - 15 + bob, 2, 1);
    } else {
      R(ctx, P.ink, x - 3, y - 16 + bob, 2, 2); R(ctx, '#ffffff', x - 3, y - 16 + bob, 1, 1);
      R(ctx, P.ink, x + 1, y - 16 + bob, 2, 2); R(ctx, '#ffffff', x + 1, y - 16 + bob, 1, 1);
    }
    R(ctx, 'rgba(235,120,130,.46)', x - 4, y - 13 + bob, 2, 1); R(ctx, 'rgba(235,120,130,.46)', x + 2, y - 13 + bob, 2, 1);
    R(ctx, mouth ? '#8f2e48' : '#b8506a', x - 1, y - 12 + bob, 2, mouth ? 2 : 1);
    if (talking){
      R(ctx, P.ink, x - 11, y - 13 - bob, 5, 7);
      R(ctx, '#3d6fb6', x - 10, y - 12 - bob, 3, 5);
      R(ctx, '#f0c85e', x - 10, y - 12 - bob, 1, 5);
      R(ctx, '#fffaf0', x - 9, y - 11 - bob, 2, 1);
    }
  }
  // Regard suspicieux de la Direction ou du conservateur vers le carnet de coloriage
  if (M.watchPhase === 'warn' || M.watchPhase === 'look'){
    const isDir = M.watchWho === 'Direction';
    const wx = isDir ? 86 : 158, wy = isDir ? 116 : 116;
    const pulse = RM ? 1 : (.65 + .35 * Math.sin(G.clk * 14));
    if (M.watchPhase === 'look'){
      ctx.save();
      const col = M.watchCaught ? `rgba(225,48,60,${(.36 * pulse).toFixed(2)})` : `rgba(255,196,64,${(.26 * pulse).toFixed(2)})`;
      const cg = ctx.createLinearGradient(wx * S, wy * S, 242 * S, 152 * S);
      cg.addColorStop(0, col); cg.addColorStop(1, 'rgba(255,90,64,0)');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.moveTo(wx * S, wy * S);
      ctx.lineTo(222 * S, 166 * S);
      ctx.lineTo(264 * S, 140 * S);
      ctx.closePath(); ctx.fill();
      ctx.restore();
      T(ctx, M.watchCaught ? '!!' : '👀', wx, wy - 20, 7, M.watchCaught ? '#ff4a5a' : '#ffe066', 'center', P.ink, '700');
    } else {
      T(ctx, '!', wx, wy - 20, 7.5, '#ffd36a', 'center', P.ink, '700');
    }
  }
}
