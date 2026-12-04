"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { achievements, TOTAL_ACHIEVEMENTS, type AchievementId } from "./list";
import { launchFireworks } from "../festive/fireworks";
import { useLang } from "@/i18n/LanguageProvider";

const STORAGE_KEY = "achievements";
const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

type Ctx = { unlock: (id: AchievementId) => void };
const AchievementsContext = createContext<Ctx>({ unlock: () => {} });

export function useAchievements() {
  return useContext(AchievementsContext);
}

/** Conquistas estilo videogame: um toast aparece na primeira vez que a pessoa faz algo no site. */
export function AchievementsProvider({ children }: { children: ReactNode }) {
  const unlocked = useRef<Set<AchievementId>>(new Set());
  const [queue, setQueue] = useState<{ id: AchievementId; count: number }[]>([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]") as AchievementId[];
      unlocked.current = new Set(saved.filter((id) => id in achievements));
    } catch {
      unlocked.current = new Set();
    }
  }, []);

  const unlock = useCallback((id: AchievementId) => {
    if (unlocked.current.has(id)) return;
    unlocked.current.add(id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(unlocked.current)));
    setQueue((q) => [...q, { id, count: unlocked.current.size }]);
  }, []);

  // Tira o toast da tela depois de alguns segundos
  useEffect(() => {
    if (queue.length === 0) return;
    const t = setTimeout(() => setQueue((q) => q.slice(1)), 3800);
    return () => clearTimeout(t);
  }, [queue]);

  // Código Konami
  useEffect(() => {
    let pos = 0;
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      pos = key === KONAMI[pos] ? pos + 1 : key === KONAMI[0] ? 1 : 0;
      if (pos === KONAMI.length) {
        pos = 0;
        launchFireworks(window.innerWidth / 2, window.innerHeight / 2, 5);
        unlock("konami");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [unlock]);

  const { lang, t } = useLang();
  const current = queue[0];
  const info = current ? achievements[current.id] : null;

  return (
    <AchievementsContext.Provider value={{ unlock }}>
      {children}
      <div role="status" aria-live="polite" className="pointer-events-none fixed bottom-4 right-4 left-4 sm:left-auto z-[70] flex justify-center sm:justify-end">
        <AnimatePresence mode="wait">
          {current && info && (
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="flex items-center gap-3 border-2 border-detect bg-neutral-950/95 px-4 py-3 text-neutral-100 shadow-[4px_4px_0_0_rgb(var(--detect)/0.6)]"
            >
              <span className="text-2xl" aria-hidden="true">{info.icon}</span>
              <div>
                <p className="font-pixel text-[9px] leading-relaxed text-detect">
                  {t.achievements.unlocked} {current.count}/{TOTAL_ACHIEVEMENTS}
                </p>
                <p className="text-sm font-semibold">{info.title[lang]}</p>
                <p className="text-xs text-neutral-400">{info.description[lang]}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AchievementsContext.Provider>
  );
}

/** Desbloqueia uma conquista quando o elemento com o id dado aparece na tela. */
export function UnlockOnView({ targetId, achievement }: { targetId: string; achievement: AchievementId }) {
  const { unlock } = useAchievements();
  useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          unlock(achievement);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [targetId, achievement, unlock]);
  return null;
}
