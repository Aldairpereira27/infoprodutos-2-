# AGENTS.md — Fonte Canônica de Instruções

Este arquivo é a **fonte única de verdade** para qualquer agente de IA (Claude Code, OpenAI
Codex, Cursor, GitHub Copilot, etc.) ou desenvolvedor humano que for continuar, revisar ou
modificar este repositório. Em caso de conflito entre este arquivo e qualquer outro (incluindo
`CLAUDE.md`, `CODEX.md`, memória de conversa ou instruções fora do repositório), **este arquivo
prevalece**.

Se você é um agente de IA, leia este arquivo inteiro antes de fazer qualquer alteração.

## 1. Contexto resumido do projeto

**Projeto:** El Secreto de la Insulina (nome provisório).

**Dois produtos digitais integrados:**

1. **Landing page** de Direct Response — fluxo: Anúncio → Landing page → Checkout → Liberação
   de acesso.
2. **Aplicativo de acompanhamento de 21 dias** — produto central entregue após a compra.

**Público:** mulheres acima de 40 anos, na América Latina, buscando emagrecer e enfrentando
dificuldades com fome, desejos alimentares, constância e organização das refeições.

**Idiomas:**

- Interface pública (landing + app): espanhol neutro da América Latina (`es-419`).
- Documentação técnica e código (comentários, commits): português brasileiro.

**Preço inicial:** US$ 5,90 — configurável, nunca duplicado manualmente. Ver
`packages/config/src/offer.ts`.

**Prioridade de experiência:** mobile-first. A maior parte do tráfego é mobile.

Detalhes completos em [`docs/PROJECT_CONTEXT.md`](docs/PROJECT_CONTEXT.md).

## 2. Regra principal: portabilidade entre ferramentas de IA

O código e o repositório são **agnósticos à ferramenta de IA**. É proibido depender de:
memória de conversa, instruções exclusivas de uma IA específica, recursos proprietários,
arquivos que só uma ferramenta interpreta, estados ocultos de agentes, ambientes de
desenvolvimento proprietários, ou variáveis armazenadas apenas dentro de uma plataforma de IA.

Toda informação necessária para continuar o projeto **deve estar registrada no repositório**.
Uma pessoa deve conseguir clonar o repositório, ler a documentação, instalar as dependências e
executar o projeto sem acessar nenhuma conversa anterior com uma IA.

Arquivos específicos de ferramenta (`CLAUDE.md`, `CODEX.md`) apenas apontam para este arquivo —
eles nunca duplicam ou divergem das regras aqui descritas.

## 3. Arquitetura (resumo)

Monorepo TypeScript com pnpm workspaces:

```
apps/
  landing/        Next.js — landing page (aquisição, oferta, checkout, tracking)
  member-app/     Next.js — aplicativo de acompanhamento de 21 dias
packages/
  analytics/      Contratos de eventos + adaptadores de tracking (simulados nesta fase)
  attribution/    Captura, persistência e propagação de UTMs
  config/         Configuração comercial centralizada (preço, checkout, etc.)
  content/        Camada de conteúdo tipado (copy, FAQ, bônus, jornada, legal)
  types/          Tipos de domínio compartilhados
  ui/             Componentes de UI básicos compartilhados
  validation/     Esquemas Zod (ambiente, UTM, oferta)
docs/             Documentação completa do projeto
tests/            Reservado para testes que cruzam múltiplos pacotes/apps
```

