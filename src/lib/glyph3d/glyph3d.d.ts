// Minimal types for the copied engine (glyph3d.js); see reference in the glyph-3d skill.
export function mount(canvas: HTMLCanvasElement, options?: Record<string, unknown>): {
  set(options: Record<string, unknown>): void;
  replay(): void;
  render(): void;
  destroy(): void;
  config: Record<string, unknown>;
};
