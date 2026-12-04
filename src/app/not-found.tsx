"use client";

import Link from "next/link";
import { useLang } from "@/i18n/LanguageProvider";

export default function NotFound() {
  const { t } = useLang();
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-2">404</h1>
        <p className="text-muted-foreground">{t.errors.notFound}</p>
        <Link href="/" className="text-sm underline mt-4 inline-block">{t.errors.backHome}</Link>
      </div>
    </div>
  );
}
