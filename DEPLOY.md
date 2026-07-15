# Deploy do Aureo Invest na Vercel

Este guia assume que você **ainda não tem conta na Vercel**. Depois de criar a conta, siga os passos abaixo — leva poucos minutos e não exige nenhuma configuração extra.

## Pré-requisitos (já resolvidos)

- O código está pronto para produção: build de produção (`npm run build`) executado com sucesso, sem erros.
- Nenhuma variável de ambiente é obrigatória. As três APIs de dados de mercado usadas (Yahoo Finance, CoinGecko e Banco Central — SGS) são públicas e gratuitas, sem chave necessária (ver `.env.example` e `docs/DATA-SOURCES.md` para detalhes).
- O projeto é um Next.js padrão (App Router) — a Vercel detecta e configura tudo automaticamente, sem necessidade de ajustes em `next.config.ts`.

## Passo a passo

1. **Crie sua conta na Vercel**: acesse [vercel.com](https://vercel.com) e clique em "Sign Up". Escolha "Continue with GitHub" para usar a mesma conta do GitHub onde o repositório `aureo-invest` está hospedado.

2. **Importe o projeto**: no painel da Vercel, clique em **"Add New..."** → **"Project"**.

3. **Selecione o repositório**: na lista de repositórios do GitHub, escolha **`aureo-invest`**. Se o repositório for privado e não aparecer na lista, clique em "Adjust GitHub App Permissions" e conceda acesso à Vercel.

4. **Configure o projeto**: a Vercel detecta automaticamente que é um projeto Next.js e já preenche:
   - Framework Preset: `Next.js`
   - Build Command: `next build`
   - Output Directory: (padrão do Next.js, não precisa alterar)

   Não é necessário adicionar nenhuma variável de ambiente na seção "Environment Variables" — pode deixar em branco e avançar.

5. **Clique em "Deploy"**. A Vercel vai instalar as dependências, rodar o build e publicar o site. Isso costuma levar 1-3 minutos.

6. **Acesse seu site**: ao final, a Vercel mostra a URL pública no formato `https://aureo-invest-xxxx.vercel.app` (ou similar). Clique para abrir e confirmar que tudo está funcionando.

## Depois do primeiro deploy

- **Deploys automáticos**: a partir de agora, todo `git push` para a branch principal do repositório no GitHub gera um novo deploy automaticamente na Vercel. Pull requests geram "Preview Deployments" com uma URL própria para cada branch.
- **Domínio próprio (opcional)**: se quiser usar um domínio personalizado (ex.: `aureoinvest.com.br`), vá em **Project → Settings → Domains**, adicione o domínio e siga as instruções de configuração de DNS mostradas na tela.
- **Monitorar erros/logs**: em caso de problema depois do deploy, veja os logs em **Project → Deployments → (clique no deploy) → Logs**.

## Observações técnicas (para referência futura)

- Se algum dia for necessário adicionar uma variável de ambiente (por exemplo, ao trocar uma das APIs públicas por um provedor pago que exija chave), adicione-a em **Project → Settings → Environment Variables** na Vercel e documente-a em `.env.example` no repositório.
- Não é necessário (nem recomendado) usar `output: "standalone"` em `next.config.ts` — essa opção é para deploy em containers/Docker próprios; a Vercel já otimiza o build automaticamente para sua infraestrutura.
