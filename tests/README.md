# tests/

Testes unitários vivem junto do código-fonte que testam (`*.test.ts` ao lado do arquivo em
`packages/*/src` e `apps/*/src`), e o teste end-to-end da landing page vive em
`apps/landing/e2e/`. Essa convenção mantém o teste próximo do contrato que ele valida.

Este diretório é reservado para **testes de integração que cruzam múltiplos pacotes ou apps**
(ex.: um teste que valide que o app de membros e a landing page concordam sobre o mesmo
`OfferConfig`), que não pertencem naturalmente a um único workspace. Nenhum teste desse tipo
existe ainda nesta fase — adicione aqui quando surgir a necessidade, documentando o propósito
em um comentário no topo do arquivo.
