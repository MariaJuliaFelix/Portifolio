import type { ProjectAccent } from "@/data/projects";

/** Cores de cada projeto (card e modal). */
export const accent: Record<ProjectAccent, { rgb: string; label: string; text: string; button: string; fg?: string }> = {
  blue: { rgb: "59 130 246", label: "bg-blue-500", text: "text-blue-500 dark:text-blue-400", button: "bg-blue-500 hover:bg-blue-400" },
  orange: { rgb: "249 115 22", label: "bg-orange-500", text: "text-orange-500 dark:text-orange-400", button: "bg-orange-500 hover:bg-orange-400" },
  green: { rgb: "34 197 94", label: "bg-green-500", text: "text-green-500 dark:text-green-400", button: "bg-green-600 hover:bg-green-500" },
  purple: { rgb: "168 85 247", label: "bg-purple-500", text: "text-purple-500 dark:text-purple-400", button: "bg-purple-600 hover:bg-purple-500" },
  cyan: { rgb: "6 182 212", label: "bg-cyan-600", text: "text-cyan-600 dark:text-cyan-400", button: "bg-cyan-600 hover:bg-cyan-500" },
  pink: { rgb: "236 72 153", label: "bg-pink-500", text: "text-pink-500 dark:text-pink-400", button: "bg-pink-600 hover:bg-pink-500" },
  /** Cor principal do site (rosa) */
  brand: { rgb: "var(--brand-500)", label: "bg-brand-500", text: "text-brand-500 dark:text-brand-400", button: "bg-brand-500 hover:bg-brand-400" },
  amber: { rgb: "245 158 11", label: "bg-amber-400", text: "text-amber-600 dark:text-amber-400", button: "bg-amber-400 hover:bg-amber-300", fg: "text-neutral-950" },
};
