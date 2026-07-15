import type { Article, ArticleBlock, ArticleCategorySlug } from "@/lib/types/article";
import type { DiscoveryItem } from "@/lib/types/discovery";
import { homeDiscoveryItems } from "@/lib/data/discovery";

const WORDS_PER_MINUTE = 200;
const MIN_READING_MINUTES = 3;

/**
 * Calcula o tempo de leitura estimado contando palavras nos blocos de
 * texto do artigo (parágrafos, citações, listas, callouts, títulos).
 * Evita números "chutados" manualmente e mantém consistência conforme o
 * conteúdo evolui.
 */
function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function estimateReadingTime(body: ArticleBlock[]): number {
  let words = 0;
  for (const block of body) {
    if (block.type === "heading" || block.type === "paragraph") {
      words += countWords(block.text);
    } else if (block.type === "quote") {
      words += countWords(block.text);
    } else if (block.type === "list") {
      words += block.items.reduce((sum, item) => sum + countWords(item), 0);
    } else if (block.type === "callout") {
      words += countWords(block.text);
    }
  }
  return Math.max(MIN_READING_MINUTES, Math.round(words / WORDS_PER_MINUTE));
}

type ArticleInput = Omit<Article, "readingTimeMinutes">;

function buildArticle(input: ArticleInput): Article {
  return { ...input, readingTimeMinutes: estimateReadingTime(input.body) };
}

const comoInvestir = buildArticle({
  slug: "como-investir",
  title: "Como começar a investir do zero",
  dek: "Você não precisa de milhares de reais nem de um diploma em economia para dar o primeiro passo. Precisa de um plano.",
  category: "como-comecar",
  tags: ["primeiros passos", "planejamento", "iniciantes"],
  coverVariant: "orbit",
  featured: true,
  relatedSlugs: ["reserva-de-emergencia", "renda-fixa-vs-renda-variavel"],
  discoveryExcludeId: "juros-compostos",
  body: [
    {
      type: "paragraph",
      text: "Investir parece complicado até você entender que, no fundo, é apenas uma decisão sobre o que fazer com o dinheiro que sobra depois de pagar as contas: gastá-lo agora ou fazê-lo trabalhar para você no futuro. Este guia é o ponto de partida para quem nunca investiu um real e quer fazer isso de forma organizada, sem atalhos arriscados.",
    },
    { type: "heading", id: "antes-de-investir", text: "Antes de investir, organize as contas" },
    {
      type: "paragraph",
      text: "O primeiro investimento de qualquer pessoa não é uma ação ou um fundo — é quitar dívidas caras, como cartão de crédito e cheque especial, cujos juros costumam ser muito maiores do que qualquer retorno razoável de investimento. Enquanto essas dívidas existirem, elas devem ser prioridade.",
    },
    {
      type: "callout",
      tone: "warning",
      text: "Juros de cartão de crédito rotativo no Brasil costumam superar 300% ao ano. Nenhum investimento tradicional paga isso — por isso, dívida cara sempre vem antes de investimento.",
    },
    { type: "heading", id: "reserva-primeiro", text: "Depois, construa sua reserva de emergência" },
    {
      type: "paragraph",
      text: "Com as dívidas caras resolvidas, o próximo passo não é escolher a ação mais badalada do momento — é montar uma reserva de emergência: um valor guardado em um investimento de alta liquidez e baixo risco, suficiente para cobrir de 3 a 6 meses de despesas. Ela existe para que um imprevisto (perda de emprego, conserto urgente, problema de saúde) não te obrigue a vender investimentos de longo prazo no pior momento possível.",
    },
    {
      type: "list",
      items: [
        "Defina seu custo de vida mensal médio",
        "Multiplique por 3 a 6 (dependendo da estabilidade da sua renda)",
        "Guarde esse valor em um investimento de liquidez diária, como o Tesouro Selic",
        "Só depois disso, direcione novos aportes para investimentos de mais longo prazo",
      ],
    },
    { type: "image", variant: "shield", caption: "Reserva de emergência: a base que sustenta todo o resto da carteira." },
    { type: "heading", id: "defina-objetivo", text: "Defina o objetivo antes do produto" },
    {
      type: "paragraph",
      text: "Um erro comum de quem começa é escolher o investimento antes de saber para quê. Comprar uma ação porque \"todo mundo está comprando\" é diferente de decidir investir para comprar um imóvel em 10 anos, para a aposentadoria em 30 anos, ou para uma viagem no próximo ano. Cada objetivo pede um horizonte de tempo e um nível de risco diferentes — e é isso que deve guiar a escolha do investimento, não o contrário.",
    },
    {
      type: "quote",
      text: "Não existe o \"melhor investimento\" de forma absoluta — existe o investimento certo para o seu objetivo, seu prazo e sua tolerância a perdas temporárias.",
    },
    { type: "heading", id: "abra-conta-corretora", text: "Abra conta em uma corretora" },
    {
      type: "paragraph",
      text: "Para investir além da caderneta de poupança, você precisa de uma conta em uma corretora de valores — uma instituição autorizada a intermediar a compra e venda de investimentos. A abertura é gratuita na maioria das corretoras, feita totalmente online, e não exige que você já tenha experiência prévia. O dinheiro continua seu; a corretora apenas executa as ordens de compra e venda que você decidir fazer.",
    },
    { type: "video", title: "Como abrir conta em uma corretora: passo a passo", description: "Um tutorial visual mostrando a jornada completa, do cadastro ao primeiro aporte." },
    { type: "heading", id: "comece-pequeno", text: "Comece pequeno e seja consistente" },
    {
      type: "paragraph",
      text: "Não é preciso ter um valor alto para começar — muitos investimentos aceitam aportes a partir de poucas dezenas de reais. O que realmente constrói patrimônio ao longo do tempo não é o tamanho do primeiro aporte, mas a consistência: investir uma parte da renda todos os meses, de forma automática, é mais poderoso do que esperar juntar uma quantia \"ideal\" para começar.",
    },
    {
      type: "callout",
      tone: "success",
      text: "Automatizar um aporte mensal, mesmo pequeno, remove a decisão emocional de \"investir ou não este mês\" — e é um dos hábitos mais eficazes para quem está começando.",
    },
  ],
});

