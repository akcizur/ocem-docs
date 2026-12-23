import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import ShdHero from './components/ShdHero.vue'
import ShdGrid from './components/ShdGrid.vue'
import ShdCard from './components/ShdCard.vue'
import ShdPill from './components/ShdPill.vue'
import './styles.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('ShdHero', ShdHero)
    app.component('ShdGrid', ShdGrid)
    app.component('ShdCard', ShdCard)
    app.component('ShdPill', ShdPill)
  }
} satisfies Theme
