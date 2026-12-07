// Conteúdo da página do Air Mobility Summit Latam 2027 —
// copiado literalmente de expoevtol.com/air-mobility-summit-latam-2027/.
// Nada aqui é redação própria: se faltar texto, falta na origem também.

export const summit = {
  titulo: 'Air Mobility Summit Latam 2027',
  quando: '15 e 16 de Junho – 10h às 17h10 (UTC-3)',
  traducao: 'Tradução simultânea em português, inglês e espanhol',
  abertura:
    'O Air Mobility Summit Latam 2027 marca uma transição definitiva: a era dos eVTOLs já decolou. Muito além de teorias, a pauta do Summit mapeia soluções imediatas para a escalabilidade do setor no Brasil e na América Latina. O foco está nos desafios atuais: infraestrutura de vertiportos, redes de recarga, controle do espaço aéreo, harmonização regulatória, segurança e formação técnica.',
};

export const inscricao = {
  titulo: 'Inscreva-se com 50% de desconto e parcele em até 6 vezes sem juros!',
  preco: 'De R$ 2.200,00 por R$ 1.100,00',
  botao: 'Inscreva-se',
  url: 'https://loja.proevento.net.br/?&lng=BR&id=bXVuZG9nZW9fZGFkb3M6MTAwOA==&csp=888&tp=i',
  validade: 'Oferta válida até 31 de dezembro de 2026.',
  // Na origem são duas linhas separadas; ficam duas aqui também.
  parcelamento: [
    'Parcelamento disponível somente cartão de crédito. Parcela mínima: R$100,00.',
    'Para empenhos, será considerado o valor sem desconto.',
  ],
};

