export type AchievementId = "explorador" | "jogadora" | "depoimento" | "fogos" | "konami" | "chegou_ao_fim";

export const achievements: Record<AchievementId, { title: string; description: string; icon: string }> = {
  explorador: { title: "Explorador", description: "Chegou na seleção de fases", icon: "🗺️" },
  jogadora: { title: "100% concluído", description: "Viu todos os projetos", icon: "🎮" },
  depoimento: { title: "Referências", description: "Leu um depoimento inteiro", icon: "💬" },
  fogos: { title: "Feliz Ano Novo!", description: "Soltou fogos no Hello World", icon: "🎆" },
  konami: { title: "Código secreto", description: "↑↑↓↓←→←→BA", icon: "🕹️" },
  chegou_ao_fim: { title: "Fim de jogo?", description: "Chegou até o contato", icon: "🏁" },
};

export const TOTAL_ACHIEVEMENTS = Object.keys(achievements).length;
