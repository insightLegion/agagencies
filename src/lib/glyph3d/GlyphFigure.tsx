

// React / Next.js mount for the glyph3d engine.
// From the glyph-3d skill (rahazh.com/s/glyph-3d); the engine files sit next to this one.

import { useEffect, useRef } from 'react';
import { mount } from './glyph3d.js';

type Options = Partial<{
  shape: string;
  formula: string;
  recipe: string; // a shuffled sign set when signs is 'shuffle'
  signs: 'orbit' | 'shuffle' | 'dots' | 'rings' | 'squares' | 'letters' | 'binary';
  letters: string;
  grid: 'hex' | 'square';
  cell: number;
  palette: 'bone' | 'context' | 'ember' | 'chroma' | 'riso' | 'nature' | 'violet' | 'paper' | 'custom';
  colors: string; // 'shadow,light' when palette is 'custom'
  ground: string; // background hex; set it to the page's background
  glow: number;
  spin: number;
  bright: number;
  levels: number;
  variation: number;
  zoom: number;
  hover: boolean;
  intro: boolean;
  seed: number;
}>;

export function GlyphFigure({ className, label, ...options }: Options & { className?: string; label?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const fig = useRef<ReturnType<typeof mount> | null>(null);
  const key = JSON.stringify(options);

  // AG Agencies edit: each mount gets its own canvas. destroy() gives up the WebGL context, and a canvas cannot
  // get a new one, so reusing one canvas breaks when React runs the effect twice (StrictMode in development).
  useEffect(() => {
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'display:block;width:100%;height:100%';
    if (label) { canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', label); } else canvas.setAttribute('aria-hidden', 'true');
    host.current!.append(canvas);
    try {
      fig.current = mount(canvas, options);
    } catch {
      fig.current = null; // no WebGL2: the canvas stays empty, the page still works
    }
    return () => { fig.current?.destroy(); fig.current = null; canvas.remove(); };
    // mount once; later changes go through set()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    fig.current?.set(options);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return <div ref={host} className={className} style={{ width: '100%', height: '100%' }} />;
}
