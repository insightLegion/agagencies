import { Suspense, useState } from 'react';
import VariantSwitcher from './VariantSwitcher';
import { initialVariant, rememberVariant, variants, type VariantKey } from './variants';

export default function App() {
  const [current, setCurrent] = useState<VariantKey>(initialVariant);
  const { Component } = variants.find((v) => v.key === current)!;

  return (
    <>
      <Suspense fallback={<div className="min-h-screen" />}>
        <Component />
      </Suspense>
      <VariantSwitcher current={current} onChange={(k) => { rememberVariant(k); setCurrent(k); }} />
    </>
  );
}
