// Conteúdo da página Fale Conosco — copiado literalmente de
// expoevtol.com/fale-conosco/. Nada aqui é redação própria.
// A origem escreve os e-mails e telefones como texto corrido; aqui eles
// viram links (mailto:, tel: e wa.me), que é decisão de marcação, não de
// texto. Os dois números da assessoria já são links de WhatsApp na origem.

export const equipe = {
  titulo: 'Equipe MundoGEO:',
  pessoas: [
    { nome: 'Emerson Granemann', cargo: 'CEO', email: 'emerson@mundogeo.com' },
    { nome: 'Eduardo Freitas', cargo: 'Editor', email: 'eduardo@mundogeo.com' },
    { nome: 'Guilherme Vieira', cargo: 'TI', email: 'guilherme@mundogeo.com' },
    { nome: 'Eloísa Stoffel Rosa', cargo: 'Financeiro', email: 'eloisa@mundogeo.com' },
    { nome: 'Jarbas Raichert Neto', cargo: 'Comercial', email: 'jarbas@mundogeo.com' },
  ],
};

export const imprensa = {
  titulo: 'Assessoria de Imprensa – Grupo Virta',
  pessoas: [
    {
      nome: 'Ricardo Filinto',
      email: 'ricardo.filinto@grupovirta.com.br',
      telefone: '+55 (11) 98585-6702',
      whatsapp: 'https://wa.me/5511985856702',
    },
    {
      nome: 'Matheus Araujo',
      email: 'matheus.araujo@grupovirta.com.br',
      telefone: '+55 (11) 97368-8214',
      whatsapp: 'https://wa.me/5511973688214',
    },
  ],
  emailRotulo: 'Email',
  email: 'pr-mundogeo@grupovirta.com.br',
};

// Os três canais diretos, com os rótulos como a origem os escreve.
export const canais = [
  {
    tipo: 'email',
    rotulo: 'Atendimento',
    valores: [{ texto: 'contato@mundogeo.com', href: 'mailto:contato@mundogeo.com' }],
  },
  {
    tipo: 'telefone',
    rotulo: 'Telefones',
    valores: [
      { texto: '+55 (41) 3338-7789', href: 'tel:+554133387789' },
      { texto: '+55 (11) 4063-8848', href: 'tel:+551140638848' },
    ],
    entre: ' e ',
  },
  {
    tipo: 'whatsapp',
    rotulo: 'WhatsApp',
    valores: [{ texto: '+55 (41) 99919-1357', href: 'https://wa.me/5541999191357' }],
  },
];

export const endereco = 'Curitiba – Paraná – Brasil';

export const recado = 'Suas sugestões, dúvidas e comentários sobre nossos eventos são muito bem-vindos.';
