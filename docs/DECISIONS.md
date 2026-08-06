# Registro de Decisões Arquiteturais

Formato: data, decisão, contexto/motivo, alternativas consideradas. Novas entradas sempre no
topo. Nunca apague entradas existentes — apenas adicione.

---

## 2026-08-05 — Módulos importados por componentes client leem `process.env.NEXT_PUBLIC_*` diretamente

**Decisão:** qualquer módulo importado (direta ou transitivamente) por um componente
`'use client'` deve ler variáveis de ambiente via acesso estático literal
(`process.env.NEXT_PUBLIC_X`), nunca através de `loadEnv()`/`sharedEnvSchema` (que valida o
objeto `process.env` inteiro). Ver `apps/landing/src/lib/analytics.ts`.

**Motivo:** o Next.js só substitui (inline) acessos **estáticos e literais** a
`process.env.NEXT_PUBLIC_*` no bundle do navegador. Qualquer leitura indireta do objeto
`process.env` inteiro (como `sharedEnvSchema.safeParse(process.env)`) não é reconhecida pela
análise estática do bundler, e no cliente `process.env` chega vazio — fazendo a validação
falhar com "variável ausente" mesmo com o `.env.local` configurado corretamente. Isso só se
manifesta em runtime no navegador (não aparece em `typecheck`/`build`/testes unitários com
jsdom, que simulam `process.env` completo) — foi descoberto ao rodar o teste e2e real com
Playwright. `loadEnv()` continua sendo o padrão correto para módulos exclusivamente
server-side (ex.: `app/layout.tsx`, `lib/offer.ts`, consumidos apenas por Server Components).

---

## 2026-08-05 — Imports relativos sem extensão `.js`

**Decisão:** todo import relativo entre arquivos `.ts`/`.tsx` do monorepo usa o caminho sem
extensão (ex.: `from './offer'`), não `from './offer.js'`.

**Motivo:** o `tsc` sob `moduleResolution: "bundler"` aceita e até sugere `.js` apontando para
um arquivo `.ts`/`.tsx` correspondente, mas o Turbopack (bundler padrão do `next build` a
partir do Next.js 16) não resolve esse mapeamento e falha com "Module not found". Imports sem
extensão funcionam tanto no `tsc` quanto no Turbopack/webpack, então essa é a convenção única
do projeto.

**Alternativas consideradas:** manter `.js` e configurar aliases de resolução no bundler
(rejeitado — adiciona configuração extra sem necessidade, já que omitir a extensão funciona
nativamente em ambas as ferramentas).

---

## 2026-08-05 — pnpm travado em `10.33.0` (não `10.9.7`)

**Decisão:** `package.json#packageManager` aponta para `pnpm@10.33.0`.

**Motivo:** o binário pnpm deste ambiente gerencia sua própria versão a partir do campo
`packageManager` e falha se a versão declarada não existir no registro do npm. `10.33.0` é a
versão real instalada no ambiente de referência usado para validar esta fundação.

---

## 2026-08-05 — Pacotes internos sem `composite`/`references` no TypeScript

**Decisão:** nenhum `tsconfig.json` de `packages/*` ou `apps/*` usa `"composite": true` nem
`"references"`. Cada workspace roda `tsc --noEmit` de forma independente.

**Motivo:** com `"composite": true` e `references`, o `tsc --noEmit` exige que os projetos
referenciados já tenham sido _buildados_ (`tsc --build`) antes, produzindo erros
`TS6305 (Output file has not been built)` em um fluxo de `typecheck` simples. Como os pacotes
já são consumidos como fonte TypeScript direta (ver decisão sobre ausência de build step),
`references`/`composite` não trazem benefício nesta fase e foram removidos para manter
`pnpm typecheck` simples e sem pré-requisitos de ordenação.

---

## 2026-08-05 — Monorepo com pnpm workspaces, sem Turborepo

**Decisão:** usar apenas pnpm workspaces (`pnpm-workspace.yaml`), sem Turborepo, Nx ou outro
orquestrador de build.

**Motivo:** nesta fase o monorepo é pequeno (2 apps + 7 pacotes) e os scripts `pnpm -r run
<script>` são suficientes. Um orquestrador adicional aumentaria a superfície de configuração
sem benefício claro nesta fase.

