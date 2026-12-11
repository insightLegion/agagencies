# Design F: Order form

A procurement document. Everything is a single ink, carbon-copy blue on white, inside a ruled frame. Categories
are a spec table, not cards.

## Hypothesis

Procurement staff spend their day in purchase orders and spec sheets. A page that looks like one feels familiar and
"already approved", so it should move them to the quotation form faster than any lifestyle look. Test on time to
first form interaction and on completed requests.

## Tokens

### Color

| Name | Hex | Use |
|------|-----|-----|
| White | `#FFFFFF` | Page ground |
| Carbon blue | `#1B2FD6` | All text, all rules, primary button |
| Carbon blue 80 percent | `#1B2FD6` at 0.8 | Secondary copy |
| Tint | `#EEF0FF` | Input fills |
| Panel tint | `#F7F8FF` | Form panels |
| Pressed blue | `#1424A8` | Button hover |

One ink. There is no black on the page.

### Type

- **IBM Plex Sans Condensed** for headings, labels, buttons and table headers. Uppercase, semibold.
- **IBM Plex Sans** for body copy and table cells.

| Role | Face | Size | Weight | Case |
|------|------|------|--------|------|
| Hero H1 | Plex Sans Condensed | clamp(2.75rem, 7vw, 6rem), line-height 0.92 | 600 | Upper |
| Section H2 | Plex Sans Condensed | clamp(2rem, 4.5vw, 3.5rem) | 600 | Upper |
| Labels, table headers, tags | Plex Sans Condensed | 0.75rem, tracking wide | 500 to 600 | Upper |
| Body, table cells | Plex Sans | 0.875rem to 1rem, line-height 1.6 | 400 | Sentence |

### Layout

- 1152 px column with 1 px blue borders left and right; every section ends in a 1 px rule.
- Sticky 48 px header: wordmark, links, small filled button.
- Hero: text left, photo right with the three trust points as a ruled strip under it.
- Products: a real HTML table with columns Item (thumbnail), Category, Use, Branding, Supply. The Use, Branding
  and Supply columns hide on small screens and a "Request quote" link appears in the Category cell instead.
- About: paragraph left, a definition list of facts right.
- Forms: ruled header strip, then a why-list column and a tinted form panel.
- Footer ends with a form reference line, the one playful touch.

```
+--------------------------------------------------------------+
| AG AGENCIES   About Products ...            [GET A QUOTATION] |
+--------------------------------------------------------------+
| PREMIUM QUALITY SUPPLIER IN INDIA      | photo               |
| GARMENTS, SAFETY WORKWEAR              |                     |
| & CORPORATE GIFTING                    |                     |
| body, [GET A QUOTATION] [EXPLORE]      +----+----+----+      |
|                                        | PQ | PI | TP |      |
+--------------------------------------------------------------+
| WHAT WE SUPPLY            4 categories, all available in bulk |
| ITEM | CATEGORY        | USE          | BRANDING   | SUPPLY   |
| [img]| Garments ...    | Daily wear   | Embroidery | Bulk     |
| [img]| Safety workwear | Site, plant  | Reflective | Bulk     |
| ...                                                           |
+--------------------------------------------------------------+
| WHO WE ARE | BASED IN KOLKATA    text                         |
|            | PAN-INDIA REACH     text                         |
+--------------------------------------------------------------+
| GET A CUSTOM QUOTATION                         body           |
| why list      | form on tint                                  |
+--------------------------------------------------------------+
| GROW YOUR BUSINESS WITH US                                    |
| why list + photo | form on tint                               |
+--------------------------------------------------------------+
| footer ... Form reference AG/2026/01.                         |
+--------------------------------------------------------------+
```

## Principles

1. One ink, one page. The restraint is the identity.
2. Structure is literal: a table for tabular data, a definition list for facts, labels in uppercase because forms
   label that way.
3. Condensed type for everything that is a label, regular width for everything you read.
4. Tints, not shadows, mark the fillable areas.
5. Motion: hover colour on buttons only.

## Spec table copy

The Use, Branding and Supply cells are written from the existing category descriptions and the "custom branding"
copy. They state no quantities, prices or lead times. Replace them with real figures when the business has them.

## Risks to watch in the test

- Blue text on white at 80 percent opacity for body copy is near the contrast limit; keep body at 100 percent if
  readability complaints appear.
- The look is dry. Corporate gifting buyers may bounce. Compare category interest with B and C.
