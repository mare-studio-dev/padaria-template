<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { site } from '../config/site'
import WaveButton from './WaveButton.vue'
import { useVisibleAnimations } from '../composables/useVisibleAnimations'

const faqOpen = ref<Set<number>>(new Set())
function toggleFaq(index: number) {
  const next = new Set(faqOpen.value)
  if (next.has(index)) next.delete(index)
  else next.add(index)
  faqOpen.value = next
}

const photoIndex = ref(0)
const photoPointerX = ref<number | null>(null)
const photoPointerY = ref<number | null>(null)
const photoDragX = ref(0)
const photoDragY = ref(0)
const photoDragging = ref(false)
const photoDragExiting = ref(false)
const photoReleaseX = ref(0)
const photoReleaseY = ref(0)
const photoExitX = ref(-160)
const photoSwiped = ref(false)
const photoExitIndex = ref<number | null>(null)
const photoAnimating = ref(false)
let photoTimer: number | undefined
let tickerObserver: ResizeObserver | undefined
let revealObserver: IntersectionObserver | undefined
const root = ref<HTMLElement | null>(null)
useVisibleAnimations(root, '.sticker-ticker')

function advancePhoto(direction = 1) {
  if (photoAnimating.value) return
  photoExitIndex.value = photoIndex.value
  photoIndex.value = (photoIndex.value + direction + site.gallery.images.length) % site.gallery.images.length
  photoAnimating.value = true
  photoTimer = window.setTimeout(() => {
    photoAnimating.value = false
    photoExitIndex.value = null
    photoDragExiting.value = false
  }, 800)
}
function onPhotoClick() {
  if (photoSwiped.value) { photoSwiped.value = false; return }
  advancePhoto()
}
function onPhotoPointerDown(event: PointerEvent) {
  if (photoAnimating.value || (event.pointerType === 'mouse' && event.button !== 0)) return
  if (event.pointerType === 'mouse') event.preventDefault()
  photoPointerX.value = event.clientX
  photoPointerY.value = event.clientY
  photoDragX.value = 0
  photoDragY.value = 0
  photoDragging.value = false
  ;(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId)
}
function onPhotoPointerMove(event: PointerEvent) {
  if (photoPointerX.value === null || photoPointerY.value === null) return
  photoDragX.value = event.clientX - photoPointerX.value
  photoDragY.value = event.clientY - photoPointerY.value
  if (Math.hypot(photoDragX.value, photoDragY.value) > 3) photoDragging.value = true
}
function onPhotoPointerCancel() {
  photoPointerX.value = null
  photoPointerY.value = null
  photoDragX.value = 0
  photoDragY.value = 0
  photoDragging.value = false
}
function onPhotoPointerUp(event: PointerEvent) {
  if (photoPointerX.value !== null && Math.abs(event.clientX - photoPointerX.value) > 40) {
    photoReleaseX.value = event.clientX - photoPointerX.value
    photoReleaseY.value = event.clientY - (photoPointerY.value ?? event.clientY)
    photoExitX.value = Math.sign(photoReleaseX.value) * Math.max(160, Math.abs(photoReleaseX.value) + 60)
    photoDragExiting.value = true
    advancePhoto(photoReleaseX.value < 0 ? 1 : -1)
    photoSwiped.value = true
    window.setTimeout(() => { photoSwiped.value = false }, 0)
  }
  onPhotoPointerCancel()
}
function onCarouselKey(event: KeyboardEvent) {
  if (event.key === 'ArrowRight') { event.preventDefault(); advancePhoto(1) }
  if (event.key === 'ArrowLeft') { event.preventDefault(); advancePhoto(-1) }
  if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); advancePhoto(1) }
}
function updateTickerMetrics() {
  const track = root.value?.querySelector<HTMLElement>('.sticker-ticker__track')
  const set = track?.querySelector<HTMLElement>('.sticker-ticker__set')
  if (!track || !set) return
  const gap = parseFloat(getComputedStyle(track).gap) || 0
  const cycle = set.getBoundingClientRect().width + gap
  track.style.setProperty('--ticker-cycle', `${cycle}px`)
  track.style.setProperty('--ticker-duration', `${cycle / 50}s`)
}
onMounted(() => {
  const tickerSet = root.value?.querySelector<HTMLElement>('.sticker-ticker__set')
  if (tickerSet) {
    tickerObserver = new ResizeObserver(updateTickerMetrics)
    tickerObserver.observe(tickerSet)
    updateTickerMetrics()
  }
  const elements = root.value?.querySelectorAll('[data-reveal]')
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          revealObserver?.unobserve(entry.target)
        }
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' })
    elements?.forEach(element => revealObserver?.observe(element))
  } else elements?.forEach(element => element.classList.add('is-visible'))
})
onUnmounted(() => {
  window.clearTimeout(photoTimer)
  tickerObserver?.disconnect()
  revealObserver?.disconnect()
})
</script>

