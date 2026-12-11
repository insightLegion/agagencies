import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import MobileMenu from '../../components/MobileMenu';
import StepForm from '../../components/StepForm';
import { quoteFor } from '../../components/quote';
import { about, brand, buyer, categories, custom, footer, hero, nav, supplier } from '../../content';

// Design H "Dispatch": kraft carton, black tape, fragile red, white shipping labels. Conveyor, routes and a timeline move. See DESIGN.md.
const form = {
  label: 'block text-xs font-semibold uppercase tracking-wide mb-1.5',
  input: 'w-full bg-white border-2 border-black px-3.5 py-2.5 text-sm outline-none placeholder:text-neutral-400 focus-visible:border-[#D7261E]',
  button: 'inline-flex items-center justify-center bg-black text-white px-7 py-3.5 font-dispatch-display text-lg tracking-wide hover:bg-[#D7261E] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7261E]',
  back: 'text-sm font-semibold underline underline-offset-4',
};
const stencil = 'font-dispatch-display uppercase leading-[0.9]';
const label = 'bg-white border-2 border-black';

// Schematic positions only, not a map. Kolkata is the origin; the rest are examples of major cities served.
const hub = { name: 'Kolkata', x: 74, y: 44 };
const cities = [
  { name: 'Delhi', x: 38, y: 20 }, { name: 'Lucknow', x: 48, y: 28 }, { name: 'Patna', x: 61, y: 34 }, { name: 'Guwahati', x: 90, y: 30 },
  { name: 'Ahmedabad', x: 16, y: 42 }, { name: 'Mumbai', x: 18, y: 56 }, { name: 'Pune', x: 24, y: 61 }, { name: 'Bhubaneswar', x: 64, y: 54 },
  { name: 'Hyderabad', x: 40, y: 64 }, { name: 'Bengaluru', x: 34, y: 82 }, { name: 'Chennai', x: 46, y: 82 },
];
const timeline = [
  { title: 'Send your requirement', desc: 'Tell us the category, quantity, sizes and branding you need.' },
  { title: 'Get a custom quote', desc: 'Our sales team prepares a quote and contacts you within 24 hours.' },
  { title: 'Branding and quality check', desc: 'Logo embroidery, printing and packaging, with checks on every unit.' },
  { title: 'Delivered across India', desc: 'Reliable logistics to all major Indian cities.' },
];

