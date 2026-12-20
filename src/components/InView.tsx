import { Suspense, useEffect, useRef, useState, type ReactNode } from 'react';

// Mounts its children when the box comes near the viewport, so the WebGL effects load only when needed.
export default function InView({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: '400px' });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={className}>{seen && <Suspense fallback={null}>{children}</Suspense>}</div>;
}
