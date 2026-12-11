import { useEffect, type RefObject } from 'react';

const EVENT = 'ag:quote';

// Click handler for "quote this category" links: the buyer form preselects the category.
export const quoteFor = (category: string) => () => window.dispatchEvent(new CustomEvent(EVENT, { detail: category }));

export function usePrefill(form: RefObject<HTMLFormElement | null>) {
  useEffect(() => {
    const onQuote = (e: Event) => {
      const select = form.current?.elements.namedItem('buyerCategory');
      if (select instanceof HTMLSelectElement) select.value = (e as CustomEvent<string>).detail;
    };
    window.addEventListener(EVENT, onQuote);
    return () => window.removeEventListener(EVENT, onQuote);
  }, [form]);
}
