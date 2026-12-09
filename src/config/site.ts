export interface Product {
  id: string
  category: string
  name: string
  description: string
  price: string
  image: string
  /** Foto com fundo (sem recorte): o card mostra a imagem dentro de uma moldura. */
  framed?: boolean
}

export interface SiteConfig {
  theme: Record<'blue' | 'cream' | 'navy' | 'lime' | 'paleBlue', string>
  brand: { name: string; logo: string; footerWord: string }
  /** Faixa de demonstração. Apague o bloco inteiro no site de um cliente. */
  demo?: { message: string; whatsappMessage: string }
  links: {
    menu: string
    bakery: string
    order: string
    /** Encomendas grandes (festas, bandejas). */
    catering: string
    newsletter: string
    privacy: string
    terms: string
  }
  contact: { email: string; phone: string; whatsapp: string; instagram: string; maps: string }
  labels: { order: string; home: string; bakery: string; menu: string; openNavigation: string; closeNavigation: string; mainNavigation: string; cardStack: string; photoStack: string; carousel: string; card: string; photo: string; of: string; menuCategories: string; loadMore: string; freshCounter: string; newsletterEmail: string; newsletterPlaceholder: string; newsletterSubmit: string; legalPrivacy: string; legalTerms: string; contactPending: string; email: string; phone: string; whatsapp: string; instagram: string }
  hero: { lineOne: string; lineTwo: string; description: string; button: string; background: string; pastry: string; pastryAlt: string }
  story: { title: string[]; paragraphs: string[]; image: string; imageAlt: string; button: string }
  bestSellers: { title: string; description: string; button: string; products: Product[] }
  ordering: { title: string; description: string; cards: { title: string; description: string; image: string; button: string; href: string }[] }
  visit: { title: string; image: string; imageAlt: string; address: string; district: string; description: string; hours: { days: string; time: string }[]; button: string }
  faq: { title: string; button: string; items: { question: string; answer: string }[] }
  gallery: { title: string; button: string; images: { src: string; alt: string }[] }
  menu: { title: string[]; heroProduct: string; heroAlt: string; categories: { id: string; label: string; description: string; icon: string }[]; products: Product[] }
  notFound: { title: string[]; description: string; button: string; stickerAlt: string }
  bakery: { title: string[]; heroImage: string; heroAlt: string; story: { title: string[]; paragraphs: string[]; image: string; imageAlt: string }; process: { title: string[]; description: string; cards: { title: string; description: string; image: string }[] }; visit: { title: string[]; description: string; sticker: string; directions: string; menu: string } }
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

const brandName = 'Padaria Três Fornadas'

const contact = {
  email: '',
  phone: '+5547999518848',
  whatsapp: '5547999518848',
  instagram: '',
  maps: 'https://www.google.com/maps/search/?api=1&query=Bom+Retiro%2C+Joinville+-+SC',
}

const demo: SiteConfig['demo'] = {
  message: `Este é um site de demonstração. A ${brandName} é fictícia.`,
  whatsappMessage: 'Oi! Vi o modelo de site de padaria e quero um assim para o meu negócio.',
}

/** Link de WhatsApp com mensagem pronta. Sem número cadastrado, leva para a seção "Como pedir". */
export function whatsappLink(message: string): string {
  if (!contact.whatsapp) return '/#ordering-section'
  const override = (demo as SiteConfig['demo'])?.whatsappMessage
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(override ?? message)}`
}

const orderMessage = 'Oi! Quero fazer um pedido na Três Fornadas.'
const partyMessage = 'Oi! Quero encomendar para uma festa. Pode me passar as opções e os valores?'

const products = {
  paoFrances: { id: 'pao-frances', category: 'bread', name: 'Pão francês', price: `${price(19.9)}/kg`, description: 'Casca que estala e miolo macio. Sai às 6h, às 11h e às 16h.', image: image('product-pao-frances.webp'), framed: true },
  paoLeite: { id: 'pao-leite', category: 'bread', name: 'Pão de leite', price: price(13.9), description: 'Fofinho, levemente adocicado, em gomos fáceis de dividir.', image: image('product-pao-leite.webp') },
  paoCaseiro: { id: 'pao-caseiro', category: 'bread', name: 'Pão caseiro', price: price(15.9), description: 'Massa de leite, sovada à mão, do jeito que a vó fazia.', image: image('product-pao-caseiro.webp') },
  paoIntegral: { id: 'pao-integral', category: 'bread', name: 'Pão integral com sementes', price: price(17.9), description: 'Farinha integral, linhaça, girassol e gergelim.', image: image('product-pao-integral.webp') },
  cucaBanana: { id: 'cuca-banana', category: 'pastries', name: 'Cuca de banana', price: price(32), description: 'Massa amanteigada, banana madura e muita farofa de canela.', image: image('product-cuca-banana.webp'), framed: true },
  cucaUva: { id: 'cuca-uva', category: 'pastries', name: 'Cuca de uva', price: price(34), description: 'Uvas inteiras e farofa crocante. A favorita do sábado.', image: image('product-cuca-uva.webp'), framed: true },
  sonho: { id: 'sonho', category: 'pastries', name: 'Sonho de creme', price: price(7.5), description: 'Massa leve, recheio generoso de creme e açúcar por cima.', image: image('product-sonho.webp') },
  boloFuba: { id: 'bolo-fuba', category: 'pastries', name: 'Bolo de fubá', price: price(28), description: 'Bolo inteiro, úmido por dentro, para acompanhar o café da tarde.', image: image('product-bolo-fuba.webp'), framed: true },
  rosca: { id: 'rosca', category: 'pastries', name: 'Rosca trançada', price: price(22), description: 'Massa doce amanteigada, trançada à mão e pincelada com gema.', image: image('product-rosca.webp') },
  paoQueijo: { id: 'pao-queijo', category: 'savory', name: 'Pão de queijo (6 unidades)', price: price(12), description: 'Polvilho e queijo meia cura, assado na hora em que você pede.', image: image('product-pao-queijo.webp') },
  coxinha: { id: 'coxinha', category: 'savory', name: 'Coxinha de frango', price: price(8.5), description: 'Frango desfiado com tempero da casa e casquinha bem crocante.', image: image('product-coxinha.webp') },
  quibe: { id: 'quibe', category: 'savory', name: 'Quibe frito', price: price(7.5), description: 'Trigo e carne temperados com hortelã. Vai bem com uma gota de limão.', image: image('product-quibe.webp') },
  misto: { id: 'misto-quente', category: 'savory', name: 'Misto quente na chapa', price: price(12.9), description: 'Pão francês, presunto e queijo derretido, dourado na manteiga.', image: image('product-misto-quente.webp'), framed: true },
  cafe: { id: 'cafe-passado', category: 'drinks', name: 'Café passado', price: price(5), description: 'Coado no pano, de hora em hora. Pode pedir para levar.', image: image('product-cafe-passado.webp') },
  cappuccino: { id: 'cappuccino', category: 'drinks', name: 'Cappuccino', price: price(9), description: 'Café, leite vaporizado e uma pitada de canela.', image: image('product-cappuccino.webp') },
  suco: { id: 'suco-laranja', category: 'drinks', name: 'Suco de laranja', price: price(10), description: 'Laranja espremida na hora, sem açúcar e sem gelo, se preferir.', image: image('product-suco-laranja.webp'), framed: true },
} satisfies Record<string, Product>

export const site: SiteConfig = {
  theme: {
    blue: '#0944ba',
    cream: '#fff9ec',
    navy: '#102a56',
    lime: '#e5f36d',
    paleBlue: '#d6edff',
  },
  brand: { name: brandName, logo: image('logo.svg'), footerWord: 'FORNADAS' },
  demo,
  links: {
    menu: '/cardapio',
    bakery: '/nossa-padaria',
    order: whatsappLink(orderMessage),
    catering: whatsappLink(partyMessage),
    newsletter: '',
    privacy: '',
    terms: '',
  },
  contact,
  labels: {
    order: 'Faça seu pedido', home: 'Início', bakery: 'Nossa padaria', menu: 'Cardápio',
    openNavigation: 'Abrir menu', closeNavigation: 'Fechar menu', mainNavigation: 'Navegação principal',
    cardStack: 'Pilha de cartões', photoStack: 'Galeria de fotos', carousel: 'carrossel',
    card: 'Cartão', photo: 'Foto', of: 'de', menuCategories: 'Categorias do cardápio',
    loadMore: 'Ver mais', freshCounter: 'Acabou de sair do forno.',
    newsletterEmail: 'Endereço de e-mail', newsletterPlaceholder: 'seu@email.com',
    newsletterSubmit: 'QUERO RECEBER',
    legalPrivacy: 'Política de privacidade', legalTerms: 'Termos de uso', contactPending: 'Contato em breve',
    email: 'E-mail', phone: 'Telefone', whatsapp: 'WhatsApp', instagram: 'Instagram',
  },
  hero: {
    lineOne: 'Três fornadas,',
    lineTwo: 'todo dia.',
    description: 'Pão francês saindo às 6h, às 11h e às 16h, cuca de receita de família e café passado na hora, aqui no Bom Retiro.',
    button: 'Ver o cardápio',
    background: image('hero-background.webp'),
    pastry: image('hero-pao.webp'),
    pastryAlt: 'Pão caseiro dourado, de casca brilhante, recém-saído do forno',
  },
  story: {
    title: ['O pão sai quente.', 'A conversa também.'],
    paragraphs: [
      'A Três Fornadas é a padaria da esquina do Bom Retiro. Quem chega às 6h encontra o pão ainda estalando no cesto, o café pingando no coador e alguém do bairro contando a novidade do dia.',
      'Fazemos tudo aqui mesmo, em fornadas pequenas: pão francês três vezes por dia, cuca no fim de semana e salgado frito na hora do lanche. Se você vier sempre, a gente já separa o seu.',
    ],
    image: image('historia-padeiro.webp'),
    imageAlt: 'Padeiro cuidando do forno a lenha, com as brasas acesas',
    button: 'Conheça a padaria',
  },
  bestSellers: {
    title: 'Os que somem primeiro',
    description: 'Os pedidos de sempre da vizinhança. Chegue cedo, porque alguns acabam antes do almoço.',
    button: 'Ver o cardápio',
    products: [products.paoFrances, products.cucaBanana, products.coxinha, products.sonho, products.paoQueijo, products.cappuccino],
  },
  ordering: {
    title: 'Do balcão para a sua mesa',
    description: 'Escolha na hora, aqui na padaria, ou combine com a gente uma encomenda para o seu café ou a sua festa.',
    cards: [
      { title: 'Passe no balcão.', description: 'Pão quente nas três fornadas, cucas, salgados e café. É só chegar e escolher o que está na vitrine.', image: image('encomenda-balcao.webp'), button: 'Ver o cardápio', href: '/menu' },
      { title: 'Encomende pelo WhatsApp.', description: 'Bandejas de salgados, cucas inteiras e mesas de café para festas e reuniões. Peça com 48 horas de antecedência.', image: image('encomenda-festa.webp'), button: 'Chamar no WhatsApp', href: whatsappLink(partyMessage) },
    ],
  },
  visit: {
    title: 'Entra, que tá quentinho.',
    image: image('fachada.webp'),
    imageAlt: 'Vitrine de padaria com pães e salgados e plaquinhas de preço',
    address: 'Rua do Trigo, 300',
    district: 'Bom Retiro, Joinville (SC)',
    description: 'Fica no Bom Retiro, em Joinville. Tem mesinha para o café da manhã, estacionamento na rua e pão fresco o dia inteiro. Passe para dar um oi.',
    hours: [
      { days: 'Segunda a sexta', time: '6h às 20h' },
      { days: 'Sábado', time: '6h às 18h' },
      { days: 'Domingo', time: '7h às 12h' },
    ],
    button: 'Como chegar',
  },
  faq: {
    title: 'Perguntas de balcão.',
    button: 'Fazer encomenda',
    items: [
      { question: 'Que horas sai o pão quentinho?', answer: 'O pão francês sai em três fornadas: às 6h, às 11h e às 16h. Aos domingos, só a primeira, que dura até acabar.' },
      { question: 'Vocês fazem salgados para festa?', answer: 'Fazemos. Coxinha, quibe, pão de queijo e minissanduíches, em bandejas de 50 ou 100 unidades. Peça com 48 horas de antecedência pelo WhatsApp.' },
      { question: 'Dá para reservar uma cuca?', answer: 'Dá, sim. As cucas de banana e de uva saem de sexta a domingo. Mande uma mensagem até a véspera, e a sua fica separada no balcão.' },
      { question: 'Tem opção sem lactose ou sem glúten?', answer: 'Temos pão integral sem leite e algumas opções sem glúten às quartas e aos sábados. Pergunte no balcão, porque a cozinha é compartilhada.' },
    ],
  },
  gallery: {
    title: 'Do forno para o feed.',
    button: 'Siga no Instagram',
    images: [
      { src: image('galeria-1.webp'), alt: 'Pães recém-assados esfriando nas prateleiras de um carrinho de metal.' },
      { src: image('galeria-2.webp'), alt: 'Mãos sovando massa de pão sobre a bancada enfarinhada.' },
      { src: image('galeria-3.webp'), alt: 'Prato de pães de queijo ao lado de uma xícara de café.' },
      { src: image('galeria-4.webp'), alt: 'Cestos de pães de casca dourada na prateleira da padaria.' },
      { src: image('galeria-5.webp'), alt: 'Vitrine com pães doces e folhados.' },
    ],
  },
  menu: {
    title: ['O que tem', 'no balcão hoje.'],
    heroProduct: 'coxinha',
    heroAlt: 'Coxinha de frango dourada e crocante',
    categories: [
      { id: 'all', label: 'Tudo', description: 'O balcão inteiro, da primeira fornada ao café da tarde.', icon: sticker('menu-all.svg') },
      { id: 'bread', label: 'Pães', description: 'Do pão francês ao integral, feitos aqui todo dia.', icon: sticker('menu-bread.svg') },
      { id: 'pastries', label: 'Doces', description: 'Cucas, sonhos e bolos para adoçar a tarde.', icon: sticker('menu-pastries.svg') },
      { id: 'savory', label: 'Salgados', description: 'Fritos e assados na hora do lanche.', icon: sticker('menu-savory.svg') },
      { id: 'drinks', label: 'Bebidas', description: 'Café passado, cappuccino e suco espremido na hora.', icon: sticker('menu-drinks.svg') },
    ],
    products: [
      products.paoFrances, products.paoLeite, products.paoCaseiro, products.paoIntegral,
      products.cucaBanana, products.cucaUva, products.sonho, products.boloFuba, products.rosca,
      products.paoQueijo, products.coxinha, products.quibe, products.misto,
      products.cafe, products.cappuccino, products.suco,
    ],
  },
  notFound: {
    title: ['Essa fornada', 'não existe.'],
    description: 'O endereço que você abriu não está na nossa vitrine. Volte para o início e escolha um pão fresquinho.',
    button: 'Voltar para o início',
    stickerAlt: 'Adesivo de pão de queijo',
  },
  bakery: {
    title: ['Pão de bairro.', 'Gente conhecida.'],
    heroImage: image('nossa-padaria-hero.webp'),
    heroAlt: 'Rosca trançada dourada, com a casca brilhando',
    story: {
      title: ['Uma padaria', 'de esquina.'],
      image: image('nossa-padaria-historia.webp'),
      imageAlt: 'Mãos sovando a massa ao lado de uma tigela',
      paragraphs: [
        'A Três Fornadas começou com um forno, uma batedeira e uma receita de cuca que veio de família. O bairro foi chegando, pedindo mais pão, e a gente foi aumentando as fornadas.',
        'Hoje somos uma equipe pequena que acorda antes do sol. Fazemos a massa aqui, conhecemos os clientes pelo nome e sabemos quem leva cinco pães e quem só vem pelo sonho de sexta.',
      ],
    },
    process: {
      title: ['Fermento, forno', 'e madrugada.'],
      description: 'Às 4h a primeira massa já está descansando. O resto é paciência, mão na massa e o forno no ponto certo.',
      cards: [
        { title: 'Massa feita aqui', description: 'Farinha, água, sal e fermento, pesados e sovados na própria padaria. Nada chega pronto.', image: image('processo-1.webp') },
        { title: 'Tempo de descanso', description: 'A massa cresce no seu tempo. É isso que deixa o miolo leve e a casca fininha.', image: image('processo-2.webp') },
        { title: 'Três vezes ao dia', description: 'Às 6h, às 11h e às 16h, o cesto volta a encher. Por isso o pão está sempre quente.', image: image('processo-3.webp') },
      ],
    },
    visit: {
      title: ['Passe amanhã cedo.', 'A primeira fornada sai às 6h.'],
      description: 'Venha tomar um café, levar o pão do dia ou conhecer a cuca de sábado. O balcão está sempre aberto para um dedo de prosa.',
      sticker: sticker('pao-frances-sticker.svg'),
      directions: 'Como chegar',
      menu: 'Ver o cardápio',
    },
  },
  decorations: {
    heroClub: sticker('selo-clube-fornada.svg'),
    heroCroissant: sticker('cuca-sticker.svg'),
    ribbon: {
      wide: { back: sticker('ribbon-wide-back.svg'), front: sticker('ribbon-wide-front.svg') },
      large: { back: sticker('ribbon-large-back.svg'), front: sticker('ribbon-large-front.svg') },
      small: { back: sticker('ribbon-small-back.svg'), front: sticker('ribbon-small-front.svg') },
      mid: { back: sticker('ribbon-mid-back.svg'), front: sticker('ribbon-mid-front.svg') },
      tablet: { back: sticker('ribbon-tablet-back.svg'), front: sticker('ribbon-tablet-front.svg') },
      phone: { back: sticker('ribbon-phone-back.svg'), front: sticker('ribbon-phone-front.svg') },
    },
    storyPretzel: sticker('pao-queijo-sticker.svg'),
    ticker: [
      sticker('selo-clube-fornada.svg'), sticker('pao-queijo-sticker.svg'),
      sticker('cuca-sticker.svg'), sticker('rolling-pin-sticker.svg'),
      sticker('bag-sticker.svg'), sticker('sonho-sticker.svg'),
      sticker('pao-frances-sticker.svg'), sticker('ticker-coffee.svg'), sticker('ticker-butter.svg'),
    ],
    galleryBackground: sticker('trigo-illustration.svg'),
    productBackdrop: image('product-backdrop.webp'),
    interiorHeroBackground: image('interior-hero-background.webp'),
    footer: {
      bread: image('footer-pao.webp'),
      cookie: image('footer-cuca.webp'),
      pastry: image('footer-sonho.webp'),
      bag: image('footer-sacola.webp'),
      club: image('footer-selo.webp'),
    },
  },
  footer: {
    navigation: 'Navegação',
    connect: 'Contato',
    visit: 'Endereço',
    signup: 'Receba o aviso da cuca de sábado.',
    credit: `© 2026 ${brandName} · Modelo Maré Studio`,
    hours: ['Seg. a sex., 6h às 20h', 'Sáb., 6h às 18h', 'Dom., 7h às 12h'],
  },
}
