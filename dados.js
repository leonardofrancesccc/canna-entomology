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
    /* Adicione, quando tiver arquivo publicado:
    { titulo:'Título real do trabalho', evento:'Nome do evento', ano:2026, autores:'Autores', url:'pdfs/poster.pdf' }
    */
  ],
  materiais: [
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
