# ShadDocs Dark — VitePress

Jednojazyčná česká dokumentace postavená na **VitePress 1.6.4**, Vue 3 a TypeScriptu. Projekt používá výhradně tmavý vzhled; přepínač světlého/tmavého režimu i anglické verzování byly odstraněny.

## Požadavky

- Node.js 18 nebo novější
- npm
- Git není pro lokální vývoj vyžadován. Automatické `lastUpdated` je vypnuté, aby VitePress nespouštěl příkaz `git`.

## Spuštění

```bash
npm install
npm run dev
```

Aplikace bude dostupná na `http://localhost:5173/`. Pro přístup z lokální sítě je server spuštěn na `0.0.0.0`.

## Build a preview

```bash
npm run build
npm run preview
```

Výstup produkčního buildu je v `docs/.vitepress/dist`.

## Struktura

```text
.
├── .github/workflows/
├── docs/
│   ├── .vitepress/
│   │   ├── config.ts
│   │   └── theme/
│   │       ├── components/
│   │       ├── Layout.vue
│   │       ├── index.ts
│   │       └── styles.css
│   ├── public/
│   ├── index.md
│   ├── architecture.md
│   ├── code-blocks.md
│   ├── loading.md
│   ├── scrolling.md
│   └── release-notes.md
├── package.json
└── README.md
```

## Přidání stránky

1. Vytvořte Markdown soubor přímo v `docs/`, například `docs/api.md`.
2. Přidejte odkaz do `sidebar` v `docs/.vitepress/config.ts`.
3. Používejte interní odkazy ve tvaru `/api`.

## Vlastní komponenty

Komponenty `ShdHero`, `ShdGrid`, `ShdCard` a `ShdPill` jsou globálně registrované a lze je používat přímo v Markdownu.

## Code block s názvem souboru

````md
```ts [config.ts]
export default {}
```
````

## GitHub Pages

Pro projektovou stránku ve tvaru `https://uzivatel.github.io/repository/` nastavte v `docs/.vitepress/config.ts` `base: '/repository/'`. Pro uživatelskou stránku `https://uzivatel.github.io/` ponechte výchozí `/`.

GitHub Actions workflow provádí instalaci, build a nasazení na GitHub Pages.
