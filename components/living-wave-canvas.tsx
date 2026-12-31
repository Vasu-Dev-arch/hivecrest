"use client";

import { useEffect, useRef } from "react";
import { cx } from "@/lib/cx";

const LINES = 10;
const MAX_PIXEL_RATIO = 2;

/**
 * Slow gold contour lines that echo the logo's strata, for dark sections. Fills its
 * parent. Runs only while on screen; reduced motion gets a single still frame.
 */
export function LivingWaveCanvas({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let strokes: CanvasGradient[] = [];
    let time = 0;
    let frame = 0;
    let isOnScreen = false;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      strokes = Array.from({ length: LINES }, (_, line) =>
        createStroke(context, width, line / (LINES - 1)),
      );
      draw();
    };

    const draw = () => {
      const seconds = time * 0.0005;
      const span = Math.min(height * 0.72, 420);
      const top = height * 0.52 - span / 2;
      const step = width < 640 ? 18 : 22;

      context.clearRect(0, 0, width, height);
      strokes.forEach((stroke, line) => {
        const ratio = line / (LINES - 1);
        const amplitude =
          (12 + Math.sin(ratio * Math.PI) * 20) * (width < 520 ? 0.65 : 1);
        const frequency = 0.0085 + (line % 3) * 0.0014;
        const phase = seconds * (0.9 + ratio * 0.45) + line * 0.55;

        context.beginPath();
        for (let x = -20; x <= width + 24; x += step) {
          const envelope = Math.sin(((x + 20) / (width + 44)) * Math.PI);
          const y =
            top +
            ratio * span +
            Math.sin(x * frequency + phase) * amplitude * (0.35 + envelope * 0.65) +
            Math.cos(x * frequency * 1.9 - phase * 0.6) *
              amplitude *
              0.22 *
              envelope;
          context.lineTo(x, y);
        }
        context.strokeStyle = stroke;
        context.lineWidth = line === 4 ? 1.65 : 1.1;
        context.stroke();
      });
    };

    const tick = (now: number) => {
      time = now;
      draw();
      frame = requestAnimationFrame(tick);
    };

    const updatePlayback = () => {
      cancelAnimationFrame(frame);
      if (isOnScreen && !reducedMotion.matches) {
        frame = requestAnimationFrame(tick);
      }
    };

    const sizeObserver = new ResizeObserver(resize);
    const viewObserver = new IntersectionObserver((entries) => {
      isOnScreen = entries[entries.length - 1].isIntersecting;
      updatePlayback();
    });

    // Both observers report once straight away, which draws the first frame.
    sizeObserver.observe(canvas);
    viewObserver.observe(canvas);
    reducedMotion.addEventListener("change", updatePlayback);

    return () => {
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      viewObserver.disconnect();
      reducedMotion.removeEventListener("change", updatePlayback);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={cx("pointer-events-none block size-full", className)}
    />
  );
}

/** Strongest in the middle, fading out towards both sides. */
function createStroke(
  context: CanvasRenderingContext2D,
  width: number,
  ratio: number,
) {
  const alpha = 0.1 + Math.sin(ratio * Math.PI) * 0.18;
  const gradient = context.createLinearGradient(0, 0, width, 0);
  gradient.addColorStop(0, "rgb(233 177 42 / 0)");
  gradient.addColorStop(0.5, `rgb(233 177 42 / ${alpha.toFixed(3)})`);
  gradient.addColorStop(1, "rgb(200 136 22 / 0)");
  return gradient;
}
