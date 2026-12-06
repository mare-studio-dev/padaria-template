import { onMounted, onUnmounted, type Ref } from 'vue'

export function useHeroMotion(hero: Ref<HTMLElement | null>) {
  let frame = 0
  let height = 1
  let previous = -1
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  function update() {
    frame = 0
    const progress = reducedMotion.matches ? 0 : Math.min(1, Math.max(0, window.scrollY / height))
    if (progress === previous) return
    previous = progress
    hero.value?.style.setProperty('--hero-progress', String(progress))
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update)
  }
  function resize() {
    height = Math.max(1, window.innerHeight)
    schedule()
  }
  onMounted(() => {
    height = Math.max(1, window.innerHeight)
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', resize, { passive: true })
    reducedMotion.addEventListener('change', schedule)
  })
  onUnmounted(() => {
    cancelAnimationFrame(frame)
    window.removeEventListener('scroll', schedule)
    window.removeEventListener('resize', resize)
    reducedMotion.removeEventListener('change', schedule)
  })
}