const reservaDeEmergencia = buildArticle({
  slug: "reserva-de-emergencia",
  title: "O que é Reserva de Emergência e por que ela vem antes de tudo",
  dek: "Antes de sonhar com ações e criptomoedas, existe um passo que protege todos os seus outros investimentos.",
  category: "planejamento-financeiro",
  tags: ["reserva de emergência", "planejamento", "liquidez"],
  coverVariant: "shield",
  featured: true,
  relatedSlugs: ["como-investir", "renda-fixa-vs-renda-variavel"],
  discoveryExcludeId: "renda-fixa-risco",
  body: [
    {
      type: "paragraph",
      text: "Imagine perder o emprego, ou precisar de um conserto urgente no carro, exatamente no mês em que suas ações estão em queda. Sem uma reserva de emergência, a única saída seria vender investimentos de longo prazo no piso — cristalizando uma perda que talvez nunca precisasse ter existido. É exatamente esse cenário que a reserva de emergência evita.",
    },
    { type: "heading", id: "o-que-e", text: "O que é, exatamente" },
    {
      type: "paragraph",
      text: "Reserva de emergência é uma quantia guardada especificamente para cobrir imprevistos financeiros, sem depender de empréstimos, cartão de crédito ou venda apressada de outros investimentos. Ela não é um investimento para \"fazer o dinheiro crescer\" — sua função é estar disponível, intacta, no momento em que for necessária.",
    },
    {
      type: "callout",
      tone: "info",
      text: "A reserva de emergência prioriza segurança e liquidez sobre rentabilidade. Não é o lugar para buscar o maior retorno possível.",
    },
    { type: "heading", id: "quanto-guardar", text: "Quanto guardar" },
    {
      type: "paragraph",
      text: "A recomendação mais comum entre educadores financeiros é guardar entre 3 e 6 meses do seu custo de vida mensal. Quem tem renda mais instável (autônomos, comissionados, empreendedores) tende a precisar de reservas maiores — em alguns casos, de até 12 meses — justamente porque a previsibilidade da renda é menor.",
    },
    {
      type: "list",
      items: [
        "Renda fixa e estável (CLT, servidor público): 3 a 6 meses de despesas",
        "Renda variável ou instável (autônomo, comissão, empreendedor): 6 a 12 meses de despesas",
        "Responsável por dependentes ou família: considerar o limite superior da faixa",
      ],
    },
    { type: "heading", id: "onde-guardar", text: "Onde guardar" },
    {
      type: "paragraph",
      text: "O investimento ideal para a reserva de emergência precisa combinar três características: baixo risco de perda de valor, liquidez diária (poder resgatar rapidamente) e rentabilidade que ao menos acompanhe a inflação. O Tesouro Selic e CDBs de liquidez diária de bancos sólidos são as opções mais recomendadas — a poupança, embora líquida, costuma perder para essas alternativas em rentabilidade.",
    },
    { type: "image", variant: "waves", caption: "Liquidez diária: a característica mais importante da reserva de emergência." },
    { type: "heading", id: "erro-comum", text: "O erro mais comum" },
    {
      type: "paragraph",
      text: "O erro mais frequente é buscar rentabilidade na reserva de emergência — colocando o dinheiro em ações, fundos imobiliários ou criptomoedas na esperança de um retorno maior. O problema é que esses ativos podem estar em queda exatamente no momento em que você precisar do dinheiro, forçando uma venda com perda. A reserva de emergência não compete com o resto da carteira em rentabilidade — ela existe para proteger o resto da carteira.",
    },
    {
      type: "quote",
      text: "A reserva de emergência é o alicerce. Você não decora o alicerce de uma casa — você constrói em cima dele com tranquilidade.",
    },
  ],
});

