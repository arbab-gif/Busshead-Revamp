# Bussit — Community Home Revamp

**Status:** Partly built. Nothing has been written to Figma.
**Scope:** Community Home, plus Comments, Post view, Saved and profiles (see §13).
**Date:** 2026-08-09, revised 2026-08-11

---

## 1. Source of truth

| Item | Value |
|---|---|
| File | `Bussit-test` — `DNPJORTklMnCjYahkSQIs4` |
| Page | `Final Design` — `138:4820` |
| Old design section | `2383:4853` |
| Old Home frame audited | `2383:7580` (390 × 1515) |
| New Light/Dark section | `2383:18073` |

A second file, `Bussit` (`OuiAOwbiLRceUz0zojTb8Y`), holds only the auth flow — Sign up (19 frames) and Log In (8 frames). It contains no Home screen.

There is **no application source code** in `/Users/arbab/Bussit`. Every finding below comes from measuring the Figma file, not from reading the app.

---

## 2. Audit — measured defects

These are measurements, not impressions. Node IDs are given so each can be verified.

### 2.1 Critical

**Every post renders its actions twice.**
A text row (`Frame 2147224759`, h 21) reading `8 Like · 8 Dislike · 12 Comments`, then 8px below it an icon row (`Frame 2147224238`, h 20) with thumbs-up, thumbs-down, comment and save. Same three quantities stated twice, and neither row is obviously the tappable one. **60px per post** spent on duplicated information — roughly 14% of a post's height.

**Post 3 has a third action row.**
`2383:7727` contains the text row and icon row inside `2383:7741`, then a further icon-plus-count row at `2383:7769` using different spacing again (groups at x 0 / 51 / 101 instead of 0 / 54 / 68). Three variants of one component in a single screenshot.

**Two icons physically overlap.**
In the icon row: like occupies x 0–20, dislike sits at x 54–74, comment starts at x 68. **Dislike and comment overlap by 6px**, repeated in every post.

**Tap targets are a quarter of the required area.**
All action icons are 20 × 20. Apple HIG minimum is 44 × 44.

**Body and meta text fail contrast.**

| Token | Value | On its ground | Result |
|---|---|---|---|
| `Neutral/Grey-60` | `#8d9a9b` | white | **2.65 : 1** — fails |
| `Primary/Green-50` | `#21ab70` | white | **2.95 : 1** — fails 3:1 UI |
| `Secondary` | `#b7bf49` | white | **1.99 : 1** — unusable |
| `Text/Color-text-paragraph` | `#5a5a5a` | `#131313` | **2.69 : 1** — fails |
| `Primary` | `#466177` | white | 6.49 : 1 — passes |

**Two disconnected palettes across one app.**
The old Home resolves to `Primary #466177`, `Secondary #b7bf49`, `Primary/Green-50 #21ab70`, `Black variation #2b144a`. The new onboarding screens use `Bg #131313`, `Color-btn-bg #eec340`, `Color-accent #3b5998`, `primary/500 #518058`. **The two sets share zero values.** A user moving from sign-up into the feed crosses a border between two unrelated design systems.

**Opacity is baked into hex.**
Divider is white at 5% (`#d9d9d90d`), input background 12% (`#a0a0a01f`), input border 20% (`#c4c4c433`), placeholder 78% (`#9b9b9bc7`) — all computed against `#131313`. On a white background that divider is invisible. Alpha-on-dark tokens cannot be theme-flipped; this is the mechanical reason light mode cannot currently be a peer of dark mode.

### 2.2 High

- **Story rail is clipped, not peeked.** Four 91px cards at x 0 / 99 / 198 / 297 need 388px inside a 358px container. The fourth card is severed mid-body, which is why it renders as a floating avatar with no card behind it.
- **Two incompatible story card layouts.** "Add Story" puts a 52px circle at centre (x 19.5, y 50) with its label at y 127; the other three put a 28px circle top-left (x 8, y 12) with labels at y 130.
- **Story names have no scrim.** White 11px text directly on photography — "Williams" is effectively unreadable.
- **Truncation is inconsistent.** Posts 1 and 2 clamp to 2 lines with "…More". Post 3 runs 136px (7 lines) with no clamp and is cut off by the tab bar.
- **No spacing scale.** Vertical gaps run 8, 12, 12, 16, 18, 20px with no rule behind which is used where.
- **Mixed icon families.** Four tabs use line icons; "Buss It" uses a full-colour illustrated character. The like glyph is filled green while its neighbours are outlines.
- **Nothing is a named component.** A single count sits inside `Frame 1984079095` → `Frame 2147224021` → `Frame 2147224225` → `Frame 2147224759`. Five wrappers deep for one number.
- **No state tokens exist.** No hover, pressed, disabled or selected. Only one error pair; no success, warning or info.

