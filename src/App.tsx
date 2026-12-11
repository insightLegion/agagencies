import { Suspense, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import VariantSwitcher from './VariantSwitcher';
import { initialVariant, rememberVariant, variants, type VariantKey } from './variants';

export default function App() {
  const [current, setCurrent] = useState<VariantKey>(initialVariant);
  const { Component } = variants.find((v) => v.key === current)!;

  return (
    <MotionConfig reducedMotion="user">
      <Suspense fallback={<div className="min-h-screen" />}>
        <motion.div key={current} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
          <Component />
        </motion.div>
      </Suspense>
      <VariantSwitcher current={current} onChange={(k) => { rememberVariant(k); setCurrent(k); window.scrollTo({ top: 0 }); }} />
    </MotionConfig>
  );
}
