# Design G: Loom (animated)

Cloth being woven. The hero is indigo, the colour of dyed cotton. Threads draw in across it on load, one of them
madder red. The categories then pin to the screen and slide sideways as you scroll, like fabric coming off a roll.

## Hypothesis

Motion that explains the product holds attention better than decoration. A visitor who watches the weave form and
then pages through the categories sideways sees all four categories, which should raise category-specific quote
requests.

## Tokens

### Color

| Name | Hex | Use |
|------|-----|-----|
| Indigo | `#1E2A5A` | Hero and supplier block ground, text on light |
| Cotton | `#F4F2EE` | Page ground, text on indigo, threads at 8 to 12 percent |
| Madder | `#C2412D` | The one red thread, primary buttons, progress thread, why-list rules |
| Madder pressed | `#A33322` | Button hover |
| White | `#FFFFFF` | Buyer section, inputs |

### Type

- **Big Shoulders Display** extra-bold, uppercase, for titles. Condensed like a stencil on a bale.
- **Schibsted Grotesk** for body and UI.

| Role | Face | Size | Weight |
|------|------|------|--------|
| Hero H1 | Big Shoulders | clamp(3rem, 11vw, 10rem), line-height 0.88 | 800 |
| Category title | Big Shoulders | clamp(2.75rem, 8vw, 7rem) | 800 |
| Section H2 | Big Shoulders | clamp(2.5rem, 6vw, 5rem) | 800 |
| Buttons | Big Shoulders | 1.125rem | 700 |
| Body | Schibsted | 1rem to 1.25rem, line-height 1.6 | 400 |

### Layout

- Full-bleed, padding 20 px mobile, 64 px desktop. Fixed translucent indigo header.
- Hero: 100 vh indigo, thread SVG behind, title bottom-left in three masked lines, body and buttons below.
- Category rail: a section four screens tall with a sticky full-screen frame inside. The track is four screens wide
  and its x position follows scroll. A madder thread at the bottom fills as you go.
- About: title and paragraphs left, ruled facts right.
- Buyer form on white, supplier form on indigo with a cotton card.

```
+------------------------------------------------------------+
| AG AGENCIES     About Products ...       Get a quotation    |
|  ~~~~~~~~~~~~~~~ (threads weaving in) ~~~~~~~~~~~~~~~~~~~~~  |
| GARMENTS,                                                   |
| SAFETY WORKWEAR                                             |
| & CORPORATE GIFTING   (each line rises out of a mask)       |
| body                         [GET A QUOTATION] Explore      |
+------------------------------------------------------------+
| pinned:  [photo] 1 of 4 GARMENTS ... [Quote]  ---> scroll   |
|          =====madder progress thread=====                   |
+------------------------------------------------------------+
| WHO WE ARE | facts rise in                                  |
| GET A CUSTOM QUOTATION | step form 1 of 2, 2 of 2           |
| GROW YOUR BUSINESS (indigo) | step form on cotton card      |
+------------------------------------------------------------+
```

## Motion

| Moment | Trigger | What moves | Timing |
|--------|---------|------------|--------|
| Weave | Page load | 22 warp lines, then 14 weft curves draw in (pathLength) | 1.2 to 1.4 s, staggered 30 to 60 ms |
| Title | Page load | Three lines rise from behind a mask | 0.9 s each, 120 ms apart, ease-out |
| Body and buttons | Page load | Fade and rise 16 px | 0.6 s at 1.1 s |
| Category rail | Scroll | Track slides sideways; progress thread scales | Bound to scroll |
| Facts | Enter viewport once | Fade and rise 20 px | 100 ms apart |
| Form steps | Continue or Back | Progress bar springs; step slides 24 px | 0.3 s |

With reduced motion on, the rail becomes a plain vertical stack and other transforms are skipped.

## Principles

1. Every animation is about cloth: threads, a roll, a thread that measures progress.
2. One red thread. Madder appears only on actions and progress.
3. Condensed caps for titles only. Body copy stays calm.

## Risks to watch in the test

- The pinned rail costs three screens of scroll. If drop-off before the buyer form is high, shorten it.
- Mid-scroll, the rail shows half of two panels. That is expected, but watch session recordings for confusion.
