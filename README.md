# Bussit — Revamp Prototype

Working front-end prototype for the Bussit mobile app revamp. Runs in a browser at phone width, light and dark.

Source of truth for the designs: Figma file `Bussit` — `8jvF3fEKVCHj4j3OaHU6yn`, page **Final Design** (`138:4820`).
Audit and token rationale: `bussit-community-home-spec.md` in the design repo.

---

## Run it

```bash
node web/serve.cjs
```

Then open **http://localhost:5500**.

No build step and no dependencies — `web/` is plain HTML, CSS and JavaScript.

| URL | Screen |
|---|---|
| `/` | Community Home (feed) |
| `/profile.html` | Profile |
| `/index.html` | Auth flow (splash → login → sign up → OTP → reset) |

---

## What's in here

| Path | What it is |
|---|---|
| `web/` | **The prototype.** Vanilla HTML/CSS/JS, no framework |
| `web/community.css` | All tokens and component styles, shared across pages |
| `web/assets/` | Images exported from the Figma file |
| `design-ref/` | Screenshots of the current Figma designs, for comparison |
| `src/`, `index.html`, `vite.config.ts` | Earlier React/Vite pass at the auth flow. Superseded by `web/` |
| `tokens/`, `COLOR-SYSTEM.md` | Colour token definitions and contrast rules |

---

## Screens

**Community Home** — circular story rail (Add Story, Live ring, unwatched/watched), posts in
`who → words → media → actions` order, full-bleed media, single action row, floating dock with a
detached search circle and a create FAB.

**Composer** — opens from the FAB. `✕` / labelled **Post** pill / author / body / square media tiles
with corner remove / Photo + Video toolbar.

**Profile** — cover photo running to the top edge with the status bar over it, left-aligned avatar,
counts as a sentence, and **Posts / Reels** tabs. Posts render as full cards; Reels as a 9:16 grid.

**Feed extras** — sponsored posts carry a reach count that opens a "Seen by" sheet; posts surfaced
because someone you follow commented show that context plus the comment itself.

---

## Fixes carried over from the audit

- One action row per post (was two, and three on one post)
- No overlapping action icons (dislike and comment overlapped by 6px)
- Every tap target ≥ 44 × 44 (were 20 × 20)
- Contrast passes AA in both themes — measured 19.79 / 6.83 / 5.05 in light, 18.96 / 7.08 / 4.92 in dark
- Semantic tokens with no alpha baked into hex, so light and dark are peers
- Carousel index is a real component, not painted into the bitmap

---

## Open decisions

1. **Dislike** — still present. Spec recommends cutting it or making it private.
2. **Post structure** — currently text-led with **full-bleed** media, which is a departure from the
   spec's inset-media direction. This determines the post component every other screen inherits.
3. **Ad reach visibility** — the "Seen by" count and viewer list currently render for everyone.
   Usually impressions are advertiser-only; needs gating if so.

---

## Known gaps

- The media picker in the composer inserts a sample image; it is not wired to a real file input.
- Counts, viewers and feed content are hard-coded placeholders.