<template>
  <div ref="root">
      <div class="sticker-ticker" role="region" :aria-label="`Ilustrações da ${site.brand.name}`">
        <div class="sticker-ticker__inner section-container">
          <div class="sticker-ticker__viewport">
            <div class="sticker-ticker__track" aria-hidden="true">
              <div v-for="copy in 2" :key="copy" class="sticker-ticker__set">
                <img v-for="sticker in site.decorations.ticker" :key="`${copy}-${sticker}`" :src="sticker" alt="" loading="lazy" decoding="async" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <section class="faq section-container">
        <div class="faq__heading" data-reveal>
          <h2 class="display-heading display-heading--small">{{ site.faq.title }}</h2>
          <WaveButton :href="site.links.catering">{{ site.faq.button }}</WaveButton>
        </div>
        <div class="faq__list" data-reveal>
          <div v-for="(item, index) in site.faq.items" :key="item.question" class="faq__item" :class="{ 'faq__item--open': faqOpen.has(index) }">
            <button type="button" :aria-expanded="faqOpen.has(index)" :aria-controls="`faq-answer-${index}`" @click="toggleFaq(index)">
              <span class="faq__icon" aria-hidden="true"></span>
              <span>{{ item.question }}</span>
            </button>
            <div :id="`faq-answer-${index}`" class="faq__answer" :aria-hidden="!faqOpen.has(index)"><p>{{ item.answer }}</p></div>
          </div>
        </div>
      </section>

      <section class="gallery section-container">
        <img class="gallery__background gallery__background--left" :src="site.decorations.galleryBackground" alt="" loading="lazy" decoding="async" />
        <img class="gallery__background gallery__background--right" :src="site.decorations.galleryBackground" alt="" loading="lazy" decoding="async" />
        <h2 class="display-heading" data-reveal>{{ site.gallery.title }}</h2>
        <div
          class="photo-stack"
          role="region"
          :aria-roledescription="site.labels.carousel"
          :aria-label="site.labels.photoStack"
          tabindex="0"
            :class="{ 'photo-stack--dragging': photoDragging }"
            :style="{ '--photo-drag-x': `${photoDragX}px`, '--photo-drag-y': `${photoDragY}px`, '--photo-drag-rotation': `${Math.max(-8, Math.min(8, photoDragX / 25))}deg`, '--photo-release-x': `${photoReleaseX}px`, '--photo-release-y': `${photoReleaseY}px`, '--photo-release-rotation': `${Math.max(-8, Math.min(8, photoReleaseX / 25))}deg`, '--photo-exit-x': `${photoExitX}px`, '--photo-exit-rotation': `${Math.sign(photoExitX) * 10}deg` }"
          @click="onPhotoClick"
          @keydown="onCarouselKey"
            @pointerdown="onPhotoPointerDown"
            @pointermove="onPhotoPointerMove"
          @pointerup="onPhotoPointerUp"
            @pointercancel="onPhotoPointerCancel"
            @dragstart.prevent
        >
            <div
            v-for="(photo, index) in site.gallery.images"
            :key="photo.src"
              :class="[`photo-stack__image photo-stack__image--${(index - photoIndex + site.gallery.images.length) % site.gallery.images.length}`, { 'photo-stack__image--entering': photoAnimating && photoIndex === index, 'photo-stack__image--exiting': photoAnimating && photoExitIndex === index, 'photo-stack__image--drag-exiting': photoDragExiting && photoExitIndex === index }]"
            >
              <img :src="photo.src" :alt="index === photoIndex ? photo.alt : ''" draggable="false" loading="lazy" decoding="async" />
            </div>
          <span class="sr-only" aria-live="polite">{{ site.labels.photo }} {{ photoIndex + 1 }} {{ site.labels.of }} {{ site.gallery.images.length }}</span>
        </div>
        <WaveButton v-if="site.contact.instagram" :href="site.contact.instagram" tone="blue" external>{{ site.gallery.button }}</WaveButton>
      </section>
  </div>
</template>