const rendaFixaVsVariavel = buildArticle({
  slug: "renda-fixa-vs-renda-variavel",
  title: "Renda Fixa vs Renda Variável: qual escolher",
  dek: "Não é uma escolha de \"ou isso, ou aquilo\" — é sobre entender o papel de cada uma na sua carteira.",
  category: "renda-variavel",
  tags: ["renda fixa", "renda variável", "diversificação"],
  coverVariant: "peaks",
  featured: true,
  relatedSlugs: ["reserva-de-emergencia", "fiis-dividendos-mensais"],
  discoveryExcludeId: "renda-fixa-risco",
  body: [
    {
      type: "paragraph",
      text: "\"Devo investir em renda fixa ou renda variável?\" é uma das perguntas mais comuns de quem começa a investir — e, na maioria dos casos, a resposta não é uma ou outra, é as duas, em proporções que dependem do seu perfil e dos seus objetivos.",
    },
    { type: "heading", id: "o-que-e-renda-fixa", text: "O que é renda fixa" },
    {
      type: "paragraph",
      text: "Na renda fixa, você sabe (ou pode estimar com boa precisão) a regra de rentabilidade no momento em que investe: um percentual do CDI, da Selic, ou uma taxa prefixada. É o caso do Tesouro Direto, CDBs, LCIs e LCAs. O risco principal não é de mercado — é o de crédito (a instituição não conseguir pagar) e, em menor grau, o de liquidez.",
    },
    { type: "heading", id: "o-que-e-renda-variavel", text: "O que é renda variável" },
    {
      type: "paragraph",
      text: "Na renda variável, o retorno não é conhecido de antemão — ele depende do desempenho de um ativo no mercado. Ações, fundos imobiliários (FIIs), ETFs e criptomoedas são exemplos. O potencial de retorno costuma ser maior no longo prazo, mas junto vem uma oscilação de preço (volatilidade) que pode ser desconfortável, especialmente no curto prazo.",
    },
    {
      type: "infographic",
      data: {
        kind: "bar-compare",
        title: "Volatilidade histórica aproximada por classe de ativo",
        description: "Variação anual típica observada em diferentes classes de ativos no Brasil (ilustrativo, não é garantia de resultado futuro).",
        labels: ["Tesouro Selic", "CDB pós-fixado", "Fundos Imobiliários", "Ações (Ibovespa)"],
        series: [{ label: "Oscilação anual típica", values: [0.5, 1, 12, 22], tone: "gold" }],
        unit: "%",
      },
    },
    { type: "heading", id: "como-combinar", text: "Como as duas se combinam" },
    {
      type: "paragraph",
      text: "A ideia de diversificação não é escolher a classe \"melhor\" — é combinar renda fixa (estabilidade, previsibilidade, proteção) com renda variável (potencial de crescimento maior no longo prazo) na proporção certa para o seu momento de vida. Quanto mais próximo você estiver de precisar do dinheiro, maior tende a ser o peso da renda fixa; quanto mais distante o objetivo, mais espaço para renda variável.",
    },
    {
      type: "list",
      items: [
        "Objetivos de curto prazo (até 2 anos): priorize renda fixa de liquidez alta",
        "Objetivos de médio prazo (2 a 5 anos): combine renda fixa com uma parcela de renda variável",
        "Objetivos de longo prazo (5+ anos): a renda variável pode ganhar peso maior, com mais tempo para se recuperar de oscilações",
      ],
    },
    { type: "video", title: "Renda fixa e renda variável na prática: montando uma carteira simples", description: "Exemplo visual de como combinar as duas classes de acordo com o perfil do investidor." },
    {
      type: "callout",
      tone: "info",
      text: "Perfil de investidor (conservador, moderado, arrojado) não é um rótulo definitivo — pode e deve evoluir conforme sua situação financeira e seus objetivos mudam.",
    },
  ],
});

