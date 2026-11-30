"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { isHolidaySeason } from "@/lib/season";

const STORAGE_KEY = "festive";

type FestiveContextValue = {
  /** Está na época das festas (ou forçado por ?tema=festas). */
  inSeason: boolean;
  /** Tema ligado: época das festas e a pessoa não desligou. */
  enabled: boolean;
  toggle: () => void;
};

const FestiveContext = createContext<FestiveContextValue>({ inSeason: false, enabled: false, toggle: () => {} });

export function useFestive() {
  return useContext(FestiveContext);
}

export function FestiveProvider({ children }: { children: ReactNode }) {
  // Calculado no navegador: o site é estático, então a data do build não serve.
  const [inSeason, setInSeason] = useState(false);
  const [optedOut, setOptedOut] = useState(false);

  useEffect(() => {
    const forced = new URLSearchParams(window.location.search).get("tema") === "festas";
    setInSeason(forced || isHolidaySeason());
    setOptedOut(localStorage.getItem(STORAGE_KEY) === "off");
  }, []);

  const toggle = useCallback(() => {
    setOptedOut((prev) => {
      const next = !prev;
      localStorage.setItem(STORAGE_KEY, next ? "off" : "on");
      return next;
    });
  }, []);

  const enabled = inSeason && !optedOut;

  useEffect(() => {
    document.documentElement.classList.toggle("festive", enabled);
  }, [enabled]);

  return <FestiveContext.Provider value={{ inSeason, enabled, toggle }}>{children}</FestiveContext.Provider>;
}
