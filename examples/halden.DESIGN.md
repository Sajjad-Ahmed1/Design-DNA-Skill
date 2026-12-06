# DESIGN.md — Halden

<!-- مثال معبّى: نفس الموقع اللي يطلع بريل DESIGN.md. استوديو خيالي للتوضيح فقط. -->

> AI agents: read this file before generating any UI. Every rule here is a hard constraint.

## 1. Brand

- **Name:** Halden, a fictional architecture & interiors studio
- **One-line personality:** calm, warm and crafted, like a sunlit room
- **Audience:** homeowners planning a renovation, browsing on desktop and phone
- **Language & direction:** en · ltr
- **Feels like:** quiet, natural, editorial
- **Never feels like:** techy, loud, template-y

## 2. Colors

| Token        | Hex       | Use                                         |
| ------------ | --------- | ------------------------------------------- |
| `primary`    | `#A4502E` | Italic accent word, section labels (terracotta) |
| `background` | `#F3EFE8` | Page background (limewash)                  |
| `ink`        | `#1A1A1A` | Headlines, body, primary button             |
| `muted`      | `#7A736A` | Captions, stat labels                       |
| `line`       | `#D9D2C6` | 1px dividers                                |

- `ink` on `background` = 15.2:1 · `primary` on `background` = 4.9:1 (both pass 4.5:1).
- Text over photos sits only on calm, light areas (empty wall), never over furniture.

## 3. Typography

- **Display:** Instrument Serif 400, letter-spacing −0.02em, line-height 0.92. One italic word per headline, in `primary`.
- **Body / UI:** Inter 400–600, line-height 1.5
- **Labels:** Inter 500–600, uppercase, letter-spacing 0.14em, 11–14px

## 4. Spacing & layout

- **Base unit:** 8px
- **Layout signature:** full-bleed interior photograph as the hero, headline left-aligned over the empty wall. Below: a serif statement on the left, an arch-cropped photo on the right, then a hairline stats row.

## 5. Shape & depth

- **Radius:** pill 999px for buttons; arch crop = full-radius top, square bottom. Nothing else is rounded.
- **Shadows:** none. Depth comes from photography.

## 6. Components

- **Primary button:** `ink` fill, limewash text, pill
- **Secondary:** text + "→"
- **Nav CTA:** outlined pill on a translucent limewash fill so it stays legible over photos

## 7. Imagery

- Real architectural photography only: warm afternoon light, natural materials (travertine, oak, linen, clay), lots of empty wall.
- No people posing, no stock illustrations, no 3D renders.

## 8. Motion

- Slow. Hero photo settles from scale 1.12 to 1 over ~2s; text fades up.
- Respect `prefers-reduced-motion`.

## 10. Never do this

- No purple gradients.
- No glass cards or blurred blobs.
- No centered hero.
- No stock icons or icon grids.
- Never more than one accent color (terracotta).
