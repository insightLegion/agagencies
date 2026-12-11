import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import MobileMenu from '../../components/MobileMenu';
import StepForm from '../../components/StepForm';
import { quoteFor } from '../../components/quote';
import { about, brand, buyer, categories, custom, footer, hero, nav, supplier } from '../../content';

// Design I "Fitting room": cool mirror grey, deep plum, curtain rose. Photos fan out; a category picker crossfades. See DESIGN.md.
const form = {
  label: 'block text-sm font-medium mb-1.5',
  input: 'w-full bg-white border border-[#2B1630]/20 rounded-lg px-3.5 py-3 text-sm outline-none placeholder:text-[#2B1630]/35 focus-visible:border-[#2B1630] focus-visible:ring-4 focus-visible:ring-[#B5577F]/20',
  button: 'inline-flex items-center justify-center bg-[#2B1630] text-white rounded-lg px-7 py-3.5 font-medium hover:bg-[#B5577F] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B1630]',
  back: 'text-sm underline underline-offset-4',
};
const serif = 'font-fitting-display font-normal leading-[1.02]';
const fan = [
  { rotate: -14, x: '-58%', y: 18 },
  { rotate: -5, x: '-20%', y: 0 },
  { rotate: 5, x: '20%', y: 0 },
  { rotate: 14, x: '58%', y: 18 },
];

function Picker() {
  const [active, setActive] = useState(0);
  const c = categories[active];
  return (
    <section id="products" className="scroll-mt-16 px-5 md:px-12 py-20">
      <h2 className={`${serif} text-[clamp(2.5rem,5vw,4.25rem)]`}>Choose a category</h2>
      <p className="mt-3 text-[#2B1630]/70 max-w-xl">Pick what you need. We open your quote with it already selected.</p>
      <div className="mt-10 grid lg:grid-cols-[minmax(0,22rem)_1fr] gap-8 lg:gap-14">
        <div role="tablist" aria-label="Categories" className="flex lg:flex-col gap-2 overflow-x-auto -mx-5 px-5 lg:mx-0 lg:px-0 pb-1">
          {categories.map((cat, i) => (
            <button
              key={cat.slug}
              role="tab"
              id={`tab-${cat.slug}`}
              aria-selected={i === active}
              aria-controls="category-panel"
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
                if (!d) return;
                e.preventDefault();
                const n = (active + d + categories.length) % categories.length;
                setActive(n);
                document.getElementById(`tab-${categories[n].slug}`)?.focus();
              }}
              tabIndex={i === active ? 0 : -1}
              className="relative shrink-0 text-left rounded-lg px-5 py-4 focus-visible:outline-2 focus-visible:outline-[#2B1630]"
            >
              {i === active && <motion.span layoutId="picker-pill" className="absolute inset-0 rounded-lg bg-[#2B1630]" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <span className={`relative ${serif} text-2xl lg:text-3xl ${i === active ? 'text-white' : ''}`}>{cat.title}</span>
            </button>
          ))}
        </div>
        <div id="category-panel" role="tabpanel" aria-labelledby={`tab-${c.slug}`} className="grid md:grid-cols-[1.1fr_1fr] gap-8 items-end">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#DCDDE1]">
            <AnimatePresence initial={false}>
              <motion.img key={c.slug} src={c.portrait} alt={c.title} referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-cover"
                initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: 'easeOut' }} />
            </AnimatePresence>
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={c.slug} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
              <p className="text-sm text-[#2B1630]/60">{active + 1} of {categories.length}</p>
              <h3 className={`${serif} text-4xl mt-2`}>{c.title}</h3>
              <p className="mt-4 text-lg leading-relaxed">{c.description}</p>
              <a href="#buyer" onClick={quoteFor(c.title)} className={`${form.button} mt-8`}>Get a quote for {c.title.toLowerCase()}</a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <p className="mt-10 text-sm text-[#2B1630]/70">{custom.title} {custom.body} <a href={custom.cta.href} className="underline underline-offset-4 text-[#2B1630]">{custom.cta.label}</a></p>
    </section>
  );
}

