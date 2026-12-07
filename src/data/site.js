// Conteúdo da home em um só lugar. Edite aqui e os componentes atualizam.
// Links marcados com '#' ainda não têm endereço definido.

export const event = {
  name: 'Expo eVTOL',
  title: 'Mobilidade Aérea Avançada Decolando',
  dateLong: '15 a 17 de junho de 2027',
  dateDays: '15 a 17',
  dateMonthYear: 'Junho de 2027',
  city: 'São Paulo (SP) – Brasil',
  venue: 'Expo Center Norte',
  venueCity: 'São Paulo, Brasil',
  youtubeId: 'v2CyG3IiF-8',
};

export const mainMenu = [
  {
    label: 'O Evento',
    href: '/evento/',
    items: [
      { label: 'Propósito', href: '/evento/' },
      { label: 'Quem Somos', href: '/quem-somos/' },
      { label: 'Edições Anteriores', href: '/edicoes-anteriores/' },
      { label: 'Localização', href: '/localizacao/' },
      { label: 'Hotéis e Passagens', href: '/hotel/' },
      { label: 'Credenciamento de Imprensa', href: 'https://loja.proevento.net.br/Cadastro' },
    ],
  },
  {
    label: 'Feira',
    href: '/feira/',
    items: [
      { label: 'Planta', href: '/feira/' },
      { label: 'Expositores', href: 'https://mundogeo.com/expositores/' },
      { label: 'Compre seu ingresso', href: '/feira/participe/' },
      { label: 'Quero ser Expositor', href: '/quero-ser-expositor/' },
    ],
  },
  {
    label: 'Programação',
    href: '/programacao/',
    items: [
      { label: 'Air Mobility Summit Latam 2027', href: '/air-mobility-summit-latam-2027/' },
      {
        label: 'Curso: Imersão em Mobilidade Aérea Avançada',
        href: '/curso-imersao-em-mobilidade-aerea-avancada/',
      },
    ],
  },
  {
    label: 'Eventos simultâneos',
    href: '#',
    items: [
      { label: 'DroneShow Robotics', href: 'https://droneshowla.com/' },
      { label: 'MundoGEO Connect', href: 'https://mundogeoconnect.com/2027/' },
      { label: 'SpaceBR Show', href: 'https://spacebrshow.com/' },
    ],
  },
  {
    label: 'Notícias',
    href: '/noticias/',
    items: [
      { label: 'Aeronaves', href: '#' },
      { label: 'Vertiportos', href: '#' },
      { label: 'Espaço Aéreo', href: '#' },
      { label: 'Expo eVTOL 2027', href: '#' },
      { label: 'Regulamentação', href: '#' },
    ],
  },
  {
    label: 'Newsletter',
    href: '/noticias/newsletter/',
    items: [
      { label: 'Assine nossa newsletter', href: 'https://mundogeo.com/newsletter/' },
      { label: 'Entre em nossa lista do WhatsApp', href: 'https://mundogeo.com/whatsnews/' },
    ],
  },
  {
    // Na origem este item leva a /area-do-cliente/, que ainda não foi
    // migrada — por isso ele e "Certificados e Arquivos", que apontam para
    // a mesma página, seguem em '#'.
    label: 'Área do Cliente',
    href: '#',
    items: [
      { label: 'Fale Conosco', href: '/fale-conosco/' },
      { label: 'Certificados e Arquivos', href: '#' },
      { label: 'Política de Privacidade', href: 'https://mundogeo.com/privacidade/' },
    ],
  },
];

export const topSocial = [
  { label: 'Twitter', href: '#' },
  { label: 'Facebook', href: '#' },
];

export const languages = [
  { code: 'PT', href: '/', current: true },
  { code: 'EN', href: '/en/' },
  { code: 'ES', href: '/es/' },
];

export const concurrentEvents = ['DroneShow Robotics', 'MundoGEO Connect', 'SpaceBR Show'];

