import LeadForm from '../../components/LeadForm';
import MobileMenu from '../../components/MobileMenu';
import { quoteFor } from '../../components/quote';
import { about, brand, buyer, categories, custom, footer, hero, nav, supplier } from '../../content';

// Design F "Order form": carbon-copy blue ink on white, categories as a spec table. See DESIGN.md.
const ink = '#1B2FD6';
const line = 'border-[#1B2FD6]';
const form = {
  label: 'block text-xs font-orderform-condensed uppercase tracking-wide mb-1 text-[#1B2FD6]',
  input: `w-full bg-[#EEF0FF] border ${line} px-3 py-2.5 text-sm outline-none placeholder:text-[#1B2FD6]/40 focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-[#1B2FD6]/40`,
  button: 'inline-flex items-center justify-center bg-[#1B2FD6] text-white px-7 py-3 font-orderform-condensed font-semibold uppercase tracking-wide hover:bg-[#1424A8] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B2FD6]',
};
const h2 = 'font-orderform-condensed font-semibold uppercase text-[clamp(2rem,4.5vw,3.5rem)] leading-none';
const specs: Record<string, [string, string][]> = {
  garments: [['Use', 'Daily wear, staff and events'], ['Branding', 'Embroidery, print'], ['Supply', 'Bulk, sizes on request']],
  safety: [['Use', 'Site, plant, warehouse'], ['Branding', 'Reflective print, badges'], ['Supply', 'Bulk, industry standard']],
  corporate: [['Use', 'Office, front desk, field'], ['Branding', 'Embroidery, labels'], ['Supply', 'Bulk, sizes on request']],
  gifting: [['Use', 'Clients, employees, events'], ['Branding', 'Custom packaging, print'], ['Supply', 'Bulk, curated sets']],
};

