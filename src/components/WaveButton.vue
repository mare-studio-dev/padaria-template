<script setup lang="ts">
withDefaults(defineProps<{ href: string; tone?: 'lime' | 'blue'; external?: boolean }>(), {
  tone: 'lime',
  external: false,
})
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
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
  >
    <span><slot /></span>
  </a>
</template>
