# Handoff — Estado Atual do Projeto

Este documento permite que qualquer agente de IA ou desenvolvedor continue o projeto sem
acessar nenhuma conversa anterior. Leia também `AGENTS.md` (fonte canônica de regras) e
`docs/ROADMAP.md` (sequência de fases).

## O que existe hoje

- Monorepo TypeScript com pnpm workspaces, ESLint (flat config), Prettier, TypeScript estrito.
- 7 pacotes internos (`packages/types`, `validation`, `config`, `content`, `analytics`,
  `attribution`, `ui`) — todos com testes unitários básicos.
- 2 apps Next.js placeholder (`apps/landing`, `apps/member-app`), mobile-first, funcionais
  (rodam, buildam, passam lint/typecheck).
- Configuração comercial centralizada (`packages/config/src/offer.ts`) — preço, moeda,
  checkout URL, duração do plano, quantidade de bônus e garantia lidos de variáveis de
  ambiente validadas.
- Contrato canônico de 9 eventos de tracking (`docs/TRACKING_SPEC.md`), implementado com
  adaptadores simulados (nenhuma integração real). `offer_view` já dispara automaticamente via
  `IntersectionObserver` (`OfferViewTracker`) quando a seção de oferta entra em viewport.
- Captura e preservação de UTMs (first-touch), com teste automatizado cobrindo o
  comportamento.
- Camada de conteúdo tipada com placeholders neutros para landing, bônus, jornada de 21 dias,
  mensagens transacionais e documentos legais.
- Documentação completa em `docs/` (este arquivo, arquitetura, requisitos, tracking, ambiente,
  deployment, segurança, decisões, roadmap).
- Testes: unitários (Vitest) em todos os pacotes/apps relevantes + testes e2e (Playwright) de
  carregamento da landing page e de acessibilidade (`@axe-core/playwright`, tags `wcag2a` +
  `wcag2aa`, sem violações na estrutura atual).
- SEO técnico da landing: `metadataBase`, Open Graph, Twitter Card, canonical, `sitemap.xml` e
  `robots.ts` (indexação liberada apenas quando `NEXT_PUBLIC_APP_ENV=production`, para não
  indexar copy placeholder). `member-app` bloqueia indexação sempre (app autenticado).

## O que NÃO existe ainda (intencionalmente, fora do escopo desta fundação)

- Copy final da landing page (apenas placeholders `[PLACEHOLDER]`).
- Design final / assets visuais.
- Jornada completa de 21 dias (apenas estrutura com 21 placeholders).
- Checkout real (apenas URL configurável).
- Autenticação real no aplicativo (apenas um `MemberProfile` fixo/placeholder).
- Banco de dados / persistência real.
- Pixels e integrações reais de analytics (Meta Pixel, GA, UTMify).
- Deploy, domínio, publicação.
- Textos legais definitivos (todos marcados `[VALIDAR COM RESPONSAVEL JURIDICO]`).

## Como continuar

1. Leia `AGENTS.md` por completo.
2. Rode `pnpm install && pnpm lint && pnpm typecheck && pnpm test && pnpm build` para confirmar
   que o estado atual está íntegro.
3. Consulte `docs/ROADMAP.md` para a próxima fase priorizada.
4. Ao final de qualquer alteração relevante, atualize a documentação correspondente e registre
   decisões arquiteturais em `docs/DECISIONS.md`.

## Comandos de verificação rápida

```bash
pnpm install
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm test:e2e   # requer navegadores do Playwright instalados
```

## Pontos de atenção conhecidos

- `apps/landing/.env.local` e `apps/member-app/.env.local` existem localmente para permitir
  build/test/dev, mas **não são versionados** (`.gitignore`). Qualquer novo ambiente precisa
  copiar `.env.example` para o `.env.local` de cada app antes de rodar `dev`/`build`.
- `packages/ui` usa Tailwind via classes utilitárias; os apps precisam incluir os pacotes no
  content scan do Tailwind (Tailwind v4 detecta automaticamente via `@import "tailwindcss"` +
  varredura do projeto — confirmar se novos pacotes de UI precisam ser adicionados
  explicitamente caso o Tailwind pare de detectar classes usadas apenas em `packages/ui`).
- Nenhum CI (GitHub Actions etc.) foi configurado nesta fase — apenas execução manual dos
  comandos acima.
