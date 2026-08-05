# Requisitos de Produto

> Este documento separa requisitos por área. Nesta fase de fundação técnica, a maioria dos
> itens está marcada como **estrutura pronta / conteúdo pendente** — ver `docs/ROADMAP.md` para
> a sequência de implementação.

## Landing page (`apps/landing`)

**Responsabilidade:** aquisição de clientes via tráfego pago/orgânico.

Requisitos funcionais:

- [x] Estrutura de seções mobile-first: hero, visão geral do sistema, benefícios, bônus, prova
      social, oferta com preço, garantia, FAQ, CTA final.
- [x] Preço renderizado dinamicamente a partir de `@el-secreto/config` (nunca hardcoded).
- [x] Captura e preservação de UTMs desde a primeira visita (first-touch).
- [x] CTA de checkout que anexa os parâmetros de atribuição à URL de checkout.
- [x] Disparo dos eventos canônicos `page_view`, `landing_view`, `offer_view`,
      `checkout_click`, `initiate_checkout` (ver `docs/TRACKING_SPEC.md`).
- [ ] Copy final (pendente de etapa de copywriting — fora do escopo desta fundação).
- [ ] Design final e assets de imagem/vídeo (pendente).
- [ ] SEO técnico completo (Open Graph, sitemap, structured data) — pendente.

Requisitos não-funcionais:

- Mobile-first (a maior parte do tráfego é mobile).
- Acessibilidade básica (landmarks, headings hierárquicos, `aria-*` em CTAs).
- Sem dependência de serviços proprietários sem abstração documentada.

## Aplicativo (`apps/member-app`)

**Responsabilidade:** experiência do cliente após a compra — jornada de 21 dias.

Requisitos funcionais:

- [x] Estrutura de tela inicial mostrando o progresso da jornada de 21 dias (placeholder).
- [ ] Autenticação real (login, sessão, recuperação de senha) — pendente, fora do escopo desta
      fundação.
- [ ] Persistência real de progresso (banco de dados) — pendente.
- [ ] Conteúdo completo de cada um dos 21 dias (materiais, receitas, protocolos SOS) —
      pendente.
- [ ] Liberação de acesso pós-compra integrada ao checkout real — pendente.

Requisitos não-funcionais:

- Mobile-first.
- Separação estrita de responsabilidades comerciais (landing) vs. de produto (app) — ver
  `docs/ARCHITECTURE.md`.

## Checkout

Nesta fase, o checkout é representado apenas por uma **URL configurável**
(`NEXT_PUBLIC_CHECKOUT_URL`) para a qual o usuário é redirecionado com os parâmetros de
atribuição anexados. Nenhuma integração real de pagamento existe. Requisitos futuros
(gateway de pagamento, liberação automática de acesso, webhooks) serão adicionados em uma fase
posterior e documentados aqui quando definidos.

## Analytics

Ver `docs/TRACKING_SPEC.md` para a especificação completa de eventos. Nesta fase:

- [x] Contrato de eventos canônico definido e tipado.
- [x] Interface `AnalyticsAdapter` e `AnalyticsClient` implementados.
- [x] Adaptadores simulados para Meta Pixel, UTMify, Google Analytics e backend interno
      (nenhum envia dados reais).
- [ ] Integrações reais — pendente de autorização explícita.

## Administração (futura)

Fora do escopo desta fundação. Quando definida, deverá cobrir: gestão de conteúdo da jornada,
métricas de conversão, gestão de acesso de membros. Registrar decisões em
`docs/DECISIONS.md` quando essa fase começar.
