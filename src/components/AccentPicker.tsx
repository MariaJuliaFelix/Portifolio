"use client"

import { useEffect, useRef, useState } from "react";
import { Palette } from "lucide-react";
import { ACCENTS, getAccent, setAccent, type Accent } from "@/lib/accent";

/** Botão no header para escolher a cor de destaque do site (azul, rosa ou vinho). */
export function AccentPicker() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<Accent | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => setCurrent(getAccent()), []);

  // Fecha ao clicar fora ou apertar Esc
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const choose = (accent: Accent) => {
    setAccent(accent);
    setCurrent(accent);
    setOpen(false);
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="relative p-2 rounded-lg hover:bg-card transition"
        aria-label="Escolher cor do site"
        aria-haspopup="true"
        aria-expanded={open}
      >
        <Palette className="w-[18px] h-[18px] text-brand-500" aria-hidden="true" />
      </button>

      {open && (
        <div
          role="radiogroup"
          aria-label="Cor do site"
          className="absolute right-0 top-full z-20 mt-2 flex gap-1 rounded-xl border border-border bg-card/95 p-1.5 shadow-lg backdrop-blur-xl"
        >
          {ACCENTS.map((a) => {
            const selected = current === a.id;
            return (
              <button
                key={a.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => choose(a.id)}
                className={`flex flex-col items-center gap-1.5 rounded-lg px-3 py-2 text-xs transition ${
                  selected ? "bg-foreground/10 text-foreground" : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-6 w-6 rounded-full border-2 ${selected ? "border-foreground" : "border-transparent"}`}
                  style={{ backgroundColor: a.swatch }}
                />
                {a.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
