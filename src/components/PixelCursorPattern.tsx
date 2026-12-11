import { useEffect, useRef } from 'react';

interface ActiveCell {
  col: number;
  row: number;
  life: number;
  maxLife: number;
  shadeIndex: number;
}

const CELL_SIZE = 14;
const PIXEL_SIZE = 12;
const BRUSH_RADIUS_CELLS = 6;
const SHADES = [
  'rgba(20, 20, 20, ALPHA)',
  'rgba(42, 42, 42, ALPHA)',
  'rgba(68, 68, 68, ALPHA)',
  'rgba(90, 90, 90, ALPHA)',
];

function hashCell(col: number, row: number): number {
  const n = Math.sin(col * 127.1 + row * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

export function PixelCursorPattern() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cells = new Map<string, ActiveCell>();
    let rafId: number | null = null;
    let lastFrameTime = performance.now();
    let prevPointer: { x: number; y: number } | null = null;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const activateAround = (x: number, y: number) => {
      const centerCol = Math.floor(x / CELL_SIZE);
      const centerRow = Math.floor(y / CELL_SIZE);

      for (let dy = -BRUSH_RADIUS_CELLS; dy <= BRUSH_RADIUS_CELLS; dy++) {
        for (let dx = -BRUSH_RADIUS_CELLS; dx <= BRUSH_RADIUS_CELLS; dx++) {
          const dist = Math.hypot(dx, dy);
          if (dist > BRUSH_RADIUS_CELLS) continue;

          const col = centerCol + dx;
          const row = centerRow + dy;
          if (col < 0 || row < 0) continue;

          const falloff = 1 - dist / (BRUSH_RADIUS_CELLS + 0.5);
          const patternThreshold = hashCell(col, row);
          if (patternThreshold > falloff * 1.05) continue;

          const key = `${col}:${row}`;
          const maxLife = 820 + Math.floor(patternThreshold * 480);
          const existing = cells.get(key);
          const nextLife = Math.round(maxLife * Math.max(0.55, falloff));

          if (!existing || existing.life < nextLife) {
            cells.set(key, {
              col,
              row,
              life: nextLife,
              maxLife,
              shadeIndex: Math.floor(hashCell(col + 19, row + 7) * SHADES.length),
            });
          }
        }
      }
    };

    const drawFrame = (now: number) => {
      const dt = Math.min(now - lastFrameTime, 64);
      lastFrameTime = now;

      ctx.clearRect(0, 0, width, height);

      for (const [key, cell] of cells.entries()) {
        cell.life -= dt;
        if (cell.life <= 0) {
          cells.delete(key);
          continue;
        }

        const progress = cell.life / cell.maxLife;
        const alpha = (progress * 0.25).toFixed(3);
        ctx.fillStyle = SHADES[cell.shadeIndex].replace('ALPHA', alpha);
        ctx.fillRect(
          cell.col * CELL_SIZE + 1,
          cell.row * CELL_SIZE + 1,
          PIXEL_SIZE,
          PIXEL_SIZE
        );
      }

      if (cells.size > 0) {
        rafId = window.requestAnimationFrame(drawFrame);
      } else {
        rafId = null;
      }
    };

    const ensureLoop = () => {
      if (rafId === null) {
        lastFrameTime = performance.now();
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;

      const x = e.clientX;
      const y = e.clientY;

      if (prevPointer) {
        const dx = x - prevPointer.x;
        const dy = y - prevPointer.y;
        const distance = Math.hypot(dx, dy);
        const steps = Math.max(1, Math.ceil(distance / (CELL_SIZE * 0.8)));

        for (let i = 1; i <= steps; i++) {
          const t = i / steps;
          activateAround(prevPointer.x + dx * t, prevPointer.y + dy * t);
        }
      } else {
        activateAround(x, y);
      }

      prevPointer = { x, y };
      ensureLoop();
    };

    const handlePointerLeave = () => {
      prevPointer = null;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}
