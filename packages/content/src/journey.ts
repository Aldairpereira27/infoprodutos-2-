import type { JourneyDayNumber } from '@el-secreto/types';
import type { JourneyDayContent } from './types';

const JOURNEY_DAY_NUMBERS: JourneyDayNumber[] = Array.from(
  { length: 21 },
  (_, index) => (index + 1) as JourneyDayNumber,
);

/**
 * Placeholder do conteudo dos 21 dias da jornada. A jornada completa
 * (titulos, materiais e protocolos reais) sera escrita em uma etapa
 * posterior de conteudo - nao usar em producao.
 */
export const journeyDaysContent: JourneyDayContent[] = JOURNEY_DAY_NUMBERS.map((day) => ({
  day,
  title: `[PLACEHOLDER] Dia ${day}`,
  summary: `[PLACEHOLDER] Resumen del dia ${day} de la jornada.`,
  isPlaceholder: true,
}));
