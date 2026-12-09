<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import type { SiteConfig } from '../config/site'
import WaveButton from './WaveButton.vue'

defineProps<{ site: SiteConfig }>()

const route = useRoute()
const menuOpen = ref(false)
const scrolled = ref(false)
const hidden = ref(false)
const toggle = ref<HTMLButtonElement | null>(null)
let lastScrollY = 0
let mobileQuery: MediaQueryList | undefined

function closeMenu(restoreFocus = false) {
  if (!menuOpen.value) return
  menuOpen.value = false
  if (restoreFocus) toggle.value?.focus()
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && menuOpen.value) {
    event.preventDefault()
    closeMenu(true)
  }
}

function onBreakpointChange(event: MediaQueryListEvent) {
  if (!event.matches) closeMenu()
}

const updateScroll = () => {
  const current = window.scrollY
  scrolled.value = current > 80
  hidden.value = current > 150 && current > lastScrollY
  lastScrollY = current
}

watch(() => route.fullPath, () => closeMenu())

onMounted(() => {
  updateScroll()
  mobileQuery = window.matchMedia('(max-width: 809px)')
  mobileQuery.addEventListener('change', onBreakpointChange)
  window.addEventListener('scroll', updateScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
})
onUnmounted(() => {
  window.removeEventListener('scroll', updateScroll)
  window.removeEventListener('keydown', onKeydown)
  mobileQuery?.removeEventListener('change', onBreakpointChange)
})
</script>

<template>
  <div
    class="site-header__backdrop"
    :class="{ 'site-header__backdrop--open': menuOpen }"
    aria-hidden="true"
    @click="closeMenu(true)"
    @touchmove.prevent
    @wheel.prevent
  ></div>
  <header class="site-header" :class="{ 'site-header--scrolled': scrolled, 'site-header--open': menuOpen, 'site-header--hidden': hidden && !menuOpen, 'site-header--demo': site.demo }">
    <p v-if="site.demo" class="site-header__demo">{{ site.demo.message }}</p>
    <div class="site-header__inner">
      <RouterLink class="site-header__logo" to="/" :aria-label="`${site.brand.name} — ${site.labels.home}`" @click="closeMenu()">
        <img :src="site.brand.logo" :alt="site.brand.name" width="660" height="96" />
      </RouterLink>
      <nav class="site-header__nav" :aria-label="site.labels.mainNavigation">
        <RouterLink :to="site.links.menu">{{ site.labels.menu }}</RouterLink>
        <RouterLink :to="site.links.bakery">{{ site.labels.bakery }}</RouterLink>
      </nav>
      <WaveButton class="site-header__remix" :href="site.links.order">{{ site.labels.order }}</WaveButton>
      <button
        ref="toggle"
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
    <div id="main-navigation" class="site-header__mobile-panel" :inert="!menuOpen">
      <div class="site-header__mobile-clip">
        <nav class="site-header__mobile-links" :aria-label="site.labels.mainNavigation">
          <RouterLink to="/" @click="closeMenu()">{{ site.labels.home }}</RouterLink>
          <RouterLink :to="site.links.menu" @click="closeMenu()">{{ site.labels.menu }}</RouterLink>
          <RouterLink :to="site.links.bakery" @click="closeMenu()">{{ site.labels.bakery }}</RouterLink>
          <WaveButton class="site-header__mobile-order" :href="site.links.order" @click="closeMenu()">{{ site.labels.order }}</WaveButton>
        </nav>
      </div>
    </div>
  </header>
</template>
