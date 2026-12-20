import { useEffect, useRef, useState } from 'react';
import { CardStack, type CardStackHandle } from '@/components/fabricui/card-stack';
import { categories } from '../content';

// A cloth card is drawn from its HTML through an SVG picture, and such a picture shows only images that are inside
// it. So each product photo is cropped to the card and made into a data URL before the deck starts.
const W = 640, H = 400;
async function cardPhoto(src: string) {
  const bmp = await createImageBitmap(await (await fetch(src)).blob());
  const k = Math.max(W / bmp.width, H / bmp.height), c = document.createElement('canvas');
  c.width = W; c.height = H;
  c.getContext('2d')!.drawImage(bmp, (W - bmp.width * k) / 2, (H - bmp.height * k) / 2, bmp.width * k, bmp.height * k);
  return c.toDataURL('image/jpeg', 0.85);
}

// The hero deck: one card per product with its photo. The top card's photo, darkened, is the panel's background.
// The deck turns by itself; it waits while the pointer or the keyboard focus is on it.
export default function ProductDeck() {
  const [photos, setPhotos] = useState<string[]>();
  const [top, setTop] = useState(0);
  const deck = useRef<CardStackHandle>(null);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let on = true;
    // a photo that cannot be read keeps its address: it shows on a still card, but not on the cloth
    Promise.all(categories.map((c) => cardPhoto(c.image).catch(() => c.image))).then((p) => { if (on) setPhotos(p); });
    return () => { on = false; };
  }, []);

  useEffect(() => {
    if (!photos || categories.length < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let seen = true;
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; });
    io.observe(box.current!);
    const id = setInterval(() => { if (seen && !document.hidden && !box.current!.matches(':hover, :focus-within')) deck.current?.next(); }, 4000);
    return () => { clearInterval(id); io.disconnect(); };
  }, [photos]);

  return (
    <>
      {categories.map((c, i) => (
        <img key={c.slug} src={c.image} alt="" className="absolute inset-0 h-full w-full object-cover transition-opacity duration-1000" style={{ opacity: i === top ? 1 : 0 }} />
      ))}
      <div className="absolute inset-0 bg-[#0C1224]/45" aria-hidden />
      <div ref={box} className="relative">
        {photos && (
          <CardStack ref={deck} label="Products" onIndexChange={setTop} className="w-[min(22rem,80vw)]">
            {categories.map((c, i) => (
              <div key={c.slug} className="p-3">
                <img src={photos[i]} alt={c.alt} className="block h-52 w-full object-cover" />
                <div className="mt-3 flex items-baseline justify-between gap-3">
                  <h2 className="font-head text-body font-extrabold uppercase leading-tight">{c.title}</h2>
                  <span className="shrink-0 text-small">{i + 1} of {categories.length}</span>
                </div>
                <p className="mt-1 text-small">{c.description}</p>
              </div>
            ))}
          </CardStack>
        )}
      </div>
    </>
  );
}