export default function Fitting() {
  return (
    <div id="home" className="font-fitting bg-[#EDEEF0] text-[#2B1630] min-h-screen pb-10">
      <header className="sticky top-0 z-40 bg-[#EDEEF0]/85 backdrop-blur border-b border-[#2B1630]/10">
        <div className="flex items-center justify-between px-5 md:px-12 h-16">
          <a href="#home" className={`${serif} text-2xl`}>AG Agencies</a>
          <nav className="hidden md:flex gap-7 text-sm">
            {nav.map((n) => <a key={n.href} href={n.href} className="hover:text-[#B5577F]">{n.name}</a>)}
          </nav>
          <div className="flex items-center gap-4">
            <MobileMenu className="text-sm" panelClass="bg-[#EDEEF0] text-[#2B1630] font-fitting-display" ctaClass={form.button} />
            <a href="#buyer" className="hidden sm:inline-flex rounded-lg bg-[#2B1630] text-white px-4 py-2 text-sm hover:bg-[#B5577F] transition-colors">Get a quotation</a>
          </div>
        </div>
      </header>

      <section className="px-5 md:px-12 pt-12 md:pt-20 pb-16 grid lg:grid-cols-[1fr_1.1fr] gap-12 items-center overflow-hidden">
        <div>
          <motion.p className="text-sm text-[#2B1630]/65" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{hero.tag}</motion.p>
          <motion.h1 className={`${serif} mt-4 text-[clamp(2.75rem,6.5vw,5.75rem)]`} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>{hero.title}</motion.h1>
          <motion.p className="mt-6 max-w-lg text-lg leading-relaxed text-[#2B1630]/75" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>{hero.body}</motion.p>
          <motion.div className="mt-8 flex flex-wrap gap-4 items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}>
            <a href={hero.secondary.href} className={form.button}>{hero.secondary.label}</a>
            <a href={hero.primary.href} className="text-sm underline underline-offset-4">{hero.primary.label}</a>
          </motion.div>
          <ul className="mt-10 flex flex-wrap gap-2 text-sm">
            {hero.points.map((p) => <li key={p} className="rounded-full border border-[#2B1630]/20 px-3 py-1">{p}</li>)}
          </ul>
        </div>
        <div className="relative h-[340px] sm:h-[460px] flex items-center justify-center">
          {categories.map((c, i) => (
            <motion.a
              key={c.slug}
              href="#products"
              aria-label={c.title}
              className="absolute w-[42%] sm:w-[38%] aspect-[3/4] rounded-xl overflow-hidden shadow-xl bg-white p-1.5"
              initial={{ rotate: 0, x: 0, y: 40, opacity: 0 }}
              animate={{ rotate: fan[i].rotate, x: fan[i].x, y: fan[i].y, opacity: 1 }}
              whileHover={{ y: fan[i].y - 18, rotate: fan[i].rotate / 2, zIndex: 10 }}
              transition={{ type: 'spring', stiffness: 70, damping: 14, delay: 0.25 + i * 0.08 }}
            >
              <img src={c.portrait} alt="" className="h-full w-full object-cover rounded-lg" referrerPolicy="no-referrer" />
              <span className="absolute left-3 bottom-3 rounded-md bg-white/90 px-2 py-0.5 text-xs font-medium">{c.title}</span>
            </motion.a>
          ))}
        </div>
      </section>

      <Picker />

      <section id="about" className="scroll-mt-16 px-5 md:px-12 py-20 bg-white grid lg:grid-cols-2 gap-12">
        <div>
          <h2 className={`${serif} text-[clamp(2.5rem,5vw,4.25rem)]`}>{about.title}</h2>
          <p className="mt-6 text-xl leading-relaxed max-w-prose">{about.p1}</p>
          <p className="mt-4 leading-relaxed max-w-prose text-[#2B1630]/70">{about.p2}</p>
        </div>
        <ul className="grid gap-4 content-start">
          {about.facts.map((f, i) => (
            <motion.li key={f.title} className="rounded-xl bg-[#EDEEF0] p-6" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ delay: i * 0.1 }}>
              <h3 className={`${serif} text-2xl`}>{f.title}</h3>
              <p className="mt-1 text-[#2B1630]/70">{f.desc}</p>
            </motion.li>
          ))}
        </ul>
      </section>

      <section id="buyer" className="scroll-mt-16 px-5 md:px-12 py-20 grid lg:grid-cols-[1fr_1.4fr] gap-12">
        <div>
          <p className="text-sm text-[#2B1630]/60">{buyer.tag}</p>
          <h2 className={`${serif} text-[clamp(2.5rem,5vw,4.25rem)] mt-2`}>{buyer.title}</h2>
          <p className="mt-5 leading-relaxed text-[#2B1630]/75">{buyer.body}</p>
          <ul className="mt-8 grid sm:grid-cols-2 gap-3">
            {buyer.why.map((w) => <li key={w.title} className="rounded-xl bg-white p-4"><p className="font-semibold">{w.title}</p><p className="text-sm text-[#2B1630]/70">{w.desc}</p></li>)}
          </ul>
        </div>
        <div className="rounded-2xl bg-white p-6 md:p-10 shadow-sm">
          <StepForm fields={buyer.fields} steps={buyer.steps} submit={buyer.submit} success={buyer.success} classes={form} track="bg-[#2B1630]/10 rounded-full" bar="bg-[#B5577F] rounded-full" />
        </div>
      </section>

      <section id="supplier" className="scroll-mt-16 px-5 md:px-12 py-20 bg-[#2B1630] text-white grid lg:grid-cols-[1fr_1.4fr] gap-12">
        <div>
          <p className="text-sm text-white/60">{supplier.tag}</p>
          <h2 className={`${serif} text-[clamp(2.5rem,5vw,4.25rem)] mt-2`}>{supplier.title}</h2>
          <p className="mt-5 leading-relaxed text-white/75">{supplier.body} <strong className="font-semibold text-white">{supplier.highlight}</strong></p>
          <ul className="mt-8 space-y-3">
            {supplier.why.map((w) => <li key={w.title}><strong className="font-semibold">{w.title}.</strong> <span className="text-white/70">{w.desc}</span></li>)}
          </ul>
        </div>
        <div className="rounded-2xl bg-white text-[#2B1630] p-6 md:p-10">
          <StepForm fields={supplier.fields} steps={supplier.steps} submit={supplier.submit} success={supplier.success} classes={form} track="bg-[#2B1630]/10 rounded-full" bar="bg-[#B5577F] rounded-full" />
        </div>
      </section>

      <footer id="footer" className="px-5 md:px-12 py-12 grid gap-8 md:grid-cols-4 text-sm">
        <div><p className={`${serif} text-2xl`}>{brand.name}</p><p className="mt-3 text-[#2B1630]/70 max-w-xs">{footer.blurb}</p></div>
        <ul className="space-y-1.5">{footer.quickLinks.map((l) => <li key={l.href}><a href={l.href} className="hover:text-[#B5577F]">{l.name}</a></li>)}</ul>
        <ul className="space-y-1.5">{categories.map((c) => <li key={c.slug}><a href="#products" className="hover:text-[#B5577F]">{c.title}</a></li>)}</ul>
        <ul className="space-y-1.5 text-[#2B1630]/70">
          <li>{brand.city}</li>
          <li><a href={`tel:${brand.phone.replace(/\s/g, '')}`} className="hover:text-[#2B1630]">{brand.phone}</a></li>
          <li><a href={`mailto:${brand.email}`} className="hover:text-[#2B1630]">{brand.email}</a></li>
          <li className="flex gap-4 pt-1"><a href={brand.instagram} target="_blank" rel="noreferrer">Instagram</a><a href={brand.facebook} target="_blank" rel="noreferrer">Facebook</a><a href={brand.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
        </ul>
        <p className="md:col-span-4 text-xs text-[#2B1630]/60 border-t border-[#2B1630]/10 pt-4">© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
      </footer>
    </div>
  );
}
