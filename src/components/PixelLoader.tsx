import { useEffect, useState } from 'react';

interface PixelLoaderProps {
  onComplete: () => void;
}

const TOTAL_COLUMNS = 28;
const ROWS = 3;

function getPixelCellStyle(
  col: number,
  row: number,
  filledColsFloat: number
): string {
  const diff = filledColsFloat - col;

  if (diff >= 1.5) {
    // Solid filled core with subtle architectural pixel texture
    const checker = (col + row) % 5 === 0;
    return checker ? 'bg-light-primary-container' : 'bg-light-primary';
  }

  if (diff >= 0.6) {
    // Leading dither transition band
    const pattern = (col * 3 + row * 7) % 3;
    if (pattern === 0) return 'bg-light-primary';
    if (pattern === 1) return 'bg-light-secondary';
    return 'bg-light-outline';
  }

  if (diff >= 0) {
    // Leading edge scatter pixels
    const scatter = (col + row * 2) % 2 === 0;
    return scatter ? 'bg-light-outline-variant' : 'bg-light-surface-container';
  }

  return 'bg-light-surface-container-low';
}

export function PixelLoader({ onComplete }: PixelLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setProgress(100);
      const timer = window.setTimeout(() => {
        setExiting(true);
        window.setTimeout(onComplete, 50);
      }, 150);
      return () => window.clearTimeout(timer);
    }

    const duration = 1050;
    const startTime = performance.now();
    let rafId = 0;
    let exitTimer: number | undefined;
    let doneTimer: number | undefined;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Fast start, crisp finish easing
      const eased = 1 - Math.pow(1 - t, 2.4);
      const nextProgress = Math.round(eased * 100);

      setProgress(nextProgress);

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        exitTimer = window.setTimeout(() => {
          setExiting(true);
          doneTimer = window.setTimeout(onComplete, 220);
        }, 120);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (exitTimer !== undefined) window.clearTimeout(exitTimer);
      if (doneTimer !== undefined) window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  const filledColsFloat = (progress / 100) * TOTAL_COLUMNS;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading portfolio, ${progress}%`}
      className={`fixed inset-0 z-50 bg-light-surface flex items-center justify-center p-page-margin-mobile transition-opacity duration-200 ease-surface-exit ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="w-full max-w-md flex flex-col gap-gutter-md">
        <div className="flex items-baseline justify-between gap-gutter-md">
          <span className="font-headline text-title-lg text-light-on-surface tracking-tight">
            PHILIP OWOLANA
          </span>
          <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
            {String(progress).padStart(2, '0')}%
          </span>
        </div>

        {/* Pixel-textured progress bar */}
        <div
          aria-hidden="true"
          className="w-full border border-light-outline-variant bg-light-surface-container-lowest p-gutter-xs rounded-sm"
        >
          <div className="flex gap-[2px]">
            {Array.from({ length: TOTAL_COLUMNS }).map((_, col) => (
              <div key={col} className="flex-1 flex flex-col gap-[2px]">
                {Array.from({ length: ROWS }).map((__, row) => (
                  <span
                    key={`${col}-${row}`}
                    className={`block w-full aspect-square transition-colors duration-75 ${getPixelCellStyle(
                      col,
                      row,
                      filledColsFloat
                    )}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
