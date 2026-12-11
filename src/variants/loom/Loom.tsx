import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import MobileMenu from '../../components/MobileMenu';
import StepForm from '../../components/StepForm';
import { quoteFor } from '../../components/quote';
import { about, brand, buyer, categories, custom, footer, hero, nav, supplier } from '../../content';

// Design G "Loom": indigo dye, cotton white, one madder-red thread. Threads weave in on load; categories pin and slide sideways. See DESIGN.md.
const indigo = '#1E2A5A';
const madder = '#C2412D';
const form = {
  label: 'block text-sm font-medium mb-1.5',
  input: 'w-full bg-white border border-[#1E2A5A]/30 px-3.5 py-3 text-sm outline-none placeholder:text-[#1E2A5A]/40 focus-visible:border-[#1E2A5A] focus-visible:ring-2 focus-visible:ring-[#C2412D]/40',
  button: 'inline-flex items-center justify-center bg-[#C2412D] text-white px-7 py-3.5 font-loom-display font-bold uppercase tracking-wide text-lg hover:bg-[#A33322] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2A5A]',
  back: 'text-sm underline underline-offset-4',
};
const display = 'font-loom-display font-extrabold uppercase leading-[0.88] tracking-tight';
const titleLines = ['Garments,', 'safety workwear', '& corporate gifting'];

function Threads() {
  // Weft (horizontal) and warp (vertical) threads drawn in with a stagger, like cloth being woven.
  const weft = Array.from({ length: 14 }, (_, i) => 8 + i * 6.5);
  const warp = Array.from({ length: 22 }, (_, i) => 3 + i * 4.6);
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
      {warp.map((x, i) => (
        <motion.line key={`w${i}`} x1={x} x2={x} y1={0} y2={100} stroke="#F4F2EE" strokeOpacity={0.08} strokeWidth={0.25}
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, delay: i * 0.03, ease: 'easeOut' }} />
      ))}
      {weft.map((y, i) => (
        <motion.path key={`f${i}`} d={`M0 ${y} Q 25 ${y - 1.2} 50 ${y} T 100 ${y}`} fill="none"
          stroke={i === 9 ? madder : '#F4F2EE'} strokeOpacity={i === 9 ? 0.9 : 0.12} strokeWidth={i === 9 ? 0.5 : 0.3}
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, delay: 0.4 + i * 0.06, ease: [0.65, 0, 0.35, 1] }} />
      ))}
    </svg>
  );
}

