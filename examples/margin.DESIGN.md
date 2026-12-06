# DESIGN.md — Margin

<!-- مثال معبّى: نفس الموقع اللي يطلع بريل DESIGN.md. منتج خيالي للتوضيح فقط. -->

> AI agents: read this file before generating any UI. Every rule here is a hard constraint.

## 1. Brand

- **Name:** Margin, a fictional note-taking app that links your notes while you write
- **One-line personality:** calm, literate and quietly smart, like a good notebook
- **Audience:** researchers, PMs and writers on laptops
- **Language & direction:** en · ltr
- **Feels like:** editorial, warm, precise
- **Never feels like:** techy, neon, "AI startup"

## 2. Colors

| Token        | Hex       | Use                                        |
| ------------ | --------- | ------------------------------------------ |
| `primary`    | `#1E4D3B` | Italic accent word, active states, links   |
| `background` | `#F6F3EE` | Page background (warm paper)               |
| `surface`    | `#FFFFFF` | App window, cards                          |
| `ink`        | `#121212` | Headings, body, primary button             |
| `muted`      | `#5E5A53` | Lead text, nav links                       |
| `line`       | `#E4DED3` | 1px borders                                |
| `highlight`  | `#E8EFC4` | Text-marker highlight, max once per screen |

- `ink` on `background` = 16.9:1 · `muted` = 6.2:1 · `primary` = 8.7:1 (all pass 4.5:1).

## 3. Typography

- **Display:** Instrument Serif 400, letter-spacing −0.02em, line-height 0.95. One italic word per headline, in `primary`.
- **Body / UI:** Inter 400–600, line-height 1.5–1.6
- **Scale:** 12 · 14 · 16 · 21 · 27 · 34 · 70 · 128
- Small caps labels: Inter 600, 9–11px, uppercase, letter-spacing 0.08em, color `#A39E95`

## 4. Spacing & layout

- **Base unit:** 8px
- **Layout signature:** left-aligned hero (never centered). Headline, one-sentence lead, two actions, then a real product screenshot. Social proof as quiet wordmarks, no logo wall.

## 5. Shape & depth

- **Radius:** 7px list items · 12px popovers · 16px windows · 999px buttons and badges
- **Borders:** 1px `line`
- **Shadow:** one only, `0 24px 60px -20px rgba(30,40,30,.25)`, on the product window

## 6. Components

- **Primary button:** `ink` fill, paper text, pill, Inter 600
- **Secondary:** plain text + "→", no border
- **Announcement pill:** white, 1px line, green "New" badge inside
- **Popover:** `ink` background, small-caps green label, serif value

## 8. Motion

- Calm. Fade up 24–80px, 400–800ms, ease-out. No bounces, no parallax.
- Respect `prefers-reduced-motion`.

## 9. Voice & copy

- Short, human, specific: "Think in the margins." · "so ideas find each other."
- Buttons: "Start free", "See how it works →". Never "Get Started", "Learn more".

## 10. Never do this

- No purple gradients or gradient text.
- No glass cards or blurred blobs.
- No centered hero.
- No three identical feature cards with icon squares.
- No emoji, no sparkles icon.
- Never more than one accent color (green), plus the highlight marker.
