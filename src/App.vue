<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import WaveButton from './components/WaveButton.vue'
import SharedSections from './components/SharedSections.vue'
import ProductCard from './components/ProductCard.vue'
import { site } from './config/site'
import { themeStyle } from './config/theme'
import { useHeroMotion } from './composables/useHeroMotion'
import { useVisibleAnimations } from './composables/useVisibleAnimations'

const orderIndex = ref(0)
const orderPointerX = ref<number | null>(null)
const orderDragX = ref(0)
const orderDragging = ref(false)
const orderDragExiting = ref(false)
const orderReleaseX = ref(0)
const orderExitX = ref(-135)
const orderSwiped = ref(false)
const hero = ref<HTMLElement | null>(null)
const pageRoot = ref<HTMLElement | null>(null)
useHeroMotion(hero)
useVisibleAnimations(pageRoot, '.hero, .best-seller')
const ribbons = ref<{ back: string; front: string } | null>(null)
const ribbonFailed = ref(false)
const orderExitIndex = ref<number | null>(null)
const orderAnimating = ref(false)
let orderTimer: number | undefined
let ribbonRequest = 0
let ribbonVariant = ''

async function loadRibbons() {
  const width = window.innerWidth
  const variant: keyof typeof site.decorations.ribbon = width <= 600 ? 'phone' : width <= 809 ? 'tablet' : width <= 1199 ? 'mid' : width <= 1439 ? 'small' : width <= 1455 ? 'large' : 'wide'
  if (variant === ribbonVariant) return
  ribbonVariant = variant
  const request = ++ribbonRequest
  const sources = site.decorations.ribbon[variant]
  ribbonFailed.value = false
  try {
    const [back, front] = await Promise.all([sources.back, sources.front].map(async url => {
      const response = await fetch(url)
      if (!response.ok) throw new Error(`Ribbon asset unavailable: ${url}`)
      return (await response.text()).replaceAll('style="opacity: 1"', 'pathLength="1"').replaceAll('style="opacity: 0;"', 'pathLength="1" data-ribbon-accent="true"')
    }))
    if (request === ribbonRequest) ribbons.value = { back, front }
  } catch {
    if (request === ribbonRequest) {
      ribbons.value = null
      ribbonFailed.value = true
    }
  }
}

function setProductSpeed(rate: number) {
  const track = document.querySelector('.best-seller__track')
  track?.getAnimations().forEach(animation => animation.updatePlaybackRate(rate))
}

function advanceOrder(direction = 1) {
  if (orderAnimating.value) return
  orderExitIndex.value = orderIndex.value
  orderIndex.value = (orderIndex.value + direction + site.ordering.cards.length) % site.ordering.cards.length
  orderAnimating.value = true
  orderTimer = window.setTimeout(() => {
    orderAnimating.value = false
    orderExitIndex.value = null
    orderDragExiting.value = false
  }, 800)
}
function onOrderClick() {
  if (orderSwiped.value) { orderSwiped.value = false; return }
  advanceOrder()
}
function onOrderPointerDown(event: PointerEvent) {
  if (orderAnimating.value || (event.pointerType === 'mouse' && event.button !== 0) || (event.target as Element).closest('a, button')) return
  if (event.pointerType === 'mouse') event.preventDefault()
  orderPointerX.value = event.clientX
  orderDragX.value = 0
  orderDragging.value = false
  ;(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId)
}
function onOrderPointerMove(event: PointerEvent) {
  if (orderPointerX.value === null) return
  orderDragX.value = event.clientX - orderPointerX.value
  if (Math.abs(orderDragX.value) > 3) orderDragging.value = true
}
function onOrderPointerCancel() {
  orderPointerX.value = null
  orderDragX.value = 0
  orderDragging.value = false
}
function onOrderPointerUp(event: PointerEvent) {
  if (orderPointerX.value !== null && Math.abs(event.clientX - orderPointerX.value) > 40) {
    orderReleaseX.value = event.clientX - orderPointerX.value
    orderExitX.value = orderReleaseX.value < 0 ? -135 : 135
    orderDragExiting.value = true
    advanceOrder(orderReleaseX.value < 0 ? 1 : -1)
    orderSwiped.value = true
    window.setTimeout(() => { orderSwiped.value = false }, 0)
  }
  onOrderPointerCancel()
}
function onCarouselKey(event: KeyboardEvent, advance: (direction?: number) => void) {
  if (event.key === 'ArrowRight') { event.preventDefault(); advance(1) }
  if (event.key === 'ArrowLeft') { event.preventDefault(); advance(-1) }
  if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); advance(1) }
}

