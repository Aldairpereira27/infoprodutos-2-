# Especificação de Tracking e Atribuição

Este documento é a especificação canônica de eventos de analytics e do comportamento de
atribuição (UTM). Qualquer evento disparado em código deve corresponder a uma entrada aqui.
Implementação em `packages/analytics` (contrato) e `packages/attribution` (atribuição).

**Nesta fase, nenhuma integração real está ativa.** Todos os adaptadores de provedor
(`meta-pixel-adapter`, `utmify-adapter`, `google-analytics-adapter`, `internal-backend-adapter`)
são **simulados**: eles apenas registram a intenção via `console.warn`, sem enviar nenhuma
requisição de rede. Ativar uma integração real exige autorização explícita do responsável pelo
projeto (ver `AGENTS.md`, seção 6).

## Eventos canônicos

Nomes definidos em `packages/analytics/src/events.ts` (`TRACKING_EVENT_NAMES`).

### `page_view`

- **Descrição:** disparado em toda navegação de página na landing.
- **Momento:** montagem do componente `PageViewTracker` (uma vez por carregamento de página).
- **Propriedades:** `path: string`, `attribution?: AttributionParams`, `occurredAt?: string`.
- **Origem:** `apps/landing` (client-side).
- **Destino:** todos os adaptadores registrados no `AnalyticsClient` do app.
- **Critério de validação:** `path` não vazio; evento disparado no máximo uma vez por
  montagem de página.

### `landing_view`

- **Descrição:** visão específica da landing page (distinto de `page_view` para permitir métricas
  de funil de aquisição isoladas de outras páginas do domínio, caso existam no futuro).
- **Momento:** junto com `page_view`, na montagem de `PageViewTracker`.
- **Propriedades:** `path: string`, `variant?: string`, `attribution?: AttributionParams`,
  `occurredAt?: string`.
- **Origem:** `apps/landing` (client-side).
- **Destino:** todos os adaptadores registrados.
- **Critério de validação:** disparado sempre em conjunto com `page_view` na landing.

### `offer_view`

- **Descrição:** a seção de oferta (preço + CTA) entrou em viewport ou foi renderizada.
- **Momento:** disparado automaticamente pelo componente `OfferViewTracker`
  (`apps/landing/src/components/OfferViewTracker.tsx`), que observa a seção de oferta via
  `IntersectionObserver` (`threshold: 0.5`) e dispara o evento uma única vez quando ao menos
  50% da seção entra em viewport.
- **Propriedades:** `offerSlug: string`, `attribution?: AttributionParams`, `occurredAt?: string`.
- **Origem:** `apps/landing` (client-side).
- **Destino:** todos os adaptadores registrados.
- **Critério de validação:** `offerSlug` deve corresponder a `OfferConfig.productSlug`.

### `checkout_click`

- **Descrição:** o usuário clicou em um CTA de checkout.
- **Momento:** `onClick` do componente `CheckoutCta`, antes do redirecionamento.
- **Propriedades:** `offerSlug: string`, `ctaLocation: string` (ex.: `"offer_section"`,
  `"final_cta"`), `attribution?: AttributionParams`, `occurredAt?: string`.
- **Origem:** `apps/landing` (client-side).
- **Destino:** todos os adaptadores registrados.
- **Critério de validação:** disparado antes de `initiate_checkout` e antes do
  `window.location.href` mudar.

### `initiate_checkout`

- **Descrição:** o usuário está sendo redirecionado ao checkout.
- **Momento:** imediatamente após `checkout_click`, mesmo handler.
- **Propriedades:** `offerSlug: string`, `priceAmountInMinorUnits: number`, `currency: string`,
  `attribution?: AttributionParams`, `occurredAt?: string`.
- **Origem:** `apps/landing` (client-side).
- **Destino:** todos os adaptadores registrados (em especial Meta Pixel/GA quando ativados).
- **Critério de validação:** `priceAmountInMinorUnits` e `currency` devem corresponder a
  `OfferConfig.price`.

### `purchase`

- **Descrição:** compra confirmada.
- **Momento:** a definir — depende da integração real de checkout/webhook (fora do escopo
  desta fundação). O tipo e o contrato já existem para não exigir refatoração futura.
- **Propriedades:** `offerSlug: string`, `priceAmountInMinorUnits: number`, `currency: string`,
  `transactionId: string`, `attribution?: AttributionParams`, `occurredAt?: string`.
