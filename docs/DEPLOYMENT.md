# Deployment

**Nesta fase, nenhum deploy foi realizado.** Este documento descreve as premissas de deploy
para quando a publicação for autorizada.

## Premissa de portabilidade

O projeto pode ser **inicialmente** publicado na Vercel, mas **não pode depender
exclusivamente dela**. Regras seguidas nesta fundação:

- `next.config.ts` usa apenas opções padrão do Next.js (`transpilePackages`) — nenhuma opção
  exclusiva de uma plataforma de hospedagem.
- Nenhum código depende de variáveis de ambiente injetadas automaticamente por uma plataforma
  específica (ex.: `VERCEL_ENV`) fora de uma camada de abstração — atualmente nenhum código
  lê `VERCEL_ENV`; se isso mudar, documente aqui a abstração usada.
- Os dois apps (`apps/landing`, `apps/member-app`) são aplicações Next.js padrão, executáveis
  com `next build && next start` em qualquer ambiente Node.js ≥ 20 compatível (containers,
  VPS, outras plataformas de hospedagem de Node/Next).
- Nenhuma dependência de runtime exclusiva de edge functions proprietárias foi introduzida.

## Build

```bash
pnpm install
pnpm build       # build de todos os workspaces
```

Cada app pode ser buildado individualmente:

```bash
pnpm --filter @el-secreto/landing build
pnpm --filter @el-secreto/member-app build
```

## Variáveis de ambiente necessárias no ambiente de deploy

Ver `docs/ENVIRONMENT.md`. Todas as variáveis `NEXT_PUBLIC_*` marcadas como obrigatórias devem
estar configuradas no ambiente de build/runtime, ou o build falhará com uma mensagem clara
(ver `packages/config/src/env.ts`).

## Integração contínua (CI)

`.github/workflows/ci.yml` roda automaticamente em todo push para `main` e em todo Pull
Request contra `main`:

- **`quality`**: `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` — os mesmos comandos
  de `AGENTS.md`, seção 11.
- **`e2e`**: build de produção da landing + `pnpm test:e2e` (Playwright), incluindo o teste de
  acessibilidade (`@axe-core/playwright`). O relatório do Playwright é anexado ao workflow run
  quando algum teste falha.

O CI usa apenas os valores de exemplo de `.env.example` (via `env:` do workflow) — nenhum
segredo real é necessário nesta fase, já que nenhuma integração real (checkout, analytics,
banco de dados) existe ainda. Quando essas integrações forem ativadas, os segredos reais devem
ser configurados como *GitHub Actions secrets* do repositório, nunca hardcoded no workflow.

O uso do GitHub Actions é específico da hospedagem do **código-fonte** (GitHub), não do
**deploy da aplicação** — não conflita com a premissa de portabilidade de hospedagem acima, que
trata de onde os apps Next.js rodam em produção.

## Domínios

Não configurados nesta fase. Quando definidos, documentar aqui: domínio da landing page,
domínio do aplicativo de membros, e se compartilham a mesma zona DNS/apex.

## Pendências antes de qualquer deploy real

- [ ] Autorização explícita do responsável pelo projeto.
- [ ] Checkout real configurado.
- [ ] Pixels/analytics reais configurados e autorizados (ver `docs/TRACKING_SPEC.md`).
- [ ] Textos legais validados juridicamente (ver `docs/SECURITY.md`).
- [ ] Domínio configurado.
