"use client";

import { useEffect } from "react";
import { Download, X } from "lucide-react";
import type { Resume } from "@/data/site";
import { useLang } from "@/i18n/LanguageProvider";

export function ResumeModal({ resume, onClose }: { resume: Resume; onClose: () => void }) {
  const { t } = useLang();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6" role="dialog" aria-modal="true" aria-label={resume.title}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-4xl h-[85vh] rounded-2xl border border-border/50 bg-card overflow-hidden shadow-2xl flex flex-col">
        <div className="flex items-center justify-between px-5 py-3 border-b border-border/50 bg-card/95 backdrop-blur-sm shrink-0">
          <span className="text-sm font-medium text-foreground/70">{resume.title}</span>
          <div className="flex items-center gap-2">
            <a
              href={resume.href}
              download
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-brand-500 to-brand2-500 text-white rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              {t.resume.download}
            </a>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-foreground/10 transition-colors" aria-label={t.resume.close}>
              <X className="w-[18px] h-[18px]" />
            </button>
          </div>
        </div>
        <div className="flex-1 bg-muted">
          <iframe src={resume.href} className="w-full h-full" title={resume.title} />
        </div>
      </div>
    </div>
  );
}