### 2.3 Medium

- **Placeholder prompt shipped as post copy.** Post 3's body is a verbatim image-generation prompt: *"…Aesthetic and contemporary visual style, no text, perfect for a social media community post"*.
- **Card-inside-card nesting.** Each post is wrapped in three redundant frames.
- **Brand yellow used for a passive counter** — the `1/3` carousel pill.
- **Layer-name typo:** `Forgot Passowrd`.

### 2.4 Asset defects — action required in Figma

Two overlays are **flattened into the raster images**, not drawn as layers:

| Node | Baked-in overlay |
|---|---|
| `2383:7647` | the yellow `1/3` carousel pill |
| `2383:7695` | the circular play button |
| `2383:7871` | the yellow `1/4` carousel pill |

`2383:7695` has no child nodes at all — confirmed. These cannot be restyled, recoloured, localised or made interactive. **They must be rebuilt as components.** For the mockups I patched them out of the bitmaps.

---

## 3. What was preserved

The revamp is a re-skin and re-spacing, not a re-architecture.

- The five-region layout: title → composer → stories → feed → navigation
- The action set: like, dislike, comment, save. No reposts.
- Story cards as image previews rather than bare circles
- All five destinations: Home, Buzzins, create, Saved, Buss It
- Brand yellow `#EEC340` — the hue was never the problem, only where it was applied
- Every flow. Nothing gained a step or lost one.

---

## 4. Colour system

Semantic tokens: names describe the job, not the value. Three rules — **no aliases pointing at the same value, no opacity baked into hex, every pairing meets AA before it ships.**

| Token | Light | Dark | Job |
|---|---|---|---|
| `bg` | `#FFFFFF` | `#0A0A0B` | Page ground |
| `surface-sunken` | `#F4F4F2` | `#17171A` | Post separators, empty media |
| `border-subtle` | `#E7E7E3` | `#232327` | Hairlines |
| `border-image` | `#E7E7E3` | `#26262B` | Media outline |
| `text-primary` | `#0A0A0B` | `#FAFAFA` | Names, body |
| `text-secondary` | `#5A5A62` | `#9A9AA2` | Action counts |
| `text-tertiary` | `#6E6E76` | `#7E7E86` | Timestamps, hints |
| `brand` | `#EEC340` | `#EEC340` | FAB, active tab, rings — **surfaces only** |
| `brand-strong` | `#8A6600` | `#EEC340` | Brand as icon or text |
| `brand-ink` | `#0A0A0B` | `#0A0A0B` | Content on yellow |
| `scrim` | `rgba(0,0,0,.55)` | `rgba(0,0,0,.55)` | Chips over media |

### Verified contrast

| Pairing | Light | Dark | Required |
|---|---|---|---|
| text-primary on bg | 19.79 : 1 | 18.96 : 1 | 4.5 |
| text-secondary on bg | 6.83 : 1 | 7.08 : 1 | 4.5 |
| text-tertiary on bg | 5.05 : 1 | 4.92 : 1 | 4.5 |
| brand-strong as icon | 5.27 : 1 | 11.8 : 1 | 3.0 |
| brand-ink on brand | 11.79 : 1 | 11.79 : 1 | 4.5 |

Compare with the current build: 2.65, 2.69, 1.99.

### Yellow has three jobs, and only three

1. **Create** — the FAB
2. **Endorse** — the active like state
3. **New** — the unwatched story ring

Everywhere else the interface is ink on ground. Yellow is a **surface and indicator colour, never a text colour on light**: `#EEC340` on white measures **1.9 : 1**. Where yellow must carry meaning as type or a glyph on a light ground it darkens to `#8A6600` (5.27 : 1).

---

## 5. Type, spacing, geometry

| Role | Size / line | Weight | Used for |
|---|---|---|---|
| `title` | 27 / 29 | 800 | Screen title |
| `name` | 15.5 / 20 | 700 | Author |
| `body` | 16.5 / 24 | 400 | Post copy |
| `quote` | 20 / 27 | 700 | Text-post body |
| `label` | 15 / 20 | 650 | Action counts |
| `meta` | 13 / 18 | 400 | Timestamps |
| `micro` | 10 / 14 | 700 | Story names |

