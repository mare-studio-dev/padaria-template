<script setup lang="ts">
import { RouterView } from 'vue-router'
import { site } from './config/site'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import WhatsAppFlutuante from './components/WhatsAppFlutuante.vue'
</script>

<template>
  <a href="#conteudo" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-miolo focus:px-4 focus:py-2">Pular para o conteúdo</a>
  <p v-if="site.demonstracao" class="bg-tinta px-4 py-2 text-center text-sm text-miolo">{{ site.demonstracao.aviso }}</p>
  <SiteHeader />
  <main id="conteudo">
    <RouterView />
  </main>
  <SiteFooter />
  <WhatsAppFlutuante />
</template>
