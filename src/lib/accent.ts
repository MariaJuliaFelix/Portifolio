/** Cores de destaque disponíveis no seletor do header. As escalas ficam em globals.css. */
export const ACCENTS = [
  { id: "azul", label: "Azul", swatch: "#3b82f6" },
  { id: "rosa", label: "Rosa", swatch: "#f43f5e" },
  { id: "vinho", label: "Vinho", swatch: "#95233f" },
] as const;

export type Accent = (typeof ACCENTS)[number]["id"];

export const DEFAULT_ACCENT: Accent = "rosa";
export const ACCENT_STORAGE_KEY = "accent";
/** Evento disparado no window quando a cor muda (para quem desenha em canvas). */
export const ACCENT_EVENT = "accentchange";

export const isAccent = (value: unknown): value is Accent => ACCENTS.some((a) => a.id === value);

export function getAccent(): Accent {
  if (typeof document === "undefined") return DEFAULT_ACCENT;
  const current = document.documentElement.dataset.accent;
  return isAccent(current) ? current : DEFAULT_ACCENT;
}

export function setAccent(accent: Accent) {
  document.documentElement.dataset.accent = accent;
  try {
    localStorage.setItem(ACCENT_STORAGE_KEY, accent);
  } catch {
    // localStorage indisponível (modo privado): a cor vale só nesta visita
  }
  window.dispatchEvent(new CustomEvent(ACCENT_EVENT, { detail: accent }));
}

/** Script inline que aplica a cor salva antes da página pintar (evita piscar a cor padrão). */
export const accentInitScript = `(function(){try{var a=localStorage.getItem('${ACCENT_STORAGE_KEY}');if(${JSON.stringify(
  ACCENTS.map((a) => a.id),
)}.indexOf(a)>-1)document.documentElement.dataset.accent=a;}catch(e){}})();`;
