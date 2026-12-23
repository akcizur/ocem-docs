---
title: Úvod
layout: doc
---

<ShdHero eyebrow="ShadDocs Dark · VitePress" title="Dokumentace, která působí jako produkt.">
Minimalistický tmavý dokumentační systém s čistou typografií, přehlednou navigací a vylepšenými bloky kódu.

<template #actions>
  <a href="/architecture">Prozkoumat architekturu</a>
  <a href="/code-blocks">Ukázky code blocků</a>
</template>

<template #pills>
  <ShdPill>VitePress 1.6.4</ShdPill>
  <ShdPill>Vue 3</ShdPill>
  <ShdPill>TypeScript</ShdPill>
  <ShdPill>Dark only</ShdPill>
</template>
</ShdHero>

## Co je uvnitř

<ShdGrid>
  <ShdCard title="Code blocks" href="/code-blocks">Toolbar, kopírování, zalamování, sbalení a označení jazyka.</ShdCard>
  <ShdCard title="Loading states" href="/loading">Skeleton komponenty a lazy loading obrázků.</ShdCard>
  <ShdCard title="Architektura" href="/architecture">Rozšíření výchozího VitePress tématu pomocí Vue a CSS.</ShdCard>
  <ShdCard title="Scrolling" href="/scrolling">Plynulé posouvání, kotvy a přístupnost.</ShdCard>
</ShdGrid>

## Ukázka

```ts [config.ts]
import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'ShadDocs Dark',
  appearance: 'force-dark'
})
```
