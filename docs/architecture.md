---
title: Architektura
---

# Architektura

Projekt je rozdělený do tří vrstev:

1. **VitePress core** pro generování dokumentace
2. **Vue theme layer** pro layout, komponenty a rozšíření
3. **CSS + Vue** pro tmavý vzhled a interakce

## Struktura

```text
docs/
  .vitepress/
  public/
  *.md
.github/workflows/
package.json
```

## Design tokens

```css
:root {
  --background: #09090b;
  --card: #111113;
  --border: #27272a;
  --radius: 16px;
}
```

## Doporučení

- držet komponenty malé
- nezdvojovat pluginy se stejnou funkcí
- barvy definovat pouze v tokens
- navigaci mapovat přímo na reálné soubory
