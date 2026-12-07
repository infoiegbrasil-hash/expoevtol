// Conteúdo da página Programação — copiado literalmente de
// expoevtol.com/programacao/. Nada aqui é redação própria.

export const inscricao = {
  titulo: 'Inscreva-se com 50% de desconto e parcele em até 6 vezes sem juros!',
  rotulo: 'Atividades isoladas:',
  itens: [
    { nome: 'Summit', de: 'R$ 2.200,00', por: 'R$ 1.100,00', destaque: true },
    { nome: 'Curso', de: 'R$ 700,00', por: 'R$ 350,00' },
  ],
  botao: 'Inscreva-se',
  url: 'https://loja.proevento.net.br/?&lng=BR&id=bXVuZG9nZW9fZGFkb3M6MTAwOA==&csp=888&tp=i',
  validade: 'Oferta válida até 31 de dezembro de 2026.',
  // Na origem são duas linhas separadas; ficam duas aqui também.
  parcelamento: [
    'Parcelamento disponível somente cartão de crédito. Parcela mínima: R$100,00.',
    'Para empenhos, será considerado o valor sem desconto.',
  ],
};

export const contempla = {
  titulo: 'A inscrição contempla:',
  itens: [
    'Acesso à(s) atividade(s) adquirida(s);',
    'Acesso ao conteúdo (slides) do(s) curso(s) adquirido(s) – pós evento;',
    'Certificado de participação, mediante comprovação de presença.',
  ],
};

export const beneficios = {
  titulo: 'Benefícios dos inscritos nas atividades e visitantes da feira:',
  itens: [
    'Acesso aos 3 dias da feira;',
    'Certificado digital de participação na feira',
    'Acesso aos Eventos Especiais',
  ],
};

// As duas atividades, na ordem da origem. 'Saiba Mais' leva à página de cada
// uma, já dentro deste projeto.
export const atividades = [
  {
    chave: 'summit',
    titulo: 'Air Mobility Summit Latam 2027',
    quando: '15 e 16 de Junho – 10h às 17h10 (UTC-3)',
    descricao:
      'O Air Mobility Summit Latam 2027 marca uma transição definitiva: a era dos eVTOLs já decolou. Muito além de teorias, a pauta do Summit mapeia soluções imediatas para a escalabilidade do setor no Brasil e na América Latina. O foco está nos desafios atuais: infraestrutura de vertiportos, redes de recarga, controle do espaço aéreo, harmonização regulatória, segurança e formação técnica.',
    url: '/air-mobility-summit-latam-2027/',
  },
  {
    chave: 'curso',
    titulo: 'Curso: Imersão em Mobilidade Aérea Avançada',
    quando: '17 de junho – 9h às 13h (UTC-3)',
    descricao:
      'Como se preparar para atuar e atender à demanda por profissionais qualificados no ecossistema dos eVTOLs!',
    url: '/curso-imersao-em-mobilidade-aerea-avancada/',
  },
];

export const contato = {
  titulo: 'Entre em contato:',
  itens: [
    { tipo: 'whatsapp', valor: '+55 (41) 999-191-357', href: 'https://wa.me/5541999191357' },
    { tipo: 'email', valor: 'contato@mundogeo.com', href: 'mailto:contato@mundogeo.com' },
    { tipo: 'telefone', valor: '+55 (11) 4063-8848', href: 'tel:+551140638848' },
  ],
};

export const alteracoes = {
  titulo: 'Alterações na programação:',
  texto:
    'os palestrantes e temas deste evento são confirmados durante a fase de estruturação do projeto. Contudo, substituições, alterações ou cancelamentos de palestrantes e temas podem ocorrer, decorrentes de caso fortuito e/ou força maior. Desta forma, a MundoGEO reserva-se o direito de alterar o programa do evento, o que será divulgado na página da programação no site.',
};

export const avisos = [
  'É proibida a entrada de menores de 18 anos no evento, mesmo acompanhados.',
  'Não é necessário adquirir o ingresso na feira caso faça a inscrição em qualquer atividade paga. Neste caso sua entrada será gratuita nos 3 dias da feira.',
];
