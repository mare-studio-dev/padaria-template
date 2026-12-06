export interface Product {
  id: string
  category: string
  name: string
  description: string
  price: string
  image: string
}

export interface SiteConfig {
  theme: Record<'blue' | 'cream' | 'navy' | 'lime' | 'paleBlue', string>
  brand: { name: string; logo: string; footerWord: string }
  links: {
    menu: string
    bakery: string
    order: string
    privacy: string
    terms: string
  }
  contact: { email: string; phone: string; whatsapp: string; instagram: string; maps: string }
  labels: { order: string; home: string; bakery: string; menu: string; openNavigation: string; closeNavigation: string; mainNavigation: string; cardStack: string; photoStack: string; carousel: string; card: string; photo: string; of: string; menuCategories: string; loadMore: string; freshCounter: string; newsletterEmail: string; newsletterPlaceholder: string; newsletterSubmit: string; newsletterUnavailable: string; legalPrivacy: string; legalTerms: string; contactPending: string }
  hero: { lineOne: string; lineTwo: string; description: string; button: string; background: string; pastry: string }
  story: { title: string[]; paragraphs: string[]; image: string; button: string }
  bestSellers: { title: string; description: string; button: string; products: Product[] }
  ordering: { title: string; description: string; cards: { title: string; description: string; image: string; button: string; href: string }[] }
  visit: { title: string; image: string; address: string; description: string; hours: { days: string; time: string }[]; button: string }
  faq: { title: string; button: string; items: { question: string; answer: string }[] }
  gallery: { title: string; button: string; images: { src: string; alt: string }[] }
  menu: { title: string[]; categories: { id: string; label: string; description: string; icon: string }[]; products: Product[] }
  bakery: { title: string[]; heroImage: string; story: { title: string[]; paragraphs: string[]; image: string }; process: { title: string[]; description: string; cards: { title: string; description: string; image: string }[] }; visit: { title: string[]; description: string; sticker: string; directions: string; menu: string } }
  decorations: {
    heroClub: string
    heroCroissant: string
    ribbon: Record<'wide' | 'large' | 'small' | 'mid' | 'tablet' | 'phone', { back: string; front: string }>
    storyPretzel: string
    ticker: string[]
    galleryBackground: string
    productBackdrop: string
    interiorHeroBackground: string
    footer: { bread: string; cookie: string; pastry: string; bag: string; club: string }
  }
  footer: { navigation: string; connect: string; visit: string; signup: string; credit: string; hours: string[] }
}

const image = (name: string) => `/assets/images/${name}`
const sticker = (name: string) => `/assets/stickers/${name}`
const price = (value: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)
const contact = { email: '', phone: '', whatsapp: '', instagram: '', maps: '' }

