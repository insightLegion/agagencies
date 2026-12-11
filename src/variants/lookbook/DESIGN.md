# Design E: Lookbook

A magazine lookbook. The hero and each category are full-screen photo panels with a huge wide uppercase title.
The two forms sit on a dark olive block at the end.

## Hypothesis

Most visitors arrive on a phone from WhatsApp or Instagram. A page that behaves like a story, one picture per
screen, keeps them scrolling to the form where a text-first page loses them. Test on mobile scroll depth and on
quotation requests from mobile.

## Tokens

### Color

| Name | Hex | Use |
|------|-----|-----|
| Bone | `#ECEBE4` | Page ground, button on dark panels |
| Soot | `#1C1E17` | Text on bone |
| Olive | `#2E3327` | Buyer and supplier form block |
| White | `#FFFFFF` | Text over photos, header via blend mode |
| Scrim | black at 10 to 70 percent | Gradient at the foot of every photo panel for legibility |

### Type

- **Syne** extra-bold, uppercase, tight, for every title and for the header wordmark. It is wide and loud, so it
  is used at large sizes only and nowhere in the body.
- **Inter** for body, labels and navigation.

| Role | Face | Size | Weight | Case |
|------|------|------|--------|------|
| Hero H1 | Syne | clamp(1.9rem, 8vw, 8rem), line-height 0.9 | 800 | Upper |
| Panel H2 | Syne | clamp(1.9rem, 7.5vw, 6.5rem) | 800 | Upper |
| Section H2 | Syne | clamp(1.9rem, 6vw, 4.5rem) | 800 | Upper |
| Fact H3 | Syne | 1.125rem | 800 | Upper |
| Buttons | Syne | 0.875rem, tracking wide | 700 | Upper |
| Body | Inter | 1rem to 1.125rem, line-height 1.6 | 400 | Sentence |

### Layout

- Full-bleed throughout. No container width; padding 20 px mobile, 40 px desktop.
- Fixed header in `mix-blend-mode: difference`, so it stays readable over any photo.
- Hero: 100 vh photo, title bottom-left, body and quote button in a row beneath.
- Category panels: 85 vh each, title bottom-left on even panels and bottom-right on odd panels, so the eye
  zigzags. A "01 / 04" counter marks the sequence.
- Facts: three portrait photos with a title and one line each.
- Forms: olive block, two columns, translucent inputs.

```
+--------------------------------------------------------------+
| AG AGENCIES   About Products ...           Get a quotation    |
|                                                               |
|   (full-screen photo)                                         |
| GARMENTS, SAFETY                                              |
| WORKWEAR & CORPORATE GIFTING                                  |
| body                                      [GET A QUOTATION]   |
+--------------------------------------------------------------+
| Premium quality   Pan-India delivery   Trusted partner        |
+--------------------------------------------------------------+
| 01 / 04 (photo)                                               |
| GARMENTS                                                      |
+--------------------------------------------------------------+
|                                   (photo)             02 / 04 |
|                                              SAFETY WORKWEAR  |
+--------------------------------------------------------------+
| ... two more panels ...                                       |
| WHO WE ARE | three portrait photos with facts                 |
+----------------------- olive -------------------------------- +
| GET A CUSTOM QUOTATION | form                                 |
| GROW YOUR BUSINESS WITH US | form                             |
+--------------------------------------------------------------+
| footer                                                        |
+--------------------------------------------------------------+
```

## Principles

1. The photo is the hero on every panel; type sits on it, never beside it.
2. One display face, used big. Body type stays small and neutral so the titles own the page.
3. Scrims only where text sits. The top of each photo is untouched.
4. The counter is honest: the panels are a sequence you page through.
5. Motion: none. Scrolling is the motion.

## Risks to watch in the test

- Five full-screen photos cost bandwidth on Indian mobile data. Images are lazy-loaded; watch load time and bounce.
- Syne is very wide. Headline minimums were tuned so that "CORPORATE" fits a 390 px phone; check narrower devices.
- The olive form block is a hard mood change. If form starts drop compared to A, try the forms on bone instead.
