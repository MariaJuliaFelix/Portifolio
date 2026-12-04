"use client"

import { useLang } from "@/i18n/LanguageProvider";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  const { t } = useLang();
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-2">{t.errors.title}</h1>
        <p className="text-muted-foreground mb-4">{t.errors.somethingWrong}</p>
        <button
          onClick={reset}
          className="px-4 py-2 bg-foreground text-background rounded-lg text-sm"
        >
          {t.errors.tryAgain}
        </button>
      </div>
    </div>
  );
}
