# Rotas e aulas — WTALK-1

Base: main 69e33d9d62887495b883e004d870936665044f63.

- Redirecionamentos permanentes exatos: `/` → `/aulasaovivo` e `/blacknovember/superaulas` → `/superaulas`. Sem destino com query fixa; Next.js preserva os parâmetros recebidos. O smoke verifica Location e parâmetros, inclusive repetidos.
- Catálogo compartilhado: `lib/lesson-catalog.mjs`. Gravações: 01 `HG7y8aPbSrM`, 02 sem gravação, 03 `qbGG8bF1D44`, 04 `sIpWbY6U9Gc`. PDFs: `aula-1.pdf` a `aula-4.pdf`, sem alteração dos arquivos ou caminhos antigos.
- Os IDs seguem a auditoria fornecida. A consulta às páginas do YouTube não permitiu confirmar independentemente seus títulos.

## Divergência comercial preservada

Checkout de três meses, lote 3:

- `lib/campaign.ts` (página canônica `/superaulas`): `https://www.asaas.com/000/c/ox79a8c925o17s7tv`.
- `src/app/blacknovember/superaulas/_lib/campaign.ts`: `null`, com comentário sobre HTTP 500 observado na revisão original.

Nenhuma configuração de checkout foi alterada. Após o redirecionamento, visitantes do endereço antigo chegam à implementação canônica e passam a ver sua configuração comercial existente. A divergência requer decisão comercial separada.

## Validação final por Alice

`npm.cmd run check`, `npm.cmd test`, `npm.cmd run build`, `npm.cmd run start`.
Em outro terminal: `$env:SMOKE_BASE_URL = "http://127.0.0.1:3000"`; `node --test scripts/smoke-aulasaovivo.mjs`.
