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
- Camada de conteúdo tipada. A **copy final da landing page e dos 6 bônus** já está escrita
  (`packages/content/src/landing.ts` e `bonuses.ts`, `isPlaceholder: false`). Jornada de 21 dias,
  mensagens transacionais e documentos legais continuam como placeholders.
- Tokens de oferta na copy (`packages/content/src/tokens.ts`): a copy cita `{planDurationDays}`,
  `{bonusCount}` e `{guaranteeDays}` em vez de repetir os números, e `applyOfferTokens` resolve
  os valores em tempo de render a partir de `@el-secreto/config`. Preço, moeda e URL de checkout
  nunca aparecem no texto — continuam vindo de `PriceTag`/`CheckoutCta`.
- Documentação completa em `docs/` (este arquivo, arquitetura, requisitos, tracking, ambiente,
  deployment, segurança, decisões, roadmap).
- Testes: unitários (Vitest) em todos os pacotes/apps relevantes + testes e2e (Playwright) de
  carregamento da landing page e de acessibilidade (`@axe-core/playwright`, tags `wcag2a` +
  `wcag2aa`, sem violações na estrutura atual).
- SEO técnico da landing: `metadataBase`, Open Graph, Twitter Card, canonical, `sitemap.xml` e
  `robots.ts` (indexação liberada apenas quando `NEXT_PUBLIC_APP_ENV=production`).
  `title`/`description`/Open Graph já usam a copy real. `member-app` bloqueia indexação sempre.

## Origem da copy da landing

A copy foi extraída das páginas reais do produto, não redigida do zero:

- Quiz de 7 perguntas: <https://mujervitalhoy.com/> (rota `/quiz-short-q7`).
- Landing page de venda: <https://quiz-secreto-insulina.aldairpf27.chatgpt.site/> (rota
  `/lp-direct-v1`).

Elementos extraídos: mecanismo "ciclo de Pico y Rebote"; método (3 rituais caseiros de ~2
minutos, sequência de alimentos, rotina guiada de 21 dias); fluxo "Empieza · Aplica · Repite";
4 materiais principais (plano de 21 dias, Guía Empieza Aquí, guia principal, 10 recetas
secretas); os 6 bônus; garantia; FAQ (9 perguntas); assinatura do produto (**Dra. Sandra**,
"orientación educativa"); prova social.

Compliance aplicado à copy (`AGENTS.md` §6):

- Nenhuma menção a cura, diagnóstico, tratamento ou resultado garantido; testes automatizados em
  `packages/content/src/content.test.ts` verificam isso.
- Disclaimers preservados da página original: não é medicamento, não contém GLP-1, não imita
  Ozempic, não substitui médico/nutricionista, resultados variam.
- Prova social usa **apenas** o que existe nas páginas de origem: as evoluções individuais
  compartilhadas (Maria/40/Medellín, Christine/45/Utah, Rosana/52/Rio, Joana/51/Rosario,
  Camila/54/Cartagena) e o índice de 87,4% de identificação com as señales, sempre com a
  ressalva de que é identificação e não taxa de eficácia. **Nenhum depoimento foi inventado** —
  as páginas de origem não trazem citações textuais, apenas imagens de antes/depois.
- Garantia e o item de FAQ correspondente seguem marcados `[VALIDAR COM RESPONSAVEL JURIDICO]` e
  com `isPlaceholder: true` até a revisão jurídica.

## Assets visuais

Os assets reais do produto estão em `apps/landing/public/` — origem, dimensões e paleta da marca
documentadas em `apps/landing/public/README.md`. Foram baixados das páginas de venda do próprio
produto com autorização do responsável; nenhum é gerado por IA ou de banco de imagens.

- `brand/` — logo, símbolo, imagem da Dra. Sandra (hero) e mockup do Programa Completo (oferta).
- `cases/` — as 5 evoluções individuais, sempre renderizadas junto da legenda de resultado
  individual definida em `proofStories` (`packages/content/src/landing.ts`).
- `apps/landing/src/app/opengraph-image.jpg` (1200×630), `icon.png` e `apple-icon.png` — arquivos
  gerados, servidos pela convenção de metadata do Next.js.

As imagens são referenciadas por `ContentImage` tipado (com `width`/`height` reais, para evitar
layout shift) e renderizadas com `next/image`. `apps/landing/src/lib/assets.test.ts` falha se um
arquivo referenciado sumir do disco, se faltar dimensão ou se uma imagem informativa ficar sem
`alt`.

## O que NÃO existe ainda (intencionalmente, fora do escopo desta fundação)

- **Design final** — a landing usa os assets reais, mas o layout ainda é o estrutural da
  fundação (tipografia, paleta e composição da Fase 1 de design continuam pendentes; a paleta da
  marca já está documentada em `apps/landing/public/README.md`).
- Jornada completa de 21 dias (apenas estrutura com 21 placeholders).
- Integração real de checkout — a URL da Hotmart já está configurada
  (`NEXT_PUBLIC_CHECKOUT_URL`), mas não há webhook de confirmação de compra nem liberação
  automática de acesso (Fase 4).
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
- CI configurado em `.github/workflows/ci.yml` (GitHub Actions): roda `lint`, `typecheck`,
  `test` e `build` (job `quality`) e os testes e2e da landing, incluindo acessibilidade (job
  `e2e`), em todo push para `main` e em todo PR contra `main`. Usa valores de exemplo de
  `.env.example` via `env:` do workflow — nenhum segredo real é necessário nesta fase.
- **Preço vigente: US$ 5,90**, confirmado pelo responsável pelo projeto em 2026-08-07. É o valor
  que `.env.example` já traz (`NEXT_PUBLIC_OFFER_PRICE_AMOUNT=590`), então nenhum ambiente
  precisa de ajuste. A landing page externa do produto
  (`quiz-secreto-insulina.aldairpf27.chatgpt.site`) ainda anuncia US$ 9,90 — divergência a
  corrigir naquela página, não aqui. A copy deste repositório **não** repete o preço: ele vem
  sempre de `@el-secreto/config` via `PriceTag`/`CheckoutCta`.
- **Plataforma de checkout: Hotmart**, confirmada pelo responsável pelo projeto em 2026-08-08.
  `NEXT_PUBLIC_CHECKOUT_URL` aponta para `https://pay.hotmart.com/U106895995C` e a copy do FAQ e
  da garantia nomeia a Hotmart, como nas páginas de origem.
