<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { site } from '../config/site'
import { duracao, horaCurta, proximaFornada } from '../lib/util'

const agora = ref(new Date())
let timer: number | undefined
onMounted(() => {
  timer = window.setInterval(() => (agora.value = new Date()), 30_000)
})
onUnmounted(() => window.clearInterval(timer))

const proxima = computed(() => proximaFornada(site, agora.value))

const aviso = computed(() => {
  const p = proxima.value
  if (!p) return ''
  const hora = horaCurta(p.fornada.hora)
  if (p.emDias === 0) return `Próxima fornada às ${hora}, daqui a ${duracao(p.faltam ?? 0)}.`
  if (p.emDias === 1) return `As fornadas de hoje já saíram. Amanhã a primeira sai às ${hora}.`
  return `A próxima fornada sai às ${hora}.`
})
</script>

<template>
  <section aria-labelledby="fornadas-titulo" class="rounded-lg border-2 border-tinta bg-miolo">
    <div class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b-2 border-tinta px-5 py-3">
      <h2 id="fornadas-titulo" class="titulo text-2xl">Fornadas de hoje</h2>
      <p class="text-sm font-semibold text-carimbo" aria-live="polite">{{ aviso }}</p>
    </div>
    <ol class="grid sm:grid-cols-3">
      <li
        v-for="(f, i) in site.fornadas"
        :key="f.hora"
        class="px-5 py-4 sm:[&:not(:first-child)]:border-l-2 [&:not(:first-child)]:border-t-2 sm:[&:not(:first-child)]:border-t-0 border-tinta/15"
        :class="proxima?.emDias === 0 && proxima.fornada.hora === f.hora ? 'bg-gema' : ''"
      >
        <span class="sr-only">Fornada {{ i + 1 }}: </span>
        <span class="titulo block text-5xl tabular-nums">{{ horaCurta(f.hora) }}</span>
        <span class="mt-1 block text-[.95rem] leading-snug">{{ f.oQueSai }}</span>
      </li>
    </ol>
  </section>
</template>