// A grade dos dois dias, na ordem da origem. 'descricao' é o parágrafo que a
// origem traz abaixo de cada tema. Os intervalos entram como linha sem texto.
// Duas coisas vêm com erro da origem e foram mantidas de propósito:
// "basileiro" no primeiro tema e o horário "10h30-11h120" no dia 2, que aqui
// ficou 10h30-11h20 porque a sessão seguinte confirma esse fim.
export const grade = [
  {
    dia: '15 de junho',
    hora: '10h-17h10',
    sessoes: [
      {
        hora: '10h-10h30',
        titulo: 'Perspectivas do mercado global e basileiro de eVTOLs',
        descricao:
          'Análise do ecossistema de Mobilidade Aérea Avançada (AAM), projetando a escalabilidade global e a viabilidade dos modelos de negócio de eVTOLs no mercado brasileiro, abordando desafios de adoção, projeções de demanda e atração de investimentos a longo prazo.',
      },
      {
        hora: '10h30-11h20',
        titulo: 'Desenvolvimento de vertiportos: escolha de sítios, uso do solo e modelos de negócio',
        descricao:
          'Estratégias de escolhas de sítios frente aos desafios de zoneamento urbano e uso do solo. Debate sobre viabilidade econômica, integração modal e modelos de negócios inovadores (Capex/Opex) para estruturar, viabilizar e rentabilizar a infraestrutura de solo para a AAM.',
      },
      {
        hora: '11h20-12h10',
        titulo: 'Infraestrutura de eletrificação de alta potência e gerenciamento de rede',
        descricao:
          'Desafios na implantação de redes de recarga ultrarrápida em vertiportos. Discussão sobre topologias de microrredes, baterias de estado sólido, soluções de armazenamento (ESS) e a capacidade das concessionárias locais em suprir a demanda da infraestrutura AAM.',
      },
      { hora: '12h10-13h30', titulo: 'Intervalo', intervalo: true },
      {
        hora: '13h30-14h20',
        titulo: 'Segurança multidimensional em AAM: AVSEC e resiliência cibernética',
        descricao:
          'Integração entre normativas AVSEC (segurança física e triagem em vertiportos) e proteção cibernética de sistemas de eVTOLs. Debate sobre mitigação de atos de interferência ilícita, blindagem de links C2 (spoofing/jamming) e defesa de redes e dados no ecossistema interconectado.',
      },
      {
        hora: '14h20-15h10',
        titulo: 'Digitalização no gerenciamento do espaço aéreo para eVTOLs',
        descricao:
          'Debate sobre a evolução do ATM, modernização de tecnologias e arquitetura de sistemas automatizados necessários para garantir a segurança e fluidez nas operações de eVTOLs em áreas urbanas brasileiras.',
      },
      { hora: '15h10-15h30', titulo: 'Intervalo', intervalo: true },
      {
        hora: '15h30-16h20',
        titulo: 'Assinaturas acústicas dos eVTOLs: as visões do fabricante e das cidades',
        descricao:
          'Discussão sobre as assinaturas acústicas dos rotores de eVTOLs e regulamentações de ruído urbano, métricas de certificação acústica e estratégias de mitigação para garantir a aceitação pública em zonas densamente povoadas.',
      },
      {
        hora: '16h20-17h10',
        titulo: 'Jornada do passageiro de eVTOL: design centrado no humano e aceitação pública',
        descricao:
          'Exploração do design centrado no humano dentro e fora das aeronaves. Discussão sobre conforto em voo, minimização de enjoos, acessibilidade, processos fluidos de embarque e estratégias para construir confiança no usuário.',
      },
    ],
  },
  {
    dia: '16 de junho',
    hora: '10h-17h10',
    sessoes: [
      {
        hora: '10h-10h30',
        titulo: 'Harmonização regulatória: desafios e convergências no ecossistema de AAM',
        descricao:
          'Discussão sobre o alinhamento internacional entre autoridades de aviação civil (FAA, EASA e ANAC) para garantir a interoperabilidade, a adoção de normas comuns de certificação e a integração eficiente de novas tecnologias no ecossistema global de eVTOLs.',
      },
      {
        hora: '10h30-11h20',
        titulo:
          'Panorama regulatório na América Latina: integração, maturidade e desafios regionais',
        descricao:
          'Avaliação comparativa do estágio de prontidão das autoridades aeronáuticas na América Latina, explorando os desafios para a certificação de operadores, acordos bilaterais e a adaptação das regras de espaço aéreo às realidades regionais de operação.',
      },
      {
        hora: '11h20-12h10',
        titulo: 'Formulação estratégica da Política Nacional de Mobilidade Aérea Avançada',
        descricao:
          'Análise da estruturação de um marco legal e de fomento para AAM no Brasil, abordando incentivos à cadeia de suprimentos, articulação entre entes federativos, integração intermodal e políticas públicas necessárias para viabilizar o ecossistema nacional de AAM.',
      },
      { hora: '12h10-13h30', titulo: 'Intervalo', intervalo: true },
      {
        hora: '13h30-14h20',
        titulo: 'Aprendizados e dados do sandbox regulatório da ANAC',
        descricao:
          'Apresentação dos resultados práticos do sandbox regulatório e como a coleta de dados de operações experimentais auxilia a ANAC a mitigar riscos e formular regras para o desenvolvimento de infraestrutura para eVTOLs.',
      },
      {
        hora: '14h20-15h10',
        titulo: 'Certificação tipo e requisitos de aeronavegabilidade continuada',
        descricao:
          'Debate técnico sobre as diretrizes de certificação de eVTOLs, focando no desenvolvimento de meios de conformidade, avaliação de riscos, redundância de sistemas críticos e a garantia de níveis de segurança equivalentes ou superiores à aviação comercial.',
      },
      { hora: '15h10-15h30', titulo: 'Intervalo', intervalo: true },
      {
        hora: '15h30-16h20',
        titulo: 'Operações de emergência e de logística aérea com eVTOLs',
        descricao:
          'Viabilidade técnica e regulatória do uso de eVTOLs em Serviços Médicos de Emergência (EMS) e em logística. Discussão sobre requisitos de design de cabine, protocolos de emergência e controle térmico de cargas sensíveis.',
      },
      {
        hora: '16h20-17h10',
        titulo: 'Capacitação de capital humano: treinamento de pilotos e profissionais de manutenção',
        descricao:
          'Aborda a transição de pilotos, usando simuladores, e fatores humanos, além dos novos currículos para a certificação de mecânicos e técnicos focados em propulsão elétrica, sistemas de alta tensão, baterias e estruturas em materiais compostos de eVTOLs.',
      },
    ],
  },
];

export const coordenador = {
  rotulo: 'Coordenador',
  nome: 'Gustavo Ribeiro',
  foto: '/assets/images/gustavo-ribeiro.png',
  bio: 'Jornalista e mestre em Ciências da Comunicação pela Universidade Fernando Pessoa (Portugal). É fundador e editor do Voo Limpo. Pesquisa e escreve sobre aviação, mobilidade aérea e infraestrutura para veículos de comunicação do Brasil. Coordena desde 2024 a produção de conteúdo para o site do Expo eVTOL e organiza o Air Mobility Summit (ex-Fórum eVTOL e ex-Seminário UAM).',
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

export const contato = {
  titulo: 'Entre em contato:',
  itens: [
    { tipo: 'telefone', rotulo: 'Telefone', valor: '(11) 4063-8848', href: 'tel:+551140638848' },
    {
      tipo: 'email',
      rotulo: 'E-mail',
      valor: 'contato@mundogeo.com',
      href: 'mailto:contato@mundogeo.com',
    },
    {
      tipo: 'whatsapp',
      rotulo: 'WhatsApp',
      valor: '(41) 999-191-357',
      href: 'https://wa.me/5541999191357',
    },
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