Detalhes e decisões de separação em [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

**Regra de dependência:** `apps/*` consomem `packages/*`; pacotes nunca importam de `apps/*`.
Dentro de `packages/*`, evite dependências circulares — `types` não depende de nada do
monorepo; os demais pacotes dependem de `types` e, quando necessário, de `validation`.

## 4. Convenções de código

- TypeScript em modo estrito (`tsconfig.base.json`). Não use `any` sem justificativa comentada.
- Componentes pequenos, funções puras quando possível, nomes claros em inglês no código;
  comentários e commits em português.
- Comentários apenas quando o "porquê" não é óbvio. Não descreva o que o código já diz.
- Sem segredos hardcoded, sem URLs de produção espalhadas, sem valores comerciais duplicados
  (preço, moeda, checkout sempre vêm de `packages/config`).
- Lógica de tracking nunca dentro de componentes visuais — sempre via `@el-secreto/analytics`.
- Acessibilidade, responsividade (mobile-first) e SEO técnico são requisitos, não extras.
- Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`).
- Imports relativos entre arquivos `.ts`/`.tsx` **sem extensão** (ex.: `from './offer'`, não
  `from './offer.js'`). O Turbopack (bundler padrão do Next.js) não resolve o mapeamento
  `.js` → `.ts` que o `tsc` aceita sob `moduleResolution: "bundler"` — ver
  `docs/DECISIONS.md`.
- Qualquer módulo importado por um componente `'use client'` (direta ou transitivamente) deve
  ler variáveis de ambiente com acesso estático literal (`process.env.NEXT_PUBLIC_X`) — nunca
  via `loadEnv()`. Esse detalhe não aparece em `typecheck`/testes unitários, só falha em
  runtime no navegador — ver `docs/DECISIONS.md`.

## 5. Comandos disponíveis

Execute a partir da raiz do repositório (requer Node ≥ 22 e pnpm ≥ 9):

```bash
pnpm install          # instala todas as dependências do monorepo
pnpm dev:landing      # inicia a landing page em modo dev (porta 3000)
pnpm dev:app          # inicia o member-app em modo dev (porta 3001)
pnpm lint             # ESLint em todos os workspaces
pnpm typecheck        # tsc --noEmit em todos os workspaces
pnpm test             # testes unitários (Vitest) em todos os workspaces
pnpm test:e2e         # testes end-to-end (Playwright) da landing page
pnpm build            # build de produção de todos os workspaces
pnpm format           # Prettier --write em todo o repositório
```

## 6. Regras de segurança

Ver [`docs/SECURITY.md`](docs/SECURITY.md) para a lista completa. Resumo:

- Nunca commitar segredos, tokens, senhas ou credenciais reais. `.env.example` só contém
  nomes e exemplos seguros.
- Variáveis de ambiente obrigatórias são validadas na inicialização de cada app
  (`packages/validation` + `packages/config`); a ausência de uma variável obrigatória deve
  falhar com mensagem clara, nunca silenciosamente.
- Nenhuma integração real de analytics/pixel deve ser ativada sem autorização explícita do
  responsável pelo projeto (ver seção 8 abaixo e `docs/TRACKING_SPEC.md`).
- Conteúdo relacionado a saúde/emagrecimento nunca deve afirmar diagnóstico, cura, tratamento,
  substituição de acompanhamento médico/nutricional ou resultados garantidos. Todo texto legal
  ainda não revisado deve conter a marca `[VALIDAR COM RESPONSAVEL JURIDICO]`.

## 7. Regras de tracking

Todo evento de analytics deve seguir o contrato canônico definido em
[`docs/TRACKING_SPEC.md`](docs/TRACKING_SPEC.md) e implementado em `packages/analytics`. Não
crie eventos ad-hoc fora dessa especificação. Não ative pixels reais (Meta Pixel, GA, UTMify)
sem autorização explícita — nesta fase, apenas adaptadores simulados existem.

## 8. Regras para alterações

- Antes de alterar uma decisão arquitetural relevante, registre o motivo em
  [`docs/DECISIONS.md`](docs/DECISIONS.md).
- Não conecte o repositório a serviços externos (GitHub remoto, checkout real, pixels reais,
  domínio, deploy) sem autorização explícita do responsável pelo projeto.
- Não faça deploy nem publique o projeto sem autorização explícita.
- Não escreva copy final da landing page nem textos legais definitivos sem autorização — use
  sempre placeholders claramente identificados (`[PLACEHOLDER]`, `[VALIDAR COM RESPONSAVEL
JURIDICO]`).
- Mudanças que afetem a configuração comercial (preço, moeda, checkout) devem passar por
  `packages/config`, nunca por edição direta em componentes.

## 9. Arquivos que não devem ser modificados sem autorização

- `.env` e qualquer `.env.*.local` (não devem nem existir versionados).
- Qualquer arquivo de credenciais, chaves ou tokens reais.
- `docs/DECISIONS.md` — apenas para adicionar novas entradas, nunca para apagar histórico.
- Textos legais finais uma vez aprovados pelo responsável jurídico (fora do escopo desta
  fundação).

## 10. Definição de pronto (Definition of Done)

Uma alteração está pronta quando:

1. `pnpm lint`, `pnpm typecheck` e `pnpm test` passam sem erros.
2. Novo código relevante possui teste automatizado correspondente.
3. Nenhum segredo, URL de produção ou valor comercial foi hardcoded.
4. A documentação relevante (`docs/*`, este arquivo) foi atualizada se o comportamento ou a
   arquitetura mudou.
5. Decisões arquiteturais relevantes foram registradas em `docs/DECISIONS.md`.
6. O commit segue Conventional Commits e descreve o "porquê" da mudança.

## 11. Processo para validar mudanças

```bash
pnpm install
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Para mudanças na landing page, rode também `pnpm test:e2e` e valide manualmente em viewport
mobile (largura ≤ 400px) antes de considerar a tarefa concluída.

Esses mesmos comandos rodam automaticamente no CI (`.github/workflows/ci.yml`) em todo push
para `main` e em todo Pull Request contra `main` — mas isso não substitui rodá-los localmente
antes de abrir o PR.

## 12. Manter a documentação atualizada

Sempre que uma alteração mudar a arquitetura, os comandos disponíveis, a configuração
comercial, o contrato de tracking ou o processo de atribuição, atualize o(s) documento(s)
correspondente(s) em `docs/` **na mesma alteração** — não deixe para depois. Consulte
[`docs/HANDOFF.md`](docs/HANDOFF.md) para o estado atual do projeto e o que falta fazer, e
[`docs/ROADMAP.md`](docs/ROADMAP.md) para a sequência de fases planejadas.
