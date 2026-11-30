/**
 * Tema de fim de ano: ativo de 1º de dezembro a 6 de janeiro (Dia de Reis).
 * Para testar fora dessa época, abra o site com `?tema=festas`.
 */
export function isHolidaySeason(date: Date = new Date()) {
  const month = date.getMonth(); // 0 = janeiro, 11 = dezembro
  const day = date.getDate();
  return month === 11 || (month === 0 && day <= 6);
}

/** Ano que acabou de começar (em janeiro) ou que está chegando (no resto do ano). */
export function newYear(date: Date = new Date()) {
  return date.getMonth() === 0 ? date.getFullYear() : date.getFullYear() + 1;
}

/** Dias inteiros até 1º de janeiro do próximo ano; 0 em janeiro (a virada já passou). */
export function daysUntilNewYear(date: Date = new Date()) {
  if (date.getMonth() === 0) return 0;
  const target = new Date(date.getFullYear() + 1, 0, 1);
  return Math.ceil((target.getTime() - date.getTime()) / 86_400_000);
}
