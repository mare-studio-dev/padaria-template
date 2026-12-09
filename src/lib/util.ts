import type { Fornada, SiteConfig } from '../config/tipos'

export function linkWhatsApp(site: SiteConfig, mensagem?: string): string {
  const texto = site.demonstracao?.mensagemWhatsapp ?? mensagem ?? site.contato.mensagemWhatsapp
  return `https://wa.me/${site.contato.whatsapp}?text=${encodeURIComponent(texto)}`
}

const real = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
export const formatarPreco = (valor: number) => real.format(valor)

/** "06:00" -> "6h", "16:30" -> "16h30" */
export function horaCurta(hora: string): string {
  const [h, m] = hora.split(':')
  return `${Number(h)}h${m === '00' ? '' : m}`
}

const emMinutos = (hora: string) => {
  const [h, m] = hora.split(':').map(Number)
  return h * 60 + m
}

export interface ProximaFornada {
  fornada: Fornada
  /** 0 = hoje, 1 = amanhã, ... */
  emDias: number
  /** minutos até a fornada, só quando é hoje */
  faltam?: number
}

export function proximaFornada(site: SiteConfig, agora = new Date()): ProximaFornada | null {
  const ordenadas = [...site.fornadas].sort((a, b) => emMinutos(a.hora) - emMinutos(b.hora))
  if (!ordenadas.length) return null
  const semFornada = site.semFornada ?? []
  const minutoAgora = agora.getHours() * 60 + agora.getMinutes()
  for (let emDias = 0; emDias < 8; emDias++) {
    const dia = (agora.getDay() + emDias) % 7
    if (semFornada.includes(dia)) continue
    const candidatas = emDias === 0 ? ordenadas.filter(f => emMinutos(f.hora) > minutoAgora) : ordenadas
    if (candidatas.length) {
      const fornada = candidatas[0]
      return { fornada, emDias, faltam: emDias === 0 ? emMinutos(fornada.hora) - minutoAgora : undefined }
    }
  }
  return null
}

export function duracao(minutos: number): string {
  if (minutos < 60) return `${minutos} min`
  const h = Math.floor(minutos / 60)
  const m = minutos % 60
  return m ? `${h}h${String(m).padStart(2, '0')}` : `${h}h`
}

const nomesDias = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado']
export const nomeDoDia = (dia: number) => nomesDias[dia]
