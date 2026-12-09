<script setup lang="ts">
import type { Product } from '../config/site'
import productRibbonBack from '../assets/product-ribbon-back.svg?raw'
import productRibbonFront from '../assets/product-ribbon-front.svg?raw'

withDefaults(defineProps<{ product: Product; variant?: 'home' | 'menu'; alt?: string }>(), {
  variant: 'home',
  alt: undefined,
})
</script>

<template>
  <article class="product-card" :class="{ 'menu-product': variant === 'menu', 'product-card--framed': product.framed }">
    <div class="product-card__image">
      <span class="product-ribbon product-ribbon--back" aria-hidden="true" v-html="productRibbonBack"></span>
      <span class="product-card__product">
        <span class="product-card__shadow" aria-hidden="true"></span>
        <img :src="product.image" :alt="alt ?? product.name" loading="lazy" />
      </span>
      <span class="product-ribbon product-ribbon--front" aria-hidden="true" v-html="productRibbonFront"></span>
    </div>
    <span class="product-card__price">{{ product.price }}</span>
    <h3>{{ product.name }}</h3>
    <p>{{ product.description }}</p>
  </article>
</template>
