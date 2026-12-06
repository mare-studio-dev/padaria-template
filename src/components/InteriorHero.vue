<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { site } from '../config/site'

const props = defineProps<{ page: 'menu' | 'bakery' }>()
const title = computed(() => props.page === 'menu' ? site.menu.title : site.bakery.title)
const product = computed(() => props.page === 'menu' ? site.bestSellers.products.find(item => item.id === 'tomato-toastie')!.image : site.bakery.heroImage)
const alt = computed(() => props.page === 'menu' ? 'Sanduíches tostados de tomate e queijo' : 'Pão dourado com uma fatia mostrando o miolo')
const leftSticker = computed(() => props.page === 'menu' ? site.decorations.ticker[6] : site.decorations.footer.bread)
const rightSticker = computed(() => props.page === 'menu' ? site.decorations.storyPretzel : site.decorations.footer.bread)
const ribbons = ref<{ back: string; front: string } | null>(null)
const ribbonFailed = ref(false)
const heroProgress = ref(0)
let ribbonVariant = ''
let ribbonRequest = 0

async function loadRibbons() {
  const width = window.innerWidth
  const variant: keyof typeof site.decorations.ribbon = width <= 600 ? 'phone' : width <= 809 ? 'tablet' : width <= 1199 ? 'mid' : width <= 1439 ? 'small' : width <= 1455 ? 'large' : 'wide'
  if (variant === ribbonVariant) return
  ribbonVariant = variant
  const request = ++ribbonRequest
  const sources = site.decorations.ribbon[variant]
  try {
    const [back, front] = await Promise.all([sources.back, sources.front].map(async url => {
      const response = await fetch(url)
      if (!response.ok) throw new Error('Ribbon unavailable')
      return (await response.text()).replaceAll('style="opacity: 1"', 'pathLength="1"').replaceAll('style="opacity: 0;"', 'pathLength="1" data-ribbon-accent="true"')
    }))
    if (request === ribbonRequest) ribbons.value = { back, front }
  } catch {
    if (request === ribbonRequest) ribbonFailed.value = true
  }
}
function updateProgress() {
  heroProgress.value = Math.min(1, Math.max(0, window.scrollY / Math.max(1, window.innerHeight)))
}
onMounted(() => {
  loadRibbons()
  updateProgress()
  window.addEventListener('resize', loadRibbons)
  window.addEventListener('scroll', updateProgress, { passive: true })
})
onUnmounted(() => {
  ribbonRequest++
  window.removeEventListener('resize', loadRibbons)
  window.removeEventListener('scroll', updateProgress)
})
</script>

<template>
  <section class="hero interior-hero scallop-bottom" :class="`interior-hero--${page}`" :style="{ '--hero-progress': heroProgress }">
    <img class="hero__background" :src="site.decorations.interiorHeroBackground" alt="" fetchpriority="high" />
    <div class="hero__shade"></div>
    <div class="hero__content">
      <h1 class="display-heading hero__title"><span v-for="line in title" :key="line">{{ line }}</span></h1>
      <div v-if="ribbons" class="hero__ribbon hero__ribbon--back" aria-hidden="true" v-html="ribbons.back"></div>
      <img class="hero__croissant" :src="product" :alt="alt" fetchpriority="high" />
      <div v-if="ribbons" class="hero__ribbon hero__ribbon--front" aria-hidden="true" v-html="ribbons.front"></div>
      <picture v-if="ribbonFailed" class="hero__ribbon hero__ribbon--front" aria-hidden="true">
        <source media="(max-width: 600px)" :srcset="site.decorations.ribbon.phone.front" />
        <img :src="site.decorations.ribbon.large.front" alt="" />
      </picture>
      <img class="hero__sticker hero__sticker--left" :src="leftSticker" alt="" />
      <img class="hero__sticker hero__sticker--right" :src="rightSticker" alt="" />
    </div>
  </section>
</template>
