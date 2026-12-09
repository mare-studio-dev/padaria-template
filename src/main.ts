import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import '@fontsource-variable/bricolage-grotesque/standard.css'
import '@fontsource-variable/instrument-sans/standard.css'
import './style.css'
import App from './App.vue'
import Inicio from './pages/Inicio.vue'
import { site } from './config/site'

const raiz = document.documentElement
for (const [nome, cor] of Object.entries(site.tema)) raiz.style.setProperty(`--${nome}`, cor)

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Inicio, meta: { titulo: site.seo.titulo } },
    { path: '/cardapio', component: () => import('./pages/Cardapio.vue'), meta: { titulo: `Cardápio | ${site.marca.nome}` } },
    { path: '/:caminho(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, _from, salvo) {
    if (salvo) return salvo
    if (to.hash) return { el: to.hash }
    return { top: 0 }
  },
})

router.afterEach(to => {
  document.title = String(to.meta.titulo ?? site.seo.titulo)
})

createApp(App).use(router).mount('#app')
