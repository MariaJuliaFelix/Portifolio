"use client";

import { Snowflake } from "lucide-react";
import { useFestive } from "./FestiveProvider";
import { useLang } from "@/i18n/LanguageProvider";

/** Liga/desliga o tema de fim de ano. Só aparece na época das festas. */
export function FestiveToggle() {
  const { inSeason, enabled, toggle } = useFestive();
  const { t } = useLang();
  if (!inSeason) return null;

  return (
    <button
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={enabled ? t.theme.festiveOff : t.theme.festiveOn}
      title={enabled ? t.theme.festiveOff : t.theme.festiveOn}
      className="p-1.5 sm:p-2 rounded-xl hover:bg-card border border-transparent hover:border-border/50 transition-all duration-200 hover:scale-110 active:scale-95"
    >
      <Snowflake className={`w-[18px] h-[18px] transition-colors ${enabled ? "text-sky-400" : "text-foreground/40"}`} />
    </button>
  );
}