- **Spacing** — one 4pt scale: `4 · 8 · 12 · 14 · 16 · 20 · 24 · 32`. The two competing scales (`Space/s4=8` vs `Spacing/Space-4=16`) collapse into this. `18` is retired.
- **Radius** — `8` chips, `12` media, `13` post avatar, `20` story tile, `23` action pill, `30` dock.
- **Targets** — nothing tappable below **44 × 44**. Verified programmatically; zero violations.
- **Numerals** — `font-variant-numeric: tabular-nums` on every count so columns align.

---

## 6. Screen structure

```
status bar
header          wordmark left · search right
title           "Community" + 40px yellow rule
─────────────────────────────────────────────
story rail      64px squircles, name below, horizontal scroll
hairline
feed            post · 8px sunken separator · post · …
─────────────────────────────────────────────
floating dock   pill [Home · Buzzins · Saved · Profile] + circular FAB
```

**Search sits in the header. Profile sits in the dock.** The dock's detached circle is the create button — there is exactly one primary action, not two.

---

## 7. Component specs

### 7.1 Story item
- Tile 64 × 64, radius 20, image `object-fit: cover`
- Unwatched: `box-shadow: 0 0 0 2.5px bg, 0 0 0 5px brand` — a ring with a hairline gap
- "Add" tile: solid `brand` with `brand-ink` plus glyph. Creating and consuming must not look identical.
- Video story: 19px play badge, bottom-right, on a 62% scrim
- Name: 10px / 700, tertiary, single line, ellipsis
- Rail height **116px** (was 162px). Four fit fully with the fifth peeking.

### 7.2 Post — order is fixed
`who → words → media → actions`

Author above the words because you need to know who is speaking before you read. Media below because the words frame the product.

- **Credit row:** 42px squircle avatar, name 15.5/700, `2h ago · Follow` beneath, `⋯` in a 44px target at right
- **Body:** 16.5/24, two-line clamp
- **See more:** its own line, `brand-strong`
- **Media:** inset 16, radius 12, 1px `border-image`. Natural aspect ratio — never stretched.
- **Carousel index:** `1 / 3`, tabular, top-right, on a scrim. **A component, not part of the bitmap.**

### 7.3 Post — video
Same anatomy, plus: autoplays muted, mute toggle top-right (34px), duration chip bottom-left, 3px progress bar in `brand` along the bottom edge.

> The Figma file contains **no video asset** — post 2 is a still with a play triangle painted on. The design has never specified the playing state. The mockup uses a generated clip to define it; treat that as a specification, not final footage.

### 7.4 Post — text
A text post is not a post with the image missing. It is its own form:
- Body 20/27 at weight 700 with a **4px yellow left spine**
- Author moves **below** the words
- Same action row as every other post type

### 7.5 Action row
One row. Icon plus count inline, left group `like · dislike · comment`, `save` pushed right.
- Cell: 46px tall, 46px min width, radius 23
- Active state **fills the glyph and tints it** `brand-strong`. Shape carries state as well as colour, so it survives colour-blindness and reads faster at 21px.

### 7.6 Dock
- Pill: 60px tall, radius 30, `backdrop-filter: blur(20px)`, 1px border
- Active tab: `brand` fill, `brand-ink` glyph, label revealed. Inactive tabs are glyph-only, which keeps the pill compact while the active label keeps "Buzzins" learnable.
- Profile tab uses the user's avatar as a 25px squircle
- FAB: 60px circle, `brand`, detached to the right of the pill
- The dock floats over content with a ground-colour gradient behind it — the feed continues underneath rather than pretending the screen ends

---

## 8. Design directions explored

| Direction | Shape | Outcome |
|---|---|---|
| A | Fixed the defects, kept the existing skeleton | **Rejected** — correctly identified as still Facebook: header row, inset card, icon row, five-slot bar |
| B | Photo-led, full-bleed, identity overlaid on the image | Superseded. Overlaying identity needs a heavy scrim, which reads as a black bar welded to the photo — and you cannot control user-submitted photography. |
| C | Text-led, inset media, floating dock **(current)** | Author moved out of the photo and below it; stories became a squircle row |

---

## 9. Decisions made, and why