function CategoryRail() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], ['0%', `-${((categories.length - 1) / categories.length) * 100}%`]);
  const thread = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const panel = (c: (typeof categories)[number], i: number) => (
    <article key={c.slug} className="w-screen shrink-0 h-full grid md:grid-cols-2 gap-6 md:gap-12 items-center px-5 md:px-16 py-16">
      <img src={c.portrait} alt={c.title} className="w-full h-[42vh] md:h-[70vh] object-cover" referrerPolicy="no-referrer" loading="lazy" />
      <div>
        <p className="text-sm text-[#1E2A5A]/60">{i + 1} of {categories.length}</p>
        <h3 className={`${display} text-[clamp(2.75rem,8vw,7rem)] mt-2`}>{c.title}</h3>
        <p className="mt-4 max-w-md text-lg leading-relaxed">{c.description}</p>
        <a href="#buyer" onClick={quoteFor(c.title)} className={`${form.button} mt-8`}>Quote for {c.title.toLowerCase()}</a>
      </div>
    </article>
  );

  if (reduce) return <section id="products" className="scroll-mt-16">{categories.map((c, i) => <div key={c.slug} className="border-b border-[#1E2A5A]/15">{panel(c, i)}</div>)}</section>;

  return (
    <section id="products" ref={ref} className="relative scroll-mt-0" style={{ height: `${categories.length * 100}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div className="flex h-full" style={{ x, width: `${categories.length * 100}vw` }}>
          {categories.map(panel)}
        </motion.div>
        <div className="absolute left-5 right-5 md:left-16 md:right-16 bottom-8 h-px bg-[#1E2A5A]/20">
          <motion.div className="h-[3px] -mt-px origin-left" style={{ scaleX: thread, background: madder }} />
        </div>
      </div>
    </section>
  );
}

export default function Loom() {
  return (
    <div id="home" className="font-loom bg-[#F4F2EE] text-[#1E2A5A] min-h-screen pb-10">
      <header className="fixed inset-x-0 top-0 z-40 text-[#F4F2EE] bg-[#1E2A5A]/90 backdrop-blur">
        <div className="flex items-center justify-between px-5 md:px-16 h-14">
          <a href="#home" className={`${display} text-2xl`}>AG Agencies</a>
          <nav className="hidden md:flex gap-7 text-sm">
            {nav.map((n) => <a key={n.href} href={n.href} className="hover:text-white/70">{n.name}</a>)}
          </nav>
          <div className="flex items-center gap-5">
            <MobileMenu className="text-sm" panelClass="bg-[#1E2A5A] text-[#F4F2EE] font-loom-display font-extrabold uppercase" ctaClass={form.button} />
            <a href="#buyer" className="hidden sm:inline-flex text-sm border-b border-[#C2412D] pb-0.5">Get a quotation</a>
          </div>
        </div>
      </header>

      <section className="relative min-h-screen overflow-hidden text-[#F4F2EE]" style={{ background: indigo }}>
        <Threads />
        <div className="relative min-h-screen flex flex-col justify-end px-5 md:px-16 pb-16 pt-28">
          <motion.p className="text-sm text-[#F4F2EE]/70" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>{hero.tag}</motion.p>
          <h1 className={`${display} mt-4 text-[clamp(3rem,11vw,10rem)]`}>
            {titleLines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span className="block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.5 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}>{line}</motion.span>
              </span>
            ))}
          </h1>
          <motion.div className="mt-8 flex flex-col md:flex-row md:items-end justify-between gap-6" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.6 }}>
            <p className="max-w-md text-[#F4F2EE]/80 leading-relaxed">{hero.body}</p>
            <div className="flex flex-wrap gap-4 items-center">
              <a href={hero.secondary.href} className={form.button}>{hero.secondary.label}</a>
              <a href={hero.primary.href} className="text-sm underline underline-offset-4">{hero.primary.label}</a>
            </div>
          </motion.div>
        </div>
      </section>

      <ul className="flex flex-wrap justify-center gap-x-10 gap-y-2 px-5 py-5 border-b border-[#1E2A5A]/15 text-sm">
        {hero.points.map((p) => <li key={p}>{p}</li>)}
      </ul>

      <CategoryRail />
      <p className="px-5 md:px-16 py-6 text-sm border-y border-[#1E2A5A]/15">{custom.title} {custom.body} <a href={custom.cta.href} className="underline underline-offset-4 font-medium">{custom.cta.label}</a></p>

      <section id="about" className="scroll-mt-16 px-5 md:px-16 py-20 grid lg:grid-cols-2 gap-12">
        <div>
          <h2 className={`${display} text-[clamp(2.5rem,6vw,5rem)]`}>{about.title}</h2>
          <p className="mt-6 text-xl leading-relaxed max-w-prose">{about.p1}</p>
          <p className="mt-4 leading-relaxed max-w-prose text-[#1E2A5A]/75">{about.p2}</p>
        </div>
        <ul className="self-end">
          {about.facts.map((f, i) => (
            <motion.li key={f.title} className="border-t border-[#1E2A5A]/20 py-5 grid sm:grid-cols-[12rem_1fr] gap-2"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ delay: i * 0.1 }}>
              <h3 className={`${display} text-2xl`}>{f.title}</h3>
              <p className="text-[#1E2A5A]/75">{f.desc}</p>
            </motion.li>
          ))}
        </ul>
      </section>

      <section id="buyer" className="scroll-mt-16 bg-white px-5 md:px-16 py-20 grid lg:grid-cols-[1fr_1.4fr] gap-12">
        <div>
          <p className="text-sm text-[#1E2A5A]/60">{buyer.tag}</p>
          <h2 className={`${display} text-[clamp(2.5rem,6vw,5rem)] mt-2`}>{buyer.title}</h2>
          <p className="mt-5 leading-relaxed text-[#1E2A5A]/75">{buyer.body}</p>
          <ul className="mt-8 space-y-3">
            {buyer.why.map((w) => <li key={w.title} className="pl-4 border-l-2 border-[#C2412D]"><strong className="font-semibold">{w.title}.</strong> <span className="text-[#1E2A5A]/75">{w.desc}</span></li>)}
          </ul>
        </div>
        <StepForm fields={buyer.fields} steps={buyer.steps} submit={buyer.submit} success={buyer.success} classes={form} track="bg-[#1E2A5A]/10" bar="bg-[#C2412D]" />
      </section>

      <section id="supplier" className="scroll-mt-16 px-5 md:px-16 py-20 grid lg:grid-cols-[1fr_1.4fr] gap-12 text-[#F4F2EE]" style={{ background: indigo }}>
        <div>
          <p className="text-sm text-[#F4F2EE]/60">{supplier.tag}</p>
          <h2 className={`${display} text-[clamp(2.5rem,6vw,5rem)] mt-2`}>{supplier.title}</h2>
          <p className="mt-5 leading-relaxed text-[#F4F2EE]/80">{supplier.body} <strong className="font-semibold text-white">{supplier.highlight}</strong></p>
          <ul className="mt-8 space-y-3">
            {supplier.why.map((w) => <li key={w.title} className="pl-4 border-l-2 border-[#C2412D]"><strong className="font-semibold">{w.title}.</strong> <span className="text-[#F4F2EE]/75">{w.desc}</span></li>)}
          </ul>
        </div>
        <div className="bg-[#F4F2EE] text-[#1E2A5A] p-6 md:p-10">
          <StepForm fields={supplier.fields} steps={supplier.steps} submit={supplier.submit} success={supplier.success} classes={form} track="bg-[#1E2A5A]/10" bar="bg-[#C2412D]" />
        </div>
      </section>

      <footer id="footer" className="px-5 md:px-16 py-12 grid gap-8 md:grid-cols-4 text-sm">
        <div><p className={`${display} text-2xl`}>{brand.name}</p><p className="mt-3 text-[#1E2A5A]/70 max-w-xs">{footer.blurb}</p></div>
        <ul className="space-y-1.5">{footer.quickLinks.map((l) => <li key={l.href}><a href={l.href} className="hover:underline underline-offset-4">{l.name}</a></li>)}</ul>
        <ul className="space-y-1.5">{categories.map((c) => <li key={c.slug}><a href="#products" className="hover:underline underline-offset-4">{c.title}</a></li>)}</ul>
        <ul className="space-y-1.5 text-[#1E2A5A]/70">
          <li>{brand.city}</li>
          <li><a href={`tel:${brand.phone.replace(/\s/g, '')}`} className="hover:underline">{brand.phone}</a></li>
          <li><a href={`mailto:${brand.email}`} className="hover:underline">{brand.email}</a></li>
          <li className="flex gap-4 pt-1"><a href={brand.instagram} target="_blank" rel="noreferrer">Instagram</a><a href={brand.facebook} target="_blank" rel="noreferrer">Facebook</a><a href={brand.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
        </ul>
        <p className="md:col-span-4 text-xs text-[#1E2A5A]/60 border-t border-[#1E2A5A]/15 pt-4">© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
      </footer>
    </div>
  );
}