const jurosCompostos = buildArticle({
  slug: "juros-compostos",
  title: "Juros Compostos: o efeito bola de neve do dinheiro",
  dek: "Einstein teria chamado os juros compostos de a oitava maravilha do mundo. Entenda a matemática por trás disso.",
  category: "introducao-aos-investimentos",
  tags: ["juros compostos", "matemática financeira", "longo prazo"],
  coverVariant: "grid",
  featured: true,
  relatedSlugs: ["como-investir", "renda-fixa-vs-renda-variavel"],
  discoveryExcludeId: "juros-compostos",
  body: [
    {
      type: "paragraph",
      text: "Se você já ouviu que \"o tempo é o maior ativo de um investidor\", os juros compostos são a razão matemática por trás dessa frase. É um conceito simples de entender, mas cujo efeito no longo prazo surpreende até quem já conhece a teoria.",
    },
    { type: "heading", id: "juros-simples-vs-compostos", text: "Juros simples vs. juros compostos" },
    {
      type: "paragraph",
      text: "Nos juros simples, o rendimento incide sempre sobre o valor inicial investido. Nos juros compostos, o rendimento de cada período passa a fazer parte do valor sobre o qual os juros seguintes incidem — em outras palavras, você passa a receber juros sobre os juros que já recebeu. É esse efeito cumulativo que, com tempo suficiente, transforma aportes modestos em somas relevantes.",
    },
    {
      type: "quote",
      text: "Juros compostos são o que fazem o dinheiro trabalhar para você — não apenas o valor que você investiu, mas também todo o rendimento que ele já gerou.",
    },
    { type: "heading", id: "exemplo-pratico", text: "Um exemplo prático" },
    {
      type: "paragraph",
      text: "Imagine dois cenários com um aporte mensal de R$ 300, a uma rentabilidade média de 10% ao ano: no primeiro, os aportes duram 10 anos; no segundo, duram 30 anos. A diferença de patrimônio final não é apenas o triplo — ela é muito maior, porque nos 30 anos os juros dos primeiros anos também geraram juros ao longo de todo o restante do período.",
    },
    {
      type: "infographic",
      data: {
        kind: "line-growth",
        title: "Aporte mensal de R$ 300 a 10% ao ano: 10 anos vs. 30 anos",
        description: "Patrimônio acumulado (valores ilustrativos, sem considerar inflação ou impostos).",
        labels: ["Ano 0", "Ano 5", "Ano 10", "Ano 15", "Ano 20", "Ano 25", "Ano 30"],
        series: [
          { label: "Parou de investir no ano 10", values: [0, 21000, 57000, 92000, 149000, 240000, 387000], tone: "blue" },
          { label: "Investiu até o ano 30", values: [0, 21000, 57000, 118000, 226000, 410000, 720000], tone: "gold" },
        ],
        unit: "R$",
      },
    },
    { type: "heading", id: "duas-variaveis", text: "As duas variáveis que você controla" },
    {
      type: "paragraph",
      text: "Você não controla a taxa de juros do mercado, mas controla duas variáveis com enorme impacto no resultado final: quanto tempo antes você começa e quanto consistentemente você aporta. Começar cinco anos antes, mesmo com aportes menores, frequentemente supera começar depois com aportes maiores — porque o tempo é o ingrediente que os juros compostos mais aproveitam.",
    },
    {
      type: "list",
      items: [
        "Tempo: cada ano adicional de investimento amplia o efeito composto de forma acelerada, não linear",
        "Consistência: aportes regulares, mesmo pequenos, se somam ao efeito do tempo",
        "Taxa de juros: importa, mas tem menos impacto no longo prazo do que tempo e consistência combinados",
      ],
    },
    {
      type: "callout",
      tone: "success",
      text: "A lição prática dos juros compostos não é \"tente adivinhar o investimento com a maior taxa\" — é \"comece o quanto antes e mantenha a consistência\".",
    },
  ],
});

