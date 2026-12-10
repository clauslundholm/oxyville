"use client";

import { useEffect, useRef } from "react";

type Props = {
  /** 0 = anechoic (tight, dry), 1 = cathedral (vast, diffuse). */
  intensity?: number;
  className?: string;
};

/**
 * A 360° field of emanating rings — sound as the material that builds the city.
 * Pure canvas, no dependencies, and it stands still for reduced-motion users.
 */
export function SonicField({ intensity = 0.6, className = "" }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const intensityRef = useRef(intensity);

  useEffect(() => {
    intensityRef.current = intensity;
  }, [intensity]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const RINGS = 26;

    const draw = (time: number) => {
      const t = reduced ? 6000 : time;
      const k = intensityRef.current;
      const cx = width / 2;
      const cy = height * 0.52;
      const maxR = Math.hypot(width, height) * 0.62;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < RINGS; i += 1) {
        const phase = ((t / (18000 - k * 8000)) + i / RINGS) % 1;
        const radius = phase * maxR;
        if (radius < 4) continue;

        const fade = Math.sin(phase * Math.PI);
        const alpha = fade * (0.05 + k * 0.09);

        // Rings compress vertically as the space dries out — a room, not a dome.
        const squash = 0.55 + k * 0.45;

        ctx.beginPath();
        ctx.ellipse(cx, cy, radius, radius * squash, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255,255,255,${alpha.toFixed(4)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Core glow
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxR * 0.5);
      glow.addColorStop(0, `rgba(255,255,255,${0.05 + k * 0.05})`);
      glow.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      if (!reduced) frame = requestAnimationFrame(draw);
    };

    resize();
    frame = requestAnimationFrame(draw);

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none h-full w-full ${className}`}
    />
  );
}
