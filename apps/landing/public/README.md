# Assets da landing page

Todos os arquivos deste diretório vieram das páginas de venda do próprio produto
(`quiz-secreto-insulina.aldairpf27.chatgpt.site`, rota `/lp-direct-v1`), baixados em
2026-08-08 com autorização do responsável pelo projeto. Nenhum asset foi gerado por IA nem
obtido de banco de imagens.

## Marca — `brand/`

| Arquivo                | Dimensões | Uso                                              |
| ---------------------- | --------- | ------------------------------------------------ |
| `logo-principal.webp`  | 1541×580  | Logo horizontal, cabeçalho da landing            |
| `simbolo.webp`         | 436×540   | Símbolo isolado (uso decorativo, `alt` vazio)    |
| `simbolo.png`          | 436×540   | Origem dos ícones gerados em `src/app/`          |
| `dra-sandra.webp`      | 1000×1250 | Imagem do hero — assinatura editorial do produto |
| `oferta-completa.webp` | 600×600   | Mockup do Programa Completo, seção de oferta     |

## Evoluções individuais — `cases/`

Imagens de antes/depois compartilhadas por participantes. **Sempre** exibidas com a legenda de
resultado individual definida em `packages/content/src/landing.ts` (`proofStories`) — nunca
isoladas da ressalva.

| Arquivo                 | Dimensões | Participante                     |
| ----------------------- | --------- | -------------------------------- |
| `maria-medellin.webp`   | 900×900   | Maria, 40 — Medellín, Colombia   |
| `christine-utah.webp`   | 900×872   | Christine, 45 — Utah, EUA        |
| `rosana-rio.webp`       | 900×900   | Rosana, 52 — Rio de Janeiro      |
| `joana-rosario.webp`    | 960×1200  | Joana, 51 — Rosario, Argentina   |
| `camila-cartagena.webp` | 900×900   | Camila, 54 — Cartagena, Colombia |

## Arquivos gerados (`src/app/`, convenção de metadata do Next.js)

- `opengraph-image.jpg` (1200×630) — composto a partir de `brand/oferta-completa.webp` sobre a
  paleta da marca, com o título e a ressalva de conteúdo educativo. Para regerar, mantenha as
  mesmas dimensões e a linha "Contenido educativo · No sustituye atención médica ni nutricional".
- `icon.png` (96×96) e `apple-icon.png` (180×180) — derivados de `brand/simbolo.png`.

## Paleta da marca

Extraída do CSS das páginas de origem, para a etapa de design:

| Token        | Hex       |
| ------------ | --------- |
| `plum-dark`  | `#390d32` |
| `plum`       | `#69114d` |
| `pink`       | `#d93d8c` |
| `coral`      | `#f06d65` |
| `orange`     | `#ff8a46` |
| `green`      | `#28af60` |
| `green-dark` | `#168547` |
| `cream`      | `#fcf7f3` |
| `ink`        | `#402b1c` |
| `muted`      | `#806c5f` |
| `line`       | `#ede0d4` |