export default function OrderForm() {
  return (
    <div id="home" className="font-orderform bg-white text-[#1B2FD6] min-h-screen pb-10">
      <div className={`mx-auto max-w-6xl border-x ${line}`}>
        <header className={`sticky top-0 z-40 bg-white border-b ${line}`}>
          <div className="flex items-center justify-between px-4 md:px-6 h-12 text-sm">
            <a href="#home" className="font-orderform-condensed font-semibold uppercase tracking-wide text-base">{brand.name}</a>
            <nav className="hidden md:flex gap-5">
              {nav.map((n) => <a key={n.href} href={n.href} className="hover:underline underline-offset-4">{n.name}</a>)}
            </nav>
            <div className="flex items-center gap-4">
              <MobileMenu className="font-orderform-condensed uppercase tracking-wide" panelClass="bg-white text-[#1B2FD6] font-orderform-condensed uppercase" ctaClass={form.button} />
              <a href="#buyer" className={`${form.button} py-1.5 px-4 text-xs`}>Get a quotation</a>
            </div>
          </div>
        </header>

        <section className={`grid lg:grid-cols-[1.2fr_1fr] border-b ${line}`}>
          <div className="p-6 md:p-10">
            <p className="font-orderform-condensed uppercase tracking-wide text-sm">{hero.tag}</p>
            <h1 className="mt-6 font-orderform-condensed font-semibold uppercase text-[clamp(2.75rem,7vw,6rem)] leading-[0.92]">{hero.title}</h1>
            <p className="mt-6 max-w-lg leading-relaxed">{hero.body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={hero.secondary.href} className={form.button}>{hero.secondary.label}</a>
              <a href={hero.primary.href} className={`inline-flex items-center border ${line} px-7 py-3 font-orderform-condensed font-semibold uppercase tracking-wide hover:bg-[#EEF0FF]`}>{hero.primary.label}</a>
            </div>
          </div>
          <div className={`border-t lg:border-t-0 lg:border-l ${line}`}>
            <img src={categories[0].image} alt="Folded tees in bulk" className="w-full aspect-[4/3] lg:aspect-auto lg:h-[calc(100%-3rem)] object-cover" referrerPolicy="no-referrer" />
            <ul className={`grid grid-cols-3 h-12 border-t ${line} divide-x divide-[#1B2FD6] text-xs font-orderform-condensed uppercase tracking-wide`}>
              {hero.points.map((p) => <li key={p} className="flex items-center px-3">{p}</li>)}
            </ul>
          </div>
        </section>

        <section id="products" className={`scroll-mt-12 border-b ${line}`}>
          <div className="px-4 md:px-6 py-8 flex items-end justify-between gap-4">
            <h2 className={h2}>What we supply</h2>
            <p className="text-sm hidden md:block">4 categories, all available in bulk with custom branding</p>
          </div>
          <table className={`w-full border-t ${line} text-sm`}>
            <thead className="font-orderform-condensed uppercase tracking-wide text-xs">
              <tr className={`border-b ${line}`}>
                <th scope="col" className="text-left font-semibold px-4 md:px-6 py-2 w-24 md:w-40">Item</th>
                <th scope="col" className="text-left font-semibold px-4 py-2">Category</th>
                <th scope="col" className="text-left font-semibold px-4 py-2 hidden md:table-cell">Use</th>
                <th scope="col" className="text-left font-semibold px-4 py-2 hidden md:table-cell">Branding</th>
                <th scope="col" className="text-left font-semibold px-4 py-2 hidden lg:table-cell">Supply</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1B2FD6]">
              {categories.map((c) => (
                <tr key={c.slug} className="align-top">
                  <td className="px-4 md:px-6 py-4"><img src={c.image} alt="" className="w-16 md:w-28 aspect-square object-cover" referrerPolicy="no-referrer" loading="lazy" /></td>
                  <td className="px-4 py-4"><h3 className="font-semibold text-base">{c.title}</h3><p className="mt-1 text-[#1B2FD6]/80 max-w-xs">{c.description}</p><a href="#buyer" onClick={quoteFor(c.title)} className="mt-2 inline-block underline underline-offset-4">Request quote</a></td>
                  {specs[c.slug].map(([k, v], i) => <td key={k} className={`px-4 py-4 ${i === 2 ? 'hidden lg:table-cell' : 'hidden md:table-cell'}`}>{v}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
          <p className={`px-4 md:px-6 py-5 border-t ${line} text-sm`}><strong className="font-semibold">{custom.title}</strong> {custom.body} <a href={custom.cta.href} className="underline underline-offset-4">{custom.cta.label}</a></p>
        </section>

        <section id="about" className={`scroll-mt-12 border-b ${line} grid md:grid-cols-2`}>
          <div className="p-6 md:p-10">
            <h2 className={h2}>{about.title}</h2>
            <p className="mt-6 leading-relaxed">{about.p1}</p>
            <p className="mt-4 leading-relaxed text-[#1B2FD6]/80">{about.p2}</p>
          </div>
          <dl className={`md:border-l ${line} border-t md:border-t-0 divide-y divide-[#1B2FD6]`}>
            {about.facts.map((f) => (
              <div key={f.title} className="p-6 md:p-10 grid sm:grid-cols-[10rem_1fr] gap-2">
                <dt className="font-orderform-condensed uppercase tracking-wide font-semibold">{f.title}</dt>
                <dd className="text-sm text-[#1B2FD6]/80">{f.desc}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="buyer" className={`scroll-mt-12 border-b ${line}`}>
          <div className={`px-6 md:px-10 py-8 border-b ${line} flex flex-col md:flex-row md:items-end justify-between gap-4`}>
            <div>
              <p className="font-orderform-condensed uppercase tracking-wide text-sm">{buyer.tag}</p>
              <h2 className={`${h2} mt-2`}>{buyer.title}</h2>
            </div>
            <p className="max-w-md text-sm text-[#1B2FD6]/80">{buyer.body}</p>
          </div>
          <div className="grid lg:grid-cols-[1fr_2fr]">
            <ul className={`lg:border-r ${line} divide-y divide-[#1B2FD6]`}>
              {buyer.why.map((w) => <li key={w.title} className="px-6 md:px-10 py-4"><h3 className="font-semibold">{w.title}</h3><p className="text-sm text-[#1B2FD6]/80">{w.desc}</p></li>)}
            </ul>
            <div className={`p-6 md:p-10 border-t lg:border-t-0 ${line} bg-[#F7F8FF]`}>
              <LeadForm fields={buyer.fields} submit={buyer.submit} success={buyer.success} classes={form} />
            </div>
          </div>
        </section>

        <section id="supplier" className={`scroll-mt-12 border-b ${line}`}>
          <div className={`px-6 md:px-10 py-8 border-b ${line}`}>
            <p className="font-orderform-condensed uppercase tracking-wide text-sm">{supplier.tag}</p>
            <h2 className={`${h2} mt-2`}>{supplier.title}</h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#1B2FD6]/80">{supplier.body} <strong className="font-semibold text-[#1B2FD6]">{supplier.highlight}</strong></p>
          </div>
          <div className="grid lg:grid-cols-[1fr_2fr]">
            <ul className={`lg:border-r ${line} divide-y divide-[#1B2FD6]`}>
              {supplier.why.map((w) => <li key={w.title} className="px-6 md:px-10 py-4"><h3 className="font-semibold">{w.title}</h3><p className="text-sm text-[#1B2FD6]/80">{w.desc}</p></li>)}
              <li><img src={supplier.image} alt="Partners shaking hands" className="w-full aspect-[4/3] object-cover" referrerPolicy="no-referrer" loading="lazy" /></li>
            </ul>
            <div className={`p-6 md:p-10 border-t lg:border-t-0 ${line} bg-[#F7F8FF]`}>
              <LeadForm fields={supplier.fields} submit={supplier.submit} success={supplier.success} classes={form} />
            </div>
          </div>
        </section>

        <footer id="footer" className="px-6 md:px-10 py-8 grid gap-8 md:grid-cols-4 text-sm">
          <div><p className="font-orderform-condensed font-semibold uppercase tracking-wide">{brand.name}</p><p className="mt-2 text-[#1B2FD6]/80 max-w-xs">{footer.blurb}</p></div>
          <ul className="space-y-1.5">{footer.quickLinks.map((l) => <li key={l.href}><a href={l.href} className="hover:underline underline-offset-4">{l.name}</a></li>)}</ul>
          <ul className="space-y-1.5">{categories.map((c) => <li key={c.slug}><a href="#products" className="hover:underline underline-offset-4">{c.title}</a></li>)}</ul>
          <ul className="space-y-1.5 text-[#1B2FD6]/80">
            <li>{brand.city}</li>
            <li><a href={`tel:${brand.phone.replace(/\s/g, '')}`} className="hover:underline">{brand.phone}</a></li>
            <li><a href={`mailto:${brand.email}`} className="hover:underline">{brand.email}</a></li>
            <li className="flex gap-4 pt-1"><a href={brand.instagram} target="_blank" rel="noreferrer">Instagram</a><a href={brand.facebook} target="_blank" rel="noreferrer">Facebook</a><a href={brand.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          </ul>
          <p className={`md:col-span-4 text-xs border-t ${line} pt-4`}>© {new Date().getFullYear()} {brand.name}. All rights reserved. Form reference AG/{new Date().getFullYear()}/01.</p>
        </footer>
      </div>
    </div>
  );
}
