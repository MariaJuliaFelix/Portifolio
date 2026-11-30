"use client";

import { Snowflake } from "lucide-react";
import { useFestive } from "./FestiveProvider";

/** Liga/desliga o tema de fim de ano. Só aparece na época das festas. */
export function FestiveToggle() {
  const { inSeason, enabled, toggle } = useFestive();
  if (!inSeason) return null;

  return (
    <button
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={enabled ? "Desligar tema de fim de ano" : "Ligar tema de fim de ano"}
      title={enabled ? "Desligar tema de fim de ano" : "Ligar tema de fim de ano"}
      className="p-2 rounded-xl hover:bg-card border border-transparent hover:border-border/50 transition-all duration-200 hover:scale-110 active:scale-95"
    >
      <Snowflake className={`w-[18px] h-[18px] transition-colors ${enabled ? "text-sky-400" : "text-foreground/40"}`} />
    </button>
  );
}
