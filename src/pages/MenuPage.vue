<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { site } from '../config/site'
import { themeStyle } from '../config/theme'
import { usePageReveal } from '../composables/usePageReveal'
import InteriorHero from '../components/InteriorHero.vue'
import ProductCard from '../components/ProductCard.vue'
import SharedSections from '../components/SharedSections.vue'
import SiteHeader from '../components/SiteHeader.vue'
import SiteFooter from '../components/SiteFooter.vue'

const route = useRoute()
const router = useRouter()
const root = ref<HTMLElement | null>(null)
usePageReveal(root)
const expanded = ref(false)
const category = computed(() => {
  const value = route.query.category
  return typeof value === 'string' && site.menu.categories.some(item => item.id === value) ? value : 'all'
})
const selected = computed(() => site.menu.categories.find(item => item.id === category.value)!)
const filtered = computed(() => category.value === 'all' ? site.menu.products : site.menu.products.filter(item => item.category === category.value))
const visible = computed(() => category.value === 'all' && !expanded.value ? filtered.value.slice(0, 9) : filtered.value)
function selectCategory(id: string) {
  expanded.value = false
  router.push(id === 'all' ? { path: site.links.menu } : { path: site.links.menu, query: { category: id } })
}
</script>

<template>
  <div ref="root" class="site menu-page" :style="themeStyle">
    <SiteHeader :site="site" />
    <main>
      <InteriorHero page="menu" />
      <section id="menu" class="menu-section">
        <div class="section-container menu-section__inner">
          <div class="menu-categories" :aria-label="site.labels.menuCategories">
            <button v-for="item in site.menu.categories" :key="item.id" type="button" class="menu-categories__item" :class="{ 'menu-categories__item--active': category === item.id }" :aria-pressed="category === item.id" @click="selectCategory(item.id)">
              <span class="menu-categories__icon"><img :src="item.icon" alt="" /></span>
              <span>{{ item.label }}</span>
            </button>
          </div>
          <div class="menu-section__intro" data-reveal>
            <h2 class="display-heading display-heading--small">{{ category === 'all' ? site.labels.freshCounter : selected.label }}</h2>
            <p>{{ selected.description }}</p>
          </div>
          <div class="menu-grid" data-reveal>
            <ProductCard v-for="product in visible" :key="product.id" :product="product" variant="menu" />
          </div>
          <button v-if="category === 'all' && !expanded" class="menu-section__more" type="button" @click="expanded = true">{{ site.labels.loadMore }}</button>
        </div>
      </section>
      <SharedSections />
    </main>
    <SiteFooter :site="site" />
  </div>
</template>
