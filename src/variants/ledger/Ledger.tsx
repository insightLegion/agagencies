import LeadForm from '../../components/LeadForm';
import MobileMenu from '../../components/MobileMenu';
import { quoteFor } from '../../components/quote';
import { about, brand, buyer, categories, custom, footer, hero, nav, supplier } from '../../content';

// Design A "Ledger": paper ground, black rules, wide uppercase grotesk. See DESIGN.md.
const paper = 'bg-[#F1EEE6] text-[#141414]';
const rule = 'border-[#141414]';
const form = {
  label: 'block text-[11px] uppercase tracking-[0.14em] mb-2',
  input: `w-full bg-transparent border-b ${rule} py-2.5 text-base outline-none placeholder:text-neutral-400 focus-visible:border-b-2 focus-visible:border-[#FF5A00]`,
  button: 'inline-flex items-center justify-center bg-[#141414] text-[#F1EEE6] uppercase tracking-[0.14em] text-sm px-8 py-4 hover:bg-[#FF5A00] hover:text-[#141414] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A00]',
};
const h2 = 'font-ledger font-semibold uppercase tracking-tight leading-[0.9] text-[clamp(2.5rem,7vw,5.5rem)]';

export default function Ledger() {
  return (
    <div id="home" className={`${paper} font-ledger min-h-screen pb-10`}>
      <div className={`mx-auto max-w-[1400px] border-x ${rule}`}>
        <header className={`sticky top-0 z-40 ${paper} border-b ${rule}`}>
          <div className="grid grid-cols-[1fr_auto_1fr] items-center px-4 md:px-6 h-14">
            <nav className="hidden md:flex gap-6 text-[11px] uppercase tracking-[0.14em]">
              {nav.map((n) => <a key={n.href} href={n.href} className="hover:underline underline-offset-4">{n.name}</a>)}
            </nav>
            <MobileMenu className="justify-self-start text-[11px] uppercase tracking-[0.14em]" panelClass="bg-[#F1EEE6] text-[#141414] font-ledger uppercase" ctaClass={form.button} />
            <a href="#home" className="font-bold uppercase tracking-[0.3em] text-sm">{brand.name}</a>
            <a href="#buyer" className="justify-self-end text-[11px] uppercase tracking-[0.14em] border border-[#141414] px-3 py-1.5 hover:bg-[#141414] hover:text-[#F1EEE6] transition-colors">Get a quote</a>
          </div>
        </header>

        <section className={`relative border-b ${rule} min-h-[88vh] flex flex-col justify-between overflow-hidden`}>
          <img src={hero.image} alt="Rails of polo shirts ready for dispatch" className="absolute inset-0 h-full w-full object-cover" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/60" />
          <h1 className="relative p-6 md:p-10 max-w-4xl text-[#F1EEE6] font-semibold uppercase leading-[0.9] tracking-tight text-[clamp(2.75rem,8vw,7rem)]">
            Garments,<br />safety workwear<br /><span className="font-normal text-[0.55em] tracking-normal">&amp; corporate gifting</span>
          </h1>
          <div className="relative p-6 md:p-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <p className="max-w-md text-[#F1EEE6]/90 text-sm md:text-base leading-relaxed">{hero.body}</p>
            <a href={hero.secondary.href} className="inline-flex justify-center bg-[#F1EEE6] text-[#141414] uppercase tracking-[0.14em] text-sm px-10 py-4 hover:bg-[#FF5A00] transition-colors">{hero.secondary.label}</a>
          </div>
        </section>

        <div className={`grid grid-cols-3 border-b ${rule} text-[11px] uppercase tracking-[0.14em] divide-x divide-[#141414]`}>
          {hero.points.map((p) => <div key={p} className="px-4 md:px-6 py-3">{p}</div>)}
        </div>

        <section id="products" className={`border-b ${rule} scroll-mt-14`}>
          <div className="flex items-end justify-between px-4 md:px-6 pt-14 pb-8">
            <h2 className={h2}>What we supply</h2>
            <a href="#buyer" className="hidden md:inline text-xs uppercase tracking-[0.14em]">Request a quote <span aria-hidden>⟶</span></a>
          </div>
          <div className={`grid grid-cols-2 lg:grid-cols-4 border-t ${rule}`}>
            {categories.map((c, i) => (
              <article key={c.slug} className={`border-b lg:border-b-0 ${rule} ${i % 2 ? '' : 'border-r'} lg:border-r ${i === 3 ? 'lg:border-r-0' : ''}`}>
                <img src={c.image} alt={c.title} className="aspect-[4/5] w-full object-cover grayscale-[20%]" referrerPolicy="no-referrer" loading="lazy" />
                <div className={`border-t ${rule} p-4 flex justify-between gap-3 items-baseline`}>
                  <h3 className="text-sm lowercase first-letter:uppercase">{c.title}</h3>
                  <a href="#buyer" onClick={quoteFor(c.title)} className="text-[11px] uppercase tracking-[0.14em] shrink-0 underline underline-offset-4">Quote</a>
                </div>
                <p className="px-4 pb-5 text-sm text-neutral-600 leading-relaxed">{c.description}</p>
              </article>
            ))}
          </div>
          <div className={`border-t ${rule} px-4 md:px-6 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4`}>
            <p className="text-sm"><strong className="font-semibold">{custom.title}</strong> {custom.body}</p>
            <a href={custom.cta.href} className="text-xs uppercase tracking-[0.14em] underline underline-offset-4">{custom.cta.label}</a>
          </div>
        </section>

        <section id="about" className={`border-b ${rule} scroll-mt-14 grid md:grid-cols-2`}>
          <div className="px-4 md:px-6 py-14">
            <h2 className={h2}>{about.title}</h2>
            <p className="mt-8 max-w-prose text-lg leading-relaxed">{about.p1}</p>
            <p className="mt-4 max-w-prose text-neutral-600 leading-relaxed">{about.p2}</p>
          </div>
          <ul className={`md:border-l ${rule} divide-y divide-[#141414] border-t md:border-t-0 ${rule}`}>
            {about.facts.map((f) => (
              <li key={f.title} className="px-4 md:px-6 py-6 flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8">
                <h3 className="uppercase tracking-tight text-2xl font-semibold md:w-56 shrink-0">{f.title} /</h3>
                <p className="text-neutral-600">{f.desc}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="buyer" className={`border-b ${rule} scroll-mt-14`}>
          <div className="px-4 md:px-6 pt-14 pb-8">
            <p className="text-[11px] uppercase tracking-[0.14em] mb-4">{buyer.tag}</p>
            <h2 className={h2}>{buyer.title}</h2>
            <p className="mt-6 max-w-2xl text-neutral-600 leading-relaxed">{buyer.body}</p>
          </div>
          <div className={`grid lg:grid-cols-[2fr_3fr] border-t ${rule}`}>
            <ul className={`lg:border-r ${rule} divide-y divide-[#141414]`}>
              {buyer.why.map((w) => (
                <li key={w.title} className="px-4 md:px-6 py-5">
                  <h3 className="text-lg font-semibold">{w.title}</h3>
                  <p className="text-sm text-neutral-600">{w.desc}</p>
                </li>
              ))}
            </ul>
            <div className={`px-4 md:px-6 py-10 border-t lg:border-t-0 ${rule}`}>
              <LeadForm fields={buyer.fields} submit={buyer.submit} success={buyer.success} classes={form} />
            </div>
          </div>
        </section>

        <section id="supplier" className={`border-b ${rule} scroll-mt-14`}>
          <div className="grid lg:grid-cols-[3fr_2fr]">
            <div className="px-4 md:px-6 pt-14 pb-10">
              <p className="text-[11px] uppercase tracking-[0.14em] mb-4">{supplier.tag}</p>
              <h2 className={h2}>{supplier.title}</h2>
              <p className="mt-6 max-w-2xl text-neutral-600 leading-relaxed">{supplier.body} <strong className="text-[#141414] font-semibold">{supplier.highlight}</strong></p>
              <ul className={`mt-10 border-t ${rule} divide-y divide-[#141414]`}>
                {supplier.why.map((w) => (
                  <li key={w.title} className="py-4 flex flex-col md:flex-row md:gap-8">
                    <h3 className="font-semibold md:w-64 shrink-0">{w.title}</h3>
                    <p className="text-sm text-neutral-600">{w.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
            <img src={supplier.image} alt="Partners shaking hands" className={`h-full w-full object-cover grayscale lg:border-l ${rule}`} referrerPolicy="no-referrer" loading="lazy" />
          </div>
          <div className={`px-4 md:px-6 py-10 border-t ${rule}`}>
            <LeadForm fields={supplier.fields} submit={supplier.submit} success={supplier.success} classes={form} />
          </div>
        </section>

        <footer id="footer" className="px-4 md:px-6 py-10 grid gap-10 md:grid-cols-4 text-sm">
          <div>
            <p className="font-bold uppercase tracking-[0.3em]">{brand.name}</p>
            <p className="mt-4 text-neutral-600 max-w-xs">{footer.blurb}</p>
          </div>
          <ul className="space-y-2">
            {footer.quickLinks.map((l) => <li key={l.href}><a href={l.href} className="hover:underline underline-offset-4">{l.name}</a></li>)}
          </ul>
          <ul className="space-y-2">
            {categories.map((c) => <li key={c.slug}><a href="#products" className="hover:underline underline-offset-4">{c.title}</a></li>)}
          </ul>
          <ul className="space-y-2 text-neutral-600">
            <li>{brand.city}</li>
            <li><a href={`tel:${brand.phone.replace(/\s/g, '')}`} className="hover:underline">{brand.phone}</a></li>
            <li><a href={`mailto:${brand.email}`} className="hover:underline">{brand.email}</a></li>
            <li className="flex gap-4 pt-2"><a href={brand.instagram} target="_blank" rel="noreferrer">Instagram</a><a href={brand.facebook} target="_blank" rel="noreferrer">Facebook</a><a href={brand.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          </ul>
          <p className={`md:col-span-4 border-t ${rule} pt-6 text-xs text-neutral-500`}>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
