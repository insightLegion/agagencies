# Design: Swatch

The site has one design. It is a fabric swatch book: a side rail holds the navigation, and the main column stacks
one full-width colour band for each product category.

## Tokens

### Colour

Text and grounds are neutral. Deep blue is the accent. The page has a light theme and a dark theme. The attribute
`data-theme` on `<html>` selects the theme. The tokens are in `src/index.css`.

| Name | Light | Dark | Use |
|------|-------|------|-----|
| Ground | Calico `#F5F1E8` | Charcoal `#0E121B` | Page ground, side rail |
| Ink | `#0C1224` | `#EFEBDD` | Text, 2 px rules |
| Panel | `#EAE4D4` | `#171D29` | Quiet panels |
| Blue gradient | `#0F3187` to `#08205F` to `#04123D`, 135 degrees | same | Logo, buttons, corporate band, quotation band (light theme only) |
| Khaki | `#C9B99A` | same | Garments band, the zip |
| Hi-vis orange | `#F26A1B` | same | Safety workwear band |
| Kraft | `#B8744A` | same | Corporate gifting band |
| Logo text | `#DCDCDC` | same | Wordmark on the blue block |

The text on a band is ink or cream. The page selects the one with the better contrast. The band colours are also the
swatch strip in the side rail.

### Logo

A deep blue rectangle with the name in Syne 800, uppercase, with a 6 degree slant (`src/components/Logo.tsx`).
Only text in Syne is uppercase.

### Buttons

A button is cut from the same cloth as the logo: the blue gradient, a 2 px outline and slanted Syne 800. A dashed line
inside the edge looks like the stitches of a sewn label. The classes are in `src/index.css`.

| Class | Use |
|-------|-----|
| `btn` | The main action |
| `btn btn-line` | The second action next to a blue button. It has an outline only, and fills with blue on hover |
| `btn btn-cream` | A button on a blue band |

On hover the blue becomes lighter and the stitches become clear.

### Type

The pair from the old Lookbook design. **Syne** 800, uppercase, for the logo, the headings, the list titles, the
buttons and the navigation. **Inter** for all other text. The film keeps its own lettering in Bricolage Grotesque.

There are four sizes. Inter has two weights (400 and 700). The tokens are in `src/index.css`. Do not add a size.

| Token | Size | Use |
|-------|------|-----|
| `text-display` | clamp(1.65rem, 5.6cqi, 5rem), Syne; `cqi` is the width of the title block, which spans the page | The heading at the top of the page |
| `text-heading` | clamp(1.5rem, 2.6vw, 2.75rem), Syne | Band and section headings |
| `text-body` | 1.125rem | Text, product card titles (Syne) |
| `text-small` | 0.9375rem | Navigation, buttons and list titles (Syne); labels, form fields, list details, footer (Inter) |

### Writing

Say what the company does in plain, short sentences. Do not use words such as "premium", "trusted" or "solutions".
Keep the top heading short. Syne is very wide.

### Layout

- Desktop: a 16 rem sticky side rail and a fluid main column.
- Mobile: the rail becomes a top bar with the logo and the menu button.
- Category bands: text on the left, a photo that fills the right 44 % of the band.
- All rules are 2 px. Inputs have 2 px borders. No rounded corners and no shadows on the page itself.

## Effects

Each effect mounts only when it comes near the viewport (`src/components/InView.tsx`).

| Place | Effect | Source |
|-------|--------|--------|
| Hero, top right of the photo | Pull cord that changes the theme | Fabric Kit `pull-cord` |
| Hero, right panel | Deck of cloth cards with the product photos. It turns every 4 seconds and waits under the pointer. The photo of the top card, darkened, is the background | Fabric Kit `card-stack`, `src/components/ProductDeck.tsx` |
| Custom solutions block | Zip that opens to show the text | Fabric Kit `zipper` |
| About, "Pan-India reach" | Folded cloth map of India with routes from Kolkata | Fabric Kit `map`, changed |
| About | Brand film, 14 seconds, silent, loop | Cinetic v3, source in `film/` |
| Above the quotation form | Paper pop-up scene of the four categories | Papercraft skill, `public/papercraft/` |
| Partner section | Globe made of dots | glyph-3d, `src/lib/glyph3d/` |
| Above the footer | Garment rail drawn in the letters of the name | Devault ASCII generator, one image |

The theme button in the rail does the same job as the pull cord. With "reduce motion" set, the card deck does not turn,
the film shows controls and does not start, and the paper scene shows its end state.

## Principles

1. Colour is the structure. Each category owns a colour and keeps it through the page.
2. Deep blue is the accent: the logo, the buttons and two bands at most. Orange is for one band only.
3. Heavy 2 px rules, like the stitched edge of a swatch.
4. Each effect shows a fact about the business: fabrics, the categories, the delivery area, the partners.

## Risks

- The page starts seven canvases when a visitor scrolls through all of it. Test on a low-cost phone.
- The texts on the map's back panel are in `src/lib/fabricui/map-engine.js`, not in `src/content.ts`.
- A cloth card shows only photos that are inside the card's HTML. `ProductDeck.tsx` changes each photo to a data URL.
