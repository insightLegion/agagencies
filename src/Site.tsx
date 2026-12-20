import { lazy, type CSSProperties } from 'react';
import { CardStack } from '@/components/fabricui/card-stack';
import { PullCord } from '@/components/fabricui/pull-cord';
import InView from './components/InView';
import LeadForm from './components/LeadForm';
import Logo from './components/Logo';
import MobileMenu from './components/MobileMenu';
import { quoteFor } from './components/quote';
import { about, brand, buyer, categories, custom, delivery, footer, hero, nav, sections, supplier } from './content';
import { useTheme } from './theme';

// The one design: "Swatch", a fabric swatch book in navy. Side rail, one fabric-coloured band per category. See DESIGN.md.
// The heavier effects load only when their section comes near the viewport.
const DeliveryMap = lazy(() => import('./effects/DeliveryMap'));
const Globe = lazy(() => import('./effects/Globe'));
const Zipper = lazy(() => import('@/components/fabricui/zipper').then((m) => ({ default: m.Zipper })));

// Band colours come from the product data. The text is navy on a light colour and cream on a dark one;
// a band in the brand navy follows the theme (see index.css).
const NAVY = '#03023A';
const light = (hex: string) => { const n = parseInt(hex.slice(1), 16); return 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255) > 140; };
const swatches = categories.map((c) => (c.color.toUpperCase() === NAVY
  ? { bg: 'var(--corporate)', ink: 'var(--corporate-ink)', name: c.swatch }
  : { bg: c.color, ink: light(c.color) ? NAVY : '#EFEBDD', name: c.swatch }));
// The list markers keep the four brand colours, however many products there are.
const markers = ['#C9B99A', '#F26A1B', 'var(--corporate)', '#B8744A'];
const rule = 'border-ink';
const button = 'inline-flex items-center justify-center px-7 py-3.5 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2';
const primary = `${button} bg-ink text-ground hover:bg-hivis hover:text-navy focus-visible:outline-ink`;
const form = {
  label: 'block text-sm font-medium mb-1.5',
  input: 'w-full bg-ground text-ink border-2 border-ink px-3.5 py-2.5 text-sm outline-none placeholder:text-ink/45 focus-visible:bg-(--focus-fill)',
  button: primary,
};
// Forms on the inverse (buyer) band: the band is ink-coloured, so the button is hi-vis.
const inverseForm = { ...form, input: `${form.input} border-ground`, button: `${button} bg-hivis text-navy hover:bg-ground hover:text-ink focus-visible:outline-ground` };
const h2 = 'font-bold tracking-tight text-[clamp(2.25rem,5vw,4rem)] leading-[0.95]';
const frame = `border-2 ${rule}`;

