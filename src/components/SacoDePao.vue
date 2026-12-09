<script setup lang="ts">
import Selo from './Selo.vue'
</script>

<!-- Saquinho de pão de papel com o selo carimbado, dois pães franceses saindo e vapor. Desenho próprio. -->
<template>
  <div class="relative mx-auto aspect-[4/5] w-full max-w-sm" aria-hidden="true">
    <svg viewBox="0 0 320 400" class="absolute inset-0 size-full overflow-visible">
      <!-- vapor -->
      <g fill="none" stroke="var(--tinta)" stroke-opacity=".35" stroke-width="5" stroke-linecap="round">
        <path class="vapor" d="M122 70c-12-14 12-22 0-38s10-24 0-36" />
        <path class="vapor" style="animation-delay: .9s" d="M170 64c-12-14 12-22 0-38s10-24 0-36" />
        <path class="vapor" style="animation-delay: 1.8s" d="M214 78c-12-14 12-22 0-38s10-24 0-36" />
      </g>
      <!-- pães saindo do saco -->
      <g transform="rotate(-18 120 120)">
        <ellipse cx="120" cy="120" rx="30" ry="64" fill="var(--gema)" />
        <ellipse cx="120" cy="120" rx="30" ry="64" fill="var(--casca)" fill-opacity=".35" />
        <path d="M106 84q16 6 20-6M104 110q18 6 24-6M106 136q16 6 22-6" stroke="var(--miolo)" stroke-width="5" stroke-linecap="round" fill="none" />
      </g>
      <g transform="rotate(14 200 112)">
        <ellipse cx="200" cy="112" rx="28" ry="60" fill="var(--gema)" />
        <ellipse cx="200" cy="112" rx="28" ry="60" fill="var(--casca)" fill-opacity=".2" />
        <path d="M188 78q15 6 20-6M186 104q16 6 22-6M188 130q15 6 20-6" stroke="var(--miolo)" stroke-width="5" stroke-linecap="round" fill="none" />
      </g>
      <!-- saco -->
      <path d="M58 150 L262 150 L282 392 L38 392 Z" fill="#c8a26b" />
      <!-- borda serrilhada de cima -->
      <path d="M52 150 l10 -12 l10 12 l10 -12 l10 12 l10 -12 l10 12 l10 -12 l10 12 l10 -12 l10 12 l10 -12 l10 12 l10 -12 l10 12 l10 -12 l10 12 l10 -12 l10 12 l10 -12 l10 12 l10 -12 l10 12 v8 H52 Z" fill="#c8a26b" />
      <!-- dobras do papel -->
      <path d="M70 168 L52 392M250 168 L268 392" stroke="var(--tinta)" stroke-opacity=".12" stroke-width="3" fill="none" />
      <path d="M38 392 H282" stroke="var(--tinta)" stroke-opacity=".2" stroke-width="4" />
    </svg>
    <div class="carimbo absolute left-1/2 top-[56%] w-[52%] -translate-x-1/2 -translate-y-1/2">
      <Selo class="w-full text-carimbo opacity-90 mix-blend-multiply" />
    </div>
  </div>
</template>

<style scoped>
.carimbo > * {
  transform: rotate(-8deg);
  animation: carimbar .7s cubic-bezier(.3, 1.4, .5, 1) .35s both;
}
.vapor {
  animation: vapor 3.2s ease-in-out infinite both;
}
</style>
