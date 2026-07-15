# Fontes de dados de mercado — Aureo Invest

Este documento descreve, de forma transparente, quais dados exibidos no site
são **reais** (obtidos via API pública gratuita em tempo real, com cache de
curta duração) e quais ainda são **mock** (valores fixos ilustrativos),
além dos limites conhecidos de cada API e como trocar por um provedor pago
no futuro.

Nenhuma das APIs abaixo exige chave, cadastro ou aprovação manual.

## Camada de serviços

Toda integração vive em `src/lib/services/`:

- `yahoo-finance.ts` — cotações de índices, commodities, câmbio e ações.
- `coingecko.ts` — cotações de criptomoedas.
- `bcb-sgs.ts` — indicadores macroeconômicos (Selic, CDI, IPCA).

Essas funções nunca lançam exceção: em qualquer falha de rede, timeout ou
resposta inesperada, retornam `null`, e a camada de dados
(`src/lib/data/markets.ts`, `src/lib/data/asset-details.ts`) decide o
fallback — sempre o valor mock daquele ativo específico, nunca a quebra da
página.

## Painel de mercado da Home (`getMarketData()`)

| Ativo | Fonte | Status | Observação |
|---|---|---|---|
| Ibovespa | Yahoo Finance (`^BVSP`) | Real | — |
| IFIX | Mock | Mock | Sem símbolo confiável para o IFIX isolado nas APIs gratuitas testadas |
| Nasdaq | Yahoo Finance (`^IXIC`) | Real | — |
| Dow Jones | Yahoo Finance (`^DJI`) | Real | — |
| S&P 500 | Yahoo Finance (`^GSPC`) | Real | — |
| DAX | Yahoo Finance (`^GDAXI`) | Real | — |
| Nikkei 225 | Yahoo Finance (`^N225`) | Real | — |
| Bitcoin, Ethereum, Solana, BNB, XRP | CoinGecko (`/coins/markets`) | Real | Sparkline real de 7 dias (reamostrada) |
| Ouro, Prata, Petróleo | Yahoo Finance (`GC=F`, `SI=F`, `CL=F`) | Real | Contratos futuros usados como proxy de preço |
| Dólar, Euro | Yahoo Finance (`USDBRL=X`, `EURBRL=X`) | Real | — |
| Selic, CDI, IPCA | Banco Central — SGS (séries 432, 4392, 13522) | Real | Atualização diária/mensal, cache de 1h |

Para os grupos marcados como "Real", o sparkline exibido é uma aproximação
visual gerada deterministicamente (exceto criptomoedas, que usam a série
real de 7 dias da CoinGecko) — nenhuma das APIs gratuitas testadas oferece
histórico intraday gratuito e ilimitado.

## Páginas de ativo individual (`getAssetDetailWithLiveData()`)

| Ativo | Fonte | Status |
|---|---|---|
| PETR4 | Yahoo Finance (`PETR4.SA`) | Preço, variação e faixa de 52 semanas reais; conteúdo editorial (textos, FAQ, eventos) permanece fixo |
| Bitcoin | CoinGecko | Preço, variação 24h e faixa de 24h reais; conteúdo editorial permanece fixo |
| Tesouro Selic | Mock | Não há API pública gratuita para o PU (preço unitário) de títulos do Tesouro Direto sem chave/cadastro |

## Limites conhecidos de cada API

- **Yahoo Finance chart API** (`query1.finance.yahoo.com/v8/finance/chart/`):
  endpoint **não-oficial e não documentado publicamente** pela Yahoo.
  Funciona hoje sem key, mas pode sofrer rate-limit informal ou mudar de
  comportamento sem aviso. Por isso todo fetch usa timeout de 5s e cache de
  60s (`next: { revalidate: 60 }`), reduzindo o número de chamadas.
- **CoinGecko** (`/coins/markets`): tier público gratuito, sem key,
  aproximadamente 10-30 requisições/minuto por IP. O painel faz apenas
  **1 chamada** para as 5 criptomoedas simultaneamente, minimizando o risco
  de rate-limit.
- **Banco Central — SGS**: API pública sem limite documentado de uso
  razoável. Cache de 1 hora, pois indicadores macro mudam no máximo uma vez
  por dia (decisão do Copom) ou uma vez por mês (IPCA).

## Como trocar por uma API paga no futuro

Basta substituir a implementação interna das funções em
`src/lib/services/` (`fetchYahooQuote`, `fetchCoinGeckoMarkets`,
`fetchSgsLatest`) por chamadas ao novo provedor, mantendo a mesma
assinatura de retorno. Nenhum componente React ou página precisa ser
alterado — `getMarketData()` e `getAssetDetailWithLiveData()` continuam
com a mesma interface.
