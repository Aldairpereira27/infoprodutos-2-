# El Secreto de la Insulina

Fundação técnica de um monorepo TypeScript contendo uma landing page de Direct Response e um
aplicativo de acompanhamento de 21 dias, para o mercado hispano-falante da América Latina.

> **Status:** fundação técnica (Fase 0). Sem copy final, sem design final, sem checkout real,
> sem autenticação real, sem deploy. Ver `docs/ROADMAP.md`.

Para instruções completas destinadas a agentes de IA e desenvolvedores, leia
[`AGENTS.md`](AGENTS.md) — é a fonte canônica de regras deste repositório.

## O que é

Dois produtos digitais integrados:

1. **Landing page** (`apps/landing`) — fluxo: Anúncio → Landing page → Checkout → Liberação de
   acesso.
2. **Aplicativo de 21 dias** (`apps/member-app`) — produto central entregue após a compra.

Detalhes de produto em [`docs/PROJECT_CONTEXT.md`](docs/PROJECT_CONTEXT.md) e
[`docs/PRODUCT_REQUIREMENTS.md`](docs/PRODUCT_REQUIREMENTS.md).

## Estrutura

```
apps/
  landing/        Landing page (Next.js)
  member-app/     Aplicativo de 21 dias (Next.js)
packages/
  analytics/      Contratos de tracking + adaptadores (simulados)
  attribution/    Captura e preservação de UTMs
  config/         Configuração comercial centralizada
  content/        Conteúdo estruturado e tipado (placeholders)
  types/          Tipos de domínio compartilhados
  ui/             Componentes de UI básicos compartilhados
  validation/     Esquemas Zod
docs/             Documentação completa do projeto
```

Arquitetura completa em [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## Requisitos

- Node.js ≥ 22 (ver `.nvmrc`)
- pnpm ≥ 9 (`corepack enable` habilita a versão travada em `package.json#packageManager`)

## Instalação

```bash
pnpm install
```

Copie `.env.example` para `.env.local` dentro de `apps/landing` e `apps/member-app` e ajuste os
valores conforme necessário (ver [`docs/ENVIRONMENT.md`](docs/ENVIRONMENT.md)).

## Execução

```bash
pnpm dev:landing   # http://localhost:3000
pnpm dev:app       # http://localhost:3001
```

## Testes

```bash
pnpm test          # testes unitários (Vitest) em todos os workspaces
pnpm test:e2e       # teste end-to-end (Playwright) da landing page
```

## Build

```bash
pnpm build
```

## Outros comandos

```bash
pnpm lint          # ESLint
pnpm typecheck     # tsc --noEmit
pnpm format        # Prettier --write
```

## Variáveis de ambiente

Ver [`.env.example`](.env.example) e [`docs/ENVIRONMENT.md`](docs/ENVIRONMENT.md) para a lista
completa e o significado de cada variável. Nenhum segredo real deve ser commitado.

## Como contribuir

1. Leia [`AGENTS.md`](AGENTS.md) por completo antes de qualquer alteração.
2. Rode `pnpm lint && pnpm typecheck && pnpm test && pnpm build` antes de considerar uma
   alteração pronta.
3. Use Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`).
4. Registre decisões arquiteturais relevantes em [`docs/DECISIONS.md`](docs/DECISIONS.md).

## Documentação

| Documento                                                      | Conteúdo                                                          |
| -------------------------------------------------------------- | ----------------------------------------------------------------- |
| [`AGENTS.md`](AGENTS.md)                                       | Fonte canônica de instruções para agentes de IA e desenvolvedores |
| [`docs/PROJECT_CONTEXT.md`](docs/PROJECT_CONTEXT.md)           | Produto, público, objetivo, restrições                            |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)                 | Componentes, apps, pacotes, fluxo de dados                        |
| [`docs/PRODUCT_REQUIREMENTS.md`](docs/PRODUCT_REQUIREMENTS.md) | Requisitos por área                                               |
| [`docs/TRACKING_SPEC.md`](docs/TRACKING_SPEC.md)               | Eventos de analytics e atribuição                                 |
| [`docs/ENVIRONMENT.md`](docs/ENVIRONMENT.md)                   | Variáveis de ambiente                                             |
| [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md)                     | Premissas de deploy e portabilidade                               |
| [`docs/SECURITY.md`](docs/SECURITY.md)                         | Segurança e compliance de saúde                                   |
| [`docs/DECISIONS.md`](docs/DECISIONS.md)                       | Histórico de decisões arquiteturais                               |
| [`docs/HANDOFF.md`](docs/HANDOFF.md)                           | Estado atual do projeto, para continuidade                        |
| [`docs/ROADMAP.md`](docs/ROADMAP.md)                           | Fases planejadas                                                  |

## Licença

Projeto privado — todos os direitos reservados.
