export const ARTWORK_KEYS = [
  'avatar',
  'hero-portrait',
  'bingo',
  'momozzy',
  'vericite',
  'lokerku',
  'perpusku',
  'ragnarok',
  'cv-crypto',
  'gsa-gemini',
  'srv-ai',
  'srv-web',
  'srv-arch',
  'srv-ui',
  'srv-3d',
  'srv-auto',
  'dark-01',
  'dark-02',
  'dark-03',
] as const;

function drawSubtleGrain(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  alpha = 0.045
): void {
  ctx.save();
  ctx.fillStyle = `rgba(13,13,13,${alpha})`;
  const step = 6;
  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      const hash = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
      const frac = hash - Math.floor(hash);
      if (frac > 0.68) {
        ctx.fillRect(x, y, 2, 2);
      }
    }
  }
  ctx.restore();
}

export function renderAbstractArtworkToCanvas(
  key: string,
  width: number,
  height: number
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const w = width;
  const h = height;
  const cx = w * 0.5;
  const cy = h * 0.5;
  const m = Math.min(w, h);

  ctx.save();

  switch (key) {
    case 'avatar': {
      ctx.fillStyle = '#F2F2F0';
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = '#0D0D0D';
      for (let i = 1; i <= 7; i++) {
        ctx.lineWidth = i % 2 === 0 ? m * 0.012 : m * 0.005;
        ctx.beginPath();
        ctx.arc(cx, cy * 0.92, m * 0.065 * i, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.fillStyle = '#0D0D0D';
      ctx.beginPath();
      ctx.arc(cx, cy * 0.74, m * 0.17, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#F2F2F0';
      ctx.fillRect(cx - m * 0.14, cy * 0.69, m * 0.28, m * 0.055);
      ctx.fillStyle = '#0D0D0D';
      ctx.beginPath();
      ctx.arc(cx - m * 0.055, cy * 0.718, m * 0.022, 0, Math.PI * 2);
      ctx.arc(cx + m * 0.055, cy * 0.718, m * 0.022, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#0D0D0D';
      ctx.beginPath();
      ctx.moveTo(cx - m * 0.34, h);
      ctx.lineTo(cx - m * 0.24, cy * 1.12);
      ctx.lineTo(cx + m * 0.24, cy * 1.12);
      ctx.lineTo(cx + m * 0.34, h);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#0D0D0D';
      ctx.lineWidth = m * 0.008;
      ctx.beginPath();
      ctx.moveTo(w * 0.08, cy * 0.72);
      ctx.lineTo(w * 0.92, cy * 0.72);
      ctx.moveTo(cx, h * 0.08);
      ctx.lineTo(cx, h * 0.92);
      ctx.stroke();
      break;
    }

    case 'hero-portrait': {
      ctx.fillStyle = '#0D0D0D';
      ctx.fillRect(0, 0, w, h);

      const beamGrad = ctx.createLinearGradient(w * 0.15, 0, w * 0.95, h * 0.85);
      beamGrad.addColorStop(0, 'rgba(242, 242, 240, 0.24)');
      beamGrad.addColorStop(0.55, 'rgba(242, 242, 240, 0.06)');
      beamGrad.addColorStop(1, 'rgba(13, 13, 13, 0)');
      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.moveTo(w * 0.25, 0);
      ctx.lineTo(w, 0);
      ctx.lineTo(w, h * 0.78);
      ctx.lineTo(w * 0.1, h * 0.45);
      ctx.closePath();
      ctx.fill();

      for (let row = 0; row < 28; row++) {
        for (let col = 0; col < 14; col++) {
          const sx = w * 0.52 + col * (w * 0.032);
          const sy = h * 0.08 + row * (h * 0.031);
          const distCenter = Math.hypot(sx - cx * 1.08, sy - cy * 0.82);
          const dotR = Math.max(
            0.8,
            (1 - Math.min(distCenter / (m * 0.55), 1)) * (m * 0.009)
          );
          ctx.fillStyle = 'rgba(242, 242, 240, 0.45)';
          ctx.beginPath();
          ctx.arc(sx, sy, dotR, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.fillStyle = '#F2F2F0';
      ctx.beginPath();
      ctx.arc(cx * 0.96, cy * 0.72, m * 0.21, -Math.PI * 0.65, Math.PI * 0.48);
      ctx.lineTo(cx * 0.88, cy * 0.96);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#1C1C1B';
      ctx.beginPath();
      ctx.arc(cx * 0.92, cy * 0.72, m * 0.205, Math.PI * 0.48, -Math.PI * 0.65);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#0D0D0D';
      ctx.fillRect(cx - m * 0.22, cy * 0.66, m * 0.44, m * 0.052);
      ctx.strokeStyle = '#F2F2F0';
      ctx.lineWidth = 2;
      ctx.strokeRect(cx - m * 0.22, cy * 0.66, m * 0.44, m * 0.052);

      ctx.fillStyle = '#C8F902';
      ctx.beginPath();
      ctx.arc(cx + m * 0.06, cy * 0.686, m * 0.015, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#181818';
      ctx.beginPath();
      ctx.moveTo(w * 0.06, h);
      ctx.lineTo(w * 0.18, cy * 1.12);
      ctx.lineTo(w * 0.84, cy * 1.08);
      ctx.lineTo(w * 0.96, h);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(242, 242, 240, 0.35)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#F2F2F0';
      ctx.beginPath();
      ctx.moveTo(cx * 0.96, cy * 1.1);
      ctx.lineTo(cx * 1.16, cy * 1.1);
      ctx.lineTo(cx * 1.02, cy * 1.48);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(242, 242, 240, 0.22)';
      ctx.lineWidth = 1;
      ctx.strokeRect(w * 0.05, h * 0.04, w * 0.9, h * 0.92);
      break;
    }

    case 'bingo': {
      ctx.fillStyle = '#064E3B';
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = '#F2F2F0';
      ctx.beginPath();
      ctx.moveTo(0, h * 0.56);
      ctx.lineTo(w, h * 0.34);
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();

      const hexR = m * 0.068;
      const dx = hexR * 1.732;
      const dy = hexR * 1.5;
      for (let row = 0; row < 7; row++) {
        for (let col = -1; col < 9; col++) {
          const hx = col * dx + (row % 2 === 0 ? 0 : dx * 0.5);
          const hy = h * 0.56 + row * dy;
          ctx.beginPath();
          for (let s = 0; s < 6; s++) {
            const ang = (Math.PI / 3) * s + Math.PI / 6;
            const px = hx + hexR * 0.88 * Math.cos(ang);
            const py = hy + hexR * 0.88 * Math.sin(ang);
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          if ((row + col) % 3 === 0) {
            ctx.fillStyle = '#10B981';
            ctx.fill();
          }
          ctx.strokeStyle = 'rgba(13,13,13,0.22)';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }

      ctx.strokeStyle = '#10B981';
      ctx.lineWidth = m * 0.012;
      ctx.beginPath();
      ctx.arc(cx, h * 0.35, m * 0.31, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#F2F2F0';
      ctx.lineWidth = m * 0.004;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.arc(cx, h * 0.35, m * 0.22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      const wrist: [number, number] = [cx, h * 0.48];
      const fingers: [number, number][][] = [
        [
          [cx - m * 0.09, h * 0.43],
          [cx - m * 0.16, h * 0.38],
          [cx - m * 0.22, h * 0.33],
          [cx - m * 0.26, h * 0.28],
        ],
        [
          [cx - m * 0.06, h * 0.37],
          [cx - m * 0.08, h * 0.29],
          [cx - m * 0.09, h * 0.22],
          [cx - m * 0.1, h * 0.16],
        ],
        [
          [cx, h * 0.36],
          [cx, h * 0.27],
          [cx, h * 0.19],
          [cx, h * 0.13],
        ],
        [
          [cx + m * 0.06, h * 0.37],
          [cx + m * 0.08, h * 0.29],
          [cx + m * 0.09, h * 0.22],
          [cx + m * 0.1, h * 0.17],
        ],
        [
          [cx + m * 0.11, h * 0.4],
          [cx + m * 0.16, h * 0.33],
          [cx + m * 0.19, h * 0.27],
          [cx + m * 0.22, h * 0.22],
        ],
      ];

      ctx.strokeStyle = '#F2F2F0';
      ctx.lineWidth = 2.4;
      fingers.forEach((chain) => {
        ctx.beginPath();
        ctx.moveTo(wrist[0], wrist[1]);
        chain.forEach(([px, py]) => ctx.lineTo(px, py));
        ctx.stroke();
      });

      const allNodes: [number, number][] = [wrist, ...fingers.flat()];
      allNodes.forEach(([nx, ny], idx) => {
        ctx.fillStyle = idx === 0 ? '#0D0D0D' : '#10B981';
        ctx.beginPath();
        ctx.arc(nx, ny, idx === 0 ? m * 0.022 : m * 0.014, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F2F2F0';
        ctx.lineWidth = 2;
        ctx.stroke();
      });
      break;
    }

    case 'momozzy': {
      ctx.fillStyle = '#FEF3C7';
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(w * 0.08, h * 0.08, w * 0.84, h * 0.36);

      ctx.fillStyle = '#EA580C';
      ctx.fillRect(w * 0.08, h * 0.48, w * 0.4, h * 0.44);

      ctx.fillStyle = '#0D0D0D';
      ctx.fillRect(w * 0.52, h * 0.48, w * 0.4, h * 0.44);

      ctx.strokeStyle = '#0D0D0D';
      ctx.lineWidth = 2;
      ctx.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);

      const drawGeoCat = (
        x: number,
        y: number,
        r: number,
        bodyColor: string,
        earColor: string,
        eyeColor: string
      ) => {
        ctx.fillStyle = earColor;
        ctx.beginPath();
        ctx.moveTo(x - r * 0.88, y - r * 0.25);
        ctx.lineTo(x - r * 0.62, y - r * 1.25);
        ctx.lineTo(x - r * 0.12, y - r * 0.72);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(x + r * 0.88, y - r * 0.25);
        ctx.lineTo(x + r * 0.62, y - r * 1.25);
        ctx.lineTo(x + r * 0.12, y - r * 0.72);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = bodyColor;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = eyeColor;
        ctx.beginPath();
        ctx.arc(x - r * 0.34, y - r * 0.06, r * 0.11, 0, Math.PI * 2);
        ctx.arc(x + r * 0.34, y - r * 0.06, r * 0.11, 0, Math.PI * 2);
        ctx.fill();
      };

      drawGeoCat(cx - m * 0.17, cy * 0.86, m * 0.145, '#0D0D0D', '#0D0D0D', '#FEF3C7');
      drawGeoCat(cx + m * 0.17, cy * 0.86, m * 0.145, '#FEF3C7', '#EA580C', '#0D0D0D');
      drawGeoCat(cx, cy * 1.12, m * 0.175, '#EA580C', '#0D0D0D', '#FEF3C7');
      break;
    }

    case 'vericite': {
      ctx.fillStyle = '#F8FAFC';
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(37, 99, 235, 0.12)';
      ctx.lineWidth = 1;
      const step = m * 0.08;
      for (let x = 0; x < w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      ctx.strokeStyle = '#0D0D0D';
      ctx.lineWidth = m * 0.018;
      ctx.beginPath();
      ctx.moveTo(0, cy * 1.08);
      ctx.lineTo(cx - m * 0.08, cy * 0.96);
      ctx.stroke();

      const beamColors: string[] = ['#2563EB', '#38BDF8', '#0D0D0D'];
      beamColors.forEach((col, i) => {
        ctx.strokeStyle = col;
        ctx.lineWidth = m * 0.012;
        ctx.beginPath();
        ctx.moveTo(cx + m * 0.08, cy * 0.96);
        ctx.lineTo(w, cy * (0.64 + i * 0.28));
        ctx.stroke();
      });

      ctx.fillStyle = '#2563EB';
      ctx.beginPath();
      ctx.moveTo(cx, cy - m * 0.24);
      ctx.lineTo(cx + m * 0.24, cy + m * 0.18);
      ctx.lineTo(cx - m * 0.24, cy + m * 0.18);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = 'rgba(56, 189, 248, 0.72)';
      ctx.beginPath();
      ctx.moveTo(cx + m * 0.05, cy - m * 0.18);
      ctx.lineTo(cx + m * 0.27, cy + m * 0.22);
      ctx.lineTo(cx - m * 0.17, cy + m * 0.22);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#0D0D0D';
      ctx.lineWidth = 2;
      [0.14, 0.28, 0.38].forEach((rad) => {
        ctx.beginPath();
        ctx.arc(cx, cy + m * 0.03, m * rad, 0, Math.PI * 2);
        ctx.stroke();
      });

      const gates: [number, number][] = [
        [w * 0.2, cy * 1.04],
        [w * 0.82, cy * 0.72],
        [w * 0.82, cy * 0.96],
        [w * 0.82, cy * 1.2],
      ];
      gates.forEach(([gx, gy], idx) => {
        ctx.fillStyle = idx === 2 ? '#38BDF8' : '#0D0D0D';
        ctx.fillRect(gx - m * 0.025, gy - m * 0.025, m * 0.05, m * 0.05);
      });
      break;
    }

    case 'lokerku': {
      ctx.fillStyle = '#1E293B';
      ctx.fillRect(0, 0, w, h);

      const padX = w * 0.1;
      const padY = h * 0.08;
      const gridW = w * 0.8;
      const gridH = h * 0.62;
      const cols = 3;
      const rows = 4;
      const gap = m * 0.022;
      const cellW = (gridW - gap * (cols - 1)) / cols;
      const cellH = (gridH - gap * (rows - 1)) / rows;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = padX + c * (cellW + gap);
          const y = padY + r * (cellH + gap);
          const isActiveVault = (r === 1 && c === 1) || (r === 2 && c === 2);

          ctx.fillStyle = isActiveVault ? '#EAB308' : '#0F172A';
          ctx.fillRect(x, y, cellW, cellH);

          ctx.strokeStyle = isActiveVault ? '#F2F2F0' : '#475569';
          ctx.lineWidth = 2;
          ctx.strokeRect(x, y, cellW, cellH);

          ctx.fillStyle = isActiveVault ? '#0D0D0D' : '#EAB308';
          ctx.beginPath();
          ctx.arc(x + cellW * 0.8, y + cellH * 0.3, m * 0.012, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = isActiveVault ? '#0D0D0D' : '#334155';
          ctx.fillRect(x + cellW * 0.16, y + cellH * 0.62, cellW * 0.42, 3);
          ctx.fillRect(x + cellW * 0.16, y + cellH * 0.74, cellW * 0.42, 3);
        }
      }

      const barY = h * 0.75;
      const barH = h * 0.17;
      ctx.fillStyle = '#F2F2F0';
      ctx.fillRect(padX, barY, gridW, barH);

      const widths = [3, 7, 2, 5, 8, 3, 2, 6, 4, 9, 2, 5, 3, 7, 4, 2, 6, 3];
      let cursorX = padX + w * 0.04;
      widths.forEach((bw, idx) => {
        if (cursorX + bw < padX + gridW * 0.74) {
          ctx.fillStyle = idx % 5 === 0 ? '#EAB308' : '#0D0D0D';
          ctx.fillRect(cursorX, barY + barH * 0.18, bw, barH * 0.64);
          cursorX += bw + 4;
        }
      });

      ctx.fillStyle = '#0D0D0D';
      ctx.fillRect(padX + gridW * 0.78, barY + barH * 0.18, barH * 0.64, barH * 0.64);
      ctx.fillStyle = '#EAB308';
      ctx.fillRect(padX + gridW * 0.81, barY + barH * 0.32, barH * 0.36, barH * 0.36);
      break;
    }

    case 'perpusku': {
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
      ctx.lineWidth = 1;
      for (let i = 1; i < 10; i++) {
        ctx.beginPath();
        ctx.moveTo((w / 10) * i, 0);
        ctx.lineTo((w / 10) * i, h);
        ctx.stroke();
      }

      const lifelines = [w * 0.2, w * 0.5, w * 0.8];
      lifelines.forEach((lx, idx) => {
        ctx.fillStyle = idx === 1 ? '#38BDF8' : '#F2F2F0';
        ctx.fillRect(lx - m * 0.09, h * 0.1, m * 0.18, h * 0.08);
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 2;
        ctx.strokeRect(lx - m * 0.09, h * 0.1, m * 0.18, h * 0.08);

        ctx.strokeStyle = 'rgba(242, 242, 240, 0.4)';
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.moveTo(lx, h * 0.18);
        ctx.lineTo(lx, h * 0.9);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      ctx.fillStyle = '#1E293B';
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 2;
      ctx.fillRect(lifelines[0] - 8, h * 0.26, 16, h * 0.52);
      ctx.strokeRect(lifelines[0] - 8, h * 0.26, 16, h * 0.52);

      ctx.fillStyle = '#38BDF8';
      ctx.fillRect(lifelines[1] - 8, h * 0.32, 16, h * 0.38);

      ctx.fillStyle = '#F2F2F0';
      ctx.fillRect(lifelines[2] - 8, h * 0.42, 16, h * 0.22);

      const arrows: [number, number, number, string][] = [
        [lifelines[0] + 8, lifelines[1] - 8, h * 0.34, '#38BDF8'],
        [lifelines[1] + 8, lifelines[2] - 8, h * 0.45, '#F2F2F0'],
        [lifelines[2] - 8, lifelines[1] + 8, h * 0.6, '#38BDF8'],
        [lifelines[1] - 8, lifelines[0] + 8, h * 0.72, '#F2F2F0'],
      ];
      arrows.forEach(([x1, x2, y, col]) => {
        ctx.strokeStyle = col;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(x1, y);
        ctx.lineTo(x2, y);
        ctx.stroke();

        const dir = x2 > x1 ? 1 : -1;
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.moveTo(x2, y);
        ctx.lineTo(x2 - dir * 10, y - 6);
        ctx.lineTo(x2 - dir * 10, y + 6);
        ctx.closePath();
        ctx.fill();
      });
      break;
    }

    case 'ragnarok': {
      ctx.fillStyle = '#18181B';
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.moveTo(0, h * 0.78);
      ctx.lineTo(w, h * 0.16);
      ctx.lineTo(w, h * 0.38);
      ctx.lineTo(0, h * 0.96);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#F2F2F0';
      ctx.lineWidth = m * 0.016;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(cx * 0.85, cy * 0.95, m * 0.24, -Math.PI * 0.35, Math.PI * 0.35);
      ctx.stroke();

      ctx.strokeStyle = '#F2F2F0';
      ctx.lineWidth = m * 0.018;
      // Left Fighter
      ctx.beginPath();
      ctx.arc(w * 0.3, h * 0.42, m * 0.045, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(w * 0.3, h * 0.47);
      ctx.lineTo(w * 0.34, h * 0.64);
      ctx.lineTo(w * 0.24, h * 0.82);
      ctx.moveTo(w * 0.34, h * 0.64);
      ctx.lineTo(w * 0.44, h * 0.8);
      ctx.moveTo(w * 0.31, h * 0.52);
      ctx.lineTo(w * 0.48, h * 0.48);
      ctx.stroke();

      // Right Fighter
      ctx.strokeStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(w * 0.68, h * 0.38, m * 0.045, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(w * 0.68, h * 0.43);
      ctx.lineTo(w * 0.65, h * 0.62);
      ctx.lineTo(w * 0.76, h * 0.82);
      ctx.moveTo(w * 0.65, h * 0.62);
      ctx.lineTo(w * 0.56, h * 0.78);
      ctx.moveTo(w * 0.67, h * 0.48);
      ctx.lineTo(w * 0.52, h * 0.46);
      ctx.stroke();

      // Frame data meter
      ctx.fillStyle = '#0D0D0D';
      ctx.fillRect(w * 0.1, h * 0.88, w * 0.8, h * 0.045);
      ctx.fillStyle = '#22C55E';
      ctx.fillRect(w * 0.1, h * 0.88, w * 0.22, h * 0.045);
      ctx.fillStyle = '#DC2626';
      ctx.fillRect(w * 0.32, h * 0.88, w * 0.18, h * 0.045);
      ctx.fillStyle = '#38BDF8';
      ctx.fillRect(w * 0.5, h * 0.88, w * 0.4, h * 0.045);
      break;
    }

    case 'cv-crypto': {
      ctx.fillStyle = '#09090B';
      ctx.fillRect(0, 0, w, h);

      const candles: [number, number, number, number, boolean][] = [
        [0.14, 0.68, 0.45, 0.76, true],
        [0.24, 0.54, 0.36, 0.64, true],
        [0.34, 0.58, 0.42, 0.72, false],
        [0.44, 0.4, 0.24, 0.52, true],
        [0.54, 0.34, 0.18, 0.46, true],
        [0.64, 0.44, 0.28, 0.56, false],
        [0.74, 0.26, 0.14, 0.38, true],
        [0.84, 0.22, 0.1, 0.34, true],
      ];

      candles.forEach(([rx, top, wickTop, wickBot, bull]) => {
        const x = w * rx;
        const col = bull ? '#22C55E' : '#F43F5E';
        ctx.strokeStyle = col;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x, h * wickTop);
        ctx.lineTo(x, h * wickBot);
        ctx.stroke();

        ctx.fillStyle = col;
        ctx.fillRect(x - m * 0.022, h * top, m * 0.044, h * 0.12);
      });

      // Turtle neon geometric spiral overlay
      ctx.strokeStyle = '#06B6D4';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < 42; i++) {
        const ang = i * 0.45;
        const rad = i * (m * 0.0065);
        const px = cx + Math.cos(ang) * rad;
        const py = cy + Math.sin(ang) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      break;
    }

    case 'gsa-gemini': {
      ctx.fillStyle = '#F2F2F0';
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = '#0D0D0D';
      ctx.fillRect(w * 0.08, h * 0.08, w * 0.4, h * 0.38);
      ctx.fillStyle = '#2563EB';
      ctx.fillRect(w * 0.52, h * 0.08, w * 0.4, h * 0.38);
      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(w * 0.08, h * 0.52, w * 0.84, h * 0.4);

      // Four-point Gemini Sparkle Centerpiece
      const rOuter = m * 0.26;
      const rInner = m * 0.055;
      ctx.fillStyle = '#F2F2F0';
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const ang = (Math.PI / 4) * i;
        const rad = i % 2 === 0 ? rOuter : rInner;
        const px = cx + Math.cos(ang) * rad;
        const py = cy + Math.sin(ang) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#0D0D0D';
      ctx.lineWidth = 3;
      ctx.stroke();
      break;
    }

    case 'srv-ai': {
      ctx.fillStyle = '#0D0D0D';
      ctx.fillRect(0, 0, w, h);
      const pts: [number, number][] = [
        [w * 0.2, h * 0.3],
        [w * 0.2, h * 0.7],
        [w * 0.5, h * 0.2],
        [w * 0.5, h * 0.5],
        [w * 0.5, h * 0.8],
        [w * 0.82, h * 0.35],
        [w * 0.82, h * 0.65],
      ];
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.55)';
      ctx.lineWidth = 2;
      pts.forEach(([x1, y1], i) => {
        pts.slice(i + 1).forEach(([x2, y2]) => {
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        });
      });
      pts.forEach(([px, py]) => {
        ctx.fillStyle = '#10B981';
        ctx.beginPath();
        ctx.arc(px, py, m * 0.032, 0, Math.PI * 2);
        ctx.fill();
      });
      break;
    }

    case 'srv-web': {
      ctx.fillStyle = '#F2F2F0';
      ctx.fillRect(0, 0, w, h);
      [0, 1, 2].forEach((idx) => {
        const off = idx * m * 0.07;
        ctx.fillStyle = idx === 2 ? '#0D0D0D' : '#FFFFFF';
        ctx.fillRect(w * 0.14 + off, h * 0.16 + off, w * 0.58, h * 0.54);
        ctx.strokeStyle = '#0D0D0D';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(w * 0.14 + off, h * 0.16 + off, w * 0.58, h * 0.54);
      });
      break;
    }

    case 'srv-arch': {
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(w * 0.14, h * 0.18, w * 0.28, h * 0.24);
      ctx.strokeRect(w * 0.58, h * 0.18, w * 0.28, h * 0.24);
      ctx.strokeRect(w * 0.36, h * 0.6, w * 0.28, h * 0.24);
      ctx.beginPath();
      ctx.moveTo(w * 0.42, h * 0.3);
      ctx.lineTo(w * 0.58, h * 0.3);
      ctx.moveTo(w * 0.28, h * 0.42);
      ctx.lineTo(w * 0.46, h * 0.6);
      ctx.moveTo(w * 0.72, h * 0.42);
      ctx.lineTo(w * 0.54, h * 0.6);
      ctx.stroke();
      break;
    }

    case 'srv-ui': {
      ctx.fillStyle = '#F2F2F0';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#EA580C';
      ctx.beginPath();
      ctx.arc(w * 0.34, cy, m * 0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0D0D0D';
      ctx.fillRect(w * 0.5, h * 0.22, w * 0.34, h * 0.56);
      break;
    }

    case 'srv-3d': {
      ctx.fillStyle = '#0D0D0D';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#F2F2F0';
      ctx.lineWidth = 1.8;
      for (let i = 0; i < 12; i++) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate((Math.PI / 12) * i);
        ctx.strokeRect(-m * 0.24, -m * 0.12, m * 0.48, m * 0.24);
        ctx.restore();
      }
      break;
    }

    case 'srv-auto': {
      ctx.fillStyle = '#18181B';
      ctx.fillRect(0, 0, w, h);
      const bars: [string, number, number][] = [
        ['#22C55E', 0.22, 0.74],
        ['#38BDF8', 0.38, 0.56],
        ['#F59E0B', 0.54, 0.82],
        ['#F2F2F0', 0.7, 0.44],
      ];
      bars.forEach(([col, ry, rw]) => {
        ctx.fillStyle = col;
        ctx.fillRect(w * 0.12, h * ry, w * rw, h * 0.08);
      });
      break;
    }

    case 'dark-01': {
      ctx.fillStyle = '#111111';
      ctx.fillRect(0, 0, w, h);
      const stops: [string, number, number][] = [
        ['#10B981', 0.28, 0.38],
        ['#38BDF8', 0.5, 0.5],
        ['#F2F2F0', 0.72, 0.62],
      ];
      stops.forEach(([col, rx, ry], i) => {
        ctx.strokeStyle = col;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(w * rx, h * ry, m * (0.14 + i * 0.07), 0, Math.PI * 2);
        ctx.stroke();
      });
      break;
    }

    case 'dark-02': {
      ctx.fillStyle = '#111111';
      ctx.fillRect(0, 0, w, h);
      const blocks: [string, number, number][] = [
        ['#3B82F6', 0.16, 0.2],
        ['#F59E0B', 0.42, 0.36],
        ['#F2F2F0', 0.66, 0.52],
      ];
      blocks.forEach(([col, rx, ry]) => {
        ctx.fillStyle = col;
        ctx.fillRect(w * rx, h * ry, w * 0.2, h * 0.28);
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 2;
        ctx.strokeRect(w * rx, h * ry, w * 0.2, h * 0.28);
      });
      break;
    }

    case 'dark-03':
    default: {
      ctx.fillStyle = '#111111';
      ctx.fillRect(0, 0, w, h);
      const rings: [string, number, number][] = [
        ['#EC4899', 0.36, 0.46],
        ['#FBBF24', 0.52, 0.5],
        ['#F2F2F0', 0.66, 0.54],
      ];
      rings.forEach(([col, rx, ry]) => {
        ctx.strokeStyle = col;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(w * rx, h * ry, m * 0.16, m * 0.3, Math.PI / 6, 0, Math.PI * 2);
        ctx.stroke();
      });
      break;
    }
  }

  ctx.restore();
  drawSubtleGrain(ctx, w, h, 0.04);
  return canvas;
}