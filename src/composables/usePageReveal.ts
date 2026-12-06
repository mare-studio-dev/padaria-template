import { onMounted, onUnmounted, type Ref } from 'vue'

export function usePageReveal(root: Ref<HTMLElement | null>) {
  let observer: IntersectionObserver | undefined
  onMounted(() => {
    const elements = root.value?.querySelectorAll('[data-reveal]')
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer?.unobserve(entry.target)
          }
        }
      }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' })
      elements?.forEach(element => observer?.observe(element))
    } else elements?.forEach(element => element.classList.add('is-visible'))
  })
  onUnmounted(() => observer?.disconnect())
}
