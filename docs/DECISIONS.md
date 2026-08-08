# Registro de Decisões Arquiteturais

Formato: data, decisão, contexto/motivo, alternativas consideradas. Novas entradas sempre no
topo. Nunca apague entradas existentes — apenas adicione.

---

## 2026-08-08 — Requisito mínimo elevado para Node.js ≥ 22

**Decisão:** `package.json#engines.node`, `.nvmrc`, `AGENTS.md` e `docs/DEPLOYMENT.md` passam a
exigir Node.js ≥ 22 (antes ≥ 20). O workflow de CI (`.github/workflows/ci.yml`) usa
`node-version: 22` no `actions/setup-node` de ambos os jobs.

**Motivo:** o job `quality` do CI falhava em `pnpm test` (workspace `apps/landing`) rodando em
Node 20, com `TypeError: webidl.util.markAsUncloneable is not a function` ao carregar `jsdom`
(dependência transitiva `undici@8.10.0`, usada pelo ambiente `jsdom` do Vitest). O erro foi
reproduzido localmente comparando Node 20.20.2 (falha) com Node 22.22.2 (passa) — a API interna
que `undici@8.10.0` espera não existe em Node 20. `package.json` já declarava `>=20.0.0`, mas
isso nunca havia sido validado em Node 20 real antes do CI existir; o ambiente de
desenvolvimento de referência sempre foi Node 22.

