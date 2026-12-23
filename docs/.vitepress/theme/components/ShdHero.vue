<script setup lang="ts">
defineProps<{ eyebrow?: string; title: string }>()
</script>

<template>
  <section class="shd-hero">
    <div v-if="eyebrow" class="shd-hero__eyebrow">{{ eyebrow }}</div>
    <h1>{{ title }}</h1>
    <div class="shd-hero__copy"><slot /></div>
    <div v-if="$slots.actions" class="shd-hero__actions"><slot name="actions" /></div>
    <div v-if="$slots.pills" class="shd-pillbar"><slot name="pills" /></div>
  </section>
</template>
