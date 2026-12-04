export const TEXTOS = {
  titulo: 'Câmbio Hoje',
  subtitulo: 'Quanto vale seu dinheiro agora?',
  boasVindas:
    'Bem-vindo ao Câmbio Hoje! Dólar, euro e bitcoin em reais e vice-versa! Aproveite e indique para os amigos!',
  favoritas: 'Favoritas',
  estrela: { true: '★', false: '☆' },
  acaoFavorita: { true: 'Remover dos favoritos: ', false: 'Favoritar: ' },
  status: {
    carregando: () => 'Buscando cotações…',
    pronto: (cotacoes) => `Cotações atualizadas em ${cotacoes.data} (BCB + CoinGecko).`,
    erro: () => 'Falha ao buscar cotações. Verifique sua conexão e recarregue.',
  },
  resultado: {
    titulo: 'Resultado',
    invalido: 'Digite um valor válido (número maior ou igual a zero).',
    carregando: 'Carregando cotações…',
    erro: 'Não foi possível carregar as cotações agora.',
    detalhe: (igualdade, de, taxa) => `${igualdade} (1 ${de} = ${taxa})`,
  },
  historico: {
    vazio: 'Nenhuma conversão ainda. Clique em Converter para registrar.',
    limpar: 'Limpar histórico',
  },
  visitas: {
    true: (numero) => `Visitante nº ${numero} — obrigado pela visita! Assine o livro de visitas.`,
    false: () => '',
  },
  naoEncontrada: { titulo: '404', mensagem: 'Página não encontrada.' },
  anuncio: 'Espaço publicitário',
  conversor: { titulo: 'Serviço / Ferramenta' },
  formulario: { valor: 'Valor:', de: 'De:', para: 'Para:', converter: 'Converter' },
  listaFavoritas: 'Moedas favoritas',
  rodape: {
    direitos: (ano, titulo, disciplina) => `© ${ano} ${titulo} — Projeto da disciplina ${disciplina}.`,
    feitoPor: 'Feito por',
    github: 'GitHub',
  },
  comoFunciona: {
    titulo: 'Conteúdo complementar / instruções',
    comoUsar: {
      titulo: 'Como usar',
      passos: [
        'Digite o valor',
        'Escolha a moeda de origem e de destino',
        'Clique em Converter e veja o resultado em segundos',
        'Favorite moedas e reveja conversões anteriores: tudo fica salvo neste navegador',
      ],
    },
    moedas: { titulo: 'Moedas suportadas', item: (moeda) => `${moeda.codigo} — ${moeda.descricao} (${moeda.fonte})` },
    monetizacao: {
      titulo: 'Estratégia de monetização (opcional)',
      texto:
        'Espaço para anúncios + links de afiliados de corretoras, sem comprometer o uso gratuito e rápido da ferramenta.',
    },
  },
};
