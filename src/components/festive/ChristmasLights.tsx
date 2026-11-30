"use client";

import { useEffect, useState } from "react";
import { useFestive } from "./FestiveProvider";

const COLORS = ["#ef4444", "#22c55e", "#facc15", "#3b82f6", "#f472b6"];
const SPACING = 32; // px entre lâmpadas

/** Pisca-pisca de Natal em pixel art pendurado na borda de baixo do header. */
export function ChristmasLights() {
  const { enabled } = useFestive();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!enabled) return;
    const update = () => setCount(Math.ceil(window.innerWidth / (SPACING * 1.5)) + 1);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [enabled]);

  if (!enabled || count === 0) return null;

  const width = count * SPACING;
  // Fio em "ondas": cada lâmpada fica no ponto mais baixo de uma curva
  const wire = Array.from({ length: count }, (_, i) => {
    const x = i * SPACING;
    return `${i === 0 ? `M${x - SPACING / 2},0` : ""} Q${x},10 ${x + SPACING / 2},0`;
  }).join(" ");

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-full h-9 overflow-hidden">
      <svg width={width * 1.5} height="36" viewBox={`0 0 ${width} 24`} shapeRendering="crispEdges" className="block">
        <path d={wire} fill="none" stroke="#14532d" strokeWidth="2" shapeRendering="auto" />
        {Array.from({ length: count }, (_, i) => {
          const x = i * SPACING - 3;
          const color = COLORS[i % COLORS.length];
          return (
            <g key={i} className={`xmas-bulb ${i % 2 ? "xmas-bulb-alt" : ""}`} style={{ color }}>
              <rect x={x + 1} y={4} width={4} height={3} fill="#3f3f46" />
              <rect x={x} y={7} width={6} height={6} fill="currentColor" />
              <rect x={x + 1} y={13} width={4} height={2} fill="currentColor" />
              <rect x={x + 1} y={8} width={2} height={2} fill="#ffffff" opacity={0.7} />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
