import { Suspense, useEffect, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import VariantSwitcher from './VariantSwitcher';
import { initialVariant, rememberVariant, variants, type VariantKey } from './variants';

// Shows the gear loader from index.html while a design's code downloads, and hides it once the design renders.
function Loading() {
  useEffect(() => {
    const boot = document.getElementById('boot');
    boot?.classList.remove('boot-done');
    return () => boot?.classList.add('boot-done');
  }, []);
  return <div className="min-h-screen" />;
}

export default function App() {
  const [current, setCurrent] = useState<VariantKey>(initialVariant);
  const { Component } = variants.find((v) => v.key === current)!;

  return (
    <MotionConfig reducedMotion="user">
      <Suspense fallback={<Loading />}>
        <motion.div key={current} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
          <Component />
        </motion.div>
      </Suspense>
      <VariantSwitcher current={current} onChange={(k) => { rememberVariant(k); setCurrent(k); window.scrollTo({ top: 0 }); }} />
    </MotionConfig>
  );
}
