<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { site } from '../config/site'
import LinhaProduto from './LinhaProduto.vue'

const destaques = computed(() => site.cardapio.produtos.filter(p => p.destaque))
</script>

<template>
  <section id="balcao" aria-labelledby="balcao-titulo" class="mx-auto max-w-6xl px-5 py-20">
    <div class="grid gap-10 md:grid-cols-[5fr_7fr]">
      <div>
        <h2 id="balcao-titulo" class="titulo text-5xl md:text-6xl">{{ site.cardapio.titulo }}</h2>
        <p class="mt-5 max-w-[40ch]">{{ site.cardapio.texto }}</p>
        <RouterLink to="/cardapio" class="botao mt-8 border-2 border-tinta bg-miolo text-tinta">Ver o cardápio completo</RouterLink>
      </div>
      <ul class="divide-y-2 divide-dashed divide-tinta/20 border-y-2 border-tinta">
        <LinhaProduto v-for="p in destaques" :key="p.nome" :produto="p" com-foto />
      </ul>
    </div>
  </section>
</template>