export default function Site() {
  const [theme, toggleTheme] = useTheme();
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <div id="home" className="font-swatch bg-ground text-ink min-h-screen md:grid md:grid-cols-[16rem_1fr]">
      <aside className={`md:sticky md:top-0 md:h-screen border-b-2 md:border-b-0 md:border-r-2 ${rule} p-4 md:p-5 flex md:flex-col items-center md:items-stretch justify-between gap-6 bg-ground z-40`}>
        <Logo className="text-sm md:text-base md:py-4" />
        <nav className="hidden md:flex flex-col gap-3 text-sm">
          {nav.map((n) => <a key={n.href} href={n.href} className="hover:underline underline-offset-4">{n.name}</a>)}
          <a href="#buyer" className={`${primary} mt-4 px-4 py-2.5`}>Get a quotation</a>
        </nav>
        <div className="md:hidden flex items-center gap-4">
          <MobileMenu className="text-sm font-semibold" panelClass="bg-ground text-ink font-swatch font-bold" ctaClass={primary} />
          <a href="#buyer" className="bg-ink text-ground px-3 py-2 text-sm font-semibold">Get a quotation</a>
        </div>
        <div className="hidden md:flex items-center justify-between gap-3">
          <ul className="flex flex-wrap gap-1" aria-hidden>
            {swatches.map((s) => <li key={s.name} className={`h-6 w-6 ${frame}`} style={{ background: s.bg }} />)}
          </ul>
          <button type="button" onClick={toggleTheme} className="shrink-0 text-sm underline underline-offset-4">{theme === 'dark' ? 'Light theme' : 'Dark theme'}</button>
        </div>
      </aside>

      <main className="min-w-0">
        <section className={`relative grid lg:grid-cols-2 border-b-2 ${rule}`}>
          <div className="p-6 md:p-12 flex flex-col justify-between gap-10">
            <p className="text-sm font-medium">{hero.tag}</p>
            <div>
              <h1 className="font-bold tracking-tight text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.95]">{hero.title}</h1>
              <p className="mt-6 max-w-md text-lg leading-relaxed">{hero.body}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={hero.secondary.href} className={primary}>{hero.secondary.label}</a>
                <a href={hero.primary.href} className={`${button} ${frame} hover:bg-ink hover:text-ground focus-visible:outline-ink`}>{hero.primary.label}</a>
              </div>
            </div>
            <ul className={`grid grid-cols-3 text-sm font-medium ${frame} divide-x-2 divide-ink`}>
              {hero.points.map((p) => <li key={p} className="px-3 py-2.5">{p}</li>)}
            </ul>
          </div>

          {/* A deck of cloth swatch cards over the fabric photo. Drag or flick the top card; arrow keys also turn it. */}
          <div className={`relative min-h-[30rem] lg:min-h-[38rem] grid place-items-center overflow-hidden border-t-2 lg:border-t-0 lg:border-l-2 ${rule} p-6`}>
            <img src={hero.image.src} alt={hero.image.alt} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-navy/35" aria-hidden />
          <PullCord
            checked={theme === 'dark'}
            onCheckedChange={toggleTheme}
            length={88}
            sound={false}
            label={theme === 'dark' ? 'Switch to the light theme' : 'Switch to the dark theme'}
            className="!absolute top-0 right-3 z-10"
          />
            {categories.length > 0 && <CardStack label="Product categories" className="relative w-[min(22rem,80vw)]">
              {categories.map((c, i) => (
                <div key={c.slug} className="p-3">
                  <div className="weave h-52" style={{ '--swatch': swatches[i].bg } as CSSProperties} />
                  <div className="mt-3 flex items-baseline justify-between gap-3">
                    <h2 className="text-xl font-bold tracking-tight">{c.title}</h2>
                    <span className="text-xs">{i + 1} of {categories.length}</span>
                  </div>
                  <p className="text-xs font-medium">{swatches[i].name}</p>
                  <p className="mt-2 text-sm leading-snug">{c.description}</p>
                </div>
              ))}
            </CardStack>}
          </div>
        </section>

        <section id="products" className="scroll-mt-4">
          {categories.map((c, i) => {
            const s = swatches[i];
            return (
              <article key={c.slug} className={`grid md:grid-cols-[1fr_minmax(0,44%)] md:min-h-[27rem] border-b-2 ${rule}`} style={{ background: s.bg, color: s.ink }}>
                <div className="p-6 md:p-12 flex flex-col justify-between gap-8">
                  <div className="flex justify-between text-sm font-medium">
                    <span>{s.name}</span>
                    <span>{i + 1} of {categories.length}</span>
                  </div>
                  <div>
                    <h2 className={h2}>{c.title}</h2>
                    <p className="mt-4 max-w-md text-lg leading-relaxed">{c.description}</p>
                  </div>
                  <a href="#buyer" onClick={quoteFor(c.title)} className="self-start underline underline-offset-4 font-semibold">Ask for a quote on {c.title.toLowerCase()}</a>
                </div>
                <div className={`relative h-72 md:h-auto border-t-2 md:border-t-0 md:border-l-2 ${rule}`}>
                  <img src={c.image} alt={c.alt} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
                </div>
              </article>
            );
          })}

          {/* Custom orders, zipped shut: pulling the zip shows the detail. The call to action stays outside the zip. */}
          <div className={`grid md:grid-cols-[1fr_minmax(0,44%)] border-b-2 ${rule}`}>
            <div className="p-6 md:p-12 flex flex-col justify-between gap-8">
              <h2 className={h2}>{custom.title}</h2>
              <a href={custom.cta.href} className={`${primary} self-start`}>{custom.cta.label}</a>
            </div>
            <InView className={`min-h-64 border-t-2 md:border-t-0 md:border-l-2 ${rule}`}>
              <Zipper sound={false} label={custom.zipHint} className="h-full min-h-64">
                <div className="h-full min-h-64 grid place-items-center p-8">
                  <p className="max-w-xs text-lg leading-relaxed">{custom.body}</p>
                </div>
              </Zipper>
            </InView>
          </div>
        </section>

        <section id="about" className={`scroll-mt-4 border-b-2 ${rule}`}>
          <div className="p-6 md:p-12 grid lg:grid-cols-2 gap-10">
            <div>
              <h2 className={h2}>{about.title}</h2>
              <p className="mt-6 text-lg leading-relaxed">{about.p1}</p>
              <p className="mt-4 leading-relaxed">{about.p2}</p>
            </div>
            {/* The brand film. It has no sound; visitors who ask for less motion get the poster with controls. */}
            <InView className={`aspect-video self-start ${frame}`}>
              <video src={about.film.src} poster={about.film.poster} aria-label={about.film.label} className="h-full w-full" muted loop playsInline autoPlay={!reduceMotion} controls={reduceMotion} />
            </InView>
          </div>
          <ul className={`grid md:grid-cols-3 border-t-2 ${rule} divide-y-2 md:divide-y-0 md:divide-x-2 divide-ink`}>
            {about.facts.map((f, i) => (
              <li key={f.title} className="p-6 md:p-8 flex gap-4">
                <span className={`w-8 h-8 shrink-0 ${frame}`} style={{ background: markers[i % 4] }} aria-hidden />
                <div><h3 className="font-bold">{f.title}</h3><p className="text-sm mt-1 leading-relaxed">{f.desc}</p></div>
              </li>
            ))}
          </ul>
          <div className={`border-t-2 ${rule} bg-panel p-6 md:p-12 grid grid-cols-[minmax(0,1fr)] xl:grid-cols-[1fr_auto] gap-10 items-center`}>
            <div>
              <h2 className={h2}>{about.facts[1].title}</h2>
              <p className="mt-4 max-w-md text-lg leading-relaxed">{about.facts[1].desc}</p>
              <p className="mt-6 text-sm font-medium">{delivery.hint}</p>
            </div>
            <InView className="min-h-[18rem] min-w-0 xl:w-[600px]"><DeliveryMap /></InView>
          </div>
        </section>

        {/* Extra sections from the /admin page. */}
        {sections.map((x) => (
          <section key={x.title} className={`grid border-b-2 ${rule} ${x.image ? 'md:grid-cols-[1fr_minmax(0,44%)] md:min-h-[24rem]' : ''}`}>
            <div className="p-6 md:p-12 flex flex-col justify-center gap-6">
              <h2 className={h2}>{x.title}</h2>
              <p className="max-w-2xl text-lg leading-relaxed whitespace-pre-line">{x.body}</p>
              {x.buttonLabel && x.buttonHref && <a href={x.buttonHref} className={`${primary} self-start`}>{x.buttonLabel}</a>}
            </div>
            {x.image && (
              <div className={`relative h-72 md:h-auto border-t-2 md:border-t-0 md:border-l-2 ${rule}`}>
                <img src={x.image} alt={x.alt ?? ''} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
              </div>
            )}
          </section>
        ))}

        <iframe src={buyer.scene.src} title={buyer.scene.title} loading="lazy" className="block w-full aspect-[4/5] sm:aspect-video bg-calico" />

        <section id="buyer" className="scroll-mt-4 bg-ink text-ground p-6 md:p-12">
          <p className="text-sm font-medium">{buyer.tag}</p>
          <h2 className={`${h2} mt-2`}>{buyer.title}</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">{buyer.body}</p>
          <div className="mt-10 grid lg:grid-cols-[1fr_1.8fr] gap-10">
            <ul className="border-2 border-ground divide-y-2 divide-ground self-start">
              {buyer.why.map((w, i) => (
                <li key={w.title} className="p-4 flex gap-4"><span className="w-3 shrink-0" style={{ background: i === 2 ? 'var(--ground)' : markers[i % 4] }} aria-hidden /><div><h3 className="font-bold">{w.title}</h3><p className="text-sm">{w.desc}</p></div></li>
              ))}
            </ul>
            <LeadForm fields={buyer.fields} submit={buyer.submit} success={buyer.success} classes={inverseForm} />
          </div>
        </section>

        <section id="supplier" className={`scroll-mt-4 border-b-2 ${rule}`}>
          <div className="grid lg:grid-cols-[1fr_minmax(0,40%)]">
            <div className="p-6 md:p-12">
              <p className="text-sm font-medium">{supplier.tag}</p>
              <h2 className={`${h2} mt-2`}>{supplier.title}</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed">{supplier.body}</p>
              <p className="mt-4 max-w-2xl font-bold">{supplier.highlight}</p>
            </div>
            <InView className={`h-72 lg:h-auto lg:min-h-[22rem] border-t-2 lg:border-t-0 lg:border-l-2 ${rule}`}>
              <Globe theme={theme} label={supplier.globeLabel} />
            </InView>
          </div>
          <div className={`border-t-2 ${rule} p-6 md:p-12 grid lg:grid-cols-[1fr_1.8fr] gap-10`}>
            <div>
              <img src={supplier.image.src} alt={supplier.image.alt} className={`w-full aspect-[4/3] object-cover ${frame}`} loading="lazy" />
              <ul className="mt-5 space-y-3 text-sm leading-relaxed">
                {supplier.why.map((w) => <li key={w.title}><strong className="font-bold">{w.title}.</strong> {w.desc}</li>)}
              </ul>
            </div>
            <LeadForm fields={supplier.fields} submit={supplier.submit} success={supplier.success} classes={form} />
          </div>
        </section>

        {/* The corporate wear photo as type (Devault ASCII generator). Blend modes drop its black ground in both themes. */}
        <div className={`relative h-56 md:h-80 overflow-hidden border-b-2 ${rule} grid place-items-center`}>
          <img src={footer.ascii.src} alt={footer.ascii.alt} className="ascii absolute inset-0 h-full w-full object-cover" loading="lazy" />
          <Logo className="relative text-lg md:text-3xl md:px-6 md:py-5" />
        </div>

        <footer id="footer" className="p-6 md:p-12 grid gap-8 md:grid-cols-4 text-sm">
          <div><p className="font-bold text-lg">{brand.name}</p><p className="mt-2 max-w-xs leading-relaxed">{footer.blurb}</p></div>
          <ul className="space-y-1.5">{footer.quickLinks.map((l) => <li key={l.href}><a href={l.href} className="hover:underline underline-offset-4">{l.name}</a></li>)}</ul>
          <ul className="space-y-1.5">{categories.map((c) => <li key={c.slug}><a href="#products" className="hover:underline underline-offset-4">{c.title}</a></li>)}</ul>
          <ul className="space-y-1.5">
            <li>{brand.city}</li>
            <li><a href={`tel:${brand.phone.replace(/\s/g, '')}`} className="hover:underline">{brand.phone}</a></li>
            <li><a href={`mailto:${brand.email}`} className="hover:underline">{brand.email}</a></li>
            <li className="flex gap-4 pt-1"><a href={brand.instagram} target="_blank" rel="noreferrer">Instagram</a><a href={brand.facebook} target="_blank" rel="noreferrer">Facebook</a><a href={brand.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          </ul>
          <p className={`md:col-span-4 text-xs border-t-2 ${rule} pt-4 flex flex-wrap justify-between gap-2`}><span>© {new Date().getFullYear()} {brand.name}. All rights reserved.</span><span>{footer.credits}</span></p>
        </footer>
      </main>
    </div>
  );
}
