# Roadmap

Sequência de fases planejadas. Esta fundação técnica cobre a **Fase 0**. As fases seguintes
não têm data definida e dependem de aprovação explícita do responsável pelo projeto antes de
iniciar.

## Fase 0 — Fundação técnica (esta entrega)

- [x] Estrutura de monorepo, TypeScript, lint, formatação.
- [x] Documentação completa (`AGENTS.md`, `docs/*`).
- [x] Configuração comercial centralizada.
- [x] Tipos, validação, conteúdo estruturado (placeholders).
- [x] Contratos de analytics e atribuição, com adaptadores simulados.
- [x] Landing page e aplicativo placeholder, mobile-first.
- [x] Testes básicos (unitários + 1 e2e).

## Fase 1 — Landing page (copy e design)

- [x] Copywriting final da landing page (hero, método, benefícios, bônus, prova social, oferta,
      FAQ, CTA final) — extraído das páginas reais do produto (quiz + LP). Ver
      `packages/content/src/landing.ts` e `docs/HANDOFF.md`.
- [ ] Texto de garantia e legal validado pelo responsável jurídico (segue marcado
      `[VALIDAR COM RESPONSAVEL JURIDICO]`).
- [x] Assets visuais reais no repositório (logo, símbolo, Dra. Sandra, capa do Programa Completo,
      5 evoluções individuais, imagem de Open Graph e ícones) — ver
      `apps/landing/public/README.md`.
- [ ] Design final (mobile-first): tipografia, paleta e composição das seções. Os assets e a
      paleta da marca já estão disponíveis; falta o trabalho visual.
- [x] SEO técnico completo (Open Graph, meta tags, sitemap, robots).
- [x] Implementação real do disparo de `offer_view` (scroll/viewport tracking).
- [x] Revisão de acessibilidade (WCAG AA básico) — checagem automatizada via `axe-core` no
      e2e; sem violações WCAG 2A/2AA detectadas na estrutura atual (placeholder).

## Fase 2 — Aplicativo (jornada de 21 dias)

- [ ] Conteúdo completo dos 21 dias (materiais, receitas, protocolos SOS).
- [ ] Navegação e desbloqueio progressivo de dias.
- [ ] Acompanhamento de progresso persistido.
- [ ] Eventos `day_started` e `day_completed` implementados de fato.

## Fase 3 — Autenticação e persistência

- [ ] Definição do provedor de autenticação.
- [ ] Definição do banco de dados / camada de persistência.
- [ ] Liberação de acesso pós-compra (`app_access`).
- [ ] Migração de `MemberProfile`/`JourneyProgress` de placeholder para dados reais.

## Fase 4 — Checkout real

- [ ] Escolha e integração do gateway/plataforma de checkout.
- [ ] Webhook de confirmação de compra → evento `purchase`.
- [ ] Testes end-to-end do fluxo completo: anúncio → landing → checkout → liberação de acesso.

## Fase 5 — Analytics reais

- [ ] Autorização explícita para ativar Meta Pixel.
- [ ] Autorização explícita para ativar UTMify.
- [ ] Autorização explícita para ativar Google Analytics.
- [ ] Validação de eventos em ambiente de staging antes de produção.

## Fase 6 — Testes ampliados

- [ ] Cobertura de testes e2e para o fluxo completo do aplicativo.
- [ ] Testes de acessibilidade automatizados.
- [ ] Testes de performance (Core Web Vitals) na landing page.

## Fase 7 — Publicação

- [ ] Revisão jurídica completa de todos os textos legais e de compliance de saúde.
- [ ] Configuração de domínio.
- [ ] Deploy autorizado (Vercel ou alternativa compatível — ver `docs/DEPLOYMENT.md`).
- [ ] Monitoramento e alertas básicos.

---

Qualquer mudança de prioridade ou escopo deve ser refletida aqui e, se envolver uma decisão
arquitetural, também em `docs/DECISIONS.md`.
