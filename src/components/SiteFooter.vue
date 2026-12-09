<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { site } from '../config/site'
import { linkWhatsApp } from '../lib/util'
import Selo from './Selo.vue'

const ano = new Date().getFullYear()
</script>

<template>
  <footer class="bg-tinta pb-24 text-miolo md:pb-10">
    <div class="mx-auto grid max-w-6xl gap-10 px-5 pt-16 md:grid-cols-[auto_1fr_1fr]">
      <Selo class="size-28 text-gema" />
      <div>
        <p class="titulo text-4xl">{{ site.marca.nome }}</p>
        <p class="mt-3 text-miolo/80">{{ site.contato.endereco }}, {{ site.contato.bairroCidade }}</p>
      </div>
      <nav aria-label="Rodapé" class="flex flex-col gap-2 md:items-end">
        <RouterLink to="/cardapio" class="underline-offset-4 hover:underline">Cardápio</RouterLink>
        <RouterLink to="/#encomendas" class="underline-offset-4 hover:underline">Encomendas</RouterLink>
        <a :href="linkWhatsApp(site)" target="_blank" rel="noopener" class="underline-offset-4 hover:underline">WhatsApp</a>
        <a v-if="site.contato.instagram" :href="`https://instagram.com/${site.contato.instagram}`" target="_blank" rel="noopener" class="underline-offset-4 hover:underline">Instagram</a>
      </nav>
    </div>
    <div class="mx-auto mt-12 flex max-w-6xl flex-wrap justify-between gap-2 border-t border-miolo/20 px-5 pt-6 text-sm text-miolo/70">
      <p>© {{ ano }} {{ site.marca.nome }}</p>
      <p>{{ site.rodape.credito }}</p>
    </div>
  </footer>
</template>
