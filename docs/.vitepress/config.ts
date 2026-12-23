import { defineConfig } from 'vitepress'

const sidebar = [
  {
    text: 'Začínáme',
    items: [
      { text: 'Úvod', link: '/' },
      { text: 'Architektura', link: '/architecture' }
    ]
  },
  {
    text: 'Rozhraní',
    items: [
      { text: 'Code blocks', link: '/code-blocks' },
      { text: 'Loading', link: '/loading' },
      { text: 'Scrolling', link: '/scrolling' }
    ]
  },
  {
    text: 'Projekt',
    items: [
      { text: 'Release notes', link: '/release-notes' }
    ]
  }
]

export default defineConfig({
  title: 'ShadDocs Dark',
  description: 'Minimalistická tmavá dokumentace postavená na VitePress.',
  lang: 'cs-CZ',
  // GitHub Pages project-site path.
  base: '/ocem-docs/',
  // Export the complete static website to the repository-root dist/ directory.
  outDir: '../dist',
  cleanUrls: true,
  // Vypnuto: VitePress otherwise invokes `git` to resolve the last commit
  // timestamp. This keeps the dev server working even when Git is not installed.
  lastUpdated: false,
  // Enforce dark mode and remove the light/dark appearance toggle.
  appearance: 'force-dark',
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#09090b' }],
    ['meta', { name: 'color-scheme', content: 'dark' }]
  ],
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'ShadDocs Dark',
    search: { provider: 'local' },
    nav: [
      { text: 'Dokumentace', link: '/' },
      { text: 'Architektura', link: '/architecture' },
      { text: 'GitHub', link: 'https://github.com' }
    ],
    sidebar,
    outline: { level: [2, 3], label: 'Na této stránce' },
    docFooter: { prev: 'Předchozí stránka', next: 'Další stránka' },
    returnToTopLabel: 'Zpět nahoru',
    sidebarMenuLabel: 'Menu',
    footer: {
      message: 'Vytvořeno s VitePress.',
      copyright: 'ShadDocs Dark'
    }
  },
  markdown: {
    lineNumbers: false,
    theme: { light: 'github-dark', dark: 'github-dark' }
  },
  vite: {
    define: { __VUE_OPTIONS_API__: false }
  }
})
