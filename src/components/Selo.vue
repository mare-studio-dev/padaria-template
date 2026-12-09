<script setup lang="ts">
import { useId } from 'vue'
import { site } from '../config/site'

const id = useId()
</script>

<!-- Selo redondo de carimbo: nome em volta, um "3" e três riscos de pão no meio. Usa a cor do texto (currentColor). -->
<template>
  <svg viewBox="0 0 120 120" aria-hidden="true">
    <defs>
      <path :id="`${id}-arco`" d="M60 60m-42 0a42 42 0 1 1 84 0a42 42 0 1 1-84 0" />
      <filter :id="`${id}-tinta`">
        <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" seed="3" />
        <feDisplacementMap in="SourceGraphic" scale="1.6" />
      </filter>
    </defs>
    <g :filter="`url(#${id}-tinta)`" fill="none" stroke="currentColor">
      <circle cx="60" cy="60" r="57" stroke-width="3" />
      <circle cx="60" cy="60" r="31" stroke-width="2" />
      <text font-family="Bricolage Grotesque Variable, sans-serif" font-size="11.5" font-weight="700" textLength="258" lengthAdjust="spacing" fill="currentColor" stroke="none">
        <textPath :href="`#${id}-arco`">{{ site.marca.nome.toUpperCase() }} · {{ site.marca.cidade.toUpperCase() }} ·</textPath>
      </text>
      <text x="60" y="72" text-anchor="middle" font-family="Bricolage Grotesque Variable, sans-serif" font-size="36" font-weight="800" fill="currentColor" stroke="none">3</text>
    </g>
  </svg>
</template>
