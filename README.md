# Busshead / Bussit — Community Revamp

Revamp of the Bussit mobile app. This repository holds two things:

1. **The design work** — a written specification and self-contained HTML mockups.
2. **A working prototype** — the revamped screens built as a runnable front-end.

---

## Run the prototype

```bash
node web/serve.cjs
```

Then open **http://localhost:5500**. No build step and no dependencies — `web/` is plain HTML, CSS and JavaScript.

| URL | Screen |
|---|---|
| `/` | Community Home (feed) |
| `/post.html` | Post detail — full copy, threaded comments |
| `/profile.html` | Your profile |
| `/profile.html#user=amaraosei` | Another user's profile (Follow / Message) |
| `/saved.html` | Saved posts |
| `/search.html` | Find people |
| `/activity.html` | Activity / notifications |
| `/index.html` | Auth flow (splash → login → sign up → OTP → reset) |

---

## Contents

### Design

| Path | What it is |
|---|---|
| [`bussit-community-home-spec.md`](bussit-community-home-spec.md) | **Start here.** The handoff spec: audit, colour tokens, component specs, decisions, open questions. |
| [`design/community-home-screens.html`](design/community-home-screens.html) | The proposed screens — light and dark, 390 × 844, real photography. |
| [`design/community-home-annotated.html`](design/community-home-annotated.html) | The same screens with the rationale and reference mapping alongside. |
| [`design/direction-photo-led.html`](design/direction-photo-led.html) | Alternative direction — photo-led, full-bleed media. Still a live option. |
| [`design/audit-and-token-system.html`](design/audit-and-token-system.html) | The measured audit of the existing design and the full token tables. |

Every HTML file is self-contained — open it in a browser, no server or build step.

### Prototype

| Path | What it is |
|---|---|
| `web/` | **The prototype.** Vanilla HTML/CSS/JS, no framework |
| `web/community.css` | All tokens and component styles, shared across pages |
| `web/assets/` | Images exported from the Figma file |
| `design-ref/` | Screenshots of the current Figma designs, for comparison |
| `src/`, `index.html`, `vite.config.ts` | Earlier React/Vite pass at the auth flow. Superseded by `web/` |
| `tokens/`, `COLOR-SYSTEM.md` | Colour token definitions and contrast rules |

---

## Source of truth

| | |
|---|---|
| Audited for the spec | `Bussit-test` — `DNPJORTklMnCjYahkSQIs4`, page `Final Design` (`138:4820`), old Home frame `2383:7580` |
| Built the prototype from | `Bussit` — `8jvF3fEKVCHj4j3OaHU6yn`, page `Final Design` (`138:4820`) |

> Both files carry the same designs under different keys. The second is the one currently shared and
> editable, and its `New Features` section matches the frames the spec audited. Worth consolidating
> onto one file before further work.

Findings were measured from the Figma file, not estimated by eye. Node IDs are cited throughout the spec.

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

## What the prototype implements

**Community Home** — circular story rail (Add Story, Live ring, unwatched/watched), posts in
`who → words → media → actions` order, full-bleed media, one action row, floating dock with a
detached search circle and a create FAB.

**Create** — the FAB expands a speed dial: Post / Story / Reel / Go Live.

**Composer** — `✕` / labelled **Post** pill / author / body / square media tiles with corner remove /
Photo + Video toolbar.

**Post detail** — full untruncated copy, six comment threads with replies on a connected spine, and a
composer. Reply is offered on top-level comments only.

**Profile** — centred header, hamburger menu, follower / following stat blocks, and icon tabs for
**Posts** and **Reels**, both as grids. Another user's profile swaps in Follow / Message, adds a back
arrow and drops the bottom nav.

**Search** — live filtering with the match highlighted, and a Follow button on every result.

**Activity** — grouped Today / Yesterday / Earlier, unread marked by a tint *and* a brand edge, post
thumbnails on content notifications, Follow buttons on follow notifications, plus suggestions.

**Saved** — large title, grid of saved posts with carousel and reel badges.

**Feed extras** — sponsored posts carry a reach count that opens a "Seen by" sheet; posts surfaced
because someone you follow commented show that context plus the comment itself. Share opens a custom
sheet: pick recipients, add a message, send.

Verified accounts carry a blue tick wherever their name appears.

### Audit fixes verified in the build

- One action row per post (was two, and three on one post)
- No overlapping action icons
- Every tap target ≥ 44 × 44
- Contrast passes AA in both themes — measured 19.79 / 6.83 / 5.05 light, 18.96 / 7.08 / 4.92 dark
- Semantic tokens with no alpha baked into hex, so light and dark are peers
- Carousel index is a real component, not painted into the bitmap

---

## Needs fixing at source in Figma

The carousel index pill and the video play button are **flattened into the raster images**, not drawn
as layers — node `2383:7695` has no child nodes at all. They cannot be restyled, recoloured, localised
or made interactive. They were patched out of the bitmaps for the mockups, and the prototype rebuilds
the index as a component, but they must still be fixed at source.

See §2.4 of the spec.

---

## Open decisions

1. **Dislike — keep or cut?** Recommendation: cut it, or make it private. Still present in the prototype.
2. **Which structure wins** — text-led and inset, or photo-led and full-bleed? This determines the post
   component, which every remaining screen inherits. The prototype currently uses **full-bleed** media,
   which departs from the spec's inset direction.
3. **Ad reach visibility** — the "Seen by" count and viewer list currently render for everyone.
   Impressions are usually advertiser-only; this needs gating if so.

See §10 of the spec for 1 and 2.

---

## Known gaps

- The media picker in the composer inserts a sample image; it is not wired to a real file input.
- Counts, viewers and feed content are hard-coded placeholders.
- Nothing has been written back to Figma.
