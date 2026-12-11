# Design A: Ledger

Reference: RAIMENT (image 1). A trade catalogue printed on paper. Nothing decorates; every line is a border that
separates information.

## Hypothesis

Bulk buyers and procurement staff trust a supplier that looks organised and unemotional. A stark, ruled page
reads like a price list, so it should convert the "need 500 uniforms by March" visitor better than a lifestyle look.

## Tokens

### Color

| Name | Hex | Use |
|------|-----|-----|
| Paper | `#F1EEE6` | Page ground, button text on black |
| Ink | `#141414` | Text, every rule, primary button |
| Hi-vis | `#FF5A00` | Focus state and hover only. Borrowed from safety workwear; never used as decoration |
| Neutral 600 | `#525252` | Secondary copy |
| Neutral 400 | `#A3A3A3` | Placeholders |

### Type

One family: **Archivo** (variable width and weight).

| Role | Size | Weight | Case | Tracking |
|------|------|--------|------|----------|
| Hero H1 | clamp(2.75rem, 8vw, 7rem), line-height 0.9 | 600 | Upper | tight |
| Hero sub-line | 0.55 em of H1 | 400 | Upper | normal |
| Section H2 | clamp(2.5rem, 7vw, 5.5rem), line-height 0.9 | 600 | Upper | tight |
| Fact title | 1.5rem | 600 | Upper | tight, with trailing " /" |
| Body | 1rem to 1.125rem, line-height 1.6 | 400 | Sentence | normal |
| Labels, nav, tags | 11px | 400 | Upper | 0.14em |
| Wordmark | 14px | 700 | Upper | 0.3em |

### Layout

- Page is a 1400 px column with a 1 px ink border left and right; every section ends with a 1 px ink rule.
- Content sits on the left edge of the column (padding 16 px mobile, 24 px desktop). Nothing is centred.
- Grids are drawn by borders, never by gaps: products 2 columns on mobile, 4 on desktop, each cell outlined.
- Forms use bottom-border-only inputs. Focus turns the bottom border 2 px hi-vis.
- Sticky header, 56 px, three zones: nav links / wordmark / quote button.

```
+--------------------------------------------------------------+
| ABOUT PRODUCTS FOR BUYERS ...   AG AGENCIES     [GET A QUOTE] |
+--------------------------------------------------------------+
| GARMENTS,                        (full-bleed photo)           |
| SAFETY                                                        |
| WORKWEAR                                                      |
| & corporate gifting                                           |
| body text                                   [GET A QUOTATION] |
+----------------+-------------------+-------------------------+
| PREMIUM QUALITY| PAN-INDIA DELIVERY| TRUSTED PARTNER         |
+----------------+-------------------+-------------------------+
| WHAT WE SUPPLY                              REQUEST A QUOTE ⟶ |
+--------------+--------------+--------------+------------------+
| photo        | photo        | photo        | photo            |
| Garments BULK| Safety   BULK| Corporate ...| Gifting     BULK |
+--------------+--------------+--------------+------------------+
| WHO WE ARE                   | BASED IN KOLKATA /   text      |
| paragraph                    | PAN-INDIA REACH /    text      |
|                              | MODERN SOLUTIONS /   text      |
+------------------------------+-------------------------------+
| GET A CUSTOM QUOTATION                                        |
| why list (ruled)             | form (ruled inputs)            |
+------------------------------+-------------------------------+
| GROW YOUR BUSINESS WITH US   | photo (greyscale)              |
| form                                                          |
+--------------------------------------------------------------+
| footer: 4 ruled columns                                       |
+--------------------------------------------------------------+
```

## Principles

1. The headline is the hero. The photo sits behind it at reduced contrast; the type does the work.
2. Rules encode structure. A border means "a new item starts here". No shadows, no rounded corners, no gradients beyond the hero's legibility scrim.
3. One accent, one meaning. Hi-vis orange appears only when something is focused or hovered.
4. Photos are slightly desaturated on products and fully greyscale on the supplier section, so the paper and ink stay in charge.
5. Motion: none on load. Hover and focus colour changes only.

## Risks to watch in the test

- The uppercase hero is long on narrow phones (three lines plus a sub-line). Check scroll depth on mobile.
- Buyers who expect "premium" may read the plainness as cheap. Variant B tests the opposite bet.
