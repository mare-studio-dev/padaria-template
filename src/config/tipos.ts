// Tipos do config. O config é só dados: trocar por cliente = trocar src/config/site.ts e as fotos.
export interface Imagem {
  src: string
  alt: string
}

export type IdCategoria = 'paes' | 'doces' | 'salgados' | 'bebidas'

export interface Produto {
  nome: string
  descricao?: string
  /** em reais, ex.: 6.5 */
  preco: number
  /** "un", "kg", "fatia", "inteira"... aparece depois do preço */
  unidade?: string
  categoria: IdCategoria
  foto?: Imagem
  /** aparece na seção "Hoje no balcão" da página inicial */
  destaque?: boolean
}

export interface Fornada {
  /** "06:00" */
  hora: string
  /** o que sai nessa fornada */
  oQueSai: string
}

export interface Horario {
  /** 0 = domingo ... 6 = sábado */
  dias: number[]
  rotulo: string
  abre: string
  fecha: string
}

export interface SiteConfig {
  tema: { kraft: string; carimbo: string; miolo: string; casca: string; gema: string; tinta: string }
  marca: { nome: string; cidade: string; desde?: string }
  contato: {
    /** só dígitos, com DDI e DDD: 5547999999999 */
    whatsapp: string
    mensagemWhatsapp: string
    telefone?: string
    instagram?: string
    email?: string
    endereco: string
    bairroCidade: string
    /** link do Google Maps */
    mapa?: string
  }
  seo: { titulo: string; descricao: string; imagemOg: string; url: string }
  hero: { titulo: string; texto: string; botao: string }
  fornadas: Fornada[]
  horarios: Horario[]
  /** dias em que as fornadas não acontecem (0 = domingo) */
  semFornada?: number[]
  cardapio: {
    titulo: string
    texto: string
    categorias: { id: IdCategoria; nome: string }[]
    produtos: Produto[]
  }
  encomendas: {
    titulo: string
    texto: string
    passos: { titulo: string; texto: string }[]
    exemplos: string[]
    botao: string
    mensagemWhatsapp: string
  }
  sobre: { titulo: string; paragrafos: string[]; foto?: Imagem; assinatura?: string }
  duvidas: { titulo: string; itens: { pergunta: string; resposta: string }[] }
  rodape: { credito: string }
  /** Para o modelo da vitrine: troca todas as mensagens de WhatsApp por esta e mostra uma faixa de aviso. Tirar no site do cliente. */
  demonstracao?: { aviso: string; mensagemWhatsapp: string }
}
