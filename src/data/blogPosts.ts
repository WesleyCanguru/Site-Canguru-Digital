/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import wesleyAvatar from "../assets/images/Wesley-Camelo-Fundador.jpeg";
import blogBudget from "../assets/images/blog_budget_2026_1784653896023.jpg";
import blogPdf from "../assets/images/blog_pdf_reports_1784740387120.jpg";
import blogWhatsapp from "../assets/images/blog_whatsapp_crm_1784740401668.jpg";
import blogLanding from "../assets/images/blog_landing_pages_1784740416071.jpg";
import blogContent from "../assets/images/blog_content_strategy_1784740428926.jpg";
import blogAjusteLocal from "../assets/images/service_trafego_pago_1784745972008.jpg";

export interface BlogPostItem {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  /** Data da última atualização de conteúdo, no mesmo formato de date (ex.: "16 Dezembro, 2026"). Vira o dateModified do schema. */
  updated?: string;
  /** Aviso de atualização mostrado abaixo do título. */
  updateNote?: string;
  category: "Tráfego Pago" | "Gestão & Dados" | "Automação & CRM" | "SEO & Conversão" | "Estratégia";
  readTime: string;
  image: string;
  author: string;
  authorRole: string;
  authorAvatar?: string;
  featured?: boolean;
  intro: string;
  sections: {
    heading: string;
    content: string[];
    list?: string[];
    /** Parágrafos depois da lista. */
    afterList?: string[];
  }[];
  faqs?: { q: string; a: string }[];
  /** Fontes do post. Com url vira link; sem url, só texto (ex.: e-mail recebido). */
  sources?: { label: string; url?: string }[];
  summary: string;
}

