import { onMounted, onUnmounted, type Ref } from 'vue'

export function useVisibleAnimations(root: Ref<HTMLElement | null>, selector: string) {
  let observer: IntersectionObserver | undefined
  let elements: HTMLElement[] = []
  onMounted(() => {
    if (!root.value || !('IntersectionObserver' in window)) return
    elements = [...root.value.querySelectorAll<HTMLElement>(selector)]
    if (root.value.matches(selector)) elements.unshift(root.value)
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) entry.target.classList.toggle('animations-offscreen', !entry.isIntersecting)
    }, { rootMargin: '100px 0px' })
    for (const element of elements) observer.observe(element)
  })
  onUnmounted(() => {
    observer?.disconnect()
    for (const element of elements) element.classList.remove('animations-offscreen')
  })
}
