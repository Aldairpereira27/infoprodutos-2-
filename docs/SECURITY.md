# Segurança e Compliance

## Segredos e credenciais

- Nunca commitar segredos, tokens, senhas, chaves de API ou credenciais reais.
- `.env.example` contém apenas nomes e exemplos seguros — nunca valores reais.
- `.env`, `.env.local` e `.env.*.local` estão no `.gitignore` e nunca devem ser versionados.
- Variáveis sensíveis (ex.: `UTMIFY_API_TOKEN`, `AUTH_SECRET`, `DATABASE_URL`) nunca usam o
  prefixo `NEXT_PUBLIC_` — esse prefixo expõe a variável ao navegador.

## Validação de ambiente

Toda variável de ambiente obrigatória é validada na inicialização de cada app
(`packages/validation` + `packages/config`). A ausência ou invalidade de uma variável
obrigatória deve produzir uma mensagem de erro clara e interromper a inicialização — nunca
falhar silenciosamente. Ver `docs/ENVIRONMENT.md`.

## Tracking e privacidade

- Nenhum pixel ou integração real de analytics é ativado sem autorização explícita do
  responsável pelo projeto. Nesta fase, todos os adaptadores (`packages/analytics/src/adapters`)
  são simulados.
- Dados de atribuição (UTMs, click IDs) são armazenados apenas localmente no navegador do
  usuário (`localStorage`) nesta fase — nenhum envio a backend externo existe ainda.
- Quando integrações reais forem ativadas, revisar requisitos de LGPD/GDPR e legislação local
  aplicável antes de coletar dados pessoais.

## Compliance de saúde (conteúdo sobre emagrecimento, alimentação e insulina)

O produto está relacionado a emagrecimento, alimentação e insulina. **Nenhum conteúdo** (copy,
UI, mensagens transacionais) deve afirmar ou implicar:

- Diagnóstico médico.
- Cura de qualquer doença.
- Tratamento de doenças.
- Substituição de medicamentos.
- Substituição de acompanhamento médico ou nutricional.
- Resultados garantidos ou perda de peso garantida.
- Equivalência com medicamentos (incluindo insulina real).
- Promessas clínicas não comprovadas.

Todo conteúdo desta natureza criado nesta fundação é **placeholder** e está marcado com
`[VALIDAR COM RESPONSAVEL JURIDICO]` (ver `packages/content/src/legal.ts`). Nenhum desses
textos deve ser publicado sem revisão jurídica.

### Documentos legais reservados

Estrutura tipada pronta em `packages/content/src/types.ts`
(`LegalDocument`, `LegalDocumentId`) para:

- `terms_of_use` — Termos de Uso.
- `privacy_policy` — Política de Privacidade.
- `refund_policy` — Política de Reembolso.
- `medical_disclaimer` — Aviso educacional e de não substituição de acompanhamento
  profissional.

Todos os quatro exigem `requiresLegalReview: true` e contêm apenas placeholders nesta fase.

## Dependências

- Evite dependências desnecessárias; prefira bibliotecas abertas, populares e bem documentadas
  (ver `AGENTS.md`, seção 4).
- Mantenha versões travadas no lockfile (`pnpm-lock.yaml`).
- Rode `pnpm audit` periodicamente (não configurado como gate automático nesta fundação).

## Reporte de vulnerabilidades

Fora do escopo desta fundação (produto ainda não publicado). Quando o projeto for publicado,
adicionar aqui um processo de reporte responsável.
