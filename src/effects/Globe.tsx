import { GlyphFigure } from '@/lib/glyph3d/GlyphFigure';
import type { Theme } from '../theme';

// glyph-3d: the Earth drawn in small signs. Ground and colours follow the page theme so the canvas has no visible box.
const looks = {
  light: { ground: '#F5F1E8', colors: '#03023A,#14177F' },
  dark: { ground: '#03023A', colors: '#3A3FB0,#EFEBDD' },
};

export default function Globe({ theme, label }: { theme: Theme; label: string }) {
  return <GlyphFigure shape="Earth" palette="custom" {...looks[theme]} signs="dots" cell={7} spin={0.3} label={label} />;
}
