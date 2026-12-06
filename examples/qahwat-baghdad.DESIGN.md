# DESIGN.md — قهوة بغداد

<!-- مثال معبّى: نفس الموقع اللي يطلع بريل DESIGN.md. علامة تجارية خيالية للتوضيح فقط. -->

> AI agents: read this file before generating any UI. Every rule here is a hard constraint.

## 1. Brand

- **Name:** قهوة بغداد (Qahwat Baghdad) — fictional specialty roastery in Karrada
- **One-line personality:** warm, slow and confident, like a neighbourhood roastery
- **Audience:** young Baghdadis on their phones, deciding where to sit tonight
- **Language & direction:** ar · rtl
- **Feels like:** warm, editorial, local
- **Never feels like:** corporate, techy, generic SaaS

## 2. Colors

| Token        | Hex       | Use                                   |
| ------------ | --------- | ------------------------------------- |
| `primary`    | `#FF5B1F` | Arch shape, key word in headline, accents |
| `background` | `#F4EFE6` | Page background (warm paper)          |
| `surface`    | `#FFFFFF` | Menu cards                            |
| `ink`        | `#141414` | Text, buttons, bands                  |
| `muted`      | `#5C564D` | Lead paragraph, nav links             |
| `line`       | `#141414` | 1.5px hairlines                       |
| `coffee`     | `#7A3E1D` | Illustration only                     |

- `ink` on `background` = 16.9:1 ✓ · `primary` is used for large type and shapes only (never small text).

## 3. Typography

- **Heading font:** Cairo 900, letter-spacing −1px, line-height 0.98
- **Body font:** Cairo 400, line-height 1.55
- **Labels:** JetBrains Mono 700, uppercase, letter-spacing 2px
- **Scale (1.25):** 16 · 20 · 25 · 31 · 39 · 61 · 88 · 112

## 4. Spacing & layout

- **Base unit:** 8px
- **Layout signature:** text block aligned right; a tall orange arch (شناشيل window) on the left holding a top-down coffee cup illustration.
- Hairline stats row under the hero; black marquee band at the bottom.

## 5. Shape & depth

- **Radius:** pill 999px for buttons; arch = full-radius top corners, square bottom.
- **Borders:** 1.5–2px solid ink.
- **Shadows:** none. Depth comes from overlap (sticker over arch).

## 6. Components

- **Primary button:** ink fill, paper text, pill, label "اطلب الآن ←"
- **Secondary:** text link with 2px ink underline
- **Sticker:** ink circle rotated −12°, two short words
- **Eyebrow:** orange text with a 28px orange line before it

## 8. Motion

- Calm. The arch grows from the bottom (scaleY, 600ms, back-out); text fades up 40px.
- Respect `prefers-reduced-motion`.

## 9. Voice & copy

- Iraqi, warm, short: "نحمّص على مهل." · "فنجان يستاهل الانتظار."
- Arabic-Indic numerals: ١٢ صنف · ٧ص – ١٢م

## 10. Never do this

- No purple gradients.
- No glass cards.
- No centered hero.
- No stock photos of latte art. Use the flat cup illustration.
- Never more than one accent color (orange).