// Vídeos das edições anteriores, como estão em expoevtol.com/edicoes-anteriores/.
// 'capa' é a miniatura do próprio vídeo, guardada em public/assets/images/edicoes/,
// para o YouTube só entrar em cena quando a pessoa clicar no play.
// 'report' só existe em 2026, que é a única edição com o relatório publicado.
export const pastEditions = [
  {
    ano: '2026',
    youtubeId: 'jIOdm9GNT1Q',
    capa: '/assets/images/edicoes/2026.jpg',
    report: 'https://mundogeoconnect.com/2026/arquivos/post-show-report.pdf',
  },
  {
    ano: '2025',
    youtubeId: 'tice5QwVGDc',
    capa: '/assets/images/edicoes/2025.jpg',
  },
  {
    ano: '2024',
    youtubeId: 'u5Yy_qHiD8o',
    capa: '/assets/images/edicoes/2024.jpg',
  },
];

export const news = [
  {
    title: 'Simpósio da ICAO aponta desafios para implantar os eVTOLs no mundo',
    summary: 'Organização reconhece avanços, mas o caminho ainda é longo.',
    href: '/noticias/',
  },
  {
    title: 'Brasil será sede do Simpósio de AAM da ICAO em 2029',
    summary: 'Escolha reconhece o papel do país no setor.',
    href: '/noticias/',
  },
  {
    title: 'ANAC assina carta de cooperação em AAM com Omã',
    summary: 'Intenção de trocar experiências e desenvolver a Mobilidade Aérea Avançada.',
    href: '/noticias/',
  },
  {
    title: 'Setor aéreo assina declaração global para impulsionar a Mobilidade Aérea Avançada',
    summary: 'Documento apresentado em Bangkok: regulamentação, sustentabilidade e integração.',
    href: '/noticias/',
  },
  {
    title: 'Live: Os gêmeos digitais no desenvolvimento de vertiportos',
    summary: 'Transmissão gratuita em 8 de dezembro, às 16h, com o ITA.',
    href: '/noticias/',
  },
  {
    title: 'Skyports finaliza construção de vertiporto na Marina de Dubai',
    summary: 'Certificado pela autoridade aeronáutica dos EAU; rota de eVTOLs da Joby até o aeroporto.',
    href: '/noticias/',
  },
];

// Logos em public/assets/images/apoio/. 'dark: true' marca os logos desenhados
// em branco (ANAC, ABIMDE, MAPA), que só aparecem sobre fundo escuro.
// 'w'/'h' são o tamanho original do arquivo, para reservar o espaço na página.
// 'sigla' é o rótulo curto que aparece na tela; 'name' é o nome por extenso,
// que vai para o alt da imagem e para o título ao passar o mouse.
// A atuação de cada um foi conferida nas fontes oficiais de cada órgão
// (gov.br/aeb, gov.br/agricultura, decea.mil.br, abimde.org.br) em 04/12/2026.
export const supporters = [
  {
    sigla: 'Ministério da Defesa',
    name: 'Ministério da Defesa',
    role: 'Política nacional de defesa',
    file: 'min-defesa.png',
    w: 120,
    h: 131,
  },
  {
    sigla: 'FAB',
    name: 'FAB — Força Aérea Brasileira',
    role: 'Defesa do espaço aéreo brasileiro',
    file: 'fab.png',
    w: 111,
    h: 78,
  },
  {
    sigla: 'DECEA',
    name: 'DECEA — Departamento de Controle do Espaço Aéreo',
    role: 'Gestor do controle do espaço aéreo',
    file: 'dom-decea.png',
    w: 185,
    h: 222,
  },
  {
    sigla: 'ANAC',
    name: 'ANAC — Agência Nacional de Aviação Civil',
    role: 'Certificação de aeronaves e operadores',
    file: 'home-logo-anac.png',
    w: 352,
    h: 73,
    dark: true,
  },
  {
    sigla: 'AEB',
    name: 'AEB — Agência Espacial Brasileira',
    role: 'Programa espacial e licenças de lançamento',
    file: 'aeb.png',
    w: 468,
    h: 273,
  },
  {
    sigla: 'MAPA',
    name: 'MAPA — Ministério da Agricultura e Pecuária',
    role: 'Regula a aviação agrícola, de aviões a drones',
    file: 'mapa.png',
    w: 250,
    h: 145,
    dark: true,
  },
  {
    sigla: 'AIAB',
    name: 'AIAB — Associação das Indústrias Aeroespaciais do Brasil',
    role: 'Representa a indústria aeroespacial',
    file: 'alab.png',
    w: 204,
    h: 65,
  },
  {
    sigla: 'ABIMDE',
    name: 'ABIMDE — Associação Brasileira das Indústrias de Materiais de Defesa e Segurança',
    role: 'Representa a indústria de defesa e segurança',
    file: 'abimde.png',
    w: 295,
    h: 92,
    dark: true,
  },
  {
    sigla: 'ALADA',
    name: 'ALADA — Associação Latino-Americana de Direito Aeronáutico e Espacial',
    role: 'Direito aeronáutico e espacial na América Latina',
    file: 'alada.png',
    w: 174,
    h: 287,
  },
  {
    sigla: 'Visite São Paulo',
    name: 'Visite São Paulo Convention Bureau',
    role: 'Captação de eventos para a cidade',
    file: 'visite-sp.png',
    w: 200,
    h: 107,
  },
];