const fiisDividendosMensais = buildArticle({
  slug: "fiis-dividendos-mensais",
  title: "O que são FIIs e como funcionam os dividendos mensais",
  dek: "Uma forma de investir em imóveis sem precisar comprar um imóvel inteiro — e ainda receber aluguel todo mês.",
  category: "fiis",
  tags: ["fiis", "dividendos", "renda passiva"],
  coverVariant: "coins",
  featured: false,
  relatedSlugs: ["renda-fixa-vs-renda-variavel", "imposto-de-renda-investidores"],
  discoveryExcludeId: "fiis-dividendos",
  body: [
    {
      type: "paragraph",
      text: "Fundos de Investimento Imobiliário, os FIIs, permitem que qualquer pessoa se torne \"sócia\" de shoppings, galpões logísticos, prédios comerciais ou carteiras de recebíveis imobiliários — a partir de valores muito menores do que seria necessário para comprar um imóvel inteiro.",
    },
    { type: "heading", id: "como-funciona", text: "Como funciona" },
    {
      type: "paragraph",
      text: "Um FII reúne o dinheiro de vários investidores para comprar e administrar imóveis (ou títulos ligados ao setor imobiliário), e é negociado em bolsa como se fosse uma ação. Ao comprar uma cota do fundo, o investidor passa a ter direito a uma fração proporcional dos aluguéis e rendimentos gerados por esses imóveis.",
    },
    { type: "heading", id: "por-que-mensal", text: "Por que os dividendos são mensais" },
    {
      type: "paragraph",
      text: "Por determinação legal, os FIIs são obrigados a distribuir aos cotistas pelo menos 95% do lucro apurado em regime de caixa, e a maioria opta por fazer essa distribuição mensalmente — o que tornou os FIIs especialmente populares entre investidores que buscam uma fonte de renda passiva recorrente, similar a um \"aluguel\" mensal.",
    },
    {
      type: "infographic",
      data: {
        kind: "bar-compare",
        title: "Dividend yield médio anual (ilustrativo)",
        description: "Comparação didática entre diferentes fontes de renda passiva — valores variam bastante conforme o momento de mercado.",
        labels: ["Poupança", "CDI (100%)", "FIIs (média histórica)"],
        series: [{ label: "Rendimento anual aproximado", values: [4.5, 10.5, 9.5], tone: "gold" }],
        unit: "%",
      },
    },
    { type: "heading", id: "tipos-de-fiis", text: "Principais tipos de FIIs" },
    {
      type: "list",
      items: [
        "FIIs de tijolo: possuem imóveis físicos (shoppings, galpões logísticos, escritórios) e geram renda principalmente via aluguel",
        "FIIs de papel: investem em títulos de crédito imobiliário (CRIs, LCIs), com renda vinda dos juros desses papéis",
        "FIIs de fundos (FOFs): investem em cotas de outros FIIs, funcionando como uma carteira diversificada dentro de um único fundo",
      ],
    },
    { type: "image", variant: "coins", caption: "Distribuição mensal: a característica que popularizou os FIIs entre investidores de renda passiva." },
    { type: "heading", id: "riscos", text: "Riscos que vale lembrar" },
    {
      type: "paragraph",
      text: "Assim como uma cota de FII pode se valorizar, ela também pode cair de preço — especialmente em cenários de juros altos, quando a renda fixa se torna mais competitiva, ou de vacância elevada nos imóveis do fundo. Os dividendos mensais também não são garantidos: podem variar de mês a mês conforme o desempenho dos imóveis e contratos do fundo.",
    },
    {
      type: "callout",
      tone: "warning",
      text: "Dividendo mensal alto em um mês não é garantia de que se repetirá — analise a consistência histórica do fundo, não apenas o último pagamento.",
    },
  ],
});

