<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'

const props = defineProps<{ title: string; href?: string }>()
const resolvedHref = computed(() => props.href ? withBase(props.href) : undefined)
</script>

<template>
  <a v-if="resolvedHref" class="shd-card" :href="resolvedHref">
    <h3 class="shd-card__title">{{ title }}</h3>
    <div class="shd-card__meta"><slot /></div>
  </a>
  <article v-else class="shd-card">
    <h3 class="shd-card__title">{{ title }}</h3>
    <div class="shd-card__meta"><slot /></div>
  </article>
</template>
