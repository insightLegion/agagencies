import { useState } from 'react';
import { variants, type VariantKey } from './variants';

// Fixed tab at the bottom of every page: previous / open panel / next. The panel lists every design with its hypothesis.
export default function VariantSwitcher({ current, onChange }: { current: VariantKey; onChange: (k: VariantKey) => void }) {
  const [open, setOpen] = useState(false);
  const i = variants.findIndex((v) => v.key === current);
  const active = variants[i];
  const go = (d: number) => onChange(variants[(i + d + variants.length) % variants.length].key);
  const tab = 'pointer-events-auto bg-neutral-900 text-neutral-100 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900';

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex flex-col items-center pointer-events-none">
      <div className="flex items-stretch gap-px rounded-t-lg overflow-hidden shadow-lg text-xs font-medium">
        <button type="button" onClick={() => go(-1)} className={`${tab} px-3`} aria-label="Previous design">‹</button>
        <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="variant-panel" className={`${tab} flex items-center gap-2 px-4 py-2`}>
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-sm bg-neutral-100 text-neutral-900 font-bold">{active.key.toUpperCase()}</span>
          <span aria-live="polite">{active.name}</span>
          <span className="text-neutral-400">{i + 1}/{variants.length}</span>
          <span className={`transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden>▴</span>
        </button>
        <button type="button" onClick={() => go(1)} className={`${tab} px-3`} aria-label="Next design">›</button>
      </div>
      <div
        id="variant-panel"
        className={`pointer-events-auto w-full bg-neutral-900 text-neutral-100 transition-[max-height] duration-300 ease-out overflow-y-auto ${open ? 'max-h-[70vh]' : 'max-h-0'}`}
      >
        <div className="mx-auto max-w-5xl grid gap-px bg-neutral-800 sm:grid-cols-2 md:grid-cols-3">
          {variants.map((v) => (
            <button
              key={v.key}
              type="button"
              onClick={() => { onChange(v.key); setOpen(false); }}
              aria-pressed={v.key === current}
              className={`text-left p-5 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-neutral-100 ${v.key === current ? 'bg-neutral-800' : 'bg-neutral-900'}`}
            >
              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-bold">{v.key.toUpperCase()}</span>
                <span className="font-semibold">{v.name}</span>
                {'animated' in v && <span className="text-xs text-neutral-400">animated</span>}
                {v.key === current && <span className="ml-auto text-xs text-neutral-400">current</span>}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-neutral-400">{v.hypothesis}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