let revealObserver: IntersectionObserver | undefined

onMounted(() => {
  loadRibbons()
  window.addEventListener('resize', loadRibbons)
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          revealObserver?.unobserve(entry.target)
        }
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' })
    document.querySelectorAll('[data-reveal]').forEach(element => revealObserver?.observe(element))
  } else {
    document.querySelectorAll('[data-reveal]').forEach(element => element.classList.add('is-visible'))
  }
})
onUnmounted(() => {
  window.removeEventListener('resize', loadRibbons)
  window.clearTimeout(orderTimer)
  ribbonRequest++
  revealObserver?.disconnect()
})
</script>

<template>
  <div ref="pageRoot" class="site" :style="themeStyle">
    <SiteHeader :site="site" />
    <main>
      <section id="hero" class="hero scallop-bottom" ref="hero">
        <img class="hero__background" :src="site.hero.background" alt="" fetchpriority="high" />
        <div class="hero__shade"></div>
        <div class="hero__content">
          <h1 class="display-heading hero__title"><span>{{ site.hero.lineOne }}</span><span>{{ site.hero.lineTwo }}</span></h1>
          <div v-if="ribbons" class="hero__ribbon hero__ribbon--back" aria-hidden="true" v-html="ribbons.back"></div>
          <picture v-else-if="ribbonFailed" class="hero__ribbon hero__ribbon--back" aria-hidden="true">
            <source media="(min-width: 1456px)" :srcset="site.decorations.ribbon.wide.back" />
            <source media="(max-width: 600px)" :srcset="site.decorations.ribbon.phone.back" />
            <source media="(max-width: 809px)" :srcset="site.decorations.ribbon.tablet.back" />
            <source media="(max-width: 1199px)" :srcset="site.decorations.ribbon.mid.back" />
            <source media="(max-width: 1439px)" :srcset="site.decorations.ribbon.small.back" />
            <img :src="site.decorations.ribbon.large.back" alt="" />
          </picture>
          <img class="hero__croissant" :src="site.hero.pastry" alt="Croissant dourado e uma metade aberta mostrando as camadas" fetchpriority="high" />
          <div v-if="ribbons" class="hero__ribbon hero__ribbon--front" aria-hidden="true" v-html="ribbons.front"></div>
          <picture v-else-if="ribbonFailed" class="hero__ribbon hero__ribbon--front" aria-hidden="true">
            <source media="(min-width: 1456px)" :srcset="site.decorations.ribbon.wide.front" />
            <source media="(max-width: 600px)" :srcset="site.decorations.ribbon.phone.front" />
            <source media="(max-width: 809px)" :srcset="site.decorations.ribbon.tablet.front" />
            <source media="(max-width: 1199px)" :srcset="site.decorations.ribbon.mid.front" />
            <source media="(max-width: 1439px)" :srcset="site.decorations.ribbon.small.front" />
            <img :src="site.decorations.ribbon.large.front" alt="" />
          </picture>
          <img class="hero__sticker hero__sticker--club" :src="site.decorations.heroClub" alt="" />
          <img class="hero__sticker hero__sticker--croissant" :src="site.decorations.heroCroissant" alt="" />
          <div class="hero__bottom">
            <WaveButton :href="site.links.menu">{{ site.hero.button }}</WaveButton>
            <p>{{ site.hero.description }}</p>
          </div>
        </div>
      </section>

      <section id="about-section" class="story section-container">
        <h2 class="display-heading story__heading" data-reveal><span v-for="line in site.story.title" :key="line">{{ line }}</span></h2>
        <div class="story__grid">
          <div class="story__image-wrap" data-reveal>
            <img :src="site.story.image" alt="Padeiro carregando uma bandeja de croissants e doces folhados" loading="lazy" decoding="async" />
          </div>
          <div class="story__copy" data-reveal>
            <img class="story__sticker" :src="site.decorations.storyPretzel" alt="" />
            <p v-for="paragraph in site.story.paragraphs" :key="paragraph">{{ paragraph }}</p>
            <WaveButton :href="site.links.bakery" tone="blue">{{ site.story.button }}</WaveButton>
          </div>
        </div>
      </section>

      <section id="best-seller" class="best-seller">
        <div class="best-seller__intro section-container" data-reveal>
          <h2 class="display-heading">{{ site.bestSellers.title }}</h2>
          <p>{{ site.bestSellers.description }}</p>
        </div>
        <div class="best-seller__viewport" data-reveal @pointerenter="setProductSpeed(0.8)" @pointerleave="setProductSpeed(1)">
          <div class="best-seller__track">
            <div v-for="copy in 2" :key="copy" class="best-seller__set" :aria-hidden="copy === 2 ? true : undefined">
              <ProductCard v-for="product in site.bestSellers.products" :key="`${copy}-${product.id}`" :product="product" :alt="copy === 1 ? product.name : ''" />
            </div>
          </div>
        </div>
        <WaveButton class="best-seller__button" :href="site.links.menu" tone="blue">{{ site.bestSellers.button }}</WaveButton>
      </section>

      <section id="ordering-section" class="ordering scallop-both">
        <div class="ordering__inner section-container">
          <div class="ordering__intro" data-reveal>
            <h2 class="display-heading">{{ site.ordering.title }}</h2>
            <p>{{ site.ordering.description }}</p>
          </div>
          <div
            class="order-stack"
            role="region"
            :aria-roledescription="site.labels.carousel"
            :aria-label="site.labels.cardStack"
            tabindex="0"
            :class="{ 'order-stack--dragging': orderDragging }"
            :style="{ '--order-drag-x': `${orderDragX}px`, '--order-drag-rotation': `${Math.max(-8, Math.min(8, orderDragX / 25))}deg`, '--order-release-x': `${orderReleaseX}px`, '--order-release-rotation': `${Math.max(-8, Math.min(8, orderReleaseX / 25))}deg`, '--order-exit-x': `${orderExitX}px`, '--order-exit-rotation': `${Math.sign(orderExitX) * 8}deg` }"
            @click="onOrderClick"
            @keydown="onCarouselKey($event, advanceOrder)"
            @pointerdown="onOrderPointerDown"
            @pointermove="onOrderPointerMove"
            @pointerup="onOrderPointerUp"
            @pointercancel="onOrderPointerCancel"
            @dragstart.prevent
          >
            <div v-for="(card, index) in site.ordering.cards" :key="card.title" class="order-card" :class="{ 'order-card--front': orderIndex === index, 'order-card--entering': orderAnimating && orderIndex === index, 'order-card--exiting': orderAnimating && orderExitIndex === index, 'order-card--drag-exiting': orderDragExiting && orderExitIndex === index }">
              <img :src="card.image" alt="" loading="lazy" decoding="async" draggable="false" />
              <div class="order-card__copy">
                <h3>{{ card.title }}</h3>
                <p>{{ card.description }}</p>
                <WaveButton :href="card.href" @click.stop>{{ card.button }}</WaveButton>
              </div>
            </div>
            <span class="sr-only" aria-live="polite">{{ site.labels.card }} {{ orderIndex + 1 }} {{ site.labels.of }} {{ site.ordering.cards.length }}</span>
          </div>
        </div>
      </section>

      <section id="visit-section" class="visit section-container">
        <h2 class="display-heading" data-reveal>{{ site.visit.title }}</h2>
        <div class="visit__grid" data-reveal>
          <img class="visit__image" :src="site.visit.image" alt="Fachada ilustrativa da Sunday Crumb, com porta azul, toldo listrado e pães na vitrine" loading="lazy" decoding="async" />
          <div class="visit__card">
            <h3>{{ site.visit.address }}</h3>
            <p>{{ site.visit.description }}</p>
            <dl>
              <div v-for="item in site.visit.hours" :key="item.days"><dt>{{ item.days }}</dt><dd>{{ item.time }}</dd></div>
            </dl>
            <WaveButton class="visit__directions-desktop" :href="site.contact.maps" tone="blue" external>{{ site.visit.button }}</WaveButton>
            <WaveButton class="visit__directions-phone" :href="site.contact.maps" tone="blue" external>{{ site.visit.button }}</WaveButton>
          </div>
        </div>
      </section>

      <SharedSections />
    </main>
    <SiteFooter :site="site" />
  </div>
</template>