export const BLOG_POSTS: BlogPostItem[] = [
  {
    slug: "ajuste-local-google-ads-2027",
    title: "Ajuste local do Google Ads: 2,9% a mais em 2027 e o que fazer",
    excerpt: "O Google Ads cobra 2,9% de ajuste local a partir de 1º/01/2027 nas contas faturadas no Brasil. Veja quem paga, o efeito na conta pré-paga e o que fazer.",
    date: "24 Novembro, 2026",
    updated: "16 Dezembro, 2026",
    updateNote: "Atualizado em 16/12/2026: incluímos a conta com CBS e IBS.",
    category: "Tráfego Pago",
    readTime: "6 min de leitura",
    image: blogAjusteLocal, // provisória: trocar pela capa "2,9%" quando a Sarah entregar
    author: "Wesley Camelo",
    authorRole: "Fundador & Diretor de Estratégia",
    authorAvatar: wesleyAvatar,
    featured: false,
    intro: "Resposta curta: o ajuste local do Google Ads (nome oficial: Ajuste Local de Preços de Anúncios) é uma cobrança de 2,9% sobre o custo de publicidade de toda conta faturada pelo Google Brasil em reais, a partir de 1º de janeiro de 2027. Na conta pós-paga, ele vem numa linha separada da fatura; na pré-paga (Pix, boleto ou cartão), sai do saldo. Não há nada para configurar, mas o orçamento de 2027 precisa contar com ele, e o IBS e a CBS incidem sobre o valor já com o ajuste. Somando os dois, a simulação com a alíquota de demonstração do Google chega perto de 15% a mais (cerca de 14,6%) para quem não toma crédito tributário.",
    sections: [
      {
        heading: "1. O que é o ajuste local do Google Ads",
        content: [
          "Em 16 de novembro de 2026, a equipe do Google Payments mandou um e-mail para os anunciantes com contas faturadas no Brasil. A Canguru recebeu o aviso na conta da agência. Os pontos principais do aviso e da página oficial do Ajuste Local de Preços de Anúncios na Central de Ajuda do Google Ads (link nas fontes, no fim do artigo):"
        ],
        list: [
          "Quanto: 2,9% sobre os custos de publicidade.",
          "Desde quando: 1º de janeiro de 2027.",
          "Onde: Google Ads, Display & Video 360 (DV360) e Reservas do YouTube, tanto em leilão quanto em reserva.",
          "Como aparece: linha separada na fatura das contas pós-pagas; desconto direto no saldo das contas pré-pagas.",
          "Na nota fiscal: o ajuste não aparece separado. Ele entra no valor do serviço, junto com o custo dos anúncios, e os impostos são calculados sobre esse total.",
          "O que não muda: segundo o Google, outras plataformas e serviços do Google não são afetados."
        ]
      },
      {
        heading: "2. Quem paga: vale para a sua conta?",
        content: [
          "O e-mail fecha com \"Nenhuma ação é necessária neste momento\". Para a conta, é verdade: nada para configurar. Para o seu caixa, não.",
          "O que decide é quem fatura a sua conta, e não onde os anúncios aparecem. O Google é explícito: o ajuste depende só do perfil de pagamento e da empresa que emite a fatura."
        ],
        list: [
          "Conta faturada pelo Google Brasil, pagando em reais: o ajuste se aplica.",
          "Conta brasileira com campanhas mostradas fora do Brasil: se aplica, se a fatura for do Google Brasil em reais.",
          "Exclusão de locais ou segmentação só por cidade: não muda nada, o ajuste continua.",
          "Meta Ads, TikTok Ads e outras plataformas: este ajuste é do Google e não vale para elas.",
          "Para conferir no Google Ads: menu Faturamento > Transações. A partir de janeiro, o ajuste aparece ali."
        ]
      },
      {
        heading: "3. Quanto o Google Ads fica mais caro, na prática",
        content: [
          "Pense num escritório de advocacia que investe R$ 3.000 por mês no Google Ads e paga cerca de R$ 60 por contato no WhatsApp (valores de exemplo, para fazer a conta). A partir de janeiro de 2027:"
        ],
        list: [
          "Investimento em anúncios no mês: R$ 3.000,00 (igual a hoje).",
          "Ajuste local de 2,9%: R$ 87,00 por mês.",
          "Total antes de IBS/CBS: R$ 3.087,00.",
          "Custo por contato: de R$ 60,00 para R$ 61,74, sem a campanha piorar.",
          "A mais no ano: R$ 1.044,00."
        ]
      },
      {
        heading: "4. O ajuste não vem sozinho",
        content: [
          "R$ 87 por mês parece pouco. Mas, se o orçamento do escritório é fechado em R$ 3.000 e ninguém ajustar nada, quem resolve a diferença é o financeiro, todo mês, sem ter planejado.",
          "No mesmo 1º de janeiro começa a cobrança da CBS e do IBS da reforma tributária, que o Google calcula sobre o valor já com o ajuste. A alíquota final ainda não foi definida, então qualquer número hoje é estimativa."
        ],
      },
      {
        heading: "5. E com a CBS e o IBS? A conta completa",
        content: [
          "A Folha de S.Paulo (reportagem de Eduardo Cucolo, Folhapress, republicada em 07/12/2026) somou o ajuste com os novos tributos e chegou a um custo quase 15% maior para os anúncios. A conta abaixo mostra de onde vem esse número, no mesmo escritório de R$ 3.000 por mês.",
          "Ela usa a alíquota de 11,4% que o próprio Google usa no exemplo da Central de Ajuda, marcado como \"apenas para fins de demonstração\". A alíquota definitiva da CBS e do IBS ainda não foi definida: a Folha cita CBS de 11,3% e IBS de 0,1% e diz que o número ainda é discutido no Congresso. Trate a conta como simulação, não como o valor que vai sair na sua fatura."
        ],
        list: [
          "Investimento em anúncios: R$ 3.000,00 por mês",
          "Ajuste local de 2,9%: R$ 87,00, o que leva a R$ 3.087,00",
          "CBS/IBS simulados a 11,4% sobre R$ 3.087,00: R$ 351,92",
          "Total do mês: R$ 3.438,92, ou R$ 438,92 a mais (cerca de 14,6%)",
          "A mais no ano: R$ 5.267,04",
          "Custo por contato: R$ 60,00 hoje, R$ 61,74 só com o ajuste e R$ 68,78 com o imposto simulado"
        ],
        afterList: [
          "Quanto desse total vira custo de verdade depende do regime tributário da empresa. Segundo a reportagem da Folha, empresas do Simples Nacional, MEI e pessoa física arcam com tudo, porque não tomam crédito tributário. Já empresas do Lucro Presumido, do Lucro Real e do Simples híbrido podem se creditar dos tributos pagos. A página do Google não trata desse ponto, então confirme com o seu contador como fica no caso da sua empresa."
        ]
      },
      {
        heading: "6. Conta pré-paga: o saldo rende menos",
        content: [
          "Muito pequeno anunciante paga o Google Ads antes, por Pix, boleto ou cartão. Nesse caso, o ajuste é descontado do saldo. Na prática, o mesmo depósito compra menos anúncio.",
          "O exemplo da própria Central de Ajuda, que o Google marca como \"apenas para fins de demonstração\", usa uma alíquota simulada de 11,4% para CBS/IBS: um depósito de R$ 100 vira R$ 88,09 de saldo disponível para anúncios. Dois efeitos disso:"
        ],
        list: [
          "A campanha para antes do previsto. Se você deposita no dia 1 contando que o saldo dura o mês todo, ele vai acabar alguns dias antes.",
          "O saldo pode ficar negativo. O Google avisa que o ajuste pode ser aplicado depois que o depósito já foi usado; o valor em aberto sai do próximo depósito."
        ]
      },
      {
        heading: "7. O que fazer agora na sua conta",
        content: [],
        list: [
          "Refaça o orçamento de 2027. Some 2,9% à verba de Google Ads e deixe uma margem para CBS/IBS até a alíquota sair. Se o teto do mês é fixo, divida por 1,029 para achar quanto pode ir para as campanhas só com o ajuste (R$ 3.000 ÷ 1,029 = R$ 2.915,45). Com o imposto simulado de 11,4%, divida também por 1,114 (R$ 3.000 ÷ 1,029 ÷ 1,114 = cerca de R$ 2.617).",
          "Ajuste as metas de custo. Custo por contato, por lead e por contrato sobem 2,9% sem a campanha piorar. Atualize as metas e os lances de CPA e ROAS desejados para não ler esse aumento como queda de desempenho.",
          "Recalcule o depósito das contas pré-pagas. Deposite já contando com o ajuste e os impostos, ou programe um depósito extra no meio do mês para a campanha não parar.",
          "Avise o financeiro e o contador. O ajuste não aparece separado na nota fiscal. Quem confere a NF contra o painel do Google vai ver uma diferença e precisa saber de onde ela vem. Pergunte também ao contador se a sua empresa toma crédito de CBS e IBS: é isso que define se o imposto pesa inteiro no custo do anúncio.",
          "Confira a fatura de janeiro. Em Faturamento > Transações, veja se o ajuste apareceu e se bate com 2,9% do custo do mês."
        ]
      }
    ],
    faqs: [
      { q: "Quando o ajuste local do Google Ads começa a valer?", a: "Em 1º de janeiro de 2027. A partir dessa data, o Google cobra 2,9% sobre o custo de publicidade das contas de Google Ads, DV360 e Reservas do YouTube faturadas pelo Google Brasil em reais." },
      { q: "Excluir locais da campanha evita o ajuste de 2,9%?", a: "Não. O ajuste depende de quem fatura a conta (Google Brasil, em reais), e não de onde os anúncios aparecem. Uma campanha mostrada só numa cidade paga o ajuste do mesmo jeito." },
      { q: "Como fica o ajuste na conta pré-paga (Pix, boleto ou cartão)?", a: "O ajuste é descontado do saldo disponível, então o mesmo depósito compra menos anúncio. Se o saldo já tiver sido usado, o valor em aberto é descontado do próximo depósito." },
      { q: "O ajuste aparece na nota fiscal?", a: "Não como linha separada. Ele entra no valor do serviço de publicidade, e os impostos são calculados sobre esse total. Na fatura das contas pós-pagas, ele aparece separado." },
      { q: "O ajuste local é o mesmo que o IBS e a CBS?", a: "Não. São duas coisas diferentes que começam no mesmo dia. O ajuste de 2,9% é do Google; CBS e IBS são tributos da reforma tributária, calculados sobre o valor que já inclui o ajuste. Numa simulação com a alíquota de 11,4% que o Google usa só como exemplo, R$ 3.000 em anúncios viram R$ 3.087,00 com o ajuste e R$ 3.438,92 com os tributos." },
      { q: "Quanto o Google Ads fica mais caro em 2027 somando ajuste e impostos?", a: "Na simulação com a alíquota de 11,4% que o Google usa só como exemplo, cerca de 14,6% para quem não toma crédito tributário: R$ 3.000 em anúncios viram R$ 3.438,92 por mês. A Folha de S.Paulo chegou a quase 15%. A alíquota definitiva da CBS e do IBS ainda não foi definida, e, segundo a Folha, empresas do Lucro Presumido, do Lucro Real e do Simples híbrido podem se creditar dos tributos. Confirme com o seu contador." },
      { q: "O ajuste de 2,9% vale para o Meta Ads?", a: "Não. É um ajuste do Google, para Google Ads, DV360 e Reservas do YouTube. O próprio aviso diz que outras plataformas e serviços do Google não são afetados." },
      { q: "Preciso mudar alguma configuração na conta?", a: "Não. O Google aplica o ajuste sozinho. O que muda é o seu planejamento: orçamento, metas de custo e depósitos." }
    ],
    summary: "O aumento é pequeno, mas é certo e começa em 1º de janeiro. Quem refaz o orçamento agora entra em 2027 com as metas certas; quem deixa para depois vai achar que a campanha piorou em janeiro, quando o que mudou foi o preço. Se você quer que a gente revise a sua conta do Google Ads para 2027 (orçamento, metas de custo e depósitos), fale com a Canguru pelo WhatsApp. Para escritórios de advocacia, o Diagnóstico do Google (R$ 690, entregue em 48h) já inclui essa revisão.",
    sources: [
      { label: "Google Ads, Central de Ajuda: Ajuste Local de Preços de Anúncios no Brasil", url: "https://support.google.com/google-ads/answer/18857390?hl=pt-BR" },
      { label: "Google Payments: e-mail \"Google Ads, DV360 e Reservas do YouTube: ajuste na sua conta no Brasil a partir de 1º de janeiro de 2027\", recebido pela Canguru Digital em 16/11/2026." },
      { label: "Folha de S.Paulo (Folhapress), Eduardo Cucolo, reportagem sobre o aumento de preço dos anúncios do Google em 2027, republicada em 07/12/2026" }
    ]
  },
  {
    slug: "quanto-investir-em-anuncios",
    title: "Quanto devo investir em anúncios no Instagram e Google em 2026?",
    excerpt: "Descubra os mínimos técnicos exigidos, nossas recomendações brutas de orçamento e por que valores extremamente baixos travam seus resultados comerciais nas ferramentas de anúncios.",
    date: "21 Julho, 2026",
    category: "Tráfego Pago",
    readTime: "7 min de leitura",
    image: blogBudget,
    author: "Wesley Camelo",
    authorRole: "Fundador & Diretor de Estratégia",
    authorAvatar: wesleyAvatar,
    featured: true,
    intro: "Se você perguntar para qualquer agência tradicional quanto deve investir em anúncios pagos, a resposta padrão sempre será: 'Depende dos seus objetivos'. Nós achamos essa resposta preguiçosa. Embora metas variem, o mercado possui regras numéricas frias que ditam o sucesso em 2026.",
    sections: [
      {
        heading: "1. O mínimo técnico exigido pelas plataformas",
        content: [
          "Matematicamente, as ferramentas de anúncios definem o orçamento mínimo diário indexado ao valor do dólar americano (aproximadamente R$ 6,00 por dia por conjunto de anúncios). Com esse orçamento mínimo absoluto, você consegue colocar um anúncio para rodar.",
          "No entanto, existe uma distância abissal entre o mínimo técnico exigido e o mínimo de viabilidade estratégica. Se você injetar apenas o mínimo técnico, suas campanhas demorarão meses para colher dados de pixel suficientes para sair do modo de aprendizado das plataformas, jogando sua verba no lixo."
        ]
      },
      {
        heading: "2. Google Ads x Meta Ads (Instagram & Facebook)",
        content: [
          "A divisão técnica da sua verba deve respeitar a dinâmica de comportamento de compra de cada canal:"
        ],
        list: [
          "Google Ads (Rede de Pesquisa): Atua capturando a demanda consciente. O usuário digita ativamente o que deseja. O clique aqui é mais caro, mas o lead chega extremamente qualificado e pronto para fechar contrato comercial.",
          "Meta Ads (Instagram & Facebook): Atua gerando desejo visual e descoberta. O usuário é interrompido em seu momento de lazer. Você precisa de copys magnéticas e criativos em vídeo impactantes. O lead gerado costuma ter custo menor, porém exige mais qualificação por CRM."
        ]
      },
      {
        heading: "3. Quanto recomendamos para começar?",
        content: [
          "Para empresas de pequeno e médio porte no mercado brasileiro que visam ROI sustentável em 2026, recomendamos começar com uma verba mínima de R$ 1.500 a R$ 2.000 mensais (equivalente a aproximadamente R$ 50,00 a R$ 65,00 por dia).",
          "Com esse orçamento de entrada, é possível segmentar 2 conjuntos de anúncios concorrentes (testes A/B), gerando cliques diários em volume suficiente para alimentar os algoritmos de inteligência artificial de conversão e gerar um fluxo regular de leads para o seu WhatsApp comercial."
        ]
      },
      {
        heading: "4. Por que orçamento excessivamente baixo trava seus resultados",
        content: [
          "Quando você investe muito pouco (ex: R$ 300 ou R$ 500 no mês inteiro), acontece o fenômeno do sufocamento de amostragem. Os leilões das plataformas de anúncios são altamente concorridos. Com verba ínfima, seus anúncios não conseguem concorrer nos horários de maior conversão e são distribuídos para audiências de menor qualidade técnica.",
          "Sem dados diários, o pixel não otimiza, os criativos saturam rapidamente e seu custo por lead (CPL) dispara de forma insustentável. Investir abaixo do patamar básico é um dos maiores erros de novos empresários."
        ]
      },
      {
        heading: "5. Quando escalar a verba de anúncios?",
        content: [
          "O aumento do orçamento de anúncios (escala comercial) nunca deve ser baseado em achismo ou intuição de momento. A regra matemática é simples: escale somente quando o seu Custo por Aquisição (CPA) estiver estável e o Retorno sobre Investimento (ROI) estiver lucrativo por pelo menos 14 dias consecutivos.",
          "Inicie a escala adicionando verba de forma suave, em incrementos de no máximo 20% do orçamento total a cada 3 dias úteis, para evitar que o pixel entre em nova fase de calibração instável."
        ]
      }
    ],
    faqs: [
      {
        q: "Se eu investir R$ 500 no mês, realmente não terei nenhum resultado?",
        a: "É improvável ter resultados escaláveis. Com R$ 16 por dia, você só consegue ativar um único conjunto de anúncios simples. Se houver qualquer falha ou se o criativo perder relevância, seu dinheiro será consumido sem gerar cliques suficientes para que o pixel aprenda o perfil dos compradores."
      },
      {
        q: "Qual plataforma converte melhor em 2026: Google Ads ou Meta Ads?",
        a: "Não existe melhor absoluta, existe canal adequado à intenção do comprador. O Google Ads captura a demanda ativa (pessoas pesquisando por termos específicos). O Meta Ads gera demanda passiva (interrompe a navegação no Instagram/Facebook). Se seu produto atende necessidade urgente (ex: serviço jurídico, encanador), use Google. Se gera desejo visual (ex: moda, estética, imobiliária), use Meta."
      },
      {
        q: "Como sei o momento exato de aumentar a minha verba diária?",
        a: "O momento de escalar ocorre quando seu Custo por Aquisição (CPA) está estável e seu ROI está saudável há pelo menos 14 dias seguidos. Recomendamos escalar o orçamento em incrementos graduais de 15% a 20% a cada 3 ou 4 dias."
      }
    ],
    summary: "Para colher resultados comerciais escaláveis em 2026, evite investir apenas verbas mínimas ou testar valores insignificantes sem planejamento estruturado. Comece com R$ 1.500 a R$ 2.000 mensais nas plataformas (Meta/Google), otimize as conversões de seu site, prepare sua equipe comercial de CRM para respostas rápidas e monitore de perto cada conjunto de anúncios em tempo real."
  },
  {
    slug: "por-que-pdf-fim-do-mes-nao-funciona",
    title: "Por que relatórios em PDF de meio de mês são uma cortina de fumaça",
    excerpt: "A maioria das agências usa relatórios em PDF estáticos para esconder a falta de entregas e otimização diária. Entenda por que o controle operacional em tempo real muda o jogo comercial.",
    date: "14 Julho, 2026",
    category: "Gestão & Dados",
    readTime: "5 min de leitura",
    image: blogPdf,
    author: "Wesley Camelo",
    authorRole: "Fundador & Diretor de Estratégia",
    authorAvatar: wesleyAvatar,
    featured: false,
    intro: "Imagine pilotar um avião em alta velocidade olhando apenas para fotos impressas do painel tiradas no mês passado. Parece absurdo, mas é exatamente assim que a maioria das empresas gerencia o marketing digital ao aceitar relatórios em PDF enviados a cada 30 dias.",
    sections: [
      {
        heading: "1. A ilusão das métricas de vaidade",
        content: [
          "O relatório tradicional em PDF costuma vir recheado de gráficos bonitos e métricas de vaidade: alcance, impressões, cliques brutos e seguidores. No entanto, alcance não paga folha de pagamento e curtida não entra no fluxo de caixa.",
          "O empresário precisa saber: Quantos leads qualificados entraram no WhatsApp ontem? Qual foi o Custo por Lead (CPL) real? Qual canal vendeu mais na semana?"
        ]
      },
      {
        heading: "2. O problema do atraso na tomada de decisão",
        content: [
          "Quando um anúncio perde eficiência ou um link quebra no dia 5 do mês, se você só descobre isso no relatório enviado dia 30, você jogou 25 dias de verba no lixo sem nenhuma chance de correção ágil.",
          "Na Canguru, acreditamos que o acompanhamento deve ser em tempo real. Cada ajuste em criativo, landing page ou orçamento deve ser visível instantaneamente."
        ]
      },
      {
        heading: "3. Transparência operacional como padrão de mercado",
        content: [
          "A tecnologia da Canguru permite que o cliente acompanhe status de entregas, performance das campanhas e métricas financeiras sem precisar solicitar relatórios ou aguardar e-mails formais."
        ]
      }
    ],
    faqs: [
      {
        q: "Com que frequência devo analisar os números de anúncios?",
        a: "A equipe técnica deve monitorar as campanhas diariamente. O cliente deve ter acesso a um painel simples e atualizado em tempo real para consultar os resultados sempre que desejar."
      }
    ],
    summary: "Substitua a ansiedade de relatórios mensais estáticos por visibilidade total e imediata sobre o seu investimento em tráfego pago e vendas."
  },
  {
    slug: "crm-whatsapp-conversao",
    title: "Como estruturar um funil de CRM no WhatsApp para parar de perder leads",
    excerpt: "Não adianta injetar milhares de reais em anúncios se o seu comercial humano demora 30 minutos para responder as mensagens. Veja a esteira de automação ideal com webhooks e disparo instantâneo.",
    date: "05 Julho, 2026",
    category: "Automação & CRM",
    readTime: "6 min de leitura",
    image: blogWhatsapp,
    author: "Wesley Camelo",
    authorRole: "Fundador & Diretor de Estratégia",
    authorAvatar: wesleyAvatar,
    featured: false,
    intro: "Pesquisas de mercado em 2026 provam que o tempo de resposta ideal para um lead vindo de anúncios na internet é de até 5 minutos. Após 30 minutos de espera, a chance de conversão despenca em mais de 70%.",
    sections: [
      {
        heading: "1. A regra dos 5 minutos no atendimento comercial",
        content: [
          "Quando um potencial cliente clica no seu anúncio e chama no WhatsApp, ele está no topo do desejo de compra. Se o vendedor demora 30 minutos ou 2 horas para responder, o lead já chamou dois concorrentes e fechou negócio.",
          "O papel do CRM integrado com automação é garantir que a primeira abordagem aconteça em questão de segundos."
        ]
      },
      {
        heading: "2. Webhooks, Make e automação sem atrito",
        content: [
          "Com a infraestrutura moderna de automação, cada formulário preenchido dispara dados instantâneos via webhook para o CRM e envia uma saudação inicial personalizada no WhatsApp do lead."
        ]
      }
    ],
    faqs: [
      {
        q: "A automação de WhatsApp substitui o vendedor humano?",
        a: "Não. A automação qualifica, colhe as primeiras informações e passa o lead quente para o vendedor humano concluir a negociação com alta eficiência."
      }
    ],
    summary: "Tráfego pago gera a oportunidade. É a velocidade e a organização do seu CRM que transforma clique em dinheiro em caixa."
  },
  {
    slug: "landing-pages-de-alta-conversao",
    title: "5 elementos obrigatórios em Landing Pages que convertem acima de 25%",
    excerpt: "Sua página carrega em menos de 1,5s? A proposta de valor está visível na primeira dobra? Veja a checklist exata que utilizamos para projetar páginas ultrarrápidas de alta conversão.",
    date: "28 Junho, 2026",
    category: "SEO & Conversão",
    readTime: "8 min de leitura",
    image: blogLanding,
    author: "Wesley Camelo",
    authorRole: "Fundador & Diretor de Estratégia",
    authorAvatar: wesleyAvatar,
    featured: false,
    intro: "Muitos empresários culpam o tráfego pago quando os anúncios não vendem. No entanto, ao analisar a página de destino, encontramos sites lentos, poluídos ou que demoram 5 segundos para carregar em celulares.",
    sections: [
      {
        heading: "1. Velocidade de carregamento móvel (< 1.5s)",
        content: [
          "A cada segundo adicional que sua página leva para carregar, você perde cerca de 20% dos visitantes pagos. Otimizar código, comprimir imagens e utilizar servidores eficientes é obrigação básica de engenharia."
        ]
      },
      {
        heading: "2. Headline direta sem jargões",
        content: [
          "Sua proposta de valor precisa ser entendida em 3 segundos. O visitante precisa saber exatamente o que você oferece, para quem é e qual o próximo passo."
        ]
      },
      {
        heading: "3. Chamada para ação (CTA) única e em destaque acima da dobra",
        content: [
          "Não disperse a atenção do visitante com múltiplos botões de objetivos conflitantes. Defina uma ação primária clara (como 'Solicitar Diagnóstico' ou 'Falar no WhatsApp') e garanta que o botão principal esteja acessível logo na primeira rolagem, com contraste visual marcante.",
          "Elimine menus de navegação complexos, links externos desnecessários e elementos que desviem o usuário do objetivo central de conversão da página."
        ]
      },
      {
        heading: "4. Prova social estruturada e dados reais de credibilidade",
        content: [
          "Em um mercado saturado de promessas genéricas, o visitante busca validação antes de fornecer seus dados de contato. Posicione depoimentos reais, avaliações com foto, logotipos de clientes atendidos e métricas numéricas comprovadas logo após a apresentação da sua oferta.",
          "A prova social colocada estrategicamente quebra as principais objeções de confiança no momento exato em que o usuário avalia a tomada de decisão."
        ]
      },
      {
        heading: "5. Formulário com fricção mínima e foco em qualificação",
        content: [
          "Cada campo adicional exigido em um formulário pode diminuir a taxa de conversão em até 10%. Na primeira etapa do funil, colete estritamente o necessário para contato e triagem inicial (como Nome, WhatsApp e Segmento da empresa).",
          "Deixe perguntas complementares para a abordagem comercial subsequente no CRM ou WhatsApp, garantindo uma entrada rápida e fluida de novas oportunidades comerciais no seu pipeline."
        ]
      }
    ],
    summary: "Invista em uma landing page rápida, limpa e focada em conversão para multiplicar o retorno sobre cada real investido em mídia paga."
  },
  {
    slug: "estrategia-de-conteudo-para-trafego",
    title: "Como alinhar sua linha editorial de conteúdo com a verba de tráfego pago",
    excerpt: "Posts bonitos sem intenção de vendas não pagam boleto. Entenda como transformar seu feed em um gerador orgânico de autoridade para baratear o custo por lead pago.",
    date: "18 Junho, 2026",
    category: "Estratégia",
    readTime: "6 min de leitura",
    image: blogContent,
    author: "Wesley Camelo",
    authorRole: "Fundador & Diretor de Estratégia",
    authorAvatar: wesleyAvatar,
    featured: false,
    intro: "Conteúdo orgânico e tráfego pago não devem rodar como ilhas isoladas. Quando o anúncio atrai a atenção de um potencial cliente e ele visita o seu perfil, seu feed deve validar a autoridade da sua marca imediatamente.",
    sections: [
      {
        heading: "1. O papel do feed na validação da marca",
        content: [
          "Antes de preencher um formulário ou chamar no WhatsApp, é natural que o consumidor verifique a presença da empresa nas redes sociais. Um perfil abandonado ou genérico destrói a confiança construída pelo anúncio."
        ]
      },
      {
        heading: "2. Linha editorial focada em dores do cliente",
        content: [
          "Crie conteúdos que respondam às maiores dúvidas e objeções da sua audiência. Isso reduz a fricção na negociação comercial e melhora o desempenho dos anúncios."
        ]
      }
    ],
    summary: "Alinhar seu conteúdo orgânico às suas campanhas pagas cria um ecossistema de vendas robusto e autoritário."
  }
];

export function getPostBySlug(slug: string): BlogPostItem | undefined {
  const clean = slug.trim().toLowerCase().replace(/\/+$/, "");
  if (clean === "quanto-investir-em-anuncios-pagos" || clean === "quanto-investir-em-anuncios") {
    return BLOG_POSTS.find((p) => p.slug === "quanto-investir-em-anuncios");
  }
  return BLOG_POSTS.find((p) => p.slug.toLowerCase() === clean);
}
