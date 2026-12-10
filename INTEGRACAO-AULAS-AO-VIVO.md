# Integração — Aulas ao Vivo

## Escopo

- Endereço canônico: https://www.woatalk.com.br/aulasaovivo. A página inicial também apresenta Aulas ao Vivo.
- A rota fica em `app/aulasaovivo/`, a árvore `app/` ativa neste repositório. Esta entrega não move nem remove a árvore preexistente `src/app/`.
- O CSS usa exclusivamente o namespace `.aulas-ao-vivo-page`.
- Imagens próprias são servidas por `public/aulas-ao-vivo/images/`.
- As quatro imagens temáticas e os quatro PDFs das aulas especiais reutilizam arquivos que já estão versionados no projeto em `public/blacknovember/superaulas/`; o código não depende mais de URLs raw de repositórios pessoais.
- A página é um Server Component, define canonical e substitui o `noindex` herdado do layout geral.
- O banner e o Pixel de consentimento das Superaulas não são renderizados na nova rota. Nas demais rotas, o comportamento fica preservado.

## Isolamento

Não foram modificadas páginas, componentes, APIs ou variáveis do Supabase da Black November e das Superaulas. A API `/api/leads` também não é alterada.

## Validação

O workflow existente executa `npm ci`, `npm test` e `npm run build`. O teste `tests/aulas-ao-vivo.integration.test.mjs` confere os metadados, os caminhos dos assets, o isolamento do CSS, a separação do consentimento e a validade do `tsconfig.json`.

## Fora do escopo

- Merge em `main`.
- Alteração de DNS, domínio, projeto Vercel, variáveis de ambiente ou publicação em produção.
- Consolidação geral da duplicidade preexistente entre `app/` e `src/app/`.
