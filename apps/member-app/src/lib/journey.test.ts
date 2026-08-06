import { describe, expect, it } from 'vitest';
import { buildPlaceholderJourneyProgress } from './journey';

describe('buildPlaceholderJourneyProgress', () => {
  it('inicia com o dia 1 em progresso e os demais bloqueados', () => {
    const progress = buildPlaceholderJourneyProgress();

    expect(progress.currentDay).toBe(1);
    expect(progress.days).toHaveLength(21);
    expect(progress.days[0]).toMatchObject({ day: 1, status: 'in_progress' });
    expect(progress.days[1]).toMatchObject({ day: 2, status: 'locked' });
    expect(progress.days[20]).toMatchObject({ day: 21, status: 'locked' });
  });
});
