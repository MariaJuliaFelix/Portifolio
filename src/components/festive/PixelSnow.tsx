"use client";

import { useEffect, useRef } from "react";
import { useFestive } from "./FestiveProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Flake = { x: number; y: number; size: number; speed: number; drift: number; phase: number; alpha: number };

/** Neve "pixelada" (quadradinhos), no mesmo estilo da foto do hero. */
export function PixelSnow() {
  const { enabled } = useFestive();
  const reducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!enabled || reducedMotion) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let frame = 0;
    let last = performance.now();

    const makeFlake = (randomY: boolean): Flake => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -10,
      size: [2, 3, 3, 4, 5][Math.floor(Math.random() * 5)],
      speed: 20 + Math.random() * 40,
      drift: 8 + Math.random() * 16,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.35 + Math.random() * 0.5,
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(120, (width * height) / 14000));
      flakes = Array.from({ length: count }, () => makeFlake(true));
    };

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, width, height);
      const color = document.documentElement.classList.contains("dark") ? "255,255,255" : "125,170,230";
      for (const f of flakes) {
        f.y += f.speed * dt;
        f.phase += dt;
        const x = f.x + Math.sin(f.phase) * f.drift;
        if (f.y > height + 10) Object.assign(f, makeFlake(false));
        ctx.fillStyle = `rgba(${color},${f.alpha})`;
        // Arredonda para a grade de pixels para manter o visual "8-bit"
        ctx.fillRect(Math.round(x / 2) * 2, Math.round(f.y / 2) * 2, f.size, f.size);
      }
      frame = requestAnimationFrame(draw);
    };

    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden) {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    };

    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [enabled, reducedMotion]);

  if (!enabled || reducedMotion) return null;
  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 h-full w-full" />;
}
