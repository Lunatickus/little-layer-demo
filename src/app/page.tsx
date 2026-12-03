import { site } from "@/content/site";
import AutoVideo from "@/components/AutoVideo";
import Reveal from "@/components/Reveal";
import OrderForm from "@/components/OrderForm";
import OpenNow, { HoursTable } from "@/components/OpenNow";

function DemoNote({ children }: { children: React.ReactNode }) {
  if (!site.isDemo) return null;
  return <p className="mt-4 text-sm text-muted/70">{children}</p>;
}

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-cream focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>

      {/* Hero: full-screen video with the headline over it */}
      <header id="top" className="relative flex min-h-svh flex-col overflow-hidden">
        <AutoVideo eager src={site.hero.video} poster={site.hero.poster} className="absolute inset-0 h-full w-full object-cover" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-ink)_8%,rgba(26,17,14,0.55)_55%,rgba(26,17,14,0.35))]" />

        <div className="relative mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <a href="#top" className="font-display text-2xl text-cream sm:text-3xl">
            {site.name}
          </a>
          <nav aria-label="Main" className="hidden items-center gap-7 font-semibold md:flex">
            <a href="#menu" className="hover:text-butter">Menu</a>
            <a href="#how" className="hover:text-butter">Custom orders</a>
            <a href="#visit" className="hover:text-butter">Visit</a>
          </nav>
          <a href={`tel:${site.phone}`} className="rounded-full border border-cream/40 px-4 py-2 font-semibold backdrop-blur transition-colors hover:bg-cream hover:text-ink">
            {site.phoneDisplay}
          </a>
        </div>

        <div className="relative mx-auto mt-auto w-full max-w-6xl px-5 pb-28 sm:px-8 sm:pb-24">
          <Reveal>
            <h1 className="max-w-4xl text-[3rem] sm:text-7xl lg:text-[5.75rem]">{site.hero.title}</h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-[34rem] text-lg text-cream/85 sm:text-xl">{site.hero.text}</p>
          </Reveal>
          <Reveal delay={0.3} className="mt-8" innerClassName="flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href="#order" className="rounded-full bg-rasp px-7 py-3.5 font-semibold text-white transition-colors hover:bg-rasp-dark">
              Order a custom cake
            </a>
            <OpenNow className="font-semibold" />
          </Reveal>
        </div>
      </header>

      <main id="main" className="pb-24 sm:pb-0">
        {/* Video blocks: each opens with a wipe, then the clip loops */}
        <div className="mx-auto max-w-6xl space-y-24 px-5 py-24 sm:space-y-32 sm:px-8 sm:py-32">
          {site.story.map((s, i) => {
            const flip = i % 2 === 1;
            return (
              <section key={s.id} aria-labelledby={`${s.id}-title`} className="grid items-center gap-8 md:grid-cols-[1.25fr_1fr] md:gap-14">
                <Reveal variant={flip ? "fromRight" : "fromLeft"} className={flip ? "md:order-2" : ""} innerClassName="overflow-hidden rounded-[28px]">
                  <AutoVideo src={s.video} poster={s.poster} className="aspect-[16/10] w-full object-cover" />
                </Reveal>
                <div>
                  <Reveal delay={0.25}>
                    <h2 id={`${s.id}-title`} className="text-4xl sm:text-6xl">{s.title}</h2>
                  </Reveal>
                  <Reveal delay={0.4}>
                    <p className="mt-5 max-w-[30rem] text-lg text-muted">{s.text}</p>
                  </Reveal>
                </div>
              </section>
            );
          })}
        </div>

        {/* Photo gallery: tiles open one after another */}
        <section aria-labelledby="gallery-title" className="mx-auto max-w-6xl px-5 pb-24 sm:px-8 sm:pb-32">
          <Reveal>
            <h2 id="gallery-title" className="text-4xl sm:text-6xl">{site.gallery.title}</h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
            {site.gallery.photos.map((p, i) => (
              <Reveal
                key={p.src}
                as="figure"
                variant="curtain"
                delay={(i % 3) * 0.12}
                className={`group ${p.wideOnPhone ? "col-span-2" : p.wide ? "md:col-span-2" : ""}`}
                innerClassName="h-full overflow-hidden rounded-[28px]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${p.wideOnPhone ? "aspect-[16/9] md:aspect-auto" : p.wide ? "aspect-[4/5] md:aspect-auto" : "aspect-[4/5]"}`}
                />
              </Reveal>
            ))}
          </div>
          <DemoNote>Demo photos are stills from free stock clips. On a client’s site these are their own cakes.</DemoNote>
        </section>

        {/* Counter menu */}
        <section id="menu" className="bg-surface py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <h2 className="text-4xl text-butter sm:text-6xl">{site.menu.title}</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-4 max-w-[36rem] text-muted">{site.menu.text}</p>
            </Reveal>
            <ul className="mt-12 grid gap-x-14 gap-y-8 md:grid-cols-2">
              {site.menu.items.map((item, i) => (
                <Reveal as="li" key={item.name} delay={0.08 * i}>
                  <div className="flex items-baseline gap-3">
                    <span className="text-lg font-semibold">{item.name}</span>
                    <span aria-hidden className="flex-1 translate-y-[-0.3em] border-b-2 border-dotted border-cream/20" />
                    <span className="text-lg font-semibold tabular-nums text-butter">{item.price}</span>
                  </div>
                  <p className="text-[0.9375rem] text-muted">{item.note}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* How custom orders work: a real sequence, so it is numbered */}
        <section id="how" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
          <Reveal>
            <h2 className="max-w-3xl text-4xl sm:text-6xl">{site.steps.title}</h2>
          </Reveal>
          <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
            <Reveal variant="line" className="absolute top-6 right-[12%] left-6 hidden md:block" innerClassName="origin-left border-t-2 border-dashed border-cream/25" />
            {site.steps.items.map((s, i) => (
              <Reveal as="li" key={s.title} delay={0.2 + i * 0.18} className="relative">
                <span className="relative flex size-12 items-center justify-center rounded-full bg-rasp font-display text-xl text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-sans text-xl font-bold leading-snug">{s.title}</h3>
                <p className="mt-2 text-muted">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* Reviews */}
        <section className="bg-surface py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <h2 className="text-4xl sm:text-6xl">{site.reviews.title}</h2>
            </Reveal>
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              {site.reviews.items.map((r, i) => (
                <Reveal as="figure" key={r.author} delay={i * 0.15} className="border-l-2 border-rasp pl-5">
                  <blockquote className="text-xl leading-relaxed">“{r.text}”</blockquote>
                  <figcaption className="mt-3 text-muted">
                    {r.author}, {r.context.toLowerCase()}
                  </figcaption>
                </Reveal>
              ))}
            </div>
            <DemoNote>Demo content. On a client’s site these come from their Google reviews.</DemoNote>
          </div>
        </section>

        {/* Order form */}
        <section id="order" className="mx-auto max-w-4xl px-5 py-24 sm:px-8 sm:py-32">
          <Reveal>
            <h2 className="text-4xl sm:text-6xl">Ask for a quote</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 max-w-[36rem] text-lg text-muted">{site.hero.leadTime} We reply within one working day.</p>
          </Reveal>
          <Reveal delay={0.2} className="mt-10">
            <OrderForm />
          </Reveal>
        </section>

        {/* Visit */}
        <section id="visit" className="border-t border-cream/10 py-24 sm:py-32">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 md:grid-cols-2">
            <Reveal>
              <h2 className="text-4xl sm:text-6xl">Come by</h2>
              <OpenNow className="mt-5 text-lg font-semibold" />
              <p className="mt-6 text-lg">{site.address}</p>
              <p className="mt-1 text-lg">
                <a href={`tel:${site.phone}`} className="underline underline-offset-4 hover:text-butter">
                  {site.phoneDisplay}
                </a>
              </p>
              <p className="mt-1 text-lg">
                <a href={`mailto:${site.email}`} className="underline underline-offset-4 hover:text-butter">
                  {site.email}
                </a>
              </p>
              <a href={site.mapUrl} className="mt-8 inline-block rounded-full bg-cream px-6 py-3.5 font-semibold text-ink transition-colors hover:bg-butter">
                Get directions
              </a>
            </Reveal>
            <Reveal delay={0.15}>
              <h3 className="font-sans text-xl font-bold">Opening hours</h3>
              <div className="mt-3">
                <HoursTable />
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-10 pb-28 text-sm text-muted sm:flex-row sm:justify-between sm:px-8 sm:pb-10">
        <p>
          <span className="font-display text-base text-cream">{site.name}</span>, {site.city}
        </p>
        {site.isDemo && <p>Demo site. The bakery, people and reviews are placeholders.</p>}
      </footer>

      {/* Phone-only action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-cream/10 bg-ink/90 p-3 backdrop-blur sm:hidden">
        <a href={`tel:${site.phone}`} className="flex-1 rounded-full border border-cream/40 py-3 text-center font-semibold">
          Call
        </a>
        <a href="#order" className="flex-[1.6] rounded-full bg-rasp py-3 text-center font-semibold text-white">
          Order a cake
        </a>
      </div>
    </>
  );
}
