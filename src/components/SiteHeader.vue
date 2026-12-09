<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { site } from '../config/site'
import { linkWhatsApp } from '../lib/util'
import IconeWhatsApp from './IconeWhatsApp.vue'
import Selo from './Selo.vue'
</script>

<template>
  <header class="papel sticky top-0 z-30 border-b-2 border-tinta/15">
    <div class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
      <RouterLink to="/" class="flex items-center gap-3" :aria-label="`${site.marca.nome}, página inicial`">
        <Selo class="size-12 shrink-0 text-carimbo" />
        <span class="titulo hidden text-2xl sm:block">{{ site.marca.nome }}</span>
      </RouterLink>
      <nav aria-label="Principal" class="flex items-center gap-1 sm:gap-5">
        <RouterLink to="/cardapio" class="rounded px-2 py-2 font-semibold underline-offset-4 hover:underline">Cardápio</RouterLink>
        <RouterLink to="/#encomendas" class="hidden rounded px-2 py-2 font-semibold underline-offset-4 hover:underline sm:block">Encomendas</RouterLink>
        <RouterLink to="/#visite" class="rounded px-2 py-2 font-semibold underline-offset-4 hover:underline">Onde fica</RouterLink>
        <a :href="linkWhatsApp(site)" target="_blank" rel="noopener" class="botao hidden bg-carimbo text-miolo md:inline-flex">
          <IconeWhatsApp />
          Pedir pelo WhatsApp
        </a>
      </nav>
    </div>
  </header>
</template>
