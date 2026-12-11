import LeadForm from '../../components/LeadForm';
import MobileMenu from '../../components/MobileMenu';
import { quoteFor } from '../../components/quote';
import { about, brand, buyer, categories, custom, footer, hero, nav, supplier } from '../../content';

// Design D "Swatch": a fabric swatch book. Side rail nav, one coloured band per category. See DESIGN.md.
const swatches = [
  { bg: '#C9B99A', ink: '#1E1A14', name: 'khaki' },
  { bg: '#F26A1B', ink: '#1E1A14', name: 'hi-vis orange' },
  { bg: '#1F2A44', ink: '#F5F1E8', name: 'navy' },
  { bg: '#B8744A', ink: '#1E1A14', name: 'kraft' },
];
const form = {
  label: 'block text-sm font-medium mb-1.5',
  input: 'w-full bg-white border-2 border-[#1E1A14] px-3.5 py-2.5 text-sm outline-none placeholder:text-neutral-400 focus-visible:bg-[#FFF7E6]',
  button: 'inline-flex items-center justify-center bg-[#1E1A14] text-[#F5F1E8] px-7 py-3.5 font-semibold hover:bg-[#F26A1B] hover:text-[#1E1A14] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E1A14]',
};
const h2 = 'font-swatch font-bold tracking-tight text-[clamp(2.25rem,5vw,4rem)] leading-[0.95]';