function Conveyor() {
  const items = [...categories, ...categories];
  return (
    <div className="overflow-hidden border-y-4 border-black bg-[#BF9F6E] py-5" aria-label="Product categories">
      <ul className="conveyor flex gap-5 w-max">
        {items.map((c, i) => (
          <li key={i} aria-hidden={i >= categories.length} className={`${label} w-64 shrink-0 flex`}>
            <img src={c.image} alt="" className="w-24 h-24 object-cover border-r-2 border-black" referrerPolicy="no-referrer" />
            <div className="p-3 flex flex-col justify-between">
              <span className="text-[10px] uppercase tracking-wide">From: Kolkata</span>
              <span className={`${stencil} text-xl`}>{c.title}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Routes() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'center 45%'] });
  const draw = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const fade = useTransform(scrollYProgress, [0.6, 1], [0, 1]);
  return (
    <div ref={ref} className={`${label} relative`}>
      <svg viewBox="0 0 100 100" className="w-full aspect-square" role="img" aria-label={`Routes from ${hub.name} to major Indian cities`}>
        {cities.map((c) => {
          const mx = (hub.x + c.x) / 2, my = Math.min(hub.y, c.y) - 10;
          return <motion.path key={c.name} d={`M${hub.x} ${hub.y} Q ${mx} ${my} ${c.x} ${c.y}`} fill="none" stroke="#D7261E" strokeWidth={0.6} strokeDasharray="1.5 1" style={{ pathLength: draw }} />;
        })}
        {cities.map((c) => (
          <motion.g key={c.name} style={{ opacity: fade }}>
            <circle cx={c.x} cy={c.y} r={1.2} fill="black" />
            <text x={c.x} y={c.y + 4} fontSize={2.6} textAnchor="middle" fontFamily="Work Sans, sans-serif">{c.name}</text>
          </motion.g>
        ))}
        <circle cx={hub.x} cy={hub.y} r={2.6} fill="#D7261E" stroke="black" strokeWidth={0.6} />
        <text x={hub.x + 4} y={hub.y + 1} fontSize={3.6} fontFamily="Saira Stencil One, sans-serif">{hub.name.toUpperCase()}</text>
      </svg>
      <p className="absolute left-3 bottom-2 text-[10px] text-neutral-500">Schematic, not to scale</p>
    </div>
  );
}

export default function Dispatch() {
  return (
    <div id="home" className="font-dispatch bg-[#D9BF93] text-black min-h-screen pb-10">
      <header className="sticky top-0 z-40 bg-black text-white">
        <div className="flex items-center justify-between px-5 md:px-10 h-14">
          <a href="#home" className={`${stencil} text-2xl`}>AG Agencies</a>
          <nav className="hidden md:flex gap-7 text-sm">
            {nav.map((n) => <a key={n.href} href={n.href} className="hover:text-[#D9BF93]">{n.name}</a>)}
          </nav>
          <div className="flex items-center gap-4">
            <MobileMenu className="text-sm" panelClass="bg-[#D9BF93] text-black font-dispatch-display uppercase" ctaClass={form.button} />
            <a href="#buyer" className="bg-[#D7261E] px-4 py-2 text-sm font-semibold hover:bg-white hover:text-black transition-colors">Get a quotation</a>
          </div>
        </div>
      </header>

      <section className="px-5 md:px-10 pt-14 pb-12 grid lg:grid-cols-[1.4fr_1fr] gap-10 items-end">
        <div>
          <motion.p className="inline-block bg-black text-white text-xs uppercase tracking-wide px-2 py-1" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{hero.tag}</motion.p>
          <motion.h1 className={`${stencil} mt-5 text-[clamp(3rem,9vw,8.5rem)]`} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            {hero.title}
          </motion.h1>
        </div>
        <motion.div className={`${label} p-5 rotate-[-1.5deg]`} initial={{ opacity: 0, y: 40, rotate: -6 }} animate={{ opacity: 1, y: 0, rotate: -1.5 }} transition={{ delay: 0.35, type: 'spring', stiffness: 90, damping: 14 }}>
          <div className="flex justify-between text-[10px] uppercase tracking-wide border-b-2 border-black pb-2"><span>Ship from</span><span>{brand.city}</span></div>
          <p className="mt-3 leading-relaxed">{hero.body}</p>
          <div className="mt-5 flex flex-wrap gap-3 items-center">
            <a href={hero.secondary.href} className={form.button}>{hero.secondary.label}</a>
            <a href={hero.primary.href} className="text-sm font-semibold underline underline-offset-4">{hero.primary.label}</a>
          </div>
        </motion.div>
      </section>

      <Conveyor />

      <section id="products" className="scroll-mt-16 px-5 md:px-10 py-16">
        <h2 className={`${stencil} text-[clamp(2.5rem,6vw,5rem)]`}>What we supply</h2>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((c, i) => (
            <motion.article key={c.slug} className={`${label} flex flex-col`} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ delay: i * 0.08 }} whileHover={{ y: -6, rotate: i % 2 ? 1 : -1 }}>
              <img src={c.portrait} alt={c.title} className="aspect-[4/3] w-full object-cover border-b-2 border-black" referrerPolicy="no-referrer" loading="lazy" />
              <div className="p-4 flex-1 flex flex-col">
                <h3 className={`${stencil} text-2xl`}>{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed flex-1">{c.description}</p>
                <a href="#buyer" onClick={quoteFor(c.title)} className="mt-4 self-start text-sm font-semibold border-b-2 border-[#D7261E]">Add to my quote</a>
              </div>
            </motion.article>
          ))}
        </div>
        <p className="mt-6 text-sm">{custom.title} {custom.body} <a href={custom.cta.href} className="font-semibold underline underline-offset-4">{custom.cta.label}</a></p>
      </section>

      <section className="px-5 md:px-10 py-16 bg-black text-white">
        <h2 className={`${stencil} text-[clamp(2.5rem,6vw,5rem)]`}>How an order moves</h2>
        <ol className="mt-10 grid md:grid-cols-4 gap-8 relative">
          <motion.span aria-hidden className="hidden md:block absolute top-4 left-0 right-0 h-0.5 bg-[#D7261E] origin-left" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, ease: 'easeInOut' }} />
          {timeline.map((t, i) => (
            <motion.li key={t.title} className="relative" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.25 + i * 0.25 }}>
              <span className={`${stencil} relative z-10 inline-flex h-9 w-9 items-center justify-center bg-[#D7261E] text-xl`}>{i + 1}</span>
              <h3 className="mt-4 font-semibold text-lg">{t.title}</h3>
              <p className="mt-1 text-sm text-white/70">{t.desc}</p>
            </motion.li>
          ))}
        </ol>
      </section>

      <section id="about" className="scroll-mt-16 px-5 md:px-10 py-16 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className={`${stencil} text-[clamp(2.5rem,6vw,5rem)]`}>{about.title}</h2>
          <p className="mt-6 text-lg leading-relaxed max-w-prose">{about.p1}</p>
          <p className="mt-4 leading-relaxed max-w-prose">{about.p2}</p>
          <ul className="mt-8 space-y-4">
            {about.facts.map((f) => <li key={f.title} className="border-l-4 border-black pl-4"><h3 className="font-semibold">{f.title}</h3><p className="text-sm">{f.desc}</p></li>)}
          </ul>
        </div>
        <Routes />
      </section>

      <section id="buyer" className="scroll-mt-16 px-5 md:px-10 py-16">
        <div className={`${label} grid lg:grid-cols-[1fr_1.5fr]`}>
          <div className="p-6 md:p-10 border-b-2 lg:border-b-0 lg:border-r-2 border-black">
            <p className="text-xs uppercase tracking-wide">{buyer.tag}</p>
            <h2 className={`${stencil} text-[clamp(2.25rem,5vw,4rem)] mt-2`}>{buyer.title}</h2>
            <p className="mt-4 leading-relaxed">{buyer.body}</p>
            <ul className="mt-6 space-y-2 text-sm">
              {buyer.why.map((w) => <li key={w.title}><strong>{w.title}.</strong> {w.desc}</li>)}
            </ul>
          </div>
          <div className="p-6 md:p-10">
            <StepForm fields={buyer.fields} steps={buyer.steps} submit={buyer.submit} success={buyer.success} classes={form} track="bg-black/10" bar="bg-[#D7261E]" />
          </div>
        </div>
      </section>

      <section id="supplier" className="scroll-mt-16 px-5 md:px-10 pb-16">
        <div className={`${label} grid lg:grid-cols-[1fr_1.5fr]`}>
          <div className="p-6 md:p-10 border-b-2 lg:border-b-0 lg:border-r-2 border-black">
            <p className="text-xs uppercase tracking-wide">{supplier.tag}</p>
            <h2 className={`${stencil} text-[clamp(2.25rem,5vw,4rem)] mt-2`}>{supplier.title}</h2>
            <p className="mt-4 leading-relaxed">{supplier.body} <strong>{supplier.highlight}</strong></p>
            <ul className="mt-6 space-y-2 text-sm">
              {supplier.why.map((w) => <li key={w.title}><strong>{w.title}.</strong> {w.desc}</li>)}
            </ul>
          </div>
          <div className="p-6 md:p-10">
            <StepForm fields={supplier.fields} steps={supplier.steps} submit={supplier.submit} success={supplier.success} classes={form} track="bg-black/10" bar="bg-[#D7261E]" />
          </div>
        </div>
      </section>

      <footer id="footer" className="bg-black text-white px-5 md:px-10 py-12 grid gap-8 md:grid-cols-4 text-sm">
        <div><p className={`${stencil} text-2xl`}>{brand.name}</p><p className="mt-3 text-white/70 max-w-xs">{footer.blurb}</p></div>
        <ul className="space-y-1.5">{footer.quickLinks.map((l) => <li key={l.href}><a href={l.href} className="hover:text-[#D9BF93]">{l.name}</a></li>)}</ul>
        <ul className="space-y-1.5">{categories.map((c) => <li key={c.slug}><a href="#products" className="hover:text-[#D9BF93]">{c.title}</a></li>)}</ul>
        <ul className="space-y-1.5 text-white/70">
          <li>{brand.city}</li>
          <li><a href={`tel:${brand.phone.replace(/\s/g, '')}`} className="hover:text-white">{brand.phone}</a></li>
          <li><a href={`mailto:${brand.email}`} className="hover:text-white">{brand.email}</a></li>
          <li className="flex gap-4 pt-1"><a href={brand.instagram} target="_blank" rel="noreferrer">Instagram</a><a href={brand.facebook} target="_blank" rel="noreferrer">Facebook</a><a href={brand.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
        </ul>
        <p className="md:col-span-4 text-xs text-white/50 border-t border-white/20 pt-4">© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
      </footer>
    </div>
  );
}
