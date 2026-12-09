<script setup lang="ts">
import { computed } from 'vue'
import { site } from '../config/site'
import { linkWhatsApp } from '../lib/util'
import IconeCategoria from '../components/IconeCategoria.vue'
import IconeWhatsApp from '../components/IconeWhatsApp.vue'
import LinhaProduto from '../components/LinhaProduto.vue'

const grupos = computed(() =>
  site.cardapio.categorias
    .map(c => ({ ...c, produtos: site.cardapio.produtos.filter(p => p.categoria === c.id) }))
    .filter(c => c.produtos.length),
)
</script>

<template>
  <div class="papel">
    <div class="mx-auto max-w-6xl px-5 pb-10 pt-12">
      <h1 class="titulo text-[clamp(3rem,8vw,5.5rem)]">Cardápio</h1>
      <p class="mt-4 max-w-[48ch] text-lg">{{ site.cardapio.texto }}</p>
      <nav aria-label="Categorias do cardápio" class="mt-8 flex flex-wrap gap-2">
        <a v-for="g in grupos" :key="g.id" :href="`#${g.id}`" class="rounded-full border-2 border-tinta bg-miolo px-4 py-1.5 font-semibold hover:bg-gema">{{ g.nome }}</a>
      </nav>
    </div>
  </div>
  <div class="mx-auto max-w-6xl px-5 py-14">
    <div class="grid gap-x-16 gap-y-14 md:grid-cols-2">
      <section v-for="g in grupos" :id="g.id" :key="g.id" :aria-labelledby="`${g.id}-titulo`">
        <div class="flex items-center gap-3 border-b-2 border-tinta pb-3">
          <IconeCategoria :categoria="g.id" class="size-9 text-casca" />
          <h2 :id="`${g.id}-titulo`" class="titulo text-4xl">{{ g.nome }}</h2>
        </div>
        <ul class="divide-y-2 divide-dashed divide-tinta/20">
          <LinhaProduto v-for="p in g.produtos" :key="p.nome" :produto="p" />
        </ul>
      </section>
    </div>
    <div class="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-lg bg-carimbo px-6 py-6 text-miolo">
      <p class="titulo text-3xl">Já escolheu? Mande a lista que a gente separa.</p>
      <a :href="linkWhatsApp(site)" target="_blank" rel="noopener" class="botao bg-gema text-tinta">
        <IconeWhatsApp />
        Pedir pelo WhatsApp
      </a>
    </div>
  </div>
</template>
