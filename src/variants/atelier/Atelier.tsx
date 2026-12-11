import LeadForm from '../../components/LeadForm';
import MobileMenu from '../../components/MobileMenu';
import { quoteFor } from '../../components/quote';
import { about, brand, buyer, categories, custom, footer, hero, nav, supplier } from '../../content';

// Design B "Atelier": cream, hairline grey frames, italic serif wordmark over a photo collage. See DESIGN.md.
const line = 'border-[#2B2A26]';
const form = {
  label: 'block text-xs font-semibold mb-1.5 text-[#2B2A26]',
  input: `w-full bg-[#F4F2EC] border ${line}/20 px-3.5 py-2.5 text-sm outline-none placeholder:text-neutral-400 focus-visible:border-[#2B2A26]`,
  button: 'inline-flex items-center justify-center bg-[#2B2A26] text-[#EDEAE2] text-sm px-8 py-3.5 hover:bg-[#4A4840] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B2A26]',
};
const h2 = 'font-atelier font-extrabold uppercase tracking-tight text-lg';
const seeMore = 'text-sm text-[#2B2A26] hover:underline underline-offset-4';

function Arrow() {
  return <span aria-hidden className="inline-block w-10 border-t border-current align-middle relative after:absolute after:right-0 after:-top-[3px] after:w-1.5 after:h-1.5 after:border-t after:border-r after:border-current after:rotate-45" />;
}