export default function Swatch() {
  return (
    <div id="home" className="font-swatch bg-[#F5F1E8] text-[#1E1A14] min-h-screen pb-10 md:grid md:grid-cols-[13rem_1fr]">
      <aside className="md:sticky md:top-0 md:h-screen border-b md:border-b-0 md:border-r-2 border-[#1E1A14] p-5 flex md:flex-col justify-between gap-6 bg-[#F5F1E8] z-40">
        <a href="#home" className="font-bold text-xl leading-tight">AG<br className="hidden md:block" /> Agencies</a>
        <nav className="hidden md:flex flex-col gap-3 text-sm">
          {nav.map((n) => <a key={n.href} href={n.href} className="hover:underline underline-offset-4">{n.name}</a>)}
          <a href="#buyer" className="mt-4 bg-[#1E1A14] text-[#F5F1E8] px-4 py-2 text-center font-semibold">Get a quotation</a>
        </nav>
        <div className="md:hidden flex items-center gap-4">
          <MobileMenu className="text-sm font-semibold" panelClass="bg-[#F5F1E8] text-[#1E1A14] font-swatch font-bold" ctaClass={form.button} />
          <a href="#buyer" className="bg-[#1E1A14] text-[#F5F1E8] px-4 py-2 text-sm font-semibold">Get a quotation</a>
        </div>
        <ul className="hidden md:flex gap-1" aria-hidden>
          {swatches.map((s) => <li key={s.name} className="h-6 w-6" style={{ background: s.bg }} />)}
        </ul>
      </aside>

      <main className="min-w-0">
        <section className="grid lg:grid-cols-2 border-b-2 border-[#1E1A14]">
          <div className="p-6 md:p-12 flex flex-col justify-between gap-10">
            <p className="text-sm">{hero.tag}</p>
            <div>
              <h1 className="font-bold tracking-tight text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.95]">{hero.title}</h1>
              <p className="mt-6 max-w-md leading-relaxed">{hero.body}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={hero.secondary.href} className={form.button}>{hero.secondary.label}</a>
                <a href={hero.primary.href} className="inline-flex items-center border-2 border-[#1E1A14] px-7 py-3.5 font-semibold hover:bg-[#1E1A14] hover:text-[#F5F1E8] transition-colors">{hero.primary.label}</a>
              </div>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
              {hero.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>
          <img src={hero.images[0]} alt="Garments on wooden hangers" className="h-72 lg:h-full w-full object-cover border-t-2 lg:border-t-0 lg:border-l-2 border-[#1E1A14]" referrerPolicy="no-referrer" />
        </section>

        <section id="products" className="scroll-mt-4">
          {categories.map((c, i) => {
            const s = swatches[i];
            return (
              <article key={c.slug} className="grid md:grid-cols-[1fr_minmax(0,22rem)] border-b-2 border-[#1E1A14]" style={{ background: s.bg, color: s.ink }}>
                <div className="p-6 md:p-12 flex flex-col justify-between gap-8">
                  <div className="flex justify-between text-sm">
                    <span>{s.name}</span>
                    <span>{i + 1} of {categories.length}</span>
                  </div>
                  <div>
                    <h2 className={h2}>{c.title}</h2>
                    <p className="mt-4 max-w-md text-lg leading-relaxed">{c.description}</p>
                  </div>
                  <a href="#buyer" onClick={quoteFor(c.title)} className="underline underline-offset-4 font-semibold">Ask for a quote on {c.title.toLowerCase()}</a>
                </div>
                <img src={c.image} alt={c.title} className="h-64 md:h-full w-full object-cover" referrerPolicy="no-referrer" loading="lazy" />
              </article>
            );
          })}
          <p className="p-6 md:px-12 text-sm">{custom.title} {custom.body} <a href={custom.cta.href} className="underline underline-offset-4 font-semibold">{custom.cta.label}</a></p>
        </section>

        <section id="about" className="scroll-mt-4 border-y-2 border-[#1E1A14] p-6 md:p-12 grid lg:grid-cols-[1fr_1fr] gap-10">
          <div>
            <h2 className={h2}>{about.title}</h2>
            <p className="mt-6 text-lg leading-relaxed">{about.p1}</p>
            <p className="mt-4 leading-relaxed">{about.p2}</p>
          </div>
          <ul className="grid gap-4 content-start">
            {about.facts.map((f, i) => (
              <li key={f.title} className="border-2 border-[#1E1A14] p-5 flex gap-4">
                <span className="w-8 h-8 shrink-0" style={{ background: swatches[i].bg }} aria-hidden />
                <div><h3 className="font-bold">{f.title}</h3><p className="text-sm mt-1">{f.desc}</p></div>
              </li>
            ))}
          </ul>
        </section>

        <section id="buyer" className="scroll-mt-4 p-6 md:p-12 border-b-2 border-[#1E1A14]">
          <p className="text-sm">{buyer.tag}</p>
          <h2 className={`${h2} mt-2`}>{buyer.title}</h2>
          <p className="mt-4 max-w-2xl leading-relaxed">{buyer.body}</p>
          <div className="mt-10 grid lg:grid-cols-[1fr_1.8fr] gap-10">
            <ul className="border-2 border-[#1E1A14] divide-y-2 divide-[#1E1A14] self-start">
              {buyer.why.map((w, i) => (
                <li key={w.title} className="p-4 flex gap-4"><span className="w-3 shrink-0" style={{ background: swatches[i].bg }} aria-hidden /><div><h3 className="font-bold">{w.title}</h3><p className="text-sm">{w.desc}</p></div></li>
              ))}
            </ul>
            <LeadForm fields={buyer.fields} submit={buyer.submit} success={buyer.success} classes={form} />
          </div>
        </section>

        <section id="supplier" className="scroll-mt-4 p-6 md:p-12 border-b-2 border-[#1E1A14]">
          <p className="text-sm">{supplier.tag}</p>
          <h2 className={`${h2} mt-2`}>{supplier.title}</h2>
          <p className="mt-4 max-w-2xl leading-relaxed">{supplier.body} <strong className="font-bold">{supplier.highlight}</strong></p>
          <div className="mt-10 grid lg:grid-cols-[1fr_1.8fr] gap-10">
            <div>
              <img src={supplier.image} alt="Partners shaking hands" className="w-full aspect-[4/3] object-cover border-2 border-[#1E1A14]" referrerPolicy="no-referrer" loading="lazy" />
              <ul className="mt-4 space-y-3 text-sm">
                {supplier.why.map((w) => <li key={w.title}><strong className="font-bold">{w.title}.</strong> {w.desc}</li>)}
              </ul>
            </div>
            <LeadForm fields={supplier.fields} submit={supplier.submit} success={supplier.success} classes={form} />
          </div>
        </section>

        <footer id="footer" className="p-6 md:p-12 grid gap-8 md:grid-cols-4 text-sm">
          <div><p className="font-bold text-lg">{brand.name}</p><p className="mt-2 max-w-xs">{footer.blurb}</p></div>
          <ul className="space-y-1.5">{footer.quickLinks.map((l) => <li key={l.href}><a href={l.href} className="hover:underline underline-offset-4">{l.name}</a></li>)}</ul>
          <ul className="space-y-1.5">{categories.map((c) => <li key={c.slug}><a href="#products" className="hover:underline underline-offset-4">{c.title}</a></li>)}</ul>
          <ul className="space-y-1.5">
            <li>{brand.city}</li>
            <li><a href={`tel:${brand.phone.replace(/\s/g, '')}`} className="hover:underline">{brand.phone}</a></li>
            <li><a href={`mailto:${brand.email}`} className="hover:underline">{brand.email}</a></li>
            <li className="flex gap-4 pt-1"><a href={brand.instagram} target="_blank" rel="noreferrer">Instagram</a><a href={brand.facebook} target="_blank" rel="noreferrer">Facebook</a><a href={brand.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          </ul>
          <p className="md:col-span-4 text-xs border-t-2 border-[#1E1A14] pt-4">© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
        </footer>
      </main>
    </div>
  );
}
