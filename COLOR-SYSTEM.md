# Busshead — Color System

Golden-gradient brand, warm neutrals, full light + dark. Type face is **Inter**.

## Files

| File | Purpose |
|---|---|
| `src/styles/tokens.css` | Source of truth — primitives + semantic tokens for both themes |
| `src/styles/theme.css` | Tailwind **v4** `@theme` mapping (use instead of the config file) |
| `tailwind.config.js` | Tailwind **v3** mapping |
| `tokens/color.tokens.json` | DTCG tokens — import to Figma Variables / Tokens Studio / Style Dictionary |
| `src/theme.ts` | Theme controller (light / dark / system, persisted, no flash) |
| `preview/color-system.html` | Visual reference — open in a browser, toggle themes |

## The two layers

**Primitives** (`--gold-500`, `--neutral-200`) are the raw ramps. Never reference them in a component.
**Semantic tokens** (`--bg-brand`, `--text-secondary`, `--border-subtle`) are what components use. They are the only thing that changes between light and dark, so a component written against them themes for free.

```css
/* ✗ */ .card { background: var(--neutral-0); color: var(--neutral-900); }
/* ✓ */ .card { background: var(--bg-surface); color: var(--text-primary); }
```

## Brand gold

| Step | Hex | Use |
|---|---|---|
| 300 | `#ffd666` | Brand text/icons **in dark mode** |
| 400 | `#f7c244` | Hover on dark |
| 500 | `#e5a82b` | **Core brand.** Fills, gradient midpoint |
| 600 | `#c78a17` | Hover on light, focus ring |
| 700 | `#a06b10` | Brand text **in light mode** (lightest gold that passes AA) |

Four gradients ship: `--gradient-gold` (default 135° brand), `--gradient-gold-soft` (tinted backgrounds), `--gradient-gold-metallic` (hero / premium badges only — it's loud), `--gradient-gold-text` (for the `.text-gradient-gold` clip).

## Contrast rules — the ones that actually bite

1. **Gold 500 is not a text color on white.** Ratio ≈ 2:1. It's a *fill*. For gold text on light surfaces use `--text-brand` (gold-700, ≈ 4.6:1).
2. **Text on a gold fill is always `--text-on-brand`** (`#2b1e04`), in both themes. White on gold fails; dark ink passes at ~9:1. This token deliberately does *not* flip with the theme.
3. **Gradient text needs a fallback.** `.text-gradient-gold` sets a solid `color` first, then clips — so it degrades to gold-700/300 rather than invisible.
4. **Dark mode uses lighter gold for text** (300), same gold for fills (500) — brand recognition stays constant, legibility doesn't drop.

## Wiring it up

```html
<head>
  <script>/* paste NO_FLASH_SNIPPET from src/theme.ts here, before any CSS */</script>
  <link rel="stylesheet" href="/src/styles/tokens.css">
</head>
```

```ts
import { initTheme, applyTheme, watchSystemTheme } from './theme';

initTheme();            // on boot
watchSystemTheme();     // follow the OS while preference is "system"
applyTheme('dark');     // from a toggle
```

Tailwind v3: keep `tailwind.config.js`, use `bg-brand`, `text-content-secondary`, `border-subtle`, `bg-gold`.
Tailwind v4: delete the config, `@import "./styles/theme.css"` instead.

## Inter

Loaded as `--font-sans` with `cv11` (single-storey `a`) and `ss01` enabled, plus `opsz 32` for the variable cut. Install with `npm i @fontsource-variable/inter` and `import '@fontsource-variable/inter'`, or self-host — the token stack falls back to system UI faces if Inter is missing.

## Figma

`tokens/color.tokens.json` maps 1:1 to a Figma variable collection with **Light** and **Dark** modes: create collection `theme` with the two modes, import the `theme.light` / `theme.dark` groups as the mode values, and the `color.*` groups as a separate `primitives` collection that the semantic ones alias to.

> Note: the connected Figma account (`graphics@zenkoders.com`) currently has a **View seat** on Adam Zarb-Cousin's team, so these can't be pushed into the Busshead file automatically. A Full/editor seat is required.
