import { useEffect, useRef, useState } from 'react';
import { FoldMap } from '@/components/fabricui/map';
import { delivery } from '../content';

// Fabric Kit's cloth fold map, redrawn as India (the outline and hills are in lib/fabricui/map-engine.js).
// The sheet is a fixed 600 x 400 px, so narrow screens scale it down with CSS zoom.
export default function DeliveryMap() {
  const box = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setZoom(Math.min(1, e.contentRect.width / 600)));
    ro.observe(box.current!);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={box} className="w-full max-w-[600px] mx-auto">
      <div style={{ zoom }}>
        <FoldMap places={delivery.places} trail={delivery.trail} title={delivery.mapTitle} />
      </div>
    </div>
  );
}