// Cada apoiador no setor a que pertence, pela natureza do órgão.
// A última faixa atravessa a largura toda e fecha a carta.
export const supportSectors = [
  {
    nome: 'Controle e defesa do espaço aéreo',
    nota: 'A cadeia que vai do Ministério da Defesa ao controle de tráfego aéreo.',
    siglas: ['Ministério da Defesa', 'FAB', 'DECEA'],
  },
  {
    nome: 'Regulação federal',
    nota: 'Os órgãos que autorizam quem voa e com o quê.',
    siglas: ['ANAC', 'AEB', 'MAPA'],
  },
  {
    nome: 'Entidades setoriais',
    nota: 'As associações que representam a indústria e o direito do setor.',
    siglas: ['AIAB', 'ABIMDE', 'ALADA'],
  },
  {
    nome: 'Cidade-sede',
    siglas: ['Visite São Paulo'],
    faixa: true,
  },
];

export const ctaLinks = [
  { label: 'Planta da feira', href: '#' },
  { label: 'Quero ser Expositor', href: '/quero-ser-expositor/' },
  { label: 'Compre seu ingresso', href: '/feira/participe/' },
];

export const sitemap = [
  { label: 'O Evento', href: '/evento/' },
  { label: 'Feira', href: '/feira/' },
  { label: 'Programação', href: '/programacao/' },
  { label: 'Eventos simultâneos', href: '#' },
  { label: 'Notícias', href: '/noticias/' },
  { label: 'Newsletter', href: '/noticias/newsletter/' },
  { label: 'Área do Cliente', href: '#' },
  { label: 'Política de Privacidade', href: '#' },
  { label: 'MundoGEO', href: 'https://mundogeo.com/', external: true },
];

// As redes do rodapé, na ordem da origem. Todas abrem em aba nova, como lá.
export const social = [
  { label: 'Facebook', icon: 'facebook-f', href: 'https://facebook.com/expoevtol' },
  { label: 'Twitter', icon: 'x-twitter', href: 'https://twitter.com/expoevtol' },
  { label: 'Instagram', icon: 'instagram', href: 'https://instagram.com/expoevtol/' },
  { label: 'LinkedIn', icon: 'linkedin-in', href: 'https://linkedin.com/company/expoevtol' },
  { label: 'YouTube', icon: 'youtube', href: 'https://youtube.com/@expoevtol' },
  { label: 'Threads', icon: 'threads', href: 'https://www.threads.net/@expoevtol' },
  { label: 'TikTok', icon: 'tiktok', href: 'https://www.tiktok.com/@expoevtol' },
];

export const contact = {
  phone: { label: '+55 11 4063 8848', href: 'tel:+551140638848' },
  whatsapp: { label: '+55 41 99919 1357', href: 'https://wa.me/5541999191357' },
  email: { label: 'contato@mundogeo.com', href: 'mailto:contato@mundogeo.com' },
};
