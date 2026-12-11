# Design D: Swatch

A fabric swatch book. A fixed side rail holds the navigation; the main column stacks one full-width colour band per
category, each in a fabric colour that belongs to that category.

## Hypothesis

Visitors forget a grid of four look-alike photo cards. Four strong colour bands, each named after a fabric, make
the four categories memorable and give a buyer a quick way to find "their" category. Test on category interest in
the form select and on scroll depth past the bands.

## Tokens

### Color

| Name | Hex | Use |
|------|-----|-----|
| Calico | `#F5F1E8` | Page ground, side rail |
| Thread | `#1E1A14` | Text, 2 px rules, primary button |
| Khaki | `#C9B99A` | Garments band |
| Hi-vis orange | `#F26A1B` | Safety workwear band, button hover |
| Navy | `#1F2A44` | Corporate wear band (light text) |
| Kraft | `#B8744A` | Corporate gifting band |
| Cream focus | `#FFF7E6` | Input focus fill |

The four band colours are also the swatch strip in the side rail and the markers in the facts and why lists, so the
category colours carry through the page.

### Type

One family: **Bricolage Grotesque** (variable optical size, width and weight). Bold, tight for headings; regular for
body. No uppercase anywhere.

| Role | Size | Weight |
|------|------|--------|
| Hero H1 | clamp(2.75rem, 6vw, 5.5rem), line-height 0.95 | 700 |
| Band H2 and section H2 | clamp(2.25rem, 5vw, 4rem), line-height 0.95 | 700 |
| Body | 1rem to 1.125rem, line-height 1.6 | 400 |
| Rail links, meta | 0.875rem | 400 |

### Layout

- Desktop: two columns, a 13 rem sticky side rail and a fluid main column. Rail holds wordmark, links, quote button,
  and the swatch strip at the bottom.
- Mobile: the rail collapses to a top bar with wordmark and quote button.
- Hero: text left, photo right, separated by a 2 px rule.
- Category bands: full width, text left (fabric name, "n of 4", title, description, quote link), photo right in a
  22 rem column. Bands are separated by 2 px rules in Thread.
- All rules are 2 px, never 1 px. Inputs have 2 px borders. No rounded corners, no shadows.

```
+------+------------------------------------------------------+
| AG   | tag                                  | photo          |
| Agen | Garments, safety workwear &          |                |
|      | corporate gifting                    |                |
| nav  | [Get a quotation] [Explore products] |                |
|      +------------------------------------------------------+
| ...  | khaki                       1 of 4  | photo           |
|      | Garments                            |                 |
|      | description, quote link             |                 |
| [■■■■]+-----------------------------------------------------+
|      | hi-vis orange (orange band)  2 of 4 | photo           |
|      +------------------------------------------------------+
|      | navy (navy band, light text) 3 of 4 | photo           |
|      +------------------------------------------------------+
|      | kraft                        4 of 4 | photo           |
|      +------------------------------------------------------+
|      | Who we are | facts as outlined cards with swatches    |
|      | Get a custom quotation | why list | form (2px inputs) |
|      | Grow your business with us | photo | form             |
|      | footer                                                |
+------+------------------------------------------------------+
```

## Principles

1. Colour is the structure. Every category owns a colour and keeps it through the page.
2. Heavy 2 px rules, like the stitched edge of a swatch, instead of hairlines.
3. The side rail is a bookmark. It never scrolls away on desktop.
4. The "n of 4" counter is justified: the bands are a sequence you page through.
5. Motion: hover colour on buttons only.

## Risks to watch in the test

- The hi-vis band is loud. If the heatmap shows visitors stopping at band 2 and not reaching the form, lower its saturation.
- Four tall bands push the buyer form far down on mobile. The rail's quote button is the shortcut; watch its click rate.
