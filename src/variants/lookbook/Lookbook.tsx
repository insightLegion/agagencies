import LeadForm from '../../components/LeadForm';
import MobileMenu from '../../components/MobileMenu';
import { quoteFor } from '../../components/quote';
import { about, brand, buyer, categories, custom, footer, hero, nav, supplier } from '../../content';

// Design E "Lookbook": full-screen photo panels, one per category, forms on dark olive. See DESIGN.md.
const olive = 'bg-[#2E3327] text-[#ECEBE4]';
const form = {
  label: 'block text-xs tracking-wide mb-1.5 text-[#ECEBE4]/80',
  input: 'w-full bg-[#ECEBE4]/10 border border-[#ECEBE4]/30 px-3.5 py-3 text-sm text-[#ECEBE4] outline-none placeholder:text-[#ECEBE4]/40 focus-visible:border-[#ECEBE4] focus-visible:bg-[#ECEBE4]/15 [&>option]:text-black',
  button: 'inline-flex items-center justify-center bg-[#ECEBE4] text-[#2E3327] px-8 py-3.5 font-lookbook-display font-bold uppercase tracking-wide text-sm hover:bg-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ECEBE4]',
};
const display = 'font-lookbook-display font-extrabold uppercase tracking-tight leading-[0.9]';

export default function Lookbook() {
  return (
    <div id="home" className="font-lookbook bg-[#ECEBE4] text-[#1C1E17] min-h-screen pb-10">
      <header className="fixed inset-x-0 top-0 z-40 mix-blend-difference text-white">
        <div className="flex items-center justify-between px-5 h-14">
          <a href="#home" className={`${display} text-lg`}>AG Agencies</a>
          <nav className="hidden md:flex gap-6 text-sm">
            {nav.map((n) => <a key={n.href} href={n.href} className="hover:underline underline-offset-4">{n.name}</a>)}
          </nav>
          <div className="flex items-center gap-5">
            <MobileMenu className="text-sm" panelClass="bg-[#2E3327] text-[#ECEBE4] font-lookbook-display font-extrabold uppercase" ctaClass={form.button} />
            <a href="#buyer" className="text-sm underline underline-offset-4">Get a quotation</a>
          </div>
        </div>
      </header>

      <section className="relative h-screen min-h-[560px]">
        <img src={hero.images[1]} alt="Site crew in hi-vis workwear" className="absolute inset-0 h-full w-full object-cover" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30" />
        <div className="relative h-full flex flex-col justify-end p-5 md:p-10 text-white">
          <h1 className={`${display} text-[clamp(1.9rem,8vw,8rem)] max-w-5xl`}>{hero.title}</h1>
          <div className="mt-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <p className="max-w-md text-white/85 leading-relaxed">{hero.body}</p>
            <a href={hero.secondary.href} className={form.button}>{hero.secondary.label}</a>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 px-5 py-4 text-sm border-b border-[#1C1E17]/20">
        {hero.points.map((p) => <span key={p}>{p}</span>)}
      </div>

      <section id="products" className="scroll-mt-0">
        {categories.map((c, i) => (
          <article key={c.slug} className="relative h-[85vh] min-h-[480px] overflow-hidden">
            <img src={i % 2 ? c.portrait : c.image} alt={c.title} className="absolute inset-0 h-full w-full object-cover" referrerPolicy="no-referrer" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className={`relative h-full flex flex-col justify-end p-5 md:p-10 text-white ${i % 2 ? 'items-end text-right' : ''}`}>
              <span className="text-sm text-white/70">{String(i + 1).padStart(2, '0')} / {String(categories.length).padStart(2, '0')}</span>
              <h2 className={`${display} text-[clamp(1.9rem,7.5vw,6.5rem)] mt-2`}>{c.title}</h2>
              <p className="mt-3 max-w-md text-white/85">{c.description}</p>
              <a href="#buyer" onClick={quoteFor(c.title)} className="mt-5 text-sm underline underline-offset-4">Request a quote</a>
            </div>
          </article>
        ))}
        <p className="px-5 md:px-10 py-6 text-sm border-b border-[#1C1E17]/20">{custom.title} {custom.body} <a href={custom.cta.href} className="underline underline-offset-4 font-medium">{custom.cta.label}</a></p>
      </section>

      <section id="about" className="scroll-mt-14 px-5 md:px-10 py-16 md:py-24 grid lg:grid-cols-[1fr_1fr] gap-10 items-center">
        <div>
          <h2 className={`${display} text-[clamp(1.9rem,6vw,4.5rem)]`}>{about.title}</h2>
          <p className="mt-6 text-lg leading-relaxed max-w-prose">{about.p1}</p>
          <p className="mt-4 leading-relaxed max-w-prose text-[#1C1E17]/70">{about.p2}</p>
        </div>
        <ul className="grid sm:grid-cols-3 gap-6">
          {about.facts.map((f, i) => (
            <li key={f.title}>
              <img src={[about.images[0], categories[1].image, hero.images[2]][i]} alt="" className="aspect-[3/4] w-full object-cover" referrerPolicy="no-referrer" loading="lazy" />
              <h3 className={`${display} text-lg mt-3`}>{f.title}</h3>
              <p className="text-sm mt-1 text-[#1C1E17]/70">{f.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="buyer" className={`${olive} scroll-mt-14 px-5 md:px-10 py-16 md:py-24`}>
        <div className="grid lg:grid-cols-[1fr_1.6fr] gap-12">
          <div>
            <p className="text-sm text-[#ECEBE4]/70">{buyer.tag}</p>
            <h2 className={`${display} text-[clamp(1.9rem,6vw,4.5rem)] mt-2`}>{buyer.title}</h2>
            <p className="mt-5 leading-relaxed text-[#ECEBE4]/80">{buyer.body}</p>
            <ul className="mt-8 space-y-3 text-sm border-t border-[#ECEBE4]/30 pt-5">
              {buyer.why.map((w) => <li key={w.title}><strong className="font-semibold text-[#ECEBE4]">{w.title}.</strong> <span className="text-[#ECEBE4]/70">{w.desc}</span></li>)}
            </ul>
          </div>
          <LeadForm fields={buyer.fields} submit={buyer.submit} success={buyer.success} classes={form} />
        </div>
      </section>

      <section id="supplier" className={`${olive} scroll-mt-14 px-5 md:px-10 pb-16 md:pb-24 border-t border-[#ECEBE4]/20 pt-16`}>
        <div className="grid lg:grid-cols-[1fr_1.6fr] gap-12">
          <div>
            <p className="text-sm text-[#ECEBE4]/70">{supplier.tag}</p>
            <h2 className={`${display} text-[clamp(1.9rem,6vw,4.5rem)] mt-2`}>{supplier.title}</h2>
            <p className="mt-5 leading-relaxed text-[#ECEBE4]/80">{supplier.body} <strong className="font-semibold text-[#ECEBE4]">{supplier.highlight}</strong></p>
            <ul className="mt-8 space-y-3 text-sm border-t border-[#ECEBE4]/30 pt-5">
              {supplier.why.map((w) => <li key={w.title}><strong className="font-semibold text-[#ECEBE4]">{w.title}.</strong> <span className="text-[#ECEBE4]/70">{w.desc}</span></li>)}
            </ul>
          </div>
          <LeadForm fields={supplier.fields} submit={supplier.submit} success={supplier.success} classes={form} />
        </div>
      </section>

      <footer id="footer" className="px-5 md:px-10 py-10 grid gap-8 md:grid-cols-4 text-sm">
        <div><p className={`${display} text-lg`}>{brand.name}</p><p className="mt-3 text-[#1C1E17]/70 max-w-xs">{footer.blurb}</p></div>
        <ul className="space-y-1.5">{footer.quickLinks.map((l) => <li key={l.href}><a href={l.href} className="hover:underline underline-offset-4">{l.name}</a></li>)}</ul>
        <ul className="space-y-1.5">{categories.map((c) => <li key={c.slug}><a href="#products" className="hover:underline underline-offset-4">{c.title}</a></li>)}</ul>
        <ul className="space-y-1.5 text-[#1C1E17]/70">
          <li>{brand.city}</li>
          <li><a href={`tel:${brand.phone.replace(/\s/g, '')}`} className="hover:underline">{brand.phone}</a></li>
          <li><a href={`mailto:${brand.email}`} className="hover:underline">{brand.email}</a></li>
          <li className="flex gap-4 pt-1"><a href={brand.instagram} target="_blank" rel="noreferrer">Instagram</a><a href={brand.facebook} target="_blank" rel="noreferrer">Facebook</a><a href={brand.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
        </ul>
        <p className="md:col-span-4 text-xs text-[#1C1E17]/60 border-t border-[#1C1E17]/20 pt-4">© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
      </footer>
    </div>
  );
}
