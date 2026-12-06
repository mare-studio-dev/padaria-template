<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import type { SiteConfig } from '../config/site'
import WaveButton from './WaveButton.vue'

defineProps<{ site: SiteConfig }>()

const menuOpen = ref(false)
const scrolled = ref(false)
const hidden = ref(false)
let lastScrollY = 0
const updateScroll = () => {
  const current = window.scrollY
  scrolled.value = current > 80
  hidden.value = current > 150 && current > lastScrollY
  lastScrollY = current
}

onMounted(() => {
  updateScroll()
  window.addEventListener('scroll', updateScroll, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', updateScroll))
</script>

<template>
  <header class="site-header" :class="{ 'site-header--scrolled': scrolled, 'site-header--open': menuOpen, 'site-header--hidden': hidden && !menuOpen }">
    <div class="site-header__inner">
      <RouterLink class="site-header__logo" to="/" :aria-label="`${site.brand.name} — ${site.labels.home}`" @click="menuOpen = false">
        <img :src="site.brand.logo" :alt="site.brand.name" />
      </RouterLink>
      <nav id="main-navigation" class="site-header__nav" :aria-label="site.labels.mainNavigation" :class="{ 'site-header__nav--open': menuOpen }">
        <RouterLink :to="site.links.menu" @click="menuOpen = false">{{ site.labels.menu }}</RouterLink>
        <RouterLink :to="site.links.bakery" @click="menuOpen = false">{{ site.labels.bakery }}</RouterLink>
        <WaveButton class="site-header__mobile-remix" :href="site.links.order">{{ site.labels.order }}</WaveButton>
      </nav>
      <WaveButton class="site-header__remix" :href="site.links.order">{{ site.labels.order }}</WaveButton>
      <button
        class="site-header__toggle"
        type="button"
        :aria-label="menuOpen ? site.labels.closeNavigation : site.labels.openNavigation"
        :aria-expanded="menuOpen"
        aria-controls="main-navigation"
        @click="menuOpen = !menuOpen"
      >
        <span></span><span></span>
      </button>
    </div>
  </header>
</template>
