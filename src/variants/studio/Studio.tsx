import LeadForm from '../../components/LeadForm';
import MobileMenu from '../../components/MobileMenu';
import { quoteFor } from '../../components/quote';
import { about, brand, buyer, categories, custom, footer, hero, nav, supplier } from '../../content';

// Design C "Studio": white ground, pill navigation, rounded photo cards, heavy lowercase wordmark. See DESIGN.md.
const form = {
  label: 'block text-sm font-medium mb-1.5 text-[#1F1D1B]',
  input: 'w-full bg-white border border-[#1F1D1B]/15 rounded-2xl px-4 py-3 text-sm outline-none placeholder:text-neutral-400 focus-visible:border-[#1F1D1B] focus-visible:ring-4 focus-visible:ring-[#1F1D1B]/10',
  button: 'inline-flex items-center justify-center bg-[#1F1D1B] text-white rounded-full px-8 py-3.5 font-medium hover:bg-[#3A3734] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F1D1B]',
};
const panel = 'rounded-[2rem] bg-[#F2F1EE] p-6 md:p-10';
const h2 = 'font-studio-display font-semibold lowercase text-[clamp(2.5rem,6vw,4.5rem)] leading-none text-center';

export default function Studio() {
  return (
    <div id="home" className="font-studio bg-white text-[#1F1D1B] min-h-screen pb-12">
      <div className="mx-auto max-w-7xl px-4 pt-4">
        <header className="sticky top-4 z-40">
          <div className="rounded-full bg-[#ECECEA]/90 backdrop-blur grid grid-cols-[1fr_auto_1fr] items-center px-6 h-14">
            <nav className="hidden md:flex gap-7 text-sm">
              {nav.slice(0, 2).map((n) => <a key={n.href} href={n.href} className="hover:opacity-60">{n.name}</a>)}
            </nav>
            <MobileMenu className="justify-self-start text-sm" panelClass="bg-white text-[#1F1D1B] font-studio" ctaClass={form.button} />
            <a href="#home" className="font-studio-display font-bold lowercase text-2xl tracking-tight">ag agencies</a>
            <nav className="justify-self-end flex gap-7 text-sm">
              {nav.slice(2).map((n) => <a key={n.href} href={n.href} className="hidden md:inline hover:opacity-60">{n.name}</a>)}
              <a href="#buyer" className="md:hidden">Quote</a>
            </nav>
          </div>
        </header>

        <section className="relative mt-4 rounded-[2rem] overflow-hidden bg-[#E9E6E0] h-[78vh] min-h-[460px]">
          <img src={hero.images[2]} alt="" className="absolute inset-0 h-full w-full object-cover" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-black/25" />
          <div className="relative h-full flex flex-col items-center justify-center text-center text-white px-6">
            <p className="font-studio-display font-bold lowercase leading-none text-[clamp(4rem,14vw,11rem)] tracking-tight">ag agencies</p>
            <h1 className="mt-3 text-lg md:text-2xl font-light max-w-2xl">{hero.title}</h1>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={hero.secondary.href} className="bg-white text-[#1F1D1B] rounded-full px-7 py-3 font-medium hover:bg-[#F2F1EE]">{hero.secondary.label}</a>
              <a href={hero.primary.href} className="border border-white/70 text-white rounded-full px-7 py-3 font-medium hover:bg-white/10">{hero.primary.label}</a>
            </div>
          </div>
          <ul className="absolute bottom-5 inset-x-0 flex justify-center gap-2 text-xs text-white/90 flex-wrap px-4">
            {hero.points.map((p) => <li key={p} className="rounded-full border border-white/40 px-3 py-1">{p}</li>)}
          </ul>
        </section>

        <section id="products" className="pt-20 scroll-mt-24">
          <h2 className={h2}>catalog</h2>
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((c) => (
              <article key={c.slug} className="text-center">
                <img src={c.portrait} alt={c.title} className="aspect-[3/4] w-full object-cover rounded-[1.5rem]" referrerPolicy="no-referrer" loading="lazy" />
                <h3 className="mt-4 font-semibold text-lg">{c.title}</h3>
                <a href="#buyer" onClick={quoteFor(c.title)} className="mt-1 inline-block text-sm underline underline-offset-4">Get a quote</a>
                <p className="mt-1 text-sm text-neutral-500 px-2">{c.description}</p>
              </article>
            ))}
          </div>
          <p className="mt-10 text-center text-neutral-600">{custom.body} <a href={custom.cta.href} className="font-medium underline underline-offset-4 text-[#1F1D1B]">{custom.cta.label}</a></p>
        </section>

        <section id="about" className="pt-20 scroll-mt-24 grid md:grid-cols-[1fr_2fr_1fr] gap-4 items-stretch">
          <img src={about.images[0]} alt="Corporate gifting" className="hidden md:block h-full w-full object-cover rounded-[1.5rem]" referrerPolicy="no-referrer" loading="lazy" />
          <div className="px-2 md:px-8 py-4">
            <h2 className="font-studio-serif italic text-[clamp(2.5rem,5vw,3.75rem)] leading-tight">Our philosophy</h2>
            <p className="mt-5 text-lg leading-relaxed">{about.p1}</p>
            <p className="mt-3 text-neutral-600 leading-relaxed">{about.p2}</p>
            <ul className="mt-8 divide-y divide-[#1F1D1B]/15 border-y border-[#1F1D1B]/15">
              {about.facts.map((f, i) => (
                <li key={f.title} className="py-4 flex gap-4 items-start">
                  <img src={categories[i].image} alt="" className="w-20 h-20 object-cover rounded-xl shrink-0" referrerPolicy="no-referrer" loading="lazy" />
                  <div><h3 className="font-semibold">{f.title}</h3><p className="text-sm text-neutral-600">{f.desc}</p></div>
                </li>
              ))}
            </ul>
          </div>
          <img src={hero.images[1]} alt="Site crew in hi-vis workwear" className="hidden md:block h-full w-full object-cover rounded-[1.5rem]" referrerPolicy="no-referrer" loading="lazy" />
        </section>

        <section id="buyer" className="pt-20 scroll-mt-24">
          <h2 className={h2}>get a quotation</h2>
          <p className="mt-4 text-center text-neutral-600 max-w-2xl mx-auto">{buyer.body}</p>
          <div className={`${panel} mt-10 grid lg:grid-cols-[1fr_1.7fr] gap-10`}>
            <div>
              <p className="text-sm text-neutral-500">{buyer.tag}</p>
              <h3 className="font-studio-serif italic text-3xl mt-2">{buyer.whyTitle}</h3>
              <ul className="mt-5 space-y-4">
                {buyer.why.map((w) => (
                  <li key={w.title} className="bg-white rounded-2xl px-4 py-3"><p className="font-medium">{w.title}</p><p className="text-sm text-neutral-600">{w.desc}</p></li>
                ))}
              </ul>
            </div>
            <LeadForm fields={buyer.fields} submit={buyer.submit} success={buyer.success} classes={form} />
          </div>
        </section>

        <section id="supplier" className="pt-20 scroll-mt-24">
          <h2 className={h2}>partner with us</h2>
          <p className="mt-4 text-center text-neutral-600 max-w-2xl mx-auto">{supplier.body} <strong className="font-medium text-[#1F1D1B]">{supplier.highlight}</strong></p>
          <div className={`${panel} mt-10 grid lg:grid-cols-[1fr_1.7fr] gap-10`}>
            <div>
              <img src={supplier.image} alt="Partners shaking hands" className="aspect-[4/3] w-full object-cover rounded-2xl" referrerPolicy="no-referrer" loading="lazy" />
              <ul className="mt-6 space-y-4">
                {supplier.why.map((w) => (
                  <li key={w.title} className="bg-white rounded-2xl px-4 py-3"><p className="font-medium">{w.title}</p><p className="text-sm text-neutral-600">{w.desc}</p></li>
                ))}
              </ul>
            </div>
            <LeadForm fields={supplier.fields} submit={supplier.submit} success={supplier.success} classes={form} />
          </div>
        </section>

        <footer id="footer" className="mt-20 rounded-[2rem] bg-[#ECECEA] p-8 md:p-12 grid gap-8 md:grid-cols-4 text-sm">
          <div>
            <p className="font-studio-display font-bold lowercase text-2xl">ag agencies</p>
            <p className="mt-3 text-neutral-600 max-w-xs">{footer.blurb}</p>
          </div>
          <ul className="space-y-2">{footer.quickLinks.map((l) => <li key={l.href}><a href={l.href} className="hover:opacity-60">{l.name}</a></li>)}</ul>
          <ul className="space-y-2">{categories.map((c) => <li key={c.slug}><a href="#products" className="hover:opacity-60">{c.title}</a></li>)}</ul>
          <ul className="space-y-2 text-neutral-600">
            <li>{brand.city}</li>
            <li><a href={`tel:${brand.phone.replace(/\s/g, '')}`} className="hover:opacity-60">{brand.phone}</a></li>
            <li><a href={`mailto:${brand.email}`} className="hover:opacity-60">{brand.email}</a></li>
            <li className="flex gap-4 pt-1"><a href={brand.instagram} target="_blank" rel="noreferrer">Instagram</a><a href={brand.facebook} target="_blank" rel="noreferrer">Facebook</a><a href={brand.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          </ul>
          <p className="md:col-span-4 text-xs text-neutral-500">© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
