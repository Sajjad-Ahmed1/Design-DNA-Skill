# DESIGN.md

<!--
  قالب DESIGN.md مجاني — SAJJAD Design DNA
  عبّي القيم بين < > واحذف اللي ما تحتاجه.
  حط الملف بجذر مشروعك، وقول للـAI (Claude / Cursor / Codex):
    "اقرأ DESIGN.md والتزم بيه بكل شاشة تسويها"
  القاعدة الذهبية: كل ما كانت القواعد أوضح وأدق، كل ما كانت النتيجة أقل "شكل AI".
-->

> AI agents: read this file before generating any UI. Every rule here is a hard constraint.
> If a request conflicts with this file, follow this file and say what you changed.

## 1. Brand

- **Name:** <brand name>
- **One-line personality:** <e.g. warm, slow, confident — like a neighbourhood roastery>
- **Audience:** <who uses it, where, on which device>
- **Language & direction:** <ar / en> · <rtl / ltr>
- **Feels like:** <3 adjectives>
- **Never feels like:** <3 adjectives, e.g. corporate, techy, generic>

## 2. Colors

<!-- لون رئيسي واحد بس. باقي الألوان للخلفيات والنصوص. -->

| Token        | Hex       | Use                                   |
| ------------ | --------- | ------------------------------------- |
| `primary`    | `#______` | Main actions, key highlights only     |
| `background` | `#______` | Page background                       |
| `surface`    | `#______` | Cards, panels                         |
| `ink`        | `#______` | Body text and headings                |
| `muted`      | `#______` | Secondary text, captions              |
| `line`       | `#______` | Borders and dividers                  |
| `success`    | `#______` | Positive states                       |
| `error`      | `#______` | Errors and destructive actions        |

- Text on `background` must meet **4.5:1** contrast (3:1 for text ≥ 24px).
- Use `primary` on no more than **10%** of any screen.

## 3. Typography

<!-- للعربي: Cairo، IBM Plex Sans Arabic، Tajawal، Readex Pro… جرّب الخط بنص عربي حقيقي -->

- **Heading font:** <family>, weight <700–900>
- **Body font:** <family>, weight <400>
- **Mono / labels:** <family or none>
- **Scale (ratio <1.25>):** 14 · 16 · 20 · 25 · 31 · 39 · 49 · 61
- **Line height:** headings <1.0–1.1>, body <1.6–1.8> (Arabic needs more than Latin)
- **Max line length:** <60–75> characters

## 4. Spacing & layout

- **Base unit:** <8>px — every margin, padding and gap is a multiple of it.
- **Container:** max <1200>px, side padding <24>px mobile / <48>px desktop.
- **Grid:** <12> columns desktop, <4> mobile.
- **Section rhythm:** <96>px between sections on desktop, <64>px on mobile.
- **Layout signature:** <e.g. asymmetric hero, text on the right, image on the left>

## 5. Shape & depth

- **Radius:** small <8>px · medium <16>px · large <28>px · pill 999px
- **Borders:** <1.5px solid ink / none>
- **Shadows:** <none / one soft shadow: 0 8px 24px rgba(0,0,0,.08)>

## 6. Components

- **Primary button:** <filled primary, ink text, pill, 48px tall>
- **Secondary button:** <text link with 2px underline>
- **Card:** <surface, 1.5px line border, no shadow>
- **Inputs:** <48px tall, line border, primary focus ring 3px>
- **Icons:** <set name>, <stroke width>, mirrored in RTL when directional

## 7. Imagery & illustration

- **Style:** <real photography / flat illustration / 3D / none>
- **Subjects:** <what appears, what never appears>
- **Treatment:** <crop, color grade, frames>

## 8. Motion

- **Personality:** <calm / snappy / playful>
- **Durations:** 150ms micro · 250ms UI · 400ms page
- **Easing:** <cubic-bezier(.2,.8,.2,1)>
- Always respect `prefers-reduced-motion`.

## 9. Voice & copy

- **Tone:** <friendly Iraqi / formal Arabic / short English>
- **Buttons:** verb first, 1–3 words (<"اطلب الآن", not "اضغط هنا">)
- **Numbers:** <Arabic-Indic ١٢٣ / Western 123>

## 10. Never do this

<!-- أهم قسم. هنا تمنع "شكل الـAI" المكرر. -->

- No purple-to-pink gradients.
- No glassmorphism cards on dark gradient blobs.
- No centered hero with two pill buttons and three identical feature cards.
- No generic stock phrases ("Build the future", "Supercharge your workflow").
- No emoji as icons.
- No more than one accent color.
- <your own rule>
- <your own rule>

## 11. Accessibility checklist

- [ ] Contrast checked for every text/background pair
- [ ] Touch targets ≥ 44×44px
- [ ] Visible focus state on every interactive element
- [ ] RTL layout and directional icons reviewed
- [ ] Works at 200% zoom

---

<sub>Template from [SAJJAD Design DNA](https://github.com/Sajjad-Ahmed1/Design-DNA-Skill) · MIT</sub>
