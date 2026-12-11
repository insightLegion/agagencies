import { lazy } from 'react';

export const variants = [
  { key: 'a', name: 'Ledger', hypothesis: 'Stark uppercase grotesk on paper. Reads like a trade catalogue; tests whether plain authority converts B2B buyers.', Component: lazy(() => import('./ledger/Ledger')) },
  { key: 'b', name: 'Atelier', hypothesis: 'Soft cream, italic serif wordmark over a photo collage. Tests whether a fashion-house feel lifts perceived quality.', Component: lazy(() => import('./atelier/Atelier')) },
  { key: 'c', name: 'Studio', hypothesis: 'Pill navigation, rounded photo cards, big lowercase wordmark. Tests whether a friendly consumer-brand look reduces form friction.', Component: lazy(() => import('./studio/Studio')) },
  { key: 'd', name: 'Swatch', hypothesis: 'Side rail navigation and one fabric-coloured band per category. Tests whether a swatch-book layout makes the four categories memorable.', Component: lazy(() => import('./swatch/Swatch')) },
  { key: 'e', name: 'Lookbook', hypothesis: 'Full-screen photo panels, one per category, forms on dark olive. Tests whether an image-first, scroll-driven page holds mobile visitors.', Component: lazy(() => import('./lookbook/Lookbook')) },
  { key: 'f', name: 'Order form', hypothesis: 'Carbon-copy blue ink on white, categories as a spec table. Tests whether a procurement-document look speeds buyers to the form.', Component: lazy(() => import('./orderform/OrderForm')) },
  { key: 'g', name: 'Loom', animated: true, hypothesis: 'Indigo hero where threads weave in on load, then a pinned sideways gallery of categories. Tests whether motion that explains the product (fabric) raises engagement.', Component: lazy(() => import('./loom/Loom')) },
  { key: 'h', name: 'Dispatch', animated: true, hypothesis: 'Kraft-carton logistics look: a moving conveyor of categories, routes that draw out from Kolkata, a four-step order timeline. Tests whether showing delivery builds trust.', Component: lazy(() => import('./dispatch/Dispatch')) },
  { key: 'i', name: 'Fitting room', animated: true, hypothesis: 'Photos fan out from a stack, then an interactive category picker with a crossfading preview. Tests whether letting buyers choose a category first lifts form completion.', Component: lazy(() => import('./fitting/Fitting')) },
] as const;

export type VariantKey = (typeof variants)[number]['key'];

const KEY = 'ag-variant';

export function initialVariant(): VariantKey {
  const fromUrl = new URLSearchParams(location.search).get('v');
  const stored = localStorage.getItem(KEY);
  const pick = fromUrl ?? stored ?? 'a';
  return (variants.some((v) => v.key === pick) ? pick : 'a') as VariantKey;
}

export function rememberVariant(key: VariantKey) {
  localStorage.setItem(KEY, key);
  const url = new URL(location.href);
  url.searchParams.set('v', key);
  history.replaceState(null, '', url);
}
