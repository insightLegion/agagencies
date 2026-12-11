# Design B: Atelier

Reference: hibr (image 2). A quiet cream page with hairline frames, a photo collage under a giant italic serif
wordmark, and a ruled category list with long arrows.

## Hypothesis

Corporate gifting and corporate wear are bought by HR and admin teams who want the supplier to look tasteful.
A fashion-house presentation raises perceived quality and makes the price feel justified, so it should win on
quotation requests from that audience even if it is slower to scan.

## Tokens

### Color

| Name | Hex | Use |
|------|-----|-----|
| Cream | `#EDEAE2` | Page ground |
| Linen | `#F4F2EC` | Input fills, form panels, hero button, the wordmark on the hero |
| Stone | `#CFC9BF` | Hero collage tint |
| Umber | `#2B2A26` | Text, rules (at 20 to 40 percent opacity), primary button |
| Umber hover | `#4A4840` | Button hover |

### Type

Two families, clearly different:

- **Instrument Serif** italic for the wordmark and the two form headlines. It is the one expressive voice.
- **Manrope** for everything else.

| Role | Face | Size | Weight | Case |
|------|------|------|--------|------|
| Hero wordmark | Instrument Serif italic | clamp(5rem, 22vw, 17rem) | 400 | lower |
| Nav wordmark | Instrument Serif italic | 1.875rem | 400 | lower |
| Form H2 | Instrument Serif italic | 3rem | 400 | Sentence |
| Section H2 | Manrope | 1.125rem | 800 | Upper, tight |
| Category rows | Manrope | 1rem | 400 | Sentence, trailing " /" |
| Body | Manrope | 1rem to 1.25rem, line-height 1.6 | 400 | Sentence |
| Labels | Manrope | 0.75rem | 600 | Sentence |

### Layout

- 1152 px column, 20 px side padding, generous vertical rhythm (56 px between sections).
- Hero: three photos side by side, desaturated and tinted stone, with the wordmark "agencies" centred across
  all three. Tag line bottom-left, quote button bottom-right.
- Product strip: 4 outlined cells (2 on mobile), 3:4 portrait photo, a name/"on request" line under each.
- Category list: ruled rows with a long arrow on the right. The rows link to the buyer form.
- Forms sit inside a 1 px framed panel on linen, two columns on desktop.
- Sticky header, 64 px, three zones.

```
+--------------------------------------------------------------+
| About Products For buyers ...   ag agencies   Get a quotation |
+--------------------------------------------------------------+
| [photo      ][photo      ][photo      ]                       |
|          a g e n c i e s   (italic, cream, over photos)       |
| tag line                                   [Get a quotation]  |
+--------------------------------------------------------------+
| WHAT WE SUPPLY                                   see more ——> |
| +--------+--------+--------+--------+                         |
| | photo  | photo  | photo  | photo  |                         |
| | Name   | Name   | Name   | Name   |  on request            |
| +--------+--------+--------+--------+                         |
| CATEGORIES                                                    |
| Garments /                                              ——>   |
| Safety workwear /                                       ——>   |
+--------------------------------------------------------------+
| [photo][photo]   WHO WE ARE  paragraph, ruled facts           |
+--------------------------------------------------------------+
| +----------------------------------------------------------+ |
| | Get a custom quotation (italic)  | form                   | |
| | why list                         |                        | |
| +----------------------------------------------------------+ |
| +----------------------------------------------------------+ |
| | photo, Grow your business (italic)| form                  | |
| +----------------------------------------------------------+ |
| footer                                                        |
+--------------------------------------------------------------+
```

## Principles

1. The hero wordmark is the one bold move. Everything after it is small, quiet and ruled.
2. Hairlines at low opacity, never full black. The page should feel printed on soft stock.
3. Photos are desaturated so the cream palette holds together even with a pink gift box in the grid.
4. The long arrow is a signpost, used only on links that lead somewhere (see more, category rows).
5. Motion: a hover nudge on category rows (padding), nothing on load.

## Risks to watch in the test

- The hero says "agencies" and not what the company sells. The H1 is present for screen readers and search, but
  sighted visitors learn the offer from the product strip. Compare bounce with A and C.
- Low-contrast hairlines can disappear on cheap phone screens. The rules are at 30 to 40 percent opacity; raise to
  50 if the mobile heatmap shows people missing the category rows.
