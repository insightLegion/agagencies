import { useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import Site from './Site';

export default function App() {
  // The gear loader in index.html shows until React has rendered the page.
  useEffect(() => { document.getElementById('boot')?.classList.add('boot-done'); }, []);
  return <MotionConfig reducedMotion="user"><Site /></MotionConfig>;
}
