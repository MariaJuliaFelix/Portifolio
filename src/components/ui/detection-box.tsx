"use client";

import { type ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type DetectionBoxProps = {
  /** Classe detectada, ex.: "maria_julia". */
  label: string;
  /** Confiança entre 0 e 1. */
  confidence: number;
  children: ReactNode;
  /** "always" mostra a caixa sempre; "hover" só quando o mouse passa (ou o foco entra) no grupo pai `.group`. */
  show?: "always" | "hover";
  className?: string;
  /** Espaço entre a caixa e o conteúdo (px). */
  inset?: number;
};

/**
 * Caixa de detecção estilo YOLO: cantos, rótulo com classe + confiança e uma linha de varredura.
 * É a assinatura visual do portfólio (visão computacional).
 */
export function DetectionBox({ label, confidence, children, show = "always", className, inset = 8 }: DetectionBoxProps) {
  const hover = show === "hover";
  const corner = "absolute w-4 h-4 border-detect";

  return (
    <div className={cn("relative", className)}>
      {children}
      <motion.div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute z-10",
          hover &&
            "opacity-0 scale-[1.03] transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 group-focus-within:opacity-100 group-focus-within:scale-100 [@media(hover:none)]:opacity-100 [@media(hover:none)]:scale-100"
        )}
        style={{ inset }}
        {...(!hover && {
          initial: { opacity: 0, scale: 1.08 },
          whileInView: { opacity: 1, scale: 1 },
          viewport: { once: true },
          transition: { duration: 0.6, delay: 1, ease: "easeOut" },
        })}
      >
        <div className="absolute inset-0 border border-detect/40" />
        <span className={cn(corner, "top-0 left-0 border-t-2 border-l-2")} />
        <span className={cn(corner, "top-0 right-0 border-t-2 border-r-2")} />
        <span className={cn(corner, "bottom-0 left-0 border-b-2 border-l-2")} />
        <span className={cn(corner, "bottom-0 right-0 border-b-2 border-r-2")} />
        <div className="absolute inset-0 overflow-hidden">
          <div className="detect-scan absolute inset-x-0 h-8 bg-gradient-to-b from-transparent via-detect/15 to-transparent" />
        </div>
        <span className="absolute -top-[1px] left-0 -translate-y-full bg-detect px-1.5 py-0.5 font-mono text-[10px] font-semibold leading-none text-black whitespace-nowrap">
          {label} {confidence.toFixed(2)}
        </span>
      </motion.div>
    </div>
  );
}
