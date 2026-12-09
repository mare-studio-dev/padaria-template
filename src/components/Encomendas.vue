<script setup lang="ts">
import { site } from '../config/site'
import { linkWhatsApp } from '../lib/util'
import IconeWhatsApp from './IconeWhatsApp.vue'
</script>

<template>
  <section id="encomendas" aria-labelledby="encomendas-titulo" class="bg-carimbo text-miolo">
    <div class="mx-auto max-w-6xl px-5 py-20">
      <h2 id="encomendas-titulo" class="titulo max-w-[16ch] text-5xl md:text-6xl">{{ site.encomendas.titulo }}</h2>
      <p class="mt-5 max-w-[52ch] text-lg text-miolo/90">{{ site.encomendas.texto }}</p>
      <ul class="mt-8 flex flex-wrap gap-3" aria-label="Exemplos de encomenda">
        <li v-for="e in site.encomendas.exemplos" :key="e" class="etiqueta">{{ e }}</li>
      </ul>
      <ol class="mt-14 grid gap-8 md:grid-cols-3">
        <li v-for="(p, i) in site.encomendas.passos" :key="p.titulo" class="border-t-2 border-miolo/40 pt-5">
          <span class="titulo block text-6xl text-gema" aria-hidden="true">{{ i + 1 }}</span>
          <h3 class="mt-2 text-xl font-semibold">{{ p.titulo }}</h3>
          <p class="mt-1 text-miolo/85">{{ p.texto }}</p>
        </li>
      </ol>
      <a :href="linkWhatsApp(site, site.encomendas.mensagemWhatsapp)" target="_blank" rel="noopener" class="botao mt-12 bg-gema text-tinta">
        <IconeWhatsApp />
        {{ site.encomendas.botao }}
      </a>
    </div>
  </section>
</template>
