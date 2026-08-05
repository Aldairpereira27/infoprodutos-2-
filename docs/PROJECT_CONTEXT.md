# Contexto do Projeto

## Produto

**El Secreto de la Insulina** (nome provisório) é composto por dois produtos digitais
integrados:

1. **Landing page de Direct Response**, com o fluxo: Anúncio → Landing page → Checkout →
   Liberação de acesso.
2. **Aplicativo de acompanhamento de 21 dias**, entregue como produto central após a compra.

A landing page não vende apenas PDFs, receitas ou bônus avulsos. Ela posiciona o produto como
um **sistema guiado de 21 dias**, reunindo: plano organizado, orientações, receitas,
ferramentas práticas, acompanhamento de progresso, protocolos SOS, materiais complementares e
seis bônus.

## Público

Mulheres acima de 40 anos, residentes em países da América Latina, que desejam emagrecer e
enfrentam dificuldades relacionadas a fome, desejos alimentares, constância e organização das
refeições.

## Objetivo desta fase

Construir a **fundação técnica** do projeto: arquitetura, estrutura de monorepo, configuração
comercial centralizada, contratos de tracking e atribuição, camada de conteúdo tipada,
documentação e testes básicos — sem escrever a copy final, sem design final, sem checkout real,
sem autenticação real e sem publicar/fazer deploy.

## Proposta de valor (resumo, sujeito a validação de copywriting)

Um sistema guiado passo a passo de 21 dias que organiza a alimentação, reduz a fome e os
desejos alimentares e ajuda a manter a constância — sem prometer cura, diagnóstico ou
resultados garantidos (ver `docs/SECURITY.md`, seção de compliance de saúde).

## Fluxo principal

```
Anúncio (Meta/outros) → Landing page → Checkout → Liberação de acesso ao app de 21 dias
```

## Idiomas

- **Interface pública** (landing + app): espanhol neutro da América Latina (`es-419`).
- **Documentação técnica e comentários de código**: português brasileiro.

## Preço inicial

US$ 5,90, configurável via variável de ambiente e centralizado em
`packages/config/src/offer.ts` — nunca duplicado manualmente em componentes.

## Restrições desta fase

- Sem copy final da landing page.
- Sem design final (apenas placeholders funcionais, mobile-first).
- Sem jornada completa de 21 dias (apenas estrutura e placeholders).
- Sem checkout real, sem autenticação real, sem banco de dados.
- Sem pixels reais (Meta Pixel, GA, UTMify) — apenas contratos e adaptadores simulados.
- Sem publicação, sem deploy, sem domínio, sem conexão com GitHub remoto além do que já existir.

## Premissas

- A maior parte do tráfego é mobile → toda a experiência é mobile-first.
- O projeto deve ser continuável por qualquer ferramenta de IA ou desenvolvedor humano, sem
  depender de contexto de conversa (ver `AGENTS.md`).
- O preço e demais dados comerciais podem mudar — a arquitetura deve suportar isso sem
  refatoração ampla.
