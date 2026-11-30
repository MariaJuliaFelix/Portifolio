export type AchievementId = "explorador" | "jogadora" | "curioso" | "depoimento" | "fogos" | "konami" | "chegou_ao_fim";

export const achievements: Record<AchievementId, { title: string; description: string; icon: string }> = {
  explorador: { title: "Explorador", description: "Chegou nos projetos", icon: "🗺️" },
  jogadora: { title: "Player 2 entrou", description: "Abriu um projeto", icon: "🎮" },
  curioso: { title: "Curioso", description: "Tentou abrir a fase bloqueada", icon: "🔒" },
  depoimento: { title: "Referências", description: "Leu um depoimento inteiro", icon: "💬" },
  fogos: { title: "Feliz Ano Novo!", description: "Soltou fogos no Hello World", icon: "🎆" },
  konami: { title: "Código secreto", description: "↑↑↓↓←→←→BA", icon: "🕹️" },
  chegou_ao_fim: { title: "Fim de jogo?", description: "Chegou até o contato", icon: "🏁" },
};

export const TOTAL_ACHIEVEMENTS = Object.keys(achievements).length;
