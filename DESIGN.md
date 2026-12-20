# Design: Swatch

The site has one design. It is a fabric swatch book: a side rail holds the navigation, and the main column stacks
one full-width colour band for each product category.

## Tokens

### Colour

Deep navy is the lead colour. The page has a light theme and a dark theme. The attribute `data-theme` on `<html>`
selects the theme. The tokens are in `src/index.css`.

| Name | Light | Dark | Use |
|------|-------|------|-----|
| Ground | Calico `#F5F1E8` | Deep navy `#03023A` | Page ground, side rail |
| Ink | Deep navy `#03023A` | `#EFEBDD` | Text, 2 px rules, primary button |
| Panel | `#EAE4D4` | `#0A0958` | Quiet panels |
| Khaki | `#C9B99A` | same | Garments band |
| Hi-vis orange | `#F26A1B` | same | Safety workwear band, button hover |
| Corporate navy | `#03023A` | `#14177F` | Corporate wear band (light text) |
| Kraft | `#B8744A` | same | Corporate gifting band |
| Logo text | `#DCDCDC` | same | Wordmark on the navy block |

The four band colours are also the swatch strip in the side rail and the markers in the lists.

### Logo

A deep navy rectangle with the name in Syne 800, uppercase, wide, with a 6 degree slant (`src/components/Logo.tsx`).
The logo is the only uppercase text on the page.

### Type

**Bricolage Grotesque** for all other text. Headings are bold and tight. Body text is regular.

| Role | Size | Weight |
|------|------|--------|
| Hero H1 | clamp(2.75rem, 6vw, 5.5rem), line-height 0.95 | 700 |
| Band H2 and section H2 | clamp(2.25rem, 5vw, 4rem), line-height 0.95 | 700 |
| Body | 1rem to 1.125rem, line-height 1.6 | 400 |
| Rail links, meta | 0.875rem | 400 |

### Layout

- Desktop: a 16 rem sticky side rail and a fluid main column.
- Mobile: the rail becomes a top bar with the logo, the menu and the quote button.
- Category bands: text on the left, a photo that fills the right 44 % of the band.
- All rules are 2 px. Inputs have 2 px borders. No rounded corners and no shadows on the page itself.

## Effects

Each effect mounts only when it comes near the viewport (`src/components/InView.tsx`).

| Place | Effect | Source |
|-------|--------|--------|
| Hero, top right of the photo | Pull cord that changes the theme | Fabric Kit `pull-cord` |
| Hero, on the photo | Deck of four cloth swatch cards | Fabric Kit `card-stack` |
| Custom solutions block | Zip that opens to show the text | Fabric Kit `zipper` |
| About, "Pan-India reach" | Folded cloth map of India with routes from Kolkata | Fabric Kit `map`, changed |
| About | Brand film, 14 seconds, silent, loop | Cinetic v3, source in `film/` |
| Above the quotation form | Paper pop-up scene of the four categories | Papercraft skill, `public/papercraft/` |
| Partner section | Globe made of dots | glyph-3d, `src/lib/glyph3d/` |
| Above the footer | Garment rail drawn in the letters of the name | Devault ASCII generator, one image |

The theme button in the rail does the same job as the pull cord. With "reduce motion" set, the film shows controls
and does not start, and the paper scene shows its end state.

## Principles

1. Colour is the structure. Each category owns a colour and keeps it through the page.
2. Navy leads. Orange is for one band and for hover only.
3. Heavy 2 px rules, like the stitched edge of a swatch.
4. Each effect shows a fact about the business: fabrics, the categories, the delivery area, the partners.

## Risks

- The page starts seven canvases when a visitor scrolls through all of it. Test on a low-cost phone.
- The texts on the map's back panel are in `src/lib/fabricui/map-engine.js`, not in `src/content.ts`.
- Cloth cards cannot show photos. They show CSS weave patterns (`.weave` in `src/index.css`).
