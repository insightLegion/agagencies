# Design I: Fitting room (animated)

A showroom fitting room: cool mirror grey, a deep plum curtain, one rose accent. On load the four category photos fan
out from a stack like garments laid on a counter. The products section is a picker: choose a category and the large
preview crossfades to it.

## Hypothesis

Buyers who pick a category before they fill the form complete it more often, because the form already knows what
they want. The picker invites that choice, and its button carries the category into the quote form.

## Tokens

### Color

| Name | Hex | Use |
|------|-----|-----|
| Mirror | `#EDEEF0` | Page ground, fact cards |
| Plum | `#2B1630` | Text, active tab, buttons, supplier block |
| Rose | `#B5577F` | Hover, progress bar, focus ring |
| White | `#FFFFFF` | About section, form cards, inputs |
| Mirror dark | `#DCDDE1` | Picker frame while the photo loads |

### Type

- **Gloock** for the wordmark, headings and the category tabs. A high-contrast display serif with a tailor's label feel.
- **Hanken Grotesk** for body and UI.

| Role | Face | Size |
|------|------|------|
| Hero H1 | Gloock | clamp(2.75rem, 6.5vw, 5.75rem), line-height 1.02 |
| Section H2 | Gloock | clamp(2.5rem, 5vw, 4.25rem) |
| Tabs | Gloock | 1.5rem to 1.875rem |
| Body | Hanken | 1rem to 1.25rem, line-height 1.6 |

### Layout

- Sticky translucent header with a filled plum quote button.
- Hero: text left; four photo cards fanned on the right. Each card links to the picker.
- Picker: tab list left (horizontal scroll on phones), preview photo and details right.
- About on white with three soft cards. Buyer form in a white card. Supplier form on plum.
- Radius: 8 px on buttons and inputs, 12 to 16 px on cards and photos.

```
+------------------------------------------------------------+
| AG Agencies     About Products ...        [Get a quotation] |
+------------------------------------------------------------+
| Premium quality supplier        \ |  | /                     |
| Garments, safety workwear &      \|  |/   (cards fan out)    |
| corporate gifting                 [][][][]                  |
| body  [Get a quotation] Explore                             |
+------------------------------------------------------------+
| Choose a category                                           |
| [Garments      ]   +---------+  2 of 4                      |
|  Safety workwear   | photo   |  Safety workwear             |
|  Corporate wear    | (fades) |  description                 |
|  Corporate gifting +---------+  [Get a quote for safety ...]|
+------------------------------------------------------------+
| Who we are | three fact cards                               |
| Get a custom quotation | [white card: step form]            |
| Grow your business (plum) | [white card: step form]         |
+------------------------------------------------------------+
```

## Motion

| Moment | Trigger | What moves | Timing |
|--------|---------|------------|--------|
| Fan | Page load | Four cards spring from a stack to a fan | Spring, 80 ms apart |
| Card hover | Hover | Card lifts 18 px and straightens | Spring |
| Hero text | Page load | Title rises 24 px; body and buttons fade | 0.7 s, then 0.3 to 0.45 s |
| Tab change | Click or arrow keys | Plum pill slides to the new tab (shared layout) | Spring |
| Preview | Tab change | New photo fades in from 106 percent scale over the old one | 0.5 s |
| Details | Tab change | Old text leaves upward, new text enters from below | 0.25 s |
| Form steps | Continue or Back | Progress bar springs; step slides | 0.3 s |

## Accessibility

- The picker is a real tab list: arrow keys move between tabs, only the active tab is in the tab order, and the
  panel is labelled by its tab.
- With reduced motion on, the fan, lift and slide transforms are skipped. Opacity fades remain.

## Risks to watch in the test

- The fanned cards overlap, so only the top card's label is fully visible. They are a picture, not navigation; the
  picker below is the real control.
- On phones the tab list scrolls sideways. Check that visitors find the third and fourth tabs.
