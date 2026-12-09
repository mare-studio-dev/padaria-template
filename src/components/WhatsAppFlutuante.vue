<script setup lang="ts">
import { site } from '../config/site'
import { linkWhatsApp } from '../lib/util'
import IconeWhatsApp from './IconeWhatsApp.vue'
</script>

<template>
  <a
    :href="linkWhatsApp(site)"
    target="_blank"
    rel="noopener"
    class="botao fixed bottom-4 right-4 z-40 bg-carimbo text-miolo md:hidden"
    aria-label="Pedir pelo WhatsApp"
  >
    <IconeWhatsApp />
    <span>Pedir</span>
  </a>
</template>
