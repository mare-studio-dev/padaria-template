<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{ href: string; tone?: 'lime' | 'blue'; external?: boolean }>(), {
  tone: 'lime',
  external: false,
})
// Links absolutos (WhatsApp, Instagram, Maps) sempre abrem em nova aba.
const opensNewTab = computed(() => props.external || /^https?:\/\//.test(props.href))
</script>

<template>
  <span
    v-if="!href"
    class="wave-button inline-flex items-center justify-center"
    :class="`wave-button--${tone}`"
    aria-disabled="true"
  >
    <span><slot /></span>
  </span>
  <RouterLink
    v-else-if="href.startsWith('/') && !external"
    class="wave-button inline-flex items-center justify-center"
    :class="`wave-button--${tone}`"
    :to="href"
  >
    <span><slot /></span>
  </RouterLink>
  <a
    v-else
    class="wave-button inline-flex items-center justify-center"
    :class="`wave-button--${tone}`"
    :href="href"
    :target="opensNewTab ? '_blank' : undefined"
    :rel="opensNewTab ? 'noopener noreferrer' : undefined"
  >
    <span><slot /></span>
  </a>
</template>