- **Origem:** backend (webhook do checkout) — a definir.
- **Destino:** todos os adaptadores registrados, incluindo `internal-backend-adapter`.
- **Critério de validação:** `transactionId` único; evento nunca duplicado para a mesma
  transação.

### `app_access`

- **Descrição:** o membro acessou o aplicativo pela primeira vez após a liberação.
- **Momento:** a definir — depende da autenticação real (fora do escopo desta fundação).
- **Propriedades:** `memberId: string`, `attribution?: AttributionParams`, `occurredAt?: string`.
- **Origem:** `apps/member-app`.
- **Destino:** todos os adaptadores registrados.
- **Critério de validação:** `memberId` não vazio; disparado no máximo uma vez por sessão de
  acesso.

### `day_started`

- **Descrição:** o membro iniciou um dia específico da jornada de 21 dias.
- **Momento:** a definir — depende da implementação completa da jornada (fora do escopo desta
  fundação).
- **Propriedades:** `memberId: string`, `day: JourneyDayNumber` (1–21),
  `attribution?: AttributionParams`, `occurredAt?: string`.
- **Origem:** `apps/member-app`.
- **Destino:** todos os adaptadores registrados.
- **Critério de validação:** `day` entre 1 e 21; não disparar para um dia já `completed`.

### `day_completed`

- **Descrição:** o membro concluiu um dia específico da jornada.
- **Momento:** a definir — depende da implementação completa da jornada.
- **Propriedades:** `memberId: string`, `day: JourneyDayNumber`, `bonusesUnlocked?: BonusId[]`,
  `attribution?: AttributionParams`, `occurredAt?: string`.
- **Origem:** `apps/member-app`.
- **Destino:** todos os adaptadores registrados.
- **Critério de validação:** `day` entre 1 e 21; idempotente (marcar novamente um dia já
  completo não deve gerar efeitos colaterais duplicados).

## Atribuição (UTMs e click IDs)

Implementado em `packages/attribution`, validado por `packages/validation`.

### Parâmetros reconhecidos

| Parâmetro      | Descrição                                                                  |
| -------------- | -------------------------------------------------------------------------- |
| `utm_source`   | Origem da campanha (ex.: `meta`, `google`)                                 |
| `utm_medium`   | Meio (ex.: `cpc`, `social`)                                                |
| `utm_campaign` | Nome da campanha                                                           |
| `utm_content`  | Variante de anúncio/criativo                                               |
| `utm_term`     | Termo/palavra-chave                                                        |
| `fbclid`       | Click ID do Meta Ads                                                       |
| `src`          | Parâmetro de origem usado por algumas plataformas de checkout/afiliados    |
| `sck`          | Parâmetro de sub-click usado por algumas plataformas de checkout/afiliados |

### Comportamento (first-touch)

1. Na primeira visita, `captureAttribution` extrai os parâmetros reconhecidos da URL atual e
   persiste um `AttributionSnapshot` (via `localStorage` no navegador, chave
   `el-secreto:attribution`).
2. Em visitas subsequentes na mesma sessão/navegador, o snapshot original **não é
   sobrescrito** por padrão — a primeira atribuição capturada é preservada
   (`overrideExisting: false`, o padrão).
3. Passar `overrideExisting: true` habilita o modelo **last-touch** (útil para casos futuros de
   remarketing) — não é o comportamento padrão nesta fundação.
4. Ao clicar em um CTA de checkout, `appendAttributionToUrl` anexa os parâmetros do snapshot
   atual à URL de checkout como query string, preservando quaisquer parâmetros já existentes na
   URL base.
5. Parâmetros desconhecidos (fora da lista acima) são ignorados na captura, mas não bloqueiam a
   navegação.

### Pontos de extensão (não implementados nesta fase)

- Persistência via cookie de primeira parte (para cenários sem `localStorage`, ex.: SSR-only ou
  restrições de navegador) — a interface `AttributionStorage` já suporta múltiplas
  implementações.
- Expiração/TTL do snapshot de atribuição.
- Envio do snapshot de atribuição para um backend de atribuição server-side.

Essas extensões devem ser adicionadas implementando a interface `AttributionStorage` (ou
estendendo `AttributionSnapshot`) e documentadas aqui antes de entrarem em uso.
