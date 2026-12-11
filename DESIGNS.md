# A/B design plan

AG Agencies is a Kolkata B2B supplier of garments, safety workwear, corporate wear and corporate gifting.
The site has one job: get a bulk buyer to send a quotation request, and get a manufacturer to apply as a supplier.
Every visual decision below is judged against that job.

The old design (dark navy, amber glow, glass cards, fade-in on every section) is gone. The words, the four
categories, the two forms and the footer details are kept unchanged in `src/content.ts`, so the three variants
differ only in design. That is what makes the test fair.

## The six variants

| Key | Name | Reference | Hypothesis |
|-----|------|-----------|------------|
| A | Ledger | RAIMENT (image 1) | Plain authority converts B2B buyers. Uppercase grotesk, paper ground, black rules, no decoration. |
| B | Atelier | hibr (image 2) | A fashion-house feel lifts perceived quality. Cream ground, italic serif wordmark over a photo collage, hairline frames. |
| C | Studio | keyn (image 3) | A friendly consumer-brand look lowers form friction. Pill nav, rounded photo cards, heavy lowercase wordmark. |
| D | Swatch | fabric swatch book | Colour makes categories memorable. Side rail, one fabric-coloured band per category, 2 px rules. |
| E | Lookbook | magazine lookbook | Image-first scrolling holds mobile visitors. Full-screen photo panels, wide uppercase Syne, forms on olive. |
| F | Order form | procurement spec sheet | A familiar document look speeds buyers to the form. One carbon-blue ink, categories as a table. |

Each variant has its own `DESIGN.md` next to its code:

- `src/variants/ledger/DESIGN.md`
- `src/variants/atelier/DESIGN.md`
- `src/variants/studio/DESIGN.md`
- `src/variants/swatch/DESIGN.md`
- `src/variants/lookbook/DESIGN.md`
- `src/variants/orderform/DESIGN.md`

## How the test works

- `src/App.tsx` picks a variant from `?v=a` to `?v=f`, then from `localStorage`, then defaults to A.
- The fixed tab at the bottom of every page (`src/VariantSwitcher.tsx`) slides up a panel to switch.
  Switching rewrites the URL, so a link with `?v=b` can be shared and lands on that design.
- For a real split test, replace `initialVariant()` with a random pick and send the key to analytics with each
  form submission. The forms have no backend yet (see `src/components/LeadForm.tsx`).

## What to measure

1. Quotation requests per 100 visitors (primary).
2. Supplier applications per 100 visitors.
3. Scroll depth to the buyer form.
4. Time on page and bounce on mobile, where most Indian B2B traffic arrives.

## Shared rules

- One content source, six skins. Change copy in `src/content.ts`, not in a variant.
- Type is loaded once from Google Fonts in `index.html`; each variant uses its own family set.
- No section entrance animation. The only motion answers a click: the switcher panel and link hovers.
- Reduced motion is respected globally (`src/index.css`).
- Visible keyboard focus on every input and button.
- Mobile first: each variant was checked at 390 px and 1440 px.
