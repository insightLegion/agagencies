import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { footer } from '../content';

// Full-screen menu for phones. Portalled to body so a header's blend mode or stacking context cannot affect it.
export default function MobileMenu({ className = '', panelClass, ctaClass }: { className?: string; panelClass: string; ctaClass: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <button type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)} className={`md:hidden ${className}`}>Menu</button>
      {createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className={`fixed inset-0 z-[60] flex flex-col p-6 md:hidden ${panelClass}`}
            >
              <button type="button" onClick={close} autoFocus className="self-end text-small underline underline-offset-4">Close</button>
              <nav className="mt-8 flex flex-col">
                {footer.quickLinks.map((n, i) => (
                  <motion.a
                    key={n.href}
                    href={n.href}
                    onClick={close}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * i + 0.05 }}
                    className="py-3 text-heading border-b border-current/15"
                  >
                    {n.name}
                  </motion.a>
                ))}
              </nav>
              <a href="#buyer" onClick={close} className={`mt-auto text-center ${ctaClass}`}>Get a quote</a>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}
