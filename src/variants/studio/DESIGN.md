# Design C: Studio

Reference: keyn (image 3). A light page with a pill-shaped navigation bar, a rounded hero photo card, a heavy
lowercase wordmark, a centred "catalog", and an italic serif "Our philosophy" between two tall photos.

## Hypothesis

Many of AG Agencies' buyers are small businesses and first-time bulk orderers who are used to consumer apps.
A soft, friendly, rounded interface lowers the fear of filling a long form, so it should produce more completed
quotation requests, even if the brand reads as less "industrial".

## Tokens

### Color

| Name | Hex | Use |
|------|-----|-----|
| White | `#FFFFFF` | Page ground, input fills, why-list cards |
| Mist | `#ECECEA` | Navigation pill, footer panel |
| Fog | `#F2F1EE` | Form panels, button hover on hero |
| Char | `#1F1D1B` | Text, primary buttons |
| Char hover | `#3A3734` | Button hover |
| Sand | `#E9E6E0` | Hero card ground while the photo loads |

### Type

- **Unbounded** for the wordmark and the big lowercase section titles. Wide, heavy, playful.
- **Playfair Display** italic for "Our philosophy" and "Why buy from us?". The soft, human counter-voice.
- **Outfit** for all body and UI text.

| Role | Face | Size | Weight | Case |
|------|------|------|--------|------|
| Hero wordmark | Unbounded | clamp(4rem, 14vw, 11rem) | 700 | lower |
| Section H2 | Unbounded | clamp(2.5rem, 6vw, 4.5rem) | 600 | lower, centred |
| Philosophy H2 | Playfair Display italic | clamp(2.5rem, 5vw, 3.75rem) | 400 | Sentence |
| Hero H1 | Outfit | 1.125rem to 1.5rem | 300 | Sentence |
| Body | Outfit | 1rem to 1.125rem, line-height 1.6 | 400 | Sentence |
| Labels | Outfit | 0.875rem | 500 | Sentence |

### Layout

- 1280 px column, 16 px side padding, every container has a 2 rem radius.
- Sticky pill header (56 px) floating 16 px from the top, three zones: two links / wordmark / two links.
- Hero: one rounded photo card, 78 vh, wordmark and H1 centred, two pill buttons, trust points as outlined chips.
- Catalog: four portrait cards with 1.5 rem radius, centred name and one-line description.
- Philosophy: three columns, photo / text / photo. Facts are a ruled list with a small square thumbnail each.
- Forms: centred lowercase title, then a fog panel with the why-list as white cards on the left, inputs with 1 rem
  radius on the right, pill submit button.
- Footer is a mist panel with the same radius as the hero.

```
+--------------------------------------------------------------+
|  ( About  Products      ag agencies      For buyers  Partner ) |
| +----------------------------------------------------------+ |
| |                        ag                                | |
| |                     agencies                             | |
| |        Garments, safety workwear & corporate gifting     | |
| |        (Get a quotation) (Explore products)              | |
| |      (Premium quality) (Pan-India delivery) (Trusted)    | |
| +----------------------------------------------------------+ |
|                          catalog                              |
|   [photo]      [photo]      [photo]      [photo]              |
|   Garments     Safety       Corporate    Gifting              |
| [tall ]  Our philosophy                             [tall ]   |
| [photo]  paragraph, ruled facts with thumbnails     [photo]   |
|                      get a quotation                          |
| +----------------------------------------------------------+ |
| | Why buy from us? (italic) | form                         | |
| | white cards               |                              | |
| +----------------------------------------------------------+ |
|                      partner with us                          |
| +----------------------------------------------------------+ |
| +-------------------------- footer panel -------------------+ |
+--------------------------------------------------------------+
```

## Principles

1. Everything is a soft container. Radius is the structure, so there are no rules except inside the facts list.
2. Centred composition. The reader is addressed, not filed.
3. Two display voices that never compete: Unbounded for section names, Playfair italic for the human moments.
4. Photos are full colour; the white ground and mist panels keep them from shouting.
5. Motion: hover opacity on links and colour on buttons. No load animation.

## Risks to watch in the test

- The wordmark takes the hero; the H1 under it is light and small. If scroll depth to the catalog is poor,
  swap the sizes.
- Safety workwear buyers may find the look too soft. Compare category interest in the form's select between
  variants.
