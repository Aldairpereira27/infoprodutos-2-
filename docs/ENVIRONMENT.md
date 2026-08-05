# Variáveis de Ambiente

Fonte de verdade dos **nomes** de variáveis: [`.env.example`](../.env.example). O **esquema de
validação** vive em `packages/validation/src/env.ts` (`sharedEnvSchema`). Mantenha os dois em
sincronia.

Cada app Next.js (`apps/landing`, `apps/member-app`) lê seu próprio `.env.local` (não
versionado). Copie `.env.example` para `apps/landing/.env.local` e `apps/member-app/.env.local`
para desenvolvimento local.

## Aplicação

| Variável                     | Obrigatória                 | Descrição                                  |
| ---------------------------- | --------------------------- | ------------------------------------------ |
| `NEXT_PUBLIC_APP_ENV`        | Não (default `development`) | `development` \| `staging` \| `production` |
| `NEXT_PUBLIC_SITE_URL`       | Sim                         | URL pública da landing page                |
| `NEXT_PUBLIC_MEMBER_APP_URL` | Sim                         | URL pública do aplicativo de membros       |
| `NEXT_PUBLIC_DEFAULT_LOCALE` | Não (default `es-419`)      | Locale padrão da interface                 |

## Comercial / Checkout

| Variável                         | Obrigatória         | Descrição                                                               |
| -------------------------------- | ------------------- | ----------------------------------------------------------------------- |
| `NEXT_PUBLIC_CHECKOUT_URL`       | Sim                 | URL do checkout (placeholder nesta fase)                                |
| `NEXT_PUBLIC_OFFER_PRICE_AMOUNT` | Sim                 | Preço em unidades inteiras da menor fração da moeda (ex.: `590` = 5,90) |
| `NEXT_PUBLIC_OFFER_CURRENCY`     | Não (default `USD`) | Código ISO da moeda (3 letras)                                          |

## Analytics (nenhuma integração real ainda)

| Variável                          | Obrigatória           | Descrição                                                                                           |
| --------------------------------- | --------------------- | --------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_META_PIXEL_ID`       | Não                   | ID do Meta Pixel (não ativado nesta fase)                                                           |
| `NEXT_PUBLIC_GOOGLE_ANALYTICS_ID` | Não                   | ID de medição do GA (não ativado nesta fase)                                                        |
| `UTMIFY_API_TOKEN`                | Não                   | Token da API da UTMify (não ativado nesta fase, **não é `NEXT_PUBLIC_`** — nunca exponha no client) |
| `NEXT_PUBLIC_ANALYTICS_DEBUG`     | Não (default `false`) | Ativa o adaptador de console para depuração local                                                   |

## Banco de dados, Autenticação, Armazenamento (reservadas)

Reservadas para fases futuras (ver `docs/ROADMAP.md`). Não usadas por nenhum código desta
fundação:

| Variável                     | Descrição                           |
| ---------------------------- | ----------------------------------- |
| `DATABASE_URL`               | Reservada para persistência futura  |
| `AUTH_SECRET`                | Reservada para autenticação futura  |
| `AUTH_TOKEN_EXPIRATION_DAYS` | Reservada para autenticação futura  |
| `STORAGE_BUCKET_URL`         | Reservada para armazenamento futuro |

## Ambiente / Deploy

| Variável     | Descrição                                                                                                                                                 |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `VERCEL_ENV` | Preenchida automaticamente pela Vercel quando hospedado lá; nunca leia esta variável fora de uma camada de abstração de deploy (ver `docs/DEPLOYMENT.md`) |

## Validação

`packages/validation/src/env.ts` exporta `sharedEnvSchema` (Zod) e `validateSharedEnv()`.
`packages/config/src/env.ts` expõe `loadEnv()`, que valida `process.env` uma única vez por
processo e lança um erro legível listando cada variável ausente/inválida caso falhe. Cada app
importa esse loader no layout raiz (`src/lib/env.ts` → `src/app/layout.tsx`), garantindo que um
ambiente mal configurado falhe cedo, com mensagem clara, em vez de quebrar silenciosamente em
runtime.

**Nunca** adicione uma variável de ambiente obrigatória sem: (1) adicioná-la a
`.env.example` com um exemplo seguro, (2) adicioná-la ao `sharedEnvSchema`, (3) documentá-la
nesta tabela.
