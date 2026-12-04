"use client";

import { useLang, type Lang } from "@/i18n/LanguageProvider";

const options: { lang: Lang; label: string; name: string }[] = [
  { lang: "pt", label: "PT", name: "Português" },
  { lang: "en", label: "EN", name: "English" },
];

/** Seletor PT/EN do header. A escolha fica salva para a próxima visita. */
export function LanguageToggle() {
  const { lang, setLang, t } = useLang();

  return (
    <div
      role="group"
      aria-label={t.lang.label}
      className="flex items-center rounded-xl border border-border/50 bg-card/40 p-0.5 text-[11px] font-semibold"
    >
      {options.map((o) => {
        const active = o.lang === lang;
        return (
          <button
            key={o.lang}
            type="button"
            lang={o.lang === "pt" ? "pt-BR" : "en"}
            onClick={() => setLang(o.lang)}
            aria-pressed={active}
            aria-label={o.name}
            title={o.name}
            className={`rounded-[10px] px-1.5 sm:px-2 py-1.5 leading-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50 ${
              active ? "bg-brand-500 text-white shadow-sm shadow-brand-500/30" : "text-foreground/50 hover:text-foreground"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
