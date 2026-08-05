import { journeyDaysContent } from '@el-secreto/content';
import { Container } from '@el-secreto/ui';
import { buildPlaceholderJourneyProgress, placeholderMember } from '../lib/journey';

/**
 * Tela placeholder do aplicativo. Autenticacao real, persistencia de
 * progresso e a jornada completa de conteudo ainda nao existem nesta
 * fundacao (ver docs/ROADMAP.md) - nao usar em producao.
 */
export default function MemberHomePage() {
  const progress = buildPlaceholderJourneyProgress();
  const statusByDay = new Map(progress.days.map((entry) => [entry.day, entry.status]));

  return (
    <main className="min-h-screen bg-white pb-16 text-neutral-900">
      <Container>
        <section className="pt-12">
          <p className="text-sm text-neutral-500">
            [PLACEHOLDER] Bienvenida, {placeholderMember.displayName}
          </p>
          <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
            [PLACEHOLDER] Dia {progress.currentDay} de 21
          </h1>
        </section>

        <section className="mt-8" aria-labelledby="journey-heading">
          <h2 id="journey-heading" className="sr-only">
            Jornada de 21 dias
          </h2>
          <ol className="grid grid-cols-3 gap-3 sm:grid-cols-7">
            {journeyDaysContent.map((dayContent) => {
              const status = statusByDay.get(dayContent.day) ?? 'locked';
              return (
                <li
                  key={dayContent.day}
                  className="rounded-lg border border-neutral-200 p-3 text-center text-sm"
                  aria-current={status === 'in_progress' ? 'step' : undefined}
                >
                  <span className="block font-semibold">{dayContent.day}</span>
                  <span className="mt-1 block text-xs text-neutral-500">
                    {status === 'locked'
                      ? 'Bloqueado'
                      : status === 'in_progress'
                        ? 'En curso'
                        : 'Completo'}
                  </span>
                </li>
              );
            })}
          </ol>
        </section>
      </Container>
    </main>
  );
}
