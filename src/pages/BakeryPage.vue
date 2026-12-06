<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import { site } from '../config/site'
import { themeStyle } from '../config/theme'
import { usePageReveal } from '../composables/usePageReveal'
import InteriorHero from '../components/InteriorHero.vue'
import SharedSections from '../components/SharedSections.vue'
import SiteHeader from '../components/SiteHeader.vue'
import SiteFooter from '../components/SiteFooter.vue'
import WaveButton from '../components/WaveButton.vue'

const root = ref<HTMLElement | null>(null)
usePageReveal(root)
const activeIndex = ref(0)
const exitIndex = ref<number | null>(null)
const animating = ref(false)
const dragging = ref(false)
const dragExiting = ref(false)
const dragX = ref(0)
const releaseX = ref(0)
const exitX = ref(-135)
let pointerX: number | null = null
let swiped = false
let timer: number | undefined

function advance(direction = 1) {
  if (animating.value) return
  exitIndex.value = activeIndex.value
  activeIndex.value = (activeIndex.value + direction + site.bakery.process.cards.length) % site.bakery.process.cards.length
  animating.value = true
  timer = window.setTimeout(() => {
    animating.value = false
    exitIndex.value = null
    dragExiting.value = false
  }, 800)
}
function onClick() {
  if (swiped) { swiped = false; return }
  advance()
}
function onPointerDown(event: PointerEvent) {
  if (animating.value || (event.pointerType === 'mouse' && event.button !== 0)) return
  if (event.pointerType === 'mouse') event.preventDefault()
  pointerX = event.clientX
  dragX.value = 0
  dragging.value = false
  ;(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId)
}
function onPointerMove(event: PointerEvent) {
  if (pointerX === null) return
  dragX.value = event.clientX - pointerX
  if (Math.abs(dragX.value) > 3) dragging.value = true
}
function onPointerCancel() {
  pointerX = null
  dragX.value = 0
  dragging.value = false
}
function onPointerUp(event: PointerEvent) {
  if (pointerX !== null && Math.abs(event.clientX - pointerX) > 40) {
    releaseX.value = event.clientX - pointerX
    exitX.value = releaseX.value < 0 ? -135 : 135
    dragExiting.value = true
    advance(releaseX.value < 0 ? 1 : -1)
    swiped = true
    window.setTimeout(() => { swiped = false }, 0)
  }
  onPointerCancel()
}
function onKeydown(event: KeyboardEvent) {
  if (event.key === 'ArrowRight') { event.preventDefault(); advance(1) }
  if (event.key === 'ArrowLeft') { event.preventDefault(); advance(-1) }
  if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); advance(1) }
}
onUnmounted(() => window.clearTimeout(timer))
</script>

<template>
  <div ref="root" class="site bakery-page" :style="themeStyle">
    <SiteHeader :site="site" />
    <main>
      <InteriorHero page="bakery" />
      <section class="bakery-story">
        <div class="section-container bakery-story__inner">
          <h2 class="display-heading" data-reveal><span v-for="line in site.bakery.story.title" :key="line">{{ line }}</span></h2>
          <div class="bakery-story__spread">
            <img class="bakery-story__photo" :src="site.bakery.story.image" alt="Dois padeiros de avental azul preparando doces e pães" loading="lazy" data-reveal />
            <div class="bakery-story__copy" data-reveal>
              <img :src="site.decorations.footer.bread" alt="" />
              <p v-for="paragraph in site.bakery.story.paragraphs" :key="paragraph">{{ paragraph }}</p>
            </div>
          </div>
        </div>
      </section>
      <section class="bakery-process scallop-both">
        <div class="section-container bakery-process__inner">
          <div class="bakery-process__intro" data-reveal>
            <h2 class="display-heading"><span v-for="line in site.bakery.process.title" :key="line">{{ line }}</span></h2>
            <p>{{ site.bakery.process.description }}</p>
          </div>
          <div class="bakery-process__stack-reveal" data-reveal>
            <div
              class="order-stack bakery-process__stack"
              role="region"
              :aria-roledescription="site.labels.carousel"
              :aria-label="site.labels.cardStack"
              tabindex="0"
              :class="{ 'order-stack--dragging': dragging }"
              :style="{ '--order-drag-x': `${dragX}px`, '--order-drag-rotation': `${Math.max(-8, Math.min(8, dragX / 25))}deg`, '--order-release-x': `${releaseX}px`, '--order-release-rotation': `${Math.max(-8, Math.min(8, releaseX / 25))}deg`, '--order-exit-x': `${exitX}px`, '--order-exit-rotation': `${Math.sign(exitX) * 8}deg` }"
              @click="onClick"
              @keydown="onKeydown"
              @pointerdown="onPointerDown"
              @pointermove="onPointerMove"
              @pointerup="onPointerUp"
              @pointercancel="onPointerCancel"
              @dragstart.prevent
            >
              <div v-for="(card, index) in site.bakery.process.cards" :key="card.title" class="order-card bakery-process__card" :class="{ 'order-card--front': activeIndex === index, 'order-card--entering': animating && activeIndex === index, 'order-card--exiting': animating && exitIndex === index, 'order-card--drag-exiting': dragExiting && exitIndex === index }" :aria-hidden="activeIndex !== index">
                <img :src="card.image" alt="" loading="lazy" draggable="false" />
                <div class="order-card__copy">
                  <h3>{{ String(index + 1).padStart(2, '0') }}.<br />{{ card.title }}</h3>
                  <p>{{ card.description }}</p>
                </div>
              </div>
              <span class="sr-only" aria-live="polite">{{ site.labels.card }} {{ activeIndex + 1 }} {{ site.labels.of }} {{ site.bakery.process.cards.length }}</span>
            </div>
          </div>
          <div class="bakery-process__mobile" data-reveal>
            <article v-for="card in site.bakery.process.cards" :key="card.title">
              <h3>{{ card.title }}.</h3>
              <p>{{ card.description }}</p>
            </article>
          </div>
        </div>
      </section>
      <section class="bakery-visit">
        <div class="section-container bakery-visit__inner" data-reveal>
          <img :src="site.bakery.visit.sticker" alt="" />
          <h2 class="display-heading"><span v-for="line in site.bakery.visit.title" :key="line">{{ line }}</span></h2>
          <p>{{ site.bakery.visit.description }}</p>
          <div class="bakery-visit__actions">
            <WaveButton href="/#visit-section" tone="blue">{{ site.bakery.visit.directions }}</WaveButton>
            <WaveButton :href="site.links.menu">{{ site.bakery.visit.menu }}</WaveButton>
          </div>
        </div>
      </section>
      <SharedSections />
    </main>
    <SiteFooter :site="site" />
  </div>
</template>
