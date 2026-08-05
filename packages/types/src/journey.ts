/** Dia da jornada de acompanhamento, de 1 a 21. */
export type JourneyDayNumber =
  1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21;

export type JourneyDayStatus = 'locked' | 'available' | 'in_progress' | 'completed';

/** Metadados de um dia da jornada, sem o conteudo em si (ver @el-secreto/content). */
export interface JourneyDayMeta {
  day: JourneyDayNumber;
  status: JourneyDayStatus;
  /** ISO 8601, presente apenas quando status === 'completed'. */
  completedAt?: string;
}

/** Estado agregado de progresso de um membro na jornada de 21 dias. */
export interface JourneyProgress {
  memberId: string;
  currentDay: JourneyDayNumber;
  days: JourneyDayMeta[];
  /** ISO 8601 do primeiro acesso liberado ao aplicativo. */
  startedAt: string;
}
