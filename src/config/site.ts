import type { SiteConfig } from './tipos'


export const site: SiteConfig = {
  tema: {
    kraft: '#d9be91',
    carimbo: '#1d4b5a',
    miolo: '#fbf5e8',
    casca: '#6e3510',
    gema: '#f0b13a',
    tinta: '#24180f',
  },
  marca: { nome: 'Padaria Três Fornadas', cidade: 'Joinville', desde: '1998' },
  contato: {
    whatsapp: '5547999518848',
    mensagemWhatsapp: 'Oi! Quero fazer um pedido.',
    telefone: '(47) 99951-8848',
    instagram: 'tresfornadas',
    endereco: 'Rua do Trigo, 300',
    bairroCidade: 'Joinville, SC',
  },
  seo: {
    titulo: 'Padaria Três Fornadas | Pão quente três vezes por dia em Joinville',
    descricao: 'Pão francês, cuca, sonho e salgados saindo do forno às 6h, às 10h30 e às 16h30. Peça pelo WhatsApp e retire no balcão.',
    imagemOg: '/og.png',
    url: 'https://padaria-template.pages.dev',
  },
  hero: {
    titulo: 'Pão quente três vezes por dia.',
    texto: 'Às 6h, às 10h30 e às 16h30 o forno abre e o balcão enche de novo. Mande seu pedido pelo WhatsApp e passe só para buscar.',
    botao: 'Pedir pelo WhatsApp',
  },
  fornadas: [
    { hora: '06:00', oQueSai: 'Pão francês, pão de milho e cuca' },
    { hora: '10:30', oQueSai: 'Salgados assados e pão de queijo' },
    { hora: '16:30', oQueSai: 'Pão francês e sonho recheado' },
  ],
  horarios: [
    { dias: [1, 2, 3, 4, 5], rotulo: 'Segunda a sexta', abre: '06:00', fecha: '20:00' },
    { dias: [6], rotulo: 'Sábado', abre: '06:00', fecha: '18:00' },
    { dias: [0], rotulo: 'Domingo', abre: '07:00', fecha: '12:00' },
  ],
  semFornada: [0],
  cardapio: {
    titulo: 'Hoje no balcão',
    texto: 'Os preços valem para o balcão e para o pedido pelo WhatsApp. O que acabar volta na próxima fornada.',
    categorias: [
      { id: 'paes', nome: 'Pães' },
      { id: 'doces', nome: 'Doces e cucas' },
      { id: 'salgados', nome: 'Salgados' },
      { id: 'bebidas', nome: 'Café e bebidas' },
    ],
    produtos: [
      { nome: 'Pão francês', descricao: 'Casca fina que estala, miolo leve.', preco: 16.9, unidade: 'kg', categoria: 'paes', destaque: true },
      { nome: 'Pão de milho', descricao: 'Com fubá e um toque de erva-doce.', preco: 12, unidade: 'un', categoria: 'paes' },
      { nome: 'Pão integral de fermentação natural', descricao: 'Fermentado por 18 horas.', preco: 22, unidade: 'un', categoria: 'paes' },
      { nome: 'Pão caseiro', descricao: 'Macio, para torrada e sanduíche.', preco: 14, unidade: 'un', categoria: 'paes' },
      { nome: 'Cuca de banana', descricao: 'Receita da família, com farofa de canela por cima.', preco: 32, unidade: 'inteira', categoria: 'doces', destaque: true },
      { nome: 'Cuca de uva', descricao: 'Uva Niágara e farofa amanteigada.', preco: 34, unidade: 'inteira', categoria: 'doces' },
      { nome: 'Sonho de creme', descricao: 'Recheado na hora, com açúcar por fora.', preco: 6.5, unidade: 'un', categoria: 'doces', destaque: true },
      { nome: 'Bolo de fubá', descricao: 'Com goiabada no meio.', preco: 7, unidade: 'fatia', categoria: 'doces' },
      { nome: 'Strudel de maçã', descricao: 'Massa fina, maçã, canela e passas.', preco: 9, unidade: 'fatia', categoria: 'doces' },
      { nome: 'Pão de queijo', descricao: 'Feito com queijo canastra.', preco: 3.5, unidade: 'un', categoria: 'salgados', destaque: true },
      { nome: 'Coxinha de frango', descricao: 'Frango desfiado com requeijão.', preco: 7.5, unidade: 'un', categoria: 'salgados' },
      { nome: 'Esfiha de carne', descricao: 'Assada, massa fina.', preco: 6.5, unidade: 'un', categoria: 'salgados' },
      { nome: 'Enroladinho de salsicha', preco: 6, unidade: 'un', categoria: 'salgados' },
      { nome: 'Café passado', descricao: 'Coado na hora, xícara grande.', preco: 5, categoria: 'bebidas', destaque: true },
      { nome: 'Pingado', preco: 6.5, categoria: 'bebidas' },
      { nome: 'Cappuccino da casa', preco: 9, categoria: 'bebidas' },
      { nome: 'Suco de laranja', descricao: 'Espremido na hora, 400 ml.', preco: 10, categoria: 'bebidas' },
    ],
  },
  encomendas: {
    titulo: 'Encomendas para festa e café da firma',
    texto: 'Cuca inteira, cento de salgado, bandeja de pão de queijo e torta para aniversário. Pedidos com pelo menos 48 horas de antecedência.',
    passos: [
      { titulo: 'Escolha', texto: 'Veja o cardápio e decida o que vai e quanto.' },
      { titulo: 'Mande no WhatsApp', texto: 'Diga a data, o horário de retirada e a quantidade. Confirmamos o valor na hora.' },
      { titulo: 'Retire quentinho', texto: 'Separamos tudo da fornada mais próxima do seu horário.' },
    ],
    exemplos: ['Cento de salgados', 'Cuca inteira', 'Bandeja de pão de queijo', 'Torta de aniversário', 'Café colonial para a firma'],
    botao: 'Fazer uma encomenda',
    mensagemWhatsapp: 'Oi! Quero fazer uma encomenda para o dia ',
  },
  sobre: {
    titulo: 'A padaria da esquina desde 1998',
    paragrafos: [
      'A Três Fornadas começou com um forno a lenha e a receita de cuca da avó. Hoje o forno é outro, mas a cuca é a mesma.',
      'A massa descansa de um dia para o outro e o pão sai três vezes, para ninguém precisar escolher entre pão quente de manhã e pão quente no fim da tarde.',
    ],
    assinatura: 'Família Becker',
  },
  duvidas: {
    titulo: 'Dúvidas',
    itens: [
      { pergunta: 'Dá para reservar pão da fornada?', resposta: 'Dá. Mande pelo WhatsApp até meia hora antes da fornada e separamos no seu nome.' },
      { pergunta: 'Vocês entregam?', resposta: 'Entregamos encomendas acima de R$ 80 nos bairros próximos. Pedidos menores são para retirar no balcão.' },
      { pergunta: 'Tem opção sem glúten ou sem lactose?', resposta: 'Temos pão de queijo sem lactose sob encomenda. A cozinha usa farinha de trigo, então não garantimos ausência de traços de glúten.' },
      { pergunta: 'Quais formas de pagamento?', resposta: 'Pix, cartão de débito e crédito e dinheiro. Encomendas são confirmadas com 50% no Pix.' },
    ],
  },
  rodape: { credito: 'Site feito por Arthur e Renan, de Joinville' },
  demonstracao: {
    aviso: 'Este é um site de demonstração. A Padaria Três Fornadas é fictícia.',
    mensagemWhatsapp: 'Oi! Vi o modelo de site de padaria e quero um assim para o meu negócio.',
  },
}
