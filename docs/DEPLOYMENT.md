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

## Domínios

Não configurados nesta fase. Quando definidos, documentar aqui: domínio da landing page,
domínio do aplicativo de membros, e se compartilham a mesma zona DNS/apex.

## Pendências antes de qualquer deploy real

- [ ] Autorização explícita do responsável pelo projeto.
- [ ] Checkout real configurado.
- [ ] Pixels/analytics reais configurados e autorizados (ver `docs/TRACKING_SPEC.md`).
- [ ] Textos legais validados juridicamente (ver `docs/SECURITY.md`).
- [ ] Domínio configurado.
