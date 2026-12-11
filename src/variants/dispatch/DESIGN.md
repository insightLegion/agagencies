# Design H: Dispatch (animated)

A packing floor in Kolkata. Kraft-carton ground, black tape, a fragile-red accent and white shipping labels.
Categories ride a conveyor, delivery routes draw out from Kolkata as you scroll, and a four-step timeline shows how
an order moves.

## Hypothesis

B2B buyers worry most about delivery: will it arrive, and on time. A page that shows the route and the order steps
answers that before they ask, so it should raise quotation requests from buyers outside West Bengal.

## Tokens

### Color

| Name | Hex | Use |
|------|-----|-----|
| Kraft | `#D9BF93` | Page ground |
| Kraft dark | `#BF9F6E` | Conveyor belt |
| Tape | `#000000` | Text, 2 px label borders, header, timeline band, buttons |
| Fragile red | `#D7261E` | Header button, routes, timeline markers, focus, button hover |
| Label white | `#FFFFFF` | Cards, inputs, the hero label |

### Type

- **Saira Stencil One** for titles, wordmark and buttons. It is the lettering sprayed on cartons.
- **Work Sans** for body and labels.

| Role | Face | Size |
|------|------|------|
| Hero H1 | Saira Stencil | clamp(3rem, 9vw, 8.5rem), line-height 0.9 |
| Section H2 | Saira Stencil | clamp(2.5rem, 6vw, 5rem) |
| Card title | Saira Stencil | 1.5rem |
| Small labels | Work Sans | 10 to 12 px, uppercase, tracked (shipping-label fields only) |
| Body | Work Sans | 1rem to 1.125rem, line-height 1.6 |

### Layout

- Sticky black header with the quote button in fragile red.
- Hero: stencil title left; a white shipping label right ("Ship from: Kolkata") holding body and buttons.
- Conveyor: full-width belt of small labels, each a photo and a category.
- Products: four label cards with "Add to my quote".
- Timeline: black band, four numbered steps joined by a red line. Numbered because it is a real sequence.
- About: text left, route schematic right.
- Forms: one large label each, info left, step form right.

```
+------------------------------------------------------------+
| AG AGENCIES   About Products ...      [Get a quotation]     |
+------------------------------------------------------------+
| [PREMIUM QUALITY SUPPLIER]                                  |
| GARMENTS, SAFETY             +------ label (tilted) -----+  |
| WORKWEAR & CORPORATE         | SHIP FROM      Kolkata    |  |
| GIFTING                      | body  [Get a quotation]   |  |
+------------------------------------------------------------+
| ==> [img|Garments] [img|Safety] [img|Corporate] ... ==>     |
+------------------------------------------------------------+
| WHAT WE SUPPLY  [label][label][label][label]                |
+---------------------- black --------------------------------+
| HOW AN ORDER MOVES  (1)----(2)----(3)----(4)                |
+------------------------------------------------------------+
| WHO WE ARE + facts         | routes from KOLKATA (draw)     |
| [label: buyer info | step form]                             |
| [label: supplier info | step form]                          |
+------------------------------------------------------------+
```

## Motion

| Moment | Trigger | What moves | Timing |
|--------|---------|------------|--------|
| Title | Page load | Fade and rise 30 px | 0.7 s |
| Hero label | Page load | Drops in and settles at -1.5 degrees | Spring at 0.35 s |
| Conveyor | Always | Belt moves left in a loop; pauses on hover or focus | 28 s per loop, CSS |
| Product labels | Enter viewport once | Rise 30 px, 80 ms apart; lift and tilt on hover | |
| Timeline | Enter viewport once | Red line draws left to right, then steps appear | 1.2 s line, 250 ms per step |
| Routes | Scroll | Dashed routes draw from Kolkata, then city names fade in | Bound to scroll |
| Form steps | Continue or Back | Progress bar springs; step slides | 0.3 s |

With reduced motion on, the conveyor stops and transforms are skipped.

## Content notes

- The timeline uses the existing promises: the 24-hour quote from the success message, branding and quality checks
  from the why-list, and delivery to major cities.
- The route schematic names eleven major cities as examples of "all major Indian cities". It is labelled
  "Schematic, not to scale". Replace the list with the cities AG Agencies actually ships to.

## Risks to watch in the test

- Stencil type is hard to read in long lines. It is used for titles only; keep it that way.
- A moving belt can distract from the hero call to action. If hero clicks are lower than in D, slow it to 45 s.
