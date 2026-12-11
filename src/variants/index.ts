import { lazy } from 'react';

export const variants = [
  { key: 'a', name: 'Ledger', hypothesis: 'Stark uppercase grotesk on paper. Reads like a trade catalogue; tests whether plain authority converts B2B buyers.', Component: lazy(() => import('./ledger/Ledger')) },
  { key: 'b', name: 'Atelier', hypothesis: 'Soft cream, italic serif wordmark over a photo collage. Tests whether a fashion-house feel lifts perceived quality.', Component: lazy(() => import('./atelier/Atelier')) },
  { key: 'c', name: 'Studio', hypothesis: 'Pill navigation, rounded photo cards, big lowercase wordmark. Tests whether a friendly consumer-brand look reduces form friction.', Component: lazy(() => import('./studio/Studio')) },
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
