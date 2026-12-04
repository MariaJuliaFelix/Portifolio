"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { ui, type UI } from "./ui";

export type Lang = "pt" | "en";

/** Texto nas duas línguas. Use `pick(texto, lang)` ou `texto[lang]` para mostrar. */
export type Text = { pt: string; en: string };

export const LANG_STORAGE_KEY = "lang";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Textos fixos da interface (botões, títulos, rótulos) na língua atual. */
  t: UI;
};

const LanguageContext = createContext<LanguageContextValue>({ lang: "pt", setLang: () => {}, t: ui.pt });

export function useLang() {
  return useContext(LanguageContext);
}

const isLang = (value: unknown): value is Lang => value === "pt" || value === "en";

/**
 * Língua do site. Ordem: ?lang=en no link (bom para mandar a versão em inglês para recrutadores),
 * depois a escolha salva da última visita, e por fim português.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("pt");

  useEffect(() => {
    let initial: Lang = "pt";
    try {
      const fromUrl = new URLSearchParams(window.location.search).get("lang");
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (isLang(fromUrl)) {
        initial = fromUrl;
        localStorage.setItem(LANG_STORAGE_KEY, fromUrl);
      } else if (isLang(saved)) {
        initial = saved;
      }
    } catch {
      // localStorage bloqueado (aba anônima etc.): fica em português.
    }
    setLangState(initial);
    // Mostra a página de novo (o script do <head> esconde enquanto troca para inglês).
    requestAnimationFrame(() => document.documentElement.classList.remove("lang-pending"));
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
    document.title = ui[lang].meta.title;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // sem localStorage, a troca vale só para esta visita
    }
  }, []);

  return <LanguageContext.Provider value={{ lang, setLang, t: ui[lang] }}>{children}</LanguageContext.Provider>;
}

/**
 * Roda no <head> antes da página aparecer: se a pessoa escolheu inglês,
 * esconde a página por um instante para não piscar o texto em português.
 */
export const languageBootScript = `
(function() {
  try {
    var q = new URLSearchParams(location.search).get('lang');
    var l = q === 'en' || q === 'pt' ? q : localStorage.getItem('${LANG_STORAGE_KEY}');
    if (l === 'en') {
      document.documentElement.lang = 'en';
      document.documentElement.classList.add('lang-pending');
      setTimeout(function() { document.documentElement.classList.remove('lang-pending'); }, 1500);
    }
  } catch (e) {}
})();
`;
