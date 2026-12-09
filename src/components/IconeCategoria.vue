<script setup lang="ts">
import type { IdCategoria } from '../config/tipos'
defineProps<{ categoria: IdCategoria }>()
</script>

<!-- Desenhos simples para quando o produto não tem foto. -->
<template>
  <svg viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
    <template v-if="categoria === 'paes'">
      <path d="M10 40c0-14 10-24 22-24s22 10 22 24c0 4-3 7-7 7H17c-4 0-7-3-7-7Z" />
      <path d="M22 26l4 8M32 23l2 9M42 26l-2 8" />
    </template>
    <template v-else-if="categoria === 'doces'">
      <path d="M10 44h44l-4-14H14Z" />
      <path d="M14 30c2-6 6-6 8 0 2-6 6-6 8 0 2-6 6-6 8 0 2-6 6-6 8 0" />
      <path d="M8 50h48" />
    </template>
    <template v-else-if="categoria === 'salgados'">
      <path d="M32 12c-6 8-18 18-18 28a18 18 0 0 0 36 0c0-10-12-20-18-28Z" />
      <path d="M26 40h12" />
    </template>
    <template v-else>
      <path d="M14 26h30v14a12 12 0 0 1-12 12h-6a12 12 0 0 1-12-12Z" />
      <path d="M44 30h4a5 5 0 0 1 0 10h-4" />
      <path d="M24 12c-3 3 3 5 0 8M34 12c-3 3 3 5 0 8" />
    </template>
  </svg>
</template>