export default function Atelier() {
  return (
    <div id="home" className="font-atelier bg-[#EDEAE2] text-[#2B2A26] min-h-screen pb-10">
      <header className="sticky top-0 z-40 bg-[#EDEAE2]/95 backdrop-blur">
        <div className="mx-auto max-w-6xl grid grid-cols-[1fr_auto_1fr] items-center px-5 h-16">
          <nav className="hidden md:flex gap-5 text-sm">
            {nav.map((n) => <a key={n.href} href={n.href} className="hover:underline underline-offset-4">{n.name}</a>)}
          </nav>
          <MobileMenu className="justify-self-start text-sm" panelClass="bg-[#EDEAE2] text-[#2B2A26] font-atelier" ctaClass={form.button} />
          <a href="#home" className="font-atelier-display italic text-3xl leading-none">ag agencies</a>
          <a href="#buyer" className="justify-self-end text-sm border-b border-current hover:border-transparent">Get a quotation</a>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5">
        <section className="relative overflow-hidden bg-[#CFC9BF]">
          <div className="grid grid-cols-3 h-[70vh] min-h-[420px]">
            {hero.images.map((src, i) => (
              <img key={src} src={src} alt="" className={`h-full w-full object-cover saturate-[0.65] ${i === 1 ? 'hidden sm:block' : ''}`} referrerPolicy="no-referrer" />
            ))}
          </div>
          <div className="absolute inset-0 bg-[#CFC9BF]/30" />
          <p className="absolute inset-x-0 top-1/2 -translate-y-[60%] text-center font-atelier-display italic text-[#F4F2EC] leading-none text-[clamp(5rem,22vw,17rem)] select-none pointer-events-none" aria-hidden>agencies</p>
          <h1 className="sr-only">{hero.title}</h1>
          <div className="absolute left-5 bottom-5 text-[#F4F2EC] text-sm max-w-xs drop-shadow hidden md:block">{hero.tag}</div>
          <a href={hero.secondary.href} className="absolute right-5 bottom-5 bg-[#F4F2EC] text-[#2B2A26] text-sm font-semibold px-14 py-3 hover:bg-white transition-colors">{hero.secondary.label}</a>
        </section>

        <section id="products" className="pt-14 scroll-mt-16">
          <div className="flex items-end justify-between mb-5">
            <h2 className={h2}>What we supply</h2>
            <a href="#buyer" className={seeMore}>see more <Arrow /></a>
          </div>
          <div className={`grid grid-cols-2 md:grid-cols-4 border ${line}/30 divide-x divide-y md:divide-y-0 divide-[#2B2A26]/30`}>
            {categories.map((c) => (
              <article key={c.slug} className="flex flex-col">
                <img src={c.portrait} alt={c.title} className="aspect-[3/4] w-full object-cover" referrerPolicy="no-referrer" loading="lazy" />
                <div className={`border-t ${line}/30 px-3 py-2.5 flex justify-between gap-2 text-xs`}>
                  <h3 className="font-medium">{c.title}</h3>
                  <span className="text-neutral-500">on request</span>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-4 text-sm text-neutral-600 max-w-2xl">{custom.body} <a href={custom.cta.href} className="underline underline-offset-4 text-[#2B2A26]">{custom.cta.label}</a></p>
        </section>

        <section className="pt-14">
          <h2 className={`${h2} mb-3`}>Categories</h2>
          <ul className={`divide-y divide-[#2B2A26]/40 border-y ${line}/40`}>
            {categories.map((c) => (
              <li key={c.slug}>
                <a href="#buyer" onClick={quoteFor(c.title)} className="flex items-center justify-between py-2.5 text-base hover:pl-2 transition-[padding]">
                  <span>{c.title} /</span>
                  <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="about" className="pt-14 scroll-mt-16 grid md:grid-cols-[1fr_1.4fr] gap-8 items-start">
          <div className="grid grid-cols-2 gap-3">
            <img src={about.images[0]} alt="Corporate gifting" className="aspect-[3/4] object-cover saturate-[0.8]" referrerPolicy="no-referrer" loading="lazy" />
            <img src={categories[1].image} alt="Safety workwear" className="aspect-[3/4] object-cover saturate-[0.8] mt-8" referrerPolicy="no-referrer" loading="lazy" />
          </div>
          <div>
            <h2 className={h2}>{about.title}</h2>
            <p className="mt-5 text-xl leading-relaxed">{about.p1}</p>
            <p className="mt-4 text-neutral-600 leading-relaxed">{about.p2}</p>
            <ul className={`mt-8 divide-y divide-[#2B2A26]/30 border-y ${line}/30`}>
              {about.facts.map((f) => (
                <li key={f.title} className="py-3 grid sm:grid-cols-[11rem_1fr] gap-1 sm:gap-4 text-sm">
                  <h3 className="font-semibold">{f.title}</h3>
                  <p className="text-neutral-600">{f.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="buyer" className="pt-16 scroll-mt-16">
          <div className={`border ${line}/30 bg-[#F4F2EC]/60 p-6 md:p-10 grid lg:grid-cols-[1fr_1.6fr] gap-10`}>
            <div>
              <p className="text-xs text-neutral-500 mb-2">{buyer.tag}</p>
              <h2 className="font-atelier-display italic text-5xl leading-none">{buyer.title}</h2>
              <p className="mt-5 text-neutral-600 leading-relaxed">{buyer.body}</p>
              <h3 className={`${h2} mt-8 mb-2`}>{buyer.whyTitle}</h3>
              <ul className="divide-y divide-[#2B2A26]/20">
                {buyer.why.map((w) => (
                  <li key={w.title} className="py-2.5 text-sm"><span className="font-semibold">{w.title}.</span> <span className="text-neutral-600">{w.desc}</span></li>
                ))}
              </ul>
            </div>
            <LeadForm fields={buyer.fields} submit={buyer.submit} success={buyer.success} classes={form} />
          </div>
        </section>

        <section id="supplier" className="pt-10 scroll-mt-16">
          <div className={`border ${line}/30 bg-[#F4F2EC]/60 p-6 md:p-10 grid lg:grid-cols-[1fr_1.6fr] gap-10`}>
            <div>
              <img src={supplier.image} alt="Partners shaking hands" className="aspect-[4/3] w-full object-cover saturate-[0.7] mb-6" referrerPolicy="no-referrer" loading="lazy" />
              <p className="text-xs text-neutral-500 mb-2">{supplier.tag}</p>
              <h2 className="font-atelier-display italic text-5xl leading-none">{supplier.title}</h2>
              <p className="mt-5 text-neutral-600 leading-relaxed">{supplier.body} <strong className="font-semibold text-[#2B2A26]">{supplier.highlight}</strong></p>
              <ul className="mt-6 divide-y divide-[#2B2A26]/20">
                {supplier.why.map((w) => (
                  <li key={w.title} className="py-2.5 text-sm"><span className="font-semibold">{w.title}.</span> <span className="text-neutral-600">{w.desc}</span></li>
                ))}
              </ul>
            </div>
            <LeadForm fields={supplier.fields} submit={supplier.submit} success={supplier.success} classes={form} />
          </div>
        </section>

        <footer id="footer" className={`mt-16 border-t ${line}/40 pt-8 grid gap-8 md:grid-cols-4 text-sm`}>
          <div>
            <p className="font-atelier-display italic text-3xl">ag agencies</p>
            <p className="mt-3 text-neutral-600 max-w-xs">{footer.blurb}</p>
          </div>
          <ul className="space-y-1.5">{footer.quickLinks.map((l) => <li key={l.href}><a href={l.href} className="hover:underline underline-offset-4">{l.name}</a></li>)}</ul>
          <ul className="space-y-1.5">{categories.map((c) => <li key={c.slug}><a href="#products" className="hover:underline underline-offset-4">{c.title}</a></li>)}</ul>
          <ul className="space-y-1.5 text-neutral-600">
            <li>{brand.city}</li>
            <li><a href={`tel:${brand.phone.replace(/\s/g, '')}`} className="hover:underline">{brand.phone}</a></li>
            <li><a href={`mailto:${brand.email}`} className="hover:underline">{brand.email}</a></li>
            <li className="flex gap-4 pt-1"><a href={brand.instagram} target="_blank" rel="noreferrer">Instagram</a><a href={brand.facebook} target="_blank" rel="noreferrer">Facebook</a><a href={brand.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          </ul>
          <p className="md:col-span-4 text-xs text-neutral-500 pt-4">© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