const impostoDeRendaInvestidores = buildArticle({
  slug: "imposto-de-renda-investidores",
  title: "Imposto de Renda para investidores: o básico que você precisa saber",
  dek: "Cada tipo de investimento tem sua própria regra de tributação — e entender isso evita surpresas na hora de declarar.",
  category: "imposto-de-renda",
  tags: ["imposto de renda", "tributação", "declaração"],
  coverVariant: "grid",
  featured: false,
  relatedSlugs: ["fiis-dividendos-mensais", "renda-fixa-vs-renda-variavel"],
  discoveryExcludeId: "acoes-dividendos",
  body: [
    {
      type: "paragraph",
      text: "Investir gera obrigações com o Imposto de Renda que vão além da declaração anual — cada classe de ativo tem sua própria regra de tributação, alíquota e, em alguns casos, forma de recolhimento. Entender o básico evita dores de cabeça e, principalmente, problemas com a Receita Federal.",
    },
    { type: "heading", id: "tabela-regressiva", text: "A tabela regressiva da renda fixa" },
    {
      type: "paragraph",
      text: "Na maioria dos investimentos de renda fixa (Tesouro Direto, CDBs, fundos de renda fixa), o Imposto de Renda segue uma tabela regressiva: a alíquota diminui conforme o dinheiro fica investido por mais tempo, incentivando prazos mais longos.",
    },
    {
      type: "infographic",
      data: {
        kind: "bar-compare",
        title: "Alíquota de IR por prazo de investimento (renda fixa)",
        labels: ["Até 180 dias", "181 a 360 dias", "361 a 720 dias", "Acima de 720 dias"],
        series: [{ label: "Alíquota de IR", values: [22.5, 20, 17.5, 15], tone: "gold" }],
        unit: "%",
      },
    },
    { type: "heading", id: "acoes-fiis", text: "Ações e FIIs seguem regras diferentes" },
    {
      type: "paragraph",
      text: "Para ações, o ganho de capital na venda é tributado em 15% sobre o lucro, mas vendas de até R$ 20 mil por mês no mercado à vista são isentas (essa isenção não se aplica a operações de day trade, tributadas em 20%, nem a FIIs). Já os FIIs não têm essa faixa de isenção: qualquer ganho de capital na venda das cotas é tributado em 20%, independentemente do valor.",
    },
    {
      type: "list",
      items: [
        "Ações (operações comuns): 15% sobre o lucro na venda, com isenção até R$ 20 mil vendidos no mês",
        "Ações (day trade): 20% sobre o lucro, sem faixa de isenção",
        "FIIs: 20% sobre o lucro na venda das cotas, sem faixa de isenção",
        "Dividendos de ações e rendimentos de FIIs: atualmente isentos de IR para a pessoa física (regra pode mudar; sempre confira a legislação vigente)",
      ],
    },
    { type: "heading", id: "quem-recolhe", text: "Quem calcula e quem recolhe" },
    {
      type: "paragraph",
      text: "Na renda fixa, o imposto costuma ser retido automaticamente pela instituição financeira no momento do resgate (retenção na fonte) — o investidor não precisa calcular nem pagar separadamente. Já no caso de ações e FIIs, é responsabilidade do próprio investidor apurar o ganho de capital mensal e recolher o imposto devido via DARF, até o último dia útil do mês seguinte à venda.",
    },
    {
      type: "callout",
      tone: "warning",
      text: "Deixar de pagar o DARF de ganho de capital em ações/FIIs quando devido pode gerar multa e juros — mesmo que o valor pareça pequeno.",
    },
    { type: "heading", id: "declaracao-anual", text: "A declaração anual" },
    {
      type: "paragraph",
      text: "Independentemente de já ter pago o imposto devido ao longo do ano, o investidor também precisa informar seus investimentos na declaração anual de Imposto de Renda: saldos em 31 de dezembro, rendimentos recebidos e operações realizadas. Manter um controle organizado de notas de corretagem e extratos ao longo do ano torna esse processo muito mais simples do que tentar reconstruir tudo em março do ano seguinte.",
    },
  ],
});