export const site: SiteConfig = {
  theme: {
    blue: '#0944ba',
    cream: '#fff9ec',
    navy: '#102a56',
    lime: '#e5f36d',
    paleBlue: '#d6edff',
  },
  brand: { name: 'Sunday Crumb', logo: image('logo.svg'), footerWord: 'CRUMB' },
  links: {
    menu: '/menu',
    bakery: '/our-bakery',
    order: '/#ordering-section',
    privacy: '',
    terms: '',
  },
  contact,
  labels: {
    order: 'Faça sua encomenda', home: 'Início', bakery: 'Nossa padaria', menu: 'Cardápio',
    openNavigation: 'Abrir menu', closeNavigation: 'Fechar menu', mainNavigation: 'Navegação principal',
    cardStack: 'Pilha de cartões', photoStack: 'Galeria de fotos', carousel: 'carrossel',
    card: 'Cartão', photo: 'Foto', of: 'de', menuCategories: 'Categorias do cardápio',
    loadMore: 'Ver mais', freshCounter: 'Saindo do forno.',
    newsletterEmail: 'Endereço de e-mail', newsletterPlaceholder: 'seu@email.com',
    newsletterSubmit: 'CADASTRAR', newsletterUnavailable: 'Cadastro indisponível por enquanto.',
    legalPrivacy: 'Política de privacidade', legalTerms: 'Termos e condições', contactPending: 'Contato em breve',
  },
  hero: {
    lineOne: 'Casquinha crocante,',
    lineTwo: 'alegria de sobra.',
    description: 'Uma padaria de bairro com pães de fermentação lenta, doces amanteigados e bons motivos para dar uma passadinha.',
    button: 'Explore o cardápio',
    background: image('hero-background.png'),
    pastry: image('hero-croissant.png'),
  },
  story: {
    title: ['Um pouco de farinha.', 'Muito de domingo.'],
    paragraphs: [
      'Somos a Sunday Crumb, uma padaria de bairro para manhãs sem pressa, cafés rápidos e aquele doce que não sai da cabeça.',
      'Damos tempo à massa, caprichamos na casca dos pães e sempre guardamos uma surpresa no balcão. Venha pelo seu favorito. Saia com um novo.',
    ],
    image: image('baker.png'),
    button: 'Nossa padaria',
  },
  bestSellers: {
    title: 'Os queridinhos da casa',
    description: 'Camadas douradas. Miolo macio. Bons motivos para voltar sempre.',
    button: 'Explore o cardápio',
    products: [
      { id: 'olive-loaf', category: 'bread', name: 'Pão de azeitona e alecrim', description: 'Fermentação lenta, azeitonas e alecrim.', price: price(9.5), image: image('product-olive-loaf.png') },
      { id: 'pain-au-chocolat', category: 'pastry', name: 'Pain au chocolat', description: 'Massa folhada com duas barras de chocolate amargo.', price: price(5.5), image: image('product-pain-au-chocolat.png') },
      { id: 'spinach-feta', category: 'savoury', name: 'Folhado de espinafre e feta', description: 'Massa dourada, espinafre e queijo feta cremoso.', price: price(6.5), image: image('product-spinach-feta.png') },
      { id: 'tomato-toastie', category: 'savoury', name: 'Tostado de tomate e queijo', description: 'Pão de fermentação natural, tomate e cheddar derretido.', price: price(9), image: image('product-tomato-toastie.png') },
      { id: 'butter-croissant', category: 'pastry', name: 'Croissant de manteiga', description: 'Camadas douradas e um interior bem amanteigado.', price: price(4.5), image: image('product-butter-croissant.png') },
      { id: 'cookie', category: 'cookie', name: 'Cookie de chocolate', description: 'Bordas crocantes, centro macio e pedaços de chocolate.', price: price(3.5), image: image('product-cookie.png') },
    ],
  },
  ordering: {
    title: 'Como pedir',
    description: 'Passe para escolher os quitutes do dia ou planeje uma encomenda maior.',
    cards: [
      { title: 'Visite a padaria.', description: 'Passe para buscar pães, doces e café fresquinhos. Escolha no balcão enquanto houver fornada.', image: image('order-visit.webp'), button: 'Ver o cardápio', href: '/menu' },
      { title: 'Encomendas maiores.', description: 'Planeje com pelo menos 48 horas de antecedência. Informe a data e a quantidade de pessoas para combinarmos os detalhes.', image: image('order-large.webp'), button: 'Fale sobre sua encomenda', href: contact.email ? `mailto:${contact.email}?subject=Encomenda` : '' },
    ],
  },
  visit: {
    title: 'Pode entrar.',
    image: image('storefront.jpg'),
    address: 'Endereço em breve',
    description: 'Um café pela manhã, um doce quentinho e um pão para levar. A gente se vê no balcão.',
    hours: [
      { days: 'Terça a sexta', time: '7h às 15h' },
      { days: 'Sábado e domingo', time: '8h às 14h' },
      { days: 'Segunda-feira', time: 'Fechado' },
    ],
    button: 'Como chegar',
  },
  faq: {
    title: 'Dúvidas que sempre aparecem.',
    button: 'Como encomendar',
    items: [
      { question: 'Preciso encomendar antes?', answer: 'Pode passar para escolher pães, doces e café do dia. Para caixas para compartilhar, peça com pelo menos 48 horas de antecedência e aguarde a confirmação da padaria.' },
      { question: 'Posso retirar uma caixa de doces?', answer: 'Sim. As caixas para compartilhar têm 6 ou 12 unidades. Consulte a disponibilidade, o valor e o horário de retirada antes de confirmar.' },
      { question: 'Vou encontrar meu favorito?', answer: 'O balcão muda ao longo do dia. Se quiser um produto específico, vale consultar a equipe antes de sair de casa.' },
      { question: 'E se eu tiver restrições alimentares?', answer: 'Converse com a equipe sobre os ingredientes antes de pedir. Ela pode ajudar com as opções disponíveis no dia.' },
    ],
  },
  gallery: {
    title: 'Siga as migalhas.',
    button: 'Acompanhe no Instagram',
    images: [
      { src: image('gallery-1.webp'), alt: 'Amigos dividindo doces de canela e café.' },
      { src: image('gallery-2.png'), alt: 'Padeiro embrulhando um pão fresco em papel azul no balcão.' },
      { src: image('gallery-3.webp'), alt: '' },
      { src: image('gallery-4.webp'), alt: '' },
      { src: image('gallery-5.webp'), alt: '' },
    ],
  },
  menu: {
    title: ['Escolha seu', 'momento feliz.'],
    categories: [
      { id: 'all', label: 'Tudo', description: 'Tudo feito para deixar o dia mais gostoso.', icon: sticker('menu-all.svg') },
      { id: 'bread', label: 'Pães', description: 'Massa sem pressa, casca crocante. Pão de todo dia.', icon: sticker('menu-bread.svg') },
      { id: 'pastries', label: 'Doces', description: 'Camadas douradas, espirais macias e muita coisa boa.', icon: sticker('menu-pastries.svg') },
      { id: 'savory', label: 'Salgados', description: 'Um toque de sal, uma casquinha dourada. Almoço resolvido.', icon: sticker('menu-savory.svg') },
      { id: 'drinks', label: 'Bebidas', description: 'A companhia perfeita para seu doce. Quente ou gelada.', icon: sticker('menu-drinks.svg') },
    ],
    products: [
      { id: 'seeded-sourdough', category: 'bread', name: 'Pão de fermentação natural com sementes', price: price(9), description: 'Casca dourada, miolo macio, gergelim e sementes de abóbora.', image: image('product-seeded-sourdough.png') },
      { id: 'everyday-baguette', category: 'bread', name: 'Baguete do dia', price: price(5), description: 'Casca crocante, miolo aerado. Feita para passar manteiga.', image: image('product-everyday-baguette.png') },
      { id: 'olive-loaf', category: 'bread', name: 'Pão de azeitona e alecrim', price: price(9.5), description: 'Fermentação lenta, azeitonas e alecrim.', image: image('product-olive-loaf.png') },
      { id: 'pain-au-chocolat', category: 'pastries', name: 'Pain au chocolat', price: price(5.5), description: 'Massa folhada com duas barras de chocolate amargo.', image: image('product-pain-au-chocolat.png') },
      { id: 'almond-croissant', category: 'pastries', name: 'Croissant de amêndoas', price: price(6), description: 'Creme de amêndoas, lâminas tostadas e açúcar polvilhado.', image: image('product-almond-croissant.png') },
      { id: 'lemon-slice', category: 'pastries', name: 'Fatia de bolo de limão', price: price(4.5), description: 'Bolo macio com cobertura cítrica.', image: image('product-lemon-slice.png') },
      { id: 'cheddar-twist', category: 'savory', name: 'Torcido de cheddar', price: price(4.5), description: 'Massa folhada torcida com cheddar marcante.', image: image('product-cheddar-twist.png') },
      { id: 'spinach-feta', category: 'savory', name: 'Folhado de espinafre e feta', price: price(6.5), description: 'Massa dourada, espinafre e queijo feta cremoso.', image: image('product-spinach-feta.png') },
      { id: 'tomato-toastie', category: 'savory', name: 'Tostado de tomate e queijo', price: price(9), description: 'Pão de fermentação natural, tomate e cheddar derretido.', image: image('product-tomato-toastie.png') },
      { id: 'cold-brew', category: 'drinks', name: 'Café extraído a frio', price: price(4.5), description: 'Extração lenta sobre gelo. Suave e cheio de sabor.', image: image('product-cold-brew.png') },
      { id: 'butter-croissant', category: 'pastries', name: 'Croissant de manteiga', price: price(4.5), description: 'Camadas douradas e um interior bem amanteigado.', image: image('product-butter-croissant.png') },
      { id: 'cinnamon-bun', category: 'pastries', name: 'Pãozinho de canela', price: price(5), description: 'Espiral macia de canela com cobertura de baunilha.', image: image('product-cinnamon-bun.png') },
      { id: 'cookie', category: 'pastries', name: 'Cookie de chocolate', price: price(3.5), description: 'Bordas crocantes, centro macio e pedaços de chocolate.', image: image('product-cookie.png') },
      { id: 'country-sourdough', category: 'bread', name: 'Pão rústico de fermentação natural', price: price(8), description: 'Casca crocante e miolo leve e aerado.', image: image('product-country-sourdough.png') },
      { id: 'tomato-focaccia', category: 'savory', name: 'Focaccia de tomate e alecrim', price: price(6.5), description: 'Massa aerada com tomate, alecrim e azeite.', image: image('product-tomato-focaccia.png') },
      { id: 'flat-white', category: 'drinks', name: 'Flat white', price: price(4), description: 'Espresso com leite cremoso e textura delicada.', image: image('product-flat-white.png') },
      { id: 'espresso', category: 'drinks', name: 'Espresso', price: price(3), description: 'Café intenso com crema dourada.', image: image('product-espresso.png') },
      { id: 'iced-latte', category: 'drinks', name: 'Latte gelado', price: price(4.5), description: 'Espresso e leite gelado com gelo.', image: image('product-iced-latte.png') },
    ],
  },
  bakery: {
    title: ['Pão gostoso.', 'Boa companhia.'],
    heroImage: image('bakery-hero-loaf.png'),
    story: {
      title: ['A padaria de', 'todo dia.'],
      image: image('bakery-story.jpg'),
      paragraphs: [
        'A Sunday Crumb nasceu de uma ideia simples: uma boa padaria faz parte do seu dia. O café no caminho. O pão debaixo do braço. O doce para dividir.',
        'Somos uma equipe pequena que põe a mão na massa, cuida do forno e enche o balcão de coisas que levaríamos para casa. Gostamos de conhecer seu pedido de sempre e ajudar você a descobrir um novo favorito.',
      ],
    },
    process: {
      title: ['Mais paciência.', 'Melhor pão.'],
      description: 'Da primeira dobra à casca dourada, cada fornada recebe o tempo e o cuidado que merece.',
      cards: [
        { title: 'Tempo para a massa', description: 'Deixamos a massa descansar e modelamos cada fornada à mão. A boa casca começa antes do forno.', image: image('bakery-process-1.png') },
        { title: 'Cuidado em cada dobra', description: 'Uma boa dobra, o corte certo e o tempo no forno. Cada detalhe conta.', image: image('bakery-process-2.png') },
        { title: 'Fresquinho no balcão', description: 'Pão para o jantar. Um doce para agora. Fornadas frescas para todos os dias.', image: image('bakery-process-3.png') },
      ],
    },
    visit: {
      title: ['Venha pelo de sempre.', 'Descubra um novo favorito.'],
      description: 'Passe no balcão para buscar pães, doces e café fresquinhos. Veja o que saiu do forno e venha nos visitar.',
      sticker: sticker('ticker-cookie.svg'),
      directions: 'Visite a padaria',
      menu: 'Explore o cardápio',
    },
  },
  decorations: {
    heroClub: sticker('crumb-club.svg'),
    heroCroissant: sticker('croissant-sticker.svg'),
    ribbon: {
      wide: { back: sticker('ribbon-wide-back.svg'), front: sticker('ribbon-wide-front.svg') },
      large: { back: sticker('ribbon-large-back.svg'), front: sticker('ribbon-large-front.svg') },
      small: { back: sticker('ribbon-small-back.svg'), front: sticker('ribbon-small-front.svg') },
      mid: { back: sticker('ribbon-mid-back.svg'), front: sticker('ribbon-mid-front.svg') },
      tablet: { back: sticker('ribbon-tablet-back.svg'), front: sticker('ribbon-tablet-front.svg') },
      phone: { back: sticker('ribbon-phone-back.svg'), front: sticker('ribbon-phone-front.svg') },
    },
    storyPretzel: sticker('pretzel-sticker.svg'),
    ticker: [
      sticker('crumb-club.svg'), sticker('pretzel-sticker.svg'),
      sticker('croissant-sticker.svg'), sticker('rolling-pin-sticker.svg'),
      sticker('bag-sticker.svg'), sticker('sticker-4230726868.svg'),
      sticker('ticker-cookie.svg'), sticker('ticker-coffee.svg'), sticker('ticker-butter.svg'),
    ],
    galleryBackground: sticker('bread-illustration.svg'),
    productBackdrop: image('product-backdrop.png'),
    interiorHeroBackground: image('interior-hero-background.png'),
    footer: {
      bread: image('footer-extra.webp'),
      cookie: image('footer-pastry.webp'),
      pastry: image('footer-bread.webp'),
      bag: image('footer-cookie.webp'),
      club: image('footer-club.webp'),
    },
  },
  footer: {
    navigation: 'Navegação',
    connect: 'Contato',
    visit: 'Visite-nos',
    signup: 'Receba uma dose de alegria.',
    credit: '© 2026 Sunday Crumb · Template Maré Studio',
    hours: [],
  },
}