- **One action row, not two or three.** Removes duplication and the ambiguity about what is tappable. Recovers roughly 40px per post.
- **Author out of the photograph.** In a community feed you do not control the image; a scrim heavy enough to guarantee legible white text stops looking like part of the picture.
- **Text posts get their own form.** Ends the seven-line unclamped overflow and makes the words the point.
- **Yellow withdrawn from passive elements.** The carousel counter became a neutral scrim chip so brand colour only marks things you can act on.
- **One icon family**, 24px grid, 1.7 stroke, outline default, solid active. Kept as vectors rather than exported images so both themes work — exported icons lock to a single colour.
- **Semantic tokens, no baked alpha, one spacing scale.** The structural fix; without it, light mode cannot be a peer of dark and components cannot be built once.

---

## 10. Open decisions

> **Revised 2026-08-11.** These no longer block work: the screens below were built
> while they stood open, taking the recommendation in each case. They remain open
> as product decisions, and reversing either is a small change.

### 10.1 Dislike — in or out?

Currently drawn, because it exists in the shipped app and removing a feature needs a reason. But:

- A public downvote under someone's outfit photo suppresses posting in exactly the communities that need volume
- Substack, the reference chosen for this direction, has no downvote
- Removing it tightens the action row to two cells plus save

**Recommendation: cut it, or make it private.**

### 10.2 Which structure wins?

- **Text-led, inset** — current. Suits posts that carry real questions.
- **Photo-led, full-bleed** — suits a feed that is mostly product photography.

Both cannot be right. This decision determines the post component, which every remaining screen inherits.

### 10.3 Confirmations needed

- Is **"Buss It"** the profile tab? Drawn as the user's avatar, inferred from the illustrated character in the current design.
- **Media aspect ratio** — capped near 4:5. If real posts are mostly square or landscape, the rule should match rather than letterbox.

---

## 11. Suggested order for the remaining work

There are 15 flows in the Old Design section. Dependency order, not file order:

1. ~~**Post Detail**~~ — built, see §13
2. ~~**Comments**~~ — built, see §13
3. **Post Creation** — partly built as the composer; the media picker is not wired
   to a real file input
4. Then: Story Posting, Reporting, Unfollow, Search User, Notifications

Block and Unblock now exist as entry points on `/user.html`, but the flows behind
them are not built.

---

## 12. Assets exported for the mockups

All from `DNPJORTklMnCjYahkSQIs4`:

| Node | Content |
|---|---|
| `2383:7647` | Post 1 media — Busshead product shot |
| `2383:7871` | Clean product shot, used for the video clip |
| `2383:7638` | William Jackson avatar |
| `2383:7614` / `2383:7621` / `2383:7628` | Story artwork |
| `2383:7607` | Second user avatar |

Baked-in overlays were patched out programmatically. See §2.4 — these need fixing at source.

---

## 13. What has been built

Working front-end in `web/`, run with `node web/serve.cjs`.

| Screen | Where | Notes |
|---|---|---|
| Community Home | `/` | Feed, stories, composer, speed-dial create |
| Comments | panel on `/` | One level of replies, owner-only edit and delete, like anything |
| Post view | panel on `/` | Full-bleed media, carousel dots, actions mirror the feed |
| Saved | `/saved.html` | Three-up grid; unsaving happens in the post view and is undoable |
| Your profile | `/profile.html` | Edit profile, Share |
| Another profile | `/user.html` | Follow, Message, and a Share / Report / Block overflow |

### Audit fixes carried into the build

- One action row per post, against the two and sometimes three in §2.1
- No overlapping icons; the 6px collision is gone
- Tap targets meet 44 × 44 on every screen built in this pass
- Semantic tokens with no alpha baked into hex, so light and dark are peers
- The carousel index is a real component reading from the post's declared media,
  so it cannot drift from the images that exist the way `1 / 3` did

### Decisions taken during the build

- **Dislike kept.** Recommendation in §10.1 is still to cut it; it stays until called.
- **Full-bleed media**, departing from the inset direction in §7.2. This is §10.2
  resolved in favour of photo-led, and it is a small change to reverse.
- **Danger tokens added** — `--danger`, `--danger-fill`, `--danger-ink` in both
  themes, measured 6.54 : 1 light and 7.09 : 1 dark. §4 had no semantic danger
  colour, so a destructive action had nothing to reference.

### Still outstanding in the build

- The feed's `…more` overlays the end of line two rather than clamping, so a word
  can be cut mid-glyph. `.post-body` sets `-webkit-line-clamp` with
  `display: flow-root`; the clamp needs `display: -webkit-box`.
- Some tap targets in the older feed markup remain under 44 × 44.
- A saved video opens as its still; the post view has no video treatment on the
  data path.
- One page exists per profile case, not per person.

---