**Alternativas consideradas:** Turborepo (rejeitado por complexidade adicional desnecessária
nesta fase — pode ser reavaliado se o build ficar lento).

---

## 2026-08-05 — Pacotes internos sem build step, consumidos como fonte TS

**Decisão:** `packages/*` exportam `src/index.ts` diretamente (sem `tsc` build/`dist`
publicado); os apps Next.js usam `transpilePackages` para compilar esse código como parte do
próprio build.

**Motivo:** elimina a necessidade de rodar build de pacotes antes de rodar os apps, reduzindo
fricção de desenvolvimento nesta fase inicial.

**Alternativas consideradas:** build individual de cada pacote com `tsc` gerando `dist/`
(rejeitado por adicionar um passo de sincronização sem necessidade real ainda, já que nenhum
pacote é consumido fora deste monorepo).

---

## 2026-08-05 — TypeScript fixado em 5.9.3 (não 7.x)

**Decisão:** fixar `typescript` em `5.9.3` no lugar da major mais recente disponível (7.x).

**Motivo:** `typescript-eslint` (usado no ESLint flat config) declara suporte a
`typescript: '>=4.8.4 <6.1.0'` — a versão 7.x (reescrita do compilador) ainda não é suportada
pelo ecossistema de lint no momento desta fundação. Reavaliar quando o ecossistema atualizar o
suporte.

---

## 2026-08-05 — Dois apps Next.js separados (landing e member-app) em vez de um único app

**Decisão:** `apps/landing` e `apps/member-app` são dois projetos Next.js independentes,
compartilhando pacotes via `packages/*`, mas sem compartilhar rotas.

**Motivo:** landing page (aquisição, comercial, tracking agressivo) e aplicativo (produto,
autenticado, experiência pós-compra) têm requisitos e ciclos de vida diferentes. Separar evita
que lógica comercial vaze para dentro do produto e vice-versa (ver `AGENTS.md`, seção 6).

**Alternativas consideradas:** um único Next.js app com rotas `/` (landing) e `/app/*`
(aplicativo) (rejeitado — dificultaria a separação de responsabilidades exigida e acopla o
deploy dos dois produtos).

---

## 2026-08-05 — Tailwind CSS v4 com `@tailwindcss/postcss`

**Decisão:** usar Tailwind CSS v4, configurado via PostCSS (`@tailwindcss/postcss`), sem
arquivo `tailwind.config.js` separado (Tailwind v4 usa configuração via CSS com `@import
"tailwindcss"`).

**Motivo:** Tailwind v4 é a versão estável atual, com melhor performance e menos configuração
boilerplate.

---

## 2026-08-05 — Atribuição first-touch por padrão, com ponto de extensão para last-touch

**Decisão:** `captureAttribution` preserva o primeiro snapshot de atribuição da sessão por
padrão (`overrideExisting: false`); a opção `overrideExisting: true` permite um modelo
last-touch quando necessário.

**Motivo:** first-touch é o modelo mais simples e mais alinhado a Direct Response de tráfego
pago, onde a campanha que trouxe o usuário pela primeira vez é a mais relevante para
atribuição de conversão. Não é uma decisão definitiva de negócio — documentada aqui para
poder ser revisada.

---

## 2026-08-05 — Nenhuma integração real de analytics/tracking nesta fase

**Decisão:** `packages/analytics` contém apenas contratos e adaptadores simulados (log via
`console.warn`, sem requisições de rede reais).

**Motivo:** instrução explícita do responsável pelo projeto — nenhum pixel real deve ser
ativado sem autorização.

---

## 2026-08-05 — Conteúdo de saúde/emagrecimento apenas como placeholder com marca de revisão jurídica

**Decisão:** todo texto relacionado a saúde, resultados ou aspectos legais é um placeholder
marcado com `[VALIDAR COM RESPONSAVEL JURIDICO]`, nunca copy final.

**Motivo:** requisito explícito de compliance — produto relacionado a emagrecimento e insulina
não pode conter afirmações médicas não validadas juridicamente.
