<script setup lang="ts">
import { nextTick, onMounted, watch } from 'vue'
import { useRoute } from 'vitepress'
import DefaultTheme from 'vitepress/theme'

const { Layout } = DefaultTheme
const route = useRoute()

function prettyLanguage(value: string) {
  const map: Record<string, string> = {
    ts: 'TypeScript', typescript: 'TypeScript', js: 'JavaScript', javascript: 'JavaScript',
    py: 'Python', python: 'Python', sh: 'Shell', bash: 'Bash', html: 'HTML', css: 'CSS',
    json: 'JSON', vue: 'Vue', md: 'Markdown', text: 'Text'
  }
  return map[value] || value.toUpperCase()
}

function enhanceCodeBlocks() {
  document.querySelectorAll<HTMLElement>('.vp-doc div[class*="language-"]').forEach((block) => {
    if (block.dataset.shdEnhanced === '1') return
    block.dataset.shdEnhanced = '1'
    const match = [...block.classList].find((name) => name.startsWith('language-'))
    const language = match?.replace('language-', '') || 'text'
    const title = block.querySelector('.lang')?.textContent || prettyLanguage(language)
    const toolbar = document.createElement('div')
    toolbar.className = 'shd-code-toolbar'
    toolbar.innerHTML = `<div class="shd-code-meta"><span class="shd-code-dot"></span><span>${title}</span></div><div class="shd-code-actions"><button type="button" data-code-action="wrap">Wrap</button><button type="button" data-code-action="collapse">Collapse</button></div>`
    toolbar.addEventListener('click', (event) => {
      const button = (event.target as HTMLElement).closest<HTMLButtonElement>('button[data-code-action]')
      if (!button) return
      if (button.dataset.codeAction === 'wrap') {
        block.classList.toggle('is-wrapped')
        button.textContent = block.classList.contains('is-wrapped') ? 'No wrap' : 'Wrap'
      }
      if (button.dataset.codeAction === 'collapse') {
        block.classList.toggle('is-collapsed')
        button.textContent = block.classList.contains('is-collapsed') ? 'Expand' : 'Collapse'
      }
    })
    block.prepend(toolbar)
  })
  document.querySelectorAll<HTMLImageElement>('.vp-doc img:not([loading])').forEach((img) => { img.loading = 'lazy' })
}

async function refreshEnhancements() {
  await nextTick()
  window.requestAnimationFrame(enhanceCodeBlocks)
}

onMounted(refreshEnhancements)
watch(() => route.path, refreshEnhancements)
</script>

<template>
  <Layout>
  </Layout>
</template>
