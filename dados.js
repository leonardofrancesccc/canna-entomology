/* =========================================
 CANNA ENTOMOLOGY — ARQUIVO PARA ATUALIZAR O SITE
 1) Atualize os contatos no objeto CONTATOS.
 2) Adicione artigos em PUBLICACOES.
 3) Adicione pôsteres em POSTERES quando houver arquivos reais.
 4) Coloque PDFs próprios na pasta pdfs/ e cadastre em MATERIAIS.
 ========================================= */
window.CANNA_DADOS = {
  contatos: {
    // Confirme seu identificador oficial antes de publicar:
    instagram: 'https://www.instagram.com/canna_entomology/',
    email: ''
  },
  publicacoes: [
    {
      id: 'lima-2026-sugadores', ano: 2026, tipo: 'Artigo científico',
      titulo: 'Sap-sucking insects associated with medicinal Cannabis sativa L. in Brazil',
      autores: 'A. U. N. Lima, K. Haddi, N. B. Palhari e L. C. P. Silveira',
      periodico: 'Journal of Integrated Pest Management, 17, pmag020',
      resumo: 'Registro de sete espécies de insetos sugadores associadas a sistemas brasileiros de Cannabis medicinal. A presença de um organismo não equivale, por si só, à confirmação de dano econômico.',
      url: 'https://doi.org/10.1093/jipm/pmag020',
      palavras: 'pulgões cigarrinhas tripes percevejos Aphis gossypii Caliothrips phaseoli Edessa meditabunda Brasil'
    },
    {
      id: 'lima-2026-lagartas', ano: 2026, tipo: 'Artigo científico',
      titulo: 'Noctuid Caterpillars (Lepidoptera) associated with medicinal Cannabis sativa L. crops in a protected cultivation system in São Paulo, Brazil',
      autores: 'A. U. N. Lima, K. Haddi, F. J. Sosa-Duque e L. C. P. Silveira',
      periodico: 'Entomological Communications, 8, ec08048',
      resumo: 'Relato de lagartas da família Noctuidae associadas a um cultivo protegido de Cannabis medicinal no estado de São Paulo.',
      url: 'https://doi.org/10.37486/2675-1305.ec08048',
      palavras: 'Noctuidae Spodoptera frugiperda Spodoptera androgea lagartas Brasil São Paulo'
    }
  ],
  posteres: [
    {
      id: 'conbraf-2024-extratos-criogenicos',
      ano: 2024,
      categoria: 'Resumo publicado em anais',
      titulo: 'Extratos criogênicos de Cannabis sativa L. e potencial uso como ferramenta de controle de Drosophila suzukii',
      autores: 'Lucas Bretas Barbosa; Pedro Bento da Silva; Leonardo Semençato Francesco; Milton Leoncio Montaño Campaz; Sérgio Barbosa Ferreira Rocha; Eugenio Eduardo de Oliveira',
      evento: 'VII Congresso Brasileiro de Fitossanidade (CONBRAF) — Viçosa, MG (2024)',
      descricao: 'Trabalho apresentado em evento científico, com resumo nos anais (página impressa 125; página 127 do PDF). Avaliou extratos criogênicos de Cannabis contra adultos de Drosophila suzukii. Nas condições testadas (3.000 ppm), não foi observada ação inseticida; possíveis efeitos subletais não foram avaliados conclusivamente. A imagem original do pôster não integra este acervo.',
      url: 'https://conbraf.com.br/wp-content/uploads/2026/12/Anais-Conbraf_2024_Vicosa.pdf#page=127',
      acao: 'Ler resumo nos anais oficiais'
    },
    {
      id: 'francesco-2023-fitoseideos-tripes',
      ano: 2023,
      categoria: 'Resumo em anais',
      titulo: 'Predatory mites as a biocontrol strategy for thrips in indoor Cannabis sativa L. crops at Neotropics',
      autores: 'Leonardo S. Francesco; Eugenio E. de Oliveira; André C. Cardoso; Sergio B. F. Rocha; Thiago Svacina',
      evento: '7th International Symposium of Entomology — UFV, Viçosa (2023)',
      descricao: 'Resumo publicado nos anais, p. 58 (página 95 do PDF). Apresenta a avaliação de Amblyseius tamatavensis como potencial agente de controle biológico de Echinothrips caribbeanus em Cannabis cultivada em ambiente protegido.',
      url: 'pdfs/resumo-simposio-entomologia-2023.pdf',
      preview: 'assets/resumo-simposio-entomologia-2023.webp',
      acao: 'Consultar resumo nos anais'
    },
    {
      id: 'sia-ufv-2026-24131',
      ano: 2026,
      categoria: 'Painel em evento',
      titulo: 'Trabalho apresentado no SIA/UFV 2026 — registro nº 24131',
      autores: '',
      evento: 'Simpósio de Integração Acadêmica — Universidade Federal de Viçosa (2026)',
      descricao: 'Registro institucional encaminhado para o acervo da Canna Entomology. Título, autoria e arquivo do pôster poderão ser incluídos após conferência dos metadados no registro oficial.',
      url: 'https://www3.dti.ufv.br/sia/vicosa/2026/trabalhos/24131',
      acao: 'Consultar registro da UFV'
    }
  ],
  materiais: [
    {
      id:'aline-lima-tese-2026', categoria:'teses', tipo:'TESE DE DOUTORADO', ano:'2026',
      titulo:'Artropodofauna associada à Cannabis sativa L. no Brasil: diversidade, ocorrência e bases para o manejo integrado de pragas',
      descricao:'Aline Unes Negromonte Lima (Universidade Federal de Lavras, 2026). Tese que integra revisão científica, levantamentos de artrópodes associados à Cannabis no Brasil, identificação de pragas e inimigos naturais e fundamentos para programas de manejo integrado de pragas. Acesso pelo repositório institucional da UFLA.',
      url:'https://repositorio.ufla.br/items/71c0925d-780e-4583-a50a-07fc8ab9ce5b',
      acao:'Acessar tese no repositório', palavras:'UFLA Aline Lima tese doutorado artropodofauna entomofauna Cannabis sativa diversidade ocorrência insetos ácaros inimigos naturais manejo integrado pragas 2026'
    },
    {
      id:'ficha-monitoramento', categoria:'fichas', tipo:'PDF ORIGINAL', ano:'2026',
      titulo:'Ficha de monitoramento fitossanitário',
      descricao:'Modelo em branco para observação de organismos, sintomas, ambiente e registros fotográficos. Material educativo preparado para a biblioteca.',
      url:'pdfs/ficha-monitoramento-fitossanitario.pdf',
      acao:'Baixar ficha', palavras:'amostragem entomologia campo monitoramento ficha pragas insetos'
    },
    {
      id:'leitura-biologico', categoria:'artigos', tipo:'LEITURA EXTERNA', ano:'2022',
      titulo:'Fatores que influenciam o controle biológico em Cannabis indoor',
      descricao:'Artigo de Lemay, Zheng e Scott-Dupree sobre morfologia vegetal, metabólitos e condições de iluminação e suas implicações para agentes de controle biológico.',
      url:'https://doi.org/10.3389/fagro.2022.795989',
      acao:'Acessar artigo', palavras:'biológico predadores parasitoides fitoseídeos controle tritrofica'
    },
    {
      id:'leitura-sugadores', categoria:'artigos', tipo:'LEITURA EXTERNA', ano:'2026',
      titulo:'Insetos sugadores associados à Cannabis medicinal no Brasil',
      descricao:'Publicação brasileira de referência para entender registros iniciais de pulgões, tripes, cigarrinhas e percevejos em cultivos medicinais.',
      url:'https://doi.org/10.1093/jipm/pmag020',
      acao:'Acessar artigo', palavras:'Aphis gossypii cigarrinhas tripes percevejo sugadores Brasil'
    }
    /* PARA ADICIONAR SEU PDF:
    ,{id:'meu-guia', categoria:'guias', tipo:'PDF', ano:'2027',
      titulo:'Nome do guia', descricao:'Descrição curta',
      url:'pdfs/nome-do-arquivo.pdf', acao:'Abrir PDF', palavras:'tema palavras chaves'}
    */
  ]
};
