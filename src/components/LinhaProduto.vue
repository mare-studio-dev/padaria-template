<script setup lang="ts">
import type { Produto } from '../config/tipos'
import { formatarPreco } from '../lib/util'
import IconeCategoria from './IconeCategoria.vue'

defineProps<{ produto: Produto; comFoto?: boolean }>()
</script>

<template>
  <li class="flex items-center gap-4 py-4">
    <div v-if="comFoto" class="grid size-16 shrink-0 place-items-center overflow-hidden rounded-full bg-kraft text-casca sm:size-20">
      <img v-if="produto.foto" :src="produto.foto.src" :alt="produto.foto.alt" loading="lazy" width="160" height="160" class="size-full object-cover" />
      <IconeCategoria v-else :categoria="produto.categoria" class="size-9" />
    </div>
    <div class="min-w-0 flex-1">
      <div class="flex items-baseline gap-2">
        <h3 class="text-lg font-semibold leading-tight">{{ produto.nome }}</h3>
        <span class="pontilhado" aria-hidden="true" />
        <p class="shrink-0 whitespace-nowrap font-semibold tabular-nums">
          {{ formatarPreco(produto.preco) }}<span v-if="produto.unidade" class="font-normal text-tinta/70"> / {{ produto.unidade }}</span>
        </p>
      </div>
      <p v-if="produto.descricao" class="mt-0.5 text-[.95rem] text-tinta/75">{{ produto.descricao }}</p>
    </div>
  </li>
</template>