**Alternativas consideradas:** fixar `jsdom`/`undici` em versões mais antigas compatíveis com
Node 20 (rejeitado — reintroduziria a mesma dívida de "nunca testado na versão mínima
declarada", só que mascarada; subir o mínimo é mais honesto com o que já é validado); manter CI
em Node 20 e marcar o teste como `skip` nessa versão (rejeitado — esconderia uma falha real em
vez de corrigir a causa).

---

## 2026-08-08 — CI no GitHub Actions com dois jobs (`quality` e `e2e`), sem secrets nesta fase

**Decisão:** `.github/workflows/ci.yml` roda em todo push/PR contra `main`, com dois jobs
paralelos: `quality` (lint, typecheck, testes unitários, build) e `e2e` (build de produção da
landing + Playwright, incluindo o teste de acessibilidade). Ambos usam apenas os valores de
exemplo de `.env.example`, passados via `env:` do workflow — nenhum GitHub Actions secret foi
configurado.

**Motivo:** nesta fase nenhuma integração real (checkout, analytics, banco de dados) existe, e
`packages/config` já valida a ausência de variáveis obrigatórias com mensagem clara — não há
segredo real para o CI precisar. Separar `quality` de `e2e` em jobs distintos permite que
falhas de acessibilidade/e2e não fiquem misturadas ao sinal mais rápido de lint/typecheck/build,
e os dois rodam em paralelo (workers separados do GitHub Actions), sem aumentar o tempo total de
CI.

**Alternativas consideradas:** um único job sequencial (rejeitado — falha de e2e, mais lenta,
bloquearia o sinal rápido de lint/typecheck mesmo quando independentes); usar segredos reais
desde já para simular produção (rejeitado — não há integração real para testar, e commitaria a
prática de segredos antes de existir necessidade real).

---

## 2026-08-06 — `offer_view` disparado via `IntersectionObserver` observando por `id` de DOM

**Decisão:** `OfferViewTracker` (`apps/landing/src/components/OfferViewTracker.tsx`) é um
componente client "sentinela" (retorna `null`, mesmo padrão de `PageViewTracker`) que localiza
a seção de oferta via `document.getElementById(targetId)` e observa via `IntersectionObserver`
(`threshold: 0.5`), disparando `offer_view` uma única vez e desconectando o observer em
seguida.

**Motivo:** manter a página (`app/page.tsx`) como Server Component, sem precisar convertê-la
inteira em client component só para usar um hook com `ref`. Observar por `id` em vez de receber
um `ref` via prop evita acoplar a árvore de componentes ao tracker, seguindo o mesmo padrão já
usado por `PageViewTracker`/`CheckoutCta`.

**Alternativas consideradas:** converter `page.tsx` inteiro em client component com um hook de
`ref` (rejeitado — perderia renderização server-side da página sem necessidade); disparar
`offer_view` na montagem sem observar viewport real (rejeitado — não corresponde à semântica do
evento, que deve refletir visibilidade real da seção de oferta).

---

## 2026-08-06 — Indexação da landing (`robots`/`sitemap`) condicionada a `NEXT_PUBLIC_APP_ENV=production`

**Decisão:** tanto a meta tag `robots` (`app/layout.tsx`) quanto `app/robots.ts` só liberam
indexação (`index: true`, `allow: '/'`) quando `NEXT_PUBLIC_APP_ENV === 'production'`; em
qualquer outro valor (`development`, `staging`), a página é servida com `noindex, nofollow` e
`Disallow: /`. `apps/member-app` bloqueia indexação sempre, independente de ambiente.

**Motivo:** a landing ainda contém copy `[PLACEHOLDER]` (Fase 1 do roadmap não concluída) — um
ambiente de staging acessível publicamente antes da revisão final de copy/jurídico não deve ser
indexado por buscadores. `member-app` é um produto autenticado, sem motivo para nunca ser
indexado.

**Alternativas consideradas:** liberar indexação sempre e controlar isso apenas por
configuração de infraestrutura/deploy (rejeitado — o roadmap ainda não definiu domínio/deploy,
então a garantia deve existir no código da aplicação, não depender de configuração externa
futura).

---

## 2026-08-06 — Verificação de acessibilidade automatizada com `@axe-core/playwright` no e2e

**Decisão:** `apps/landing/e2e/accessibility.spec.ts` roda `AxeBuilder` (tags `wcag2a` +
`wcag2aa`) contra a landing page e falha o teste se houver qualquer violação.

**Motivo:** transforma a exigência de "acessibilidade não é extra" (`AGENTS.md`, seção 4) em um
check automatizado e repetível a cada mudança, em vez de depender de revisão manual pontual.
Nesta fundação a checagem já passa sem violações (a estrutura semântica — landmarks,
hierarquia de headings, `aria-labelledby`, foco visível nos botões — já atendia a linha de base
WCAG 2A/2AA antes desta mudança).

**Alternativas consideradas:** revisão manual única documentada em texto (rejeitado — não
protege contra regressões futuras); ferramenta de CI externa (fora de escopo — nenhum CI está
configurado nesta fase, ver `docs/HANDOFF.md`).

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

---

## 2026-08-07 — Copy final da landing autorizada; textos legais continuam sob revisão jurídica

**Decisão:** a copy da landing page e dos 6 bônus deixa de ser placeholder
(`isPlaceholder: false`) e passa a ser a copy real, extraída das páginas de venda do próprio
produto. A seção de garantia e o item de FAQ sobre garantia **continuam** com
`isPlaceholder: true` e com a marca `[VALIDAR COM RESPONSAVEL JURIDICO]`.

**Motivo:** autorização explícita do responsável pelo projeto para escrever a copy final
(Fase 1), mantida a regra de compliance de `AGENTS.md` §6 para textos legais e de garantia,
que ainda não passaram por revisão jurídica.

**Consequência:** `PlaceholderMeta.isPlaceholder` mudou de `true` (literal) para `boolean`,
para permitir distinguir copy final de placeholder no mesmo tipo.

---

## 2026-08-07 — Números da configuração comercial na copy via tokens

**Decisão:** a copy da landing não repete duração do plano, quantidade de bônus nem prazo de
garantia. Ela usa os tokens `{planDurationDays}`, `{bonusCount}` e `{guaranteeDays}`, resolvidos
em tempo de render por `applyOfferTokens` (`packages/content/src/tokens.ts`) a partir de
`@el-secreto/config`.

**Motivo:** `AGENTS.md` §4 proíbe duplicar valores comerciais. Sem os tokens, mudar
`guaranteeDays` na configuração deixaria a copy desatualizada silenciosamente — um erro que
nenhum teste pegaria.

**Alternativa descartada:** transformar o conteúdo em funções que recebem a oferta. Mudaria a
API de todo o pacote `content` para resolver um problema restrito a três números.

**Escopo:** preço, moeda e URL de checkout **não** são tokens — continuam renderizados por
`PriceTag` e `CheckoutCta`, que já leem a configuração diretamente.

---

## 2026-08-08 — Hotmart como plataforma de checkout

**Decisão:** `NEXT_PUBLIC_CHECKOUT_URL` passa a apontar para o checkout real
(`https://pay.hotmart.com/U106895995C`) e a copy do FAQ e da garantia nomeia a Hotmart, em vez
do genérico "la plataforma de pago".

**Motivo:** confirmação explícita do responsável pelo projeto. A URL de checkout é pública (não
é segredo) e continua vindo apenas de variável de ambiente — nenhum componente a repete.

**Consequência:** a Fase 4 deixa de ser "escolher plataforma" e passa a ser apenas a integração
(webhook de confirmação de compra → evento `purchase` → liberação de acesso).

---

## 2026-08-08 — Assets do produto versionados no repositório, com teste de integridade

**Decisão:** os assets reais (logo, símbolo, Dra. Sandra, mockup da oferta e as 5 evoluções
individuais) ficam versionados em `apps/landing/public/`, referenciados por um tipo
`ContentImage` com `width`/`height` reais e renderizados por `next/image`.
`apps/landing/src/lib/assets.test.ts` falha se um arquivo referenciado sumir, se faltar dimensão
ou se uma imagem informativa ficar sem `alt`.

**Motivo:** um caminho de imagem errado não quebra build nem typecheck — vira um 404 silencioso
em produção. O teste transforma isso em erro de CI. As dimensões declaradas evitam layout shift,
que pesa em Core Web Vitals numa landing majoritariamente mobile.

**Compliance:** as imagens de antes/depois nunca são renderizadas sem a legenda de resultado
individual — o par imagem+legenda vive junto em `proofStories`, e um teste verifica que toda
legenda carrega a ressalva.