export const articles: Article[] = [
  comoInvestir,
  reservaDeEmergencia,
  rendaFixaVsVariavel,
  jurosCompostos,
  fiisDividendosMensais,
  impostoDeRendaInvestidores,
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug.toLowerCase());
}

export function getArticlesByCategory(category: ArticleCategorySlug): Article[] {
  return articles.filter((article) => article.category === category);
}

export function getFeaturedArticles(limit = 3): Article[] {
  const featured = articles.filter((article) => article.featured);
  return (featured.length > 0 ? featured : articles).slice(0, limit);
}

/**
 * Busca artigos relacionados priorizando artigos reais (por `relatedSlugs`
 * explícito, com fallback para mesma categoria); se não houver o
 * suficiente, completa com o mock genérico de `discovery.ts` convertido
 * para `DiscoveryItem`, garantindo que a seção nunca fique vazia.
 */
export function getRelatedArticles(article: Article, limit = 3): DiscoveryItem[] {
  const bySlug = (article.relatedSlugs ?? [])
    .map((slug) => getArticleBySlug(slug))
    .filter((a): a is Article => Boolean(a) && a!.slug !== article.slug);

  const byCategory = articles.filter(
    (a) => a.category === article.category && a.slug !== article.slug && !bySlug.some((b) => b.slug === a.slug)
  );

  const realArticles = [...bySlug, ...byCategory].slice(0, limit);

  const realItems: DiscoveryItem[] = realArticles.map((a) => ({
    id: a.slug,
    title: a.title,
    description: a.dek,
    href: `/aprenda/${a.slug}`,
    tag: "Aprenda",
    ctaLabel: "Ler artigo",
  }));

  if (realItems.length >= limit) return realItems;

  const fallback = homeDiscoveryItems
    .filter((item) => item.id !== article.discoveryExcludeId)
    .filter((item) => !realItems.some((r) => r.id === item.id))
    .slice(0, limit - realItems.length);

  return [...realItems, ...fallback];
}
