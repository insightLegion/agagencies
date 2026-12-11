# A/B design plan

AG Agencies is a Kolkata B2B supplier of garments, safety workwear, corporate wear and corporate gifting.
The site has one job: get a bulk buyer to send a quotation request, and get a manufacturer to apply as a supplier.
Every visual decision below is judged against that job.

The old design (dark navy, amber glow, glass cards, fade-in on every section) is gone. The words, the four
categories, the two forms and the footer details are kept unchanged in `src/content.ts`, so the three variants
differ only in design. That is what makes the test fair.

## The nine variants

| Key | Name | Reference | Hypothesis |
|-----|------|-----------|------------|
| A | Ledger | RAIMENT (image 1) | Plain authority converts B2B buyers. Uppercase grotesk, paper ground, black rules, no decoration. |
| B | Atelier | hibr (image 2) | A fashion-house feel lifts perceived quality. Cream ground, italic serif wordmark over a photo collage, hairline frames. |
| C | Studio | keyn (image 3) | A friendly consumer-brand look lowers form friction. Pill nav, rounded photo cards, heavy lowercase wordmark. |
| D | Swatch | fabric swatch book | Colour makes categories memorable. Side rail, one fabric-coloured band per category, 2 px rules. |
| E | Lookbook | magazine lookbook | Image-first scrolling holds mobile visitors. Full-screen photo panels, wide uppercase Syne, forms on olive. |
| F | Order form | procurement spec sheet | A familiar document look speeds buyers to the form. One carbon-blue ink, categories as a table. |
| G | Loom (animated) | cloth on a loom | Motion that explains the product raises engagement. Threads weave in; categories pin and slide sideways. |
| H | Dispatch (animated) | packing floor | Showing delivery builds trust. Conveyor of categories, routes drawn from Kolkata, order timeline. |
| I | Fitting room (animated) | showroom fitting room | Choosing a category first lifts form completion. Photos fan out; tabbed picker with crossfade. |

Each variant has its own `DESIGN.md` next to its code:

- `src/variants/ledger/DESIGN.md`
- `src/variants/atelier/DESIGN.md`
- `src/variants/studio/DESIGN.md`
- `src/variants/swatch/DESIGN.md`
- `src/variants/lookbook/DESIGN.md`
- `src/variants/orderform/DESIGN.md`
- `src/variants/loom/DESIGN.md`
- `src/variants/dispatch/DESIGN.md`
- `src/variants/fitting/DESIGN.md`

## How the test works

- `src/App.tsx` picks a variant from `?v=a` to `?v=i`, then from `localStorage`, then defaults to A.
- The fixed tab at the bottom of every page (`src/VariantSwitcher.tsx`) slides up a panel to switch.
  Switching rewrites the URL, so a link with `?v=b` can be shared and lands on that design.
- For a real split test, replace `initialVariant()` with a random pick and send the key to analytics with each
  form submission. The forms have no backend yet (see `src/components/LeadForm.tsx`).

## Shared usability features (all nine designs)

- **Mobile menu.** A Menu button on phones opens a full-screen menu (`src/components/MobileMenu.tsx`). Escape closes it.
- **Category prefill.** Any "quote this category" link preselects that category in the buyer form (`src/components/quote.ts`).
- **Optional fields are marked** "(optional)" in every form.
- **Two-step forms in G, H and I** (`src/components/StepForm.tsx`). Contact details first, the order second. Each step is checked before the next opens. A to F keep the single-page form, so the test also compares the two form styles.
- **Switcher.** Previous and next arrows either side of the tab, a position counter, and a short fade between designs.

## What to measure

1. Quotation requests per 100 visitors (primary).
2. Supplier applications per 100 visitors.
3. Scroll depth to the buyer form.
4. Time on page and bounce on mobile, where most Indian B2B traffic arrives.

## Shared rules

- One content source, nine skins. Change copy in `src/content.ts`, not in a variant.
- Type is loaded once from Google Fonts in `index.html`; each variant uses its own family set.
- Designs A to F stay still apart from hovers. G, H and I are the animated set; their DESIGN.md files list every motion and its trigger.
- `MotionConfig reducedMotion="user"` in `src/App.tsx` turns transform animations off for visitors who ask for reduced motion.
- Reduced motion is respected globally (`src/index.css`).
- Visible keyboard focus on every input and button.
- Mobile first: each variant was checked at 390 px and 1440 px.
