# Busshead / Bussit — Community Home Revamp

Design work for the revamp of the Bussit mobile app's **Community Home** screen.

This repository contains **design deliverables only** — a written specification and self-contained HTML mockups. There is no application source code here.

---

## Contents

| Path | What it is |
|---|---|
| [`bussit-community-home-spec.md`](bussit-community-home-spec.md) | **Start here.** The handoff spec: audit, colour tokens, component specs, decisions, open questions. |
| [`design/community-home-screens.html`](design/community-home-screens.html) | The proposed screens — light and dark, 390 × 844, real photography. |
| [`design/community-home-annotated.html`](design/community-home-annotated.html) | The same screens with the rationale and reference mapping alongside. |
| [`design/direction-photo-led.html`](design/direction-photo-led.html) | Alternative direction — photo-led, full-bleed media. Still a live option. |
| [`design/audit-and-token-system.html`](design/audit-and-token-system.html) | The measured audit of the existing design and the full token tables. |

Every HTML file is self-contained — open it in a browser, no server or build step. Images and clips are embedded, so nothing loads from the network.

---

## Source of truth

| | |
|---|---|
| Figma file | `Bussit-test` — `DNPJORTklMnCjYahkSQIs4` |
| Page | `Final Design` — `138:4820` |
| Old Home frame audited | `2383:7580` |

Findings were measured from the Figma file, not estimated by eye. Node IDs are cited throughout the spec so each can be verified.

---

## Headline findings

- Every post renders its **actions twice** — a text row and an icon row carrying the same three numbers. One post carries a third variant.
- Two action icons **overlap by 6px**, in every post.
- Action tap targets are **20 × 20** against a 44 × 44 minimum.
- Body and meta text **fail WCAG AA**: measured 2.65 : 1, 2.69 : 1 and 1.99 : 1.
- Onboarding and the feed use **two palettes that share zero values**.
- Opacity is **baked into colour tokens**, which is why light mode cannot currently be a peer of dark mode.

Full detail, with node IDs and measurements, in §2 of the spec.

---

## Needs fixing at source in Figma

The carousel index pill and the video play button are **flattened into the raster images**, not drawn as layers — node `2383:7695` has no child nodes at all. They cannot be restyled, recoloured, localised or made interactive. They were patched out of the bitmaps for these mockups, but must be rebuilt as components.

See §2.4 of the spec.

---

## Open decisions

These block the remaining screens:

1. **Dislike — keep or cut?** Recommendation: cut it, or make it private.
2. **Which structure wins** — text-led and inset, or photo-led and full-bleed? This determines the post component, which every remaining screen inherits.

See §10 of the spec.

---

## Status

Proposal. **Nothing has been written to Figma.**
