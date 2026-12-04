import type { Text } from "@/i18n/LanguageProvider";

export type AchievementId = "explorador" | "jogadora" | "curioso" | "depoimento" | "fogos" | "konami" | "chegou_ao_fim";

export const achievements: Record<AchievementId, { title: Text; description: Text; icon: string }> = {
  explorador: { title: { pt: "Explorador", en: "Explorer" }, description: { pt: "Chegou nos projetos", en: "Reached the projects" }, icon: "🗺️" },
  jogadora: { title: { pt: "Player 2 entrou", en: "Player 2 has joined" }, description: { pt: "Abriu um projeto", en: "Opened a project" }, icon: "🎮" },
  curioso: { title: { pt: "Curioso", en: "Curious" }, description: { pt: "Tentou abrir a fase bloqueada", en: "Tried to open the locked level" }, icon: "🔒" },
  depoimento: { title: { pt: "Referências", en: "References" }, description: { pt: "Leu um depoimento inteiro", en: "Read a full testimonial" }, icon: "💬" },
  fogos: { title: { pt: "Feliz Ano Novo!", en: "Happy New Year!" }, description: { pt: "Soltou fogos no Hello World", en: "Launched fireworks on Hello World" }, icon: "🎆" },
  konami: { title: { pt: "Código secreto", en: "Secret code" }, description: { pt: "↑↑↓↓←→←→BA", en: "↑↑↓↓←→←→BA" }, icon: "🕹️" },
  chegou_ao_fim: { title: { pt: "Fim de jogo?", en: "Game over?" }, description: { pt: "Chegou até o contato", en: "Made it to the contact section" }, icon: "🏁" },
};

export const TOTAL_ACHIEVEMENTS = Object.keys(achievements).length;
