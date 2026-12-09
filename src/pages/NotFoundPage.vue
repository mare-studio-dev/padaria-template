<script setup lang="ts">
import { site } from '../config/site'
import { themeStyle } from '../config/theme'
import SiteHeader from '../components/SiteHeader.vue'
import SiteFooter from '../components/SiteFooter.vue'
import WaveButton from '../components/WaveButton.vue'
</script>

<template>
  <div class="site not-found-page" :style="themeStyle">
    <SiteHeader :site="site" />
    <main>
      <section class="hero interior-hero not-found scallop-bottom">
        <img class="hero__background" :src="site.decorations.interiorHeroBackground" alt="" />
        <div class="hero__shade"></div>
        <div class="hero__content not-found__content">
          <h1 class="display-heading hero__title"><span v-for="line in site.notFound.title" :key="line">{{ line }}</span></h1>
          <img class="not-found__sticker" :src="site.decorations.storyPretzel" :alt="site.notFound.stickerAlt" />
          <p class="not-found__text">{{ site.notFound.description }}</p>
          <WaveButton href="/">{{ site.notFound.button }}</WaveButton>
        </div>
      </section>
    </main>
    <SiteFooter :site="site" />
  </div>
</template>
