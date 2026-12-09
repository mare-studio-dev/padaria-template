<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import type { SiteConfig } from '../config/site'

defineProps<{ site: SiteConfig }>()
const wordmark = ref<HTMLElement | null>(null)
let stopNudge: (() => void) | undefined

onMounted(() => {
  const root = wordmark.value
  if (!root) return

  const motion = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
  const pieces = [...root.querySelectorAll<HTMLElement>('.site-footer__deco')].map((element) => ({
    element,
    x: Number(element.dataset.x),
    y: Number(element.dataset.y),
    dx: 0, dy: 0, dr: 0, vx: 0, vy: 0, vr: 0,
    tx: 0, ty: 0, tr: 0,
  }))
  let frame = 0
  let previousTime = 0

  function animate(time: number) {
    const step = Math.min((time - (previousTime || time)) / 16.67, 2)
    previousTime = time
    let moving = false
    for (const piece of pieces) {
      piece.vx = (piece.vx + (piece.tx - piece.dx) * .035 * step) * Math.pow(.76, step)
      piece.vy = (piece.vy + (piece.ty - piece.dy) * .035 * step) * Math.pow(.76, step)
      piece.vr = (piece.vr + (piece.tr - piece.dr) * .035 * step) * Math.pow(.76, step)
      piece.dx += piece.vx * step
      piece.dy += piece.vy * step
      piece.dr += piece.vr * step
      piece.element.style.setProperty('--nudge-x', `${piece.dx}px`)
      piece.element.style.setProperty('--nudge-y', `${piece.dy}px`)
      piece.element.style.setProperty('--nudge-rotation', `${piece.dr}deg`)
      moving ||= Math.abs(piece.tx - piece.dx) + Math.abs(piece.ty - piece.dy) + Math.abs(piece.vx) + Math.abs(piece.vy) > .08
    }
    frame = moving ? requestAnimationFrame(animate) : 0
    if (!moving) {
      previousTime = 0
      for (const piece of pieces) {
        piece.dx = piece.tx
        piece.dy = piece.ty
        piece.dr = piece.tr
        piece.vx = piece.vy = piece.vr = 0
        piece.element.style.setProperty('--nudge-x', `${piece.dx}px`)
        piece.element.style.setProperty('--nudge-y', `${piece.dy}px`)
        piece.element.style.setProperty('--nudge-rotation', `${piece.dr}deg`)
      }
    }
  }

  function start() {
    if (!frame) frame = requestAnimationFrame(animate)
  }

  function reset() {
    for (const piece of pieces) piece.tx = piece.ty = piece.tr = 0
    start()
  }

  function move(event: PointerEvent) {
    if (!motion.matches || event.pointerType !== 'mouse') return
    const bounds = root!.getBoundingClientRect()
    const radius = bounds.width * .15
    const strength = bounds.width * .105
    const x = event.clientX - bounds.left
    const y = event.clientY - bounds.top
    for (const piece of pieces) {
      const awayX = piece.x * bounds.width - x
      const awayY = piece.y * bounds.height - y
      const distance = Math.hypot(awayX, awayY)
      const force = Math.pow(Math.max(0, 1 - distance / radius), 1.6) * strength
      const directionX = distance ? awayX / distance : 0
      const directionY = distance ? awayY / distance : -1
      piece.tx = directionX * force
      piece.ty = directionY * force
      piece.tr = directionX * force / strength * 16
    }
    start()
  }

  root.addEventListener('pointermove', move)
  root.addEventListener('pointerleave', reset)
  motion.addEventListener('change', reset)
  stopNudge = () => {
    root.removeEventListener('pointermove', move)
    root.removeEventListener('pointerleave', reset)
    motion.removeEventListener('change', reset)
    cancelAnimationFrame(frame)
  }
})

onUnmounted(() => stopNudge?.())

</script>

<template>
  <footer class="site-footer scallop-top">
    <div class="site-footer__inner">
      <div class="site-footer__top">
        <nav class="site-footer__links" :aria-label="site.labels.mainNavigation">
        <div class="site-footer__group">
          <h3>{{ site.footer.navigation }}</h3>
          <RouterLink :to="site.links.bakery">{{ site.labels.bakery }}</RouterLink>
          <RouterLink :to="site.links.menu">{{ site.labels.menu }}</RouterLink>
        </div>
        <div class="site-footer__group">
          <h3>{{ site.footer.connect }}</h3>
          <a v-if="site.contact.whatsapp" :href="site.links.order" target="_blank" rel="noopener noreferrer">{{ site.labels.whatsapp }}</a>
          <a v-if="site.contact.phone" :href="`tel:${site.contact.phone}`">{{ site.labels.phone }}</a>
          <a v-if="site.contact.email" :href="`mailto:${site.contact.email}`">{{ site.labels.email }}</a>
          <a v-if="site.contact.instagram" :href="site.contact.instagram" target="_blank" rel="noopener noreferrer">{{ site.labels.instagram }}</a>
          <p v-if="!site.contact.email && !site.contact.phone && !site.contact.whatsapp && !site.contact.instagram">{{ site.labels.contactPending }}</p>
        </div>
        <div class="site-footer__group">
          <h3>{{ site.footer.visit }}</h3>
          <p>{{ site.visit.address }}</p>
          <p v-if="site.visit.district">{{ site.visit.district }}</p>
          <p v-for="hours in site.footer.hours" :key="hours">{{ hours }}</p>
        </div>
        </nav>
        <div v-if="site.links.newsletter" class="site-footer__signup">
        <p>{{ site.footer.signup }}</p>
        <form method="post" :action="site.links.newsletter">
          <label class="sr-only" for="newsletter-email">{{ site.labels.newsletterEmail }}</label>
          <input id="newsletter-email" type="email" name="email" required :placeholder="site.labels.newsletterPlaceholder" autocomplete="email" />
          <button type="submit">{{ site.labels.newsletterSubmit }}</button>
        </form>
        </div>
      </div>
      <div ref="wordmark" class="site-footer__wordmark" aria-hidden="true" :style="{ '--word-scale': Math.min(1, 5.4 / site.brand.footerWord.length) }">
        <span>{{ site.brand.footerWord }}</span>
        <img class="site-footer__deco site-footer__deco--bread" data-x="0.31" data-y="0.25" :src="site.decorations.footer.bread" alt="" draggable="false" />
        <img class="site-footer__deco site-footer__deco--cookie" data-x="0.87" data-y="0.29" :src="site.decorations.footer.cookie" alt="" draggable="false" />
        <img class="site-footer__deco site-footer__deco--pastry" data-x="0.21" data-y="0.81" :src="site.decorations.footer.pastry" alt="" draggable="false" />
        <img class="site-footer__deco site-footer__deco--bag" data-x="0.69" data-y="0.74" :src="site.decorations.footer.bag" alt="" draggable="false" />
        <img class="site-footer__deco site-footer__deco--club" data-x="0.50" data-y="0.50" :src="site.decorations.footer.club" alt="" draggable="false" />
      </div>
      <div class="site-footer__bottom">
        <span>{{ site.footer.credit }}</span>
        <div v-if="site.links.privacy || site.links.terms">
          <a v-if="site.links.privacy" :href="site.links.privacy">{{ site.labels.legalPrivacy }}</a>
          <span v-if="site.links.privacy && site.links.terms" aria-hidden="true">·</span>
          <a v-if="site.links.terms" :href="site.links.terms">{{ site.labels.legalTerms }}</a>
        </div>
      </div>
    </div>
  </footer>
</template>
