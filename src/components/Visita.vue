<script setup lang="ts">
import { site } from '../config/site'
import { linkWhatsApp } from '../lib/util'
import { horaCurta } from '../lib/util'

const hoje = new Date().getDay()
const c = site.contato
</script>

<template>
  <section id="visite" aria-labelledby="visite-titulo" class="papel">
    <div class="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2">
      <div>
        <h2 id="visite-titulo" class="titulo text-5xl md:text-6xl">Onde fica</h2>
        <address class="mt-6 text-xl not-italic">
          {{ c.endereco }}<br />{{ c.bairroCidade }}
        </address>
        <div class="mt-8 flex flex-wrap gap-3">
          <a v-if="c.mapa" :href="c.mapa" target="_blank" rel="noopener" class="botao border-2 border-tinta bg-miolo text-tinta">Abrir no mapa</a>
          <a :href="linkWhatsApp(site)" target="_blank" rel="noopener" class="botao bg-carimbo text-miolo">Chamar no WhatsApp</a>
        </div>
        <ul class="mt-8 space-y-1">
          <li v-if="c.telefone">Telefone: <a :href="`tel:+${c.whatsapp}`" class="font-semibold underline underline-offset-4">{{ c.telefone }}</a></li>
          <li v-if="c.instagram">Instagram: <a :href="`https://instagram.com/${c.instagram}`" target="_blank" rel="noopener" class="font-semibold underline underline-offset-4">@{{ c.instagram }}</a></li>
          <li v-if="c.email">E-mail: <a :href="`mailto:${c.email}`" class="font-semibold underline underline-offset-4">{{ c.email }}</a></li>
        </ul>
      </div>
      <div class="self-start rounded-lg border-2 border-tinta bg-miolo">
        <h3 class="titulo border-b-2 border-tinta px-5 py-3 text-2xl">Horário</h3>
        <dl class="divide-y-2 divide-dashed divide-tinta/20 px-5">
          <div v-for="h in site.horarios" :key="h.rotulo" class="flex items-baseline gap-2 py-3" :class="h.dias.includes(hoje) ? 'font-semibold' : ''">
            <dt>{{ h.rotulo }}<span v-if="h.dias.includes(hoje)" class="ml-2 rounded bg-gema px-1.5 py-0.5 text-sm">hoje</span></dt>
            <span class="pontilhado" aria-hidden="true" />
            <dd class="tabular-nums">{{ horaCurta(h.abre) }} às {{ horaCurta(h.fecha) }}</dd>
          </div>
        </dl>
        <p v-if="site.semFornada?.length" class="border-t-2 border-tinta px-5 py-3 text-[.95rem] text-tinta/75">Aos domingos não tem fornada: o balcão abre com o pão do sábado à noite.</p>
      </div>
    </div>
  </section>
</template>
