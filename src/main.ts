import { createApp, h } from 'vue'
import { createRouter, createWebHistory, RouterView } from 'vue-router'
import Lenis from 'lenis'
import App from './App.vue'
import { site } from './config/site'
import 'lenis/dist/lenis.css'
import './style.css'
import './pages.css'

const smoothPointer = window.matchMedia('(min-width: 810px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
let lenis: Lenis | null = null
function updateSmoothScroll() {
  if (smoothPointer.matches && !lenis) {
    lenis = new Lenis({ autoRaf: true, anchors: true, smoothWheel: true, syncTouch: false, lerp: 0.16, stopInertiaOnNavigate: true })
  } else if (!smoothPointer.matches && lenis) {
    lenis.destroy()
    lenis = null
  }
}
smoothPointer.addEventListener('change', updateSmoothScroll)
updateSmoothScroll()

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: App, meta: { title: 'Padaria Três Fornadas | Pães, cucas e café em Joinville' } },
    { path: '/cardapio', component: () => import('./pages/MenuPage.vue'), meta: { title: 'Padaria Três Fornadas | Cardápio' } },
    { path: '/nossa-padaria', component: () => import('./pages/BakeryPage.vue'), meta: { title: 'Padaria Três Fornadas | Nossa padaria' } },
    // Endereços antigos (em inglês) seguem funcionando e mantêm hash e query.
    { path: '/menu', redirect: to => ({ path: '/cardapio', hash: to.hash, query: to.query }) },
    { path: '/our-bakery', redirect: to => ({ path: '/nossa-padaria', hash: to.hash, query: to.query }) },
    { path: '/:pathMatch(.*)*', component: () => import('./pages/NotFoundPage.vue'), meta: { title: 'Padaria Três Fornadas | Página não encontrada' } },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (to.path === from.path && !to.hash && !savedPosition) return undefined
    if (lenis) {
      requestAnimationFrame(() => lenis?.scrollTo(savedPosition?.top ?? (to.hash || 0), { immediate: !!savedPosition || to.path !== from.path }))
      return undefined
    }
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }
    return { top: 0 }
  },
})

router.afterEach(to => {
  document.title = String(to.meta.title || site.brand.name)
})

createApp({ render: () => h(RouterView) }).use(router).mount('#app')
