<script setup lang="ts">
import { site } from '../config/site'
import Selo from './Selo.vue'
</script>

<template>
  <section aria-labelledby="sobre-titulo" class="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2">
    <figure v-if="site.sobre.foto" class="order-last md:order-first">
      <img :src="site.sobre.foto.src" :alt="site.sobre.foto.alt" loading="lazy" width="900" height="1100" class="aspect-[4/5] w-full rounded-lg object-cover" />
    </figure>
    <div v-else class="order-last grid place-items-center md:order-first" aria-hidden="true">
      <Selo class="w-3/4 max-w-xs -rotate-6 text-casca/80" />
    </div>
    <div>
      <h2 id="sobre-titulo" class="titulo text-5xl md:text-6xl">{{ site.sobre.titulo }}</h2>
      <p v-for="(p, i) in site.sobre.paragrafos" :key="i" class="mt-5 max-w-[48ch] text-lg">{{ p }}</p>
      <p v-if="site.sobre.assinatura" class="titulo mt-8 text-3xl text-casca">{{ site.sobre.assinatura }}</p>
    </div>
  </section>
</template>
