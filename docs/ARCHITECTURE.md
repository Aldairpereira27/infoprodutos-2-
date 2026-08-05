# Arquitetura

## Visão geral

Monorepo TypeScript gerenciado com **pnpm workspaces** (sem Turborepo ou outro orquestrador de
build, para manter a fundação simples e portável). Dois aplicativos Next.js consomem pacotes
internos compartilhados, consumidos diretamente como fonte TypeScript (sem build/publish
intermediário).

```mermaid
flowchart TB
    subgraph apps["apps/"]
        landing["landing (Next.js)"]
        memberapp["member-app (Next.js)"]
    end

    subgraph packages["packages/"]
        types["types"]
        validation["validation"]
        config["config"]
        content["content"]
        analytics["analytics"]
        attribution["attribution"]
        ui["ui"]
    end

    landing --> config
    landing --> content
    landing --> analytics
    landing --> attribution
    landing --> ui
    landing --> validation
    landing --> types

    memberapp --> config
    memberapp --> content
    memberapp --> ui
    memberapp --> validation
    memberapp --> types

    validation --> types
    config --> types
    config --> validation
    content --> types
    analytics --> types
    attribution --> types
    attribution --> validation
```

## Aplicações (`apps/`)

### `apps/landing`

Responsável pela aquisição: apresentação da promessa, prova, oferta, preço, CTA, encaminhamento
ao checkout, tracking e preservação de UTMs. Ver `docs/PRODUCT_REQUIREMENTS.md`.

### `apps/member-app`

Responsável pela experiência pós-compra: autenticação (ainda não implementada), acesso ao
conteúdo, jornada de 21 dias, acompanhamento de progresso. Nunca importa componentes comerciais
da landing page.

**Por que dois apps separados em vez de um único Next.js com rotas?** Landing page e aplicativo
têm ciclos de vida, times e requisitos de SEO/performance diferentes (a landing precisa de SEO
técnico agressivo e carregamento mínimo; o app é uma experiência autenticada). Separar os apps
evita que preocupações comerciais (tracking, oferta) vazem para dentro da experiência do
produto, e vice-versa. Ver `docs/DECISIONS.md`.

## Pacotes (`packages/`)

| Pacote        | Responsabilidade                                                                           | Depende de            |
| ------------- | ------------------------------------------------------------------------------------------ | --------------------- |
| `types`       | Tipos de domínio compartilhados (oferta, atribuição, jornada, membro)                      | —                     |
| `validation`  | Esquemas Zod (ambiente, UTM, oferta)                                                       | `types`               |
| `config`      | Configuração comercial centralizada + leitura validada de env                              | `types`, `validation` |
| `content`     | Conteúdo estruturado e tipado (copy, FAQ, bônus, jornada, legal) — placeholders nesta fase | `types`               |
| `analytics`   | Contrato canônico de eventos + adaptadores (simulados)                                     | `types`               |
| `attribution` | Captura, persistência e propagação de UTMs                                                 | `types`, `validation` |
| `ui`          | Componentes de UI básicos compartilhados (Button, Container, PriceTag)                     | `react`               |

**Regra de dependência:** pacotes nunca importam de `apps/*`. `types` não depende de nenhum
outro pacote do monorepo. Isso evita ciclos e mantém cada pacote testável isoladamente.

## Fluxo de dados

1. Um app lê variáveis de ambiente via `@el-secreto/config` (`loadEnv`), validadas por
   `@el-secreto/validation` no momento da inicialização (import de `src/lib/env.ts` no
   layout raiz).
2. `@el-secreto/config` monta a `OfferConfig` (preço, checkout, etc.) a partir do ambiente
   validado — nunca hardcoded em componentes.
3. `@el-secreto/content` fornece o conteúdo estruturado (placeholder nesta fase) consumido
   pelas páginas.
4. No cliente, `@el-secreto/attribution` captura os parâmetros de UTM da URL na primeira visita
   e os persiste (first-touch); `@el-secreto/analytics` dispara os eventos canônicos,
   anexando o snapshot de atribuição a cada evento.
5. Ao clicar no CTA de checkout, a URL de checkout (vinda de `OfferConfig.checkoutUrl`) recebe
   os parâmetros de atribuição anexados antes do redirecionamento.

## Por que sem build step nos pacotes internos?

Os pacotes em `packages/*` exportam diretamente seus arquivos `.ts`/`.tsx` (`main`/`types`
apontam para `src/index.ts`). Os apps Next.js usam `transpilePackages` para compilar esse
código-fonte como parte do próprio build. Isso elimina a necessidade de um passo de build
intermediário (e sua sincronização) nesta fase inicial, mantendo o setup simples. Se o
monorepo crescer a ponto de precisar publicar pacotes separadamente (ex.: um pacote de design
system consumido por outro repositório), reavalie essa decisão e registre em
`docs/DECISIONS.md`.

## Hospedagem

O código não depende de recursos exclusivos de nenhuma hospedagem. `next.config.ts` usa apenas
`transpilePackages`, uma opção padrão do Next.js, não específica da Vercel. Ver
`docs/DEPLOYMENT.md`.
