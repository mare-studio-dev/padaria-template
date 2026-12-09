<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { site } from '../config/site'
import { linkWhatsApp } from '../lib/util'
import IconeWhatsApp from './IconeWhatsApp.vue'
import QuadroFornadas from './QuadroFornadas.vue'
import SacoDePao from './SacoDePao.vue'
</script>

<template>
  <section class="papel overflow-hidden">
    <div class="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-12 pt-10 md:grid-cols-[7fr_5fr] md:pb-16 md:pt-16">
      <div>
        <h1 class="titulo text-[clamp(3.2rem,9vw,6.5rem)]">{{ site.hero.titulo }}</h1>
        <p class="mt-6 max-w-[34ch] text-lg">{{ site.hero.texto }}</p>
        <div class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a :href="linkWhatsApp(site)" target="_blank" rel="noopener" class="botao bg-carimbo text-miolo">
            <IconeWhatsApp />
            {{ site.hero.botao }}
          </a>
          <RouterLink to="/cardapio" class="font-semibold underline decoration-2 underline-offset-4">Ver o cardápio e os preços</RouterLink>
        </div>
      </div>
      <SacoDePao class="max-w-[19rem] md:max-w-sm" />
    </div>
    <div class="mx-auto max-w-6xl px-5 pb-14">
      <QuadroFornadas />
    </div>
  </section>
</template>
