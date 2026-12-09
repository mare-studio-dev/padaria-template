<script setup lang="ts">
import { site } from '../config/site'
</script>

<template>
  <section aria-labelledby="duvidas-titulo" class="mx-auto max-w-3xl px-5 py-20">
    <h2 id="duvidas-titulo" class="titulo text-5xl md:text-6xl">{{ site.duvidas.titulo }}</h2>
    <div class="mt-8 border-t-2 border-tinta">
      <details v-for="d in site.duvidas.itens" :key="d.pergunta" class="group border-b-2 border-dashed border-tinta/25">
        <summary class="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
          {{ d.pergunta }}
          <span aria-hidden="true" class="grid size-8 shrink-0 place-items-center rounded-full border-2 border-tinta text-xl leading-none transition-transform group-open:rotate-45">+</span>
        </summary>
        <p class="max-w-[60ch] pb-6 text-tinta/85">{{ d.resposta }}</p>
      </details>
    </div>
  </section>
</template>
