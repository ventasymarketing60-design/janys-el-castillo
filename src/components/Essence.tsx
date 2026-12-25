import { Reveal } from "./Reveal";

export function Essence() {
  return (
    <section id="nosotros" className="relative section-pad bg-[#F4EFE6] overflow-hidden grain">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Editorial image composition */}
          <div className="lg:col-span-6 relative">
            <Reveal variant="scale" className="img-reveal relative aspect-[4/5] sm:aspect-[5/5.6] lg:aspect-[4/5.1] w-[88%] sm:w-[82%] lg:w-[88%]">
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1100&q=80"
                alt="Platos servidos en una mesa de restaurante con ambiente cálido"
                className="h-full w-full object-cover"
                loading="lazy"
                width={1100}
                height={1375}
              />
            </Reveal>

            <Reveal
              variant="scale"
              delay={180}
              className="img-reveal absolute -right-1 sm:right-0 bottom-[-8%] sm:bottom-[-6%] w-[44%] sm:w-[40%] aspect-[3/4] border-[6px] sm:border-[9px] border-[#F4EFE6] shadow-[0_24px_60px_rgba(48,36,31,0.14)]"
            >
              <img
                src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80"
                alt="Pizza artesanal servida recién hecha"
                className="h-full w-full object-cover"
                loading="lazy"
                width={700}
                height={933}
              />
            </Reveal>

            <Reveal delay={260} className="hidden sm:flex absolute -top-6 right-6 items-center gap-3">
              <span className="font-serif italic text-[1.35rem] text-[#B86F50]">Buen sabor, siempre</span>
              <span className="h-px w-12 bg-[#B86F50]/50" />
            </Reveal>

            <div className="absolute -bottom-8 left-0 sm:-left-4 font-serif text-[clamp(4.5rem,12vw,8rem)] leading-none text-[#30241F]/[0.05] select-none pointer-events-none" aria-hidden="true">
              JC
            </div>
          </div>

          {/* Copy */}
          <div className="lg:col-span-5 lg:col-start-8 lg:pl-6 pt-10 sm:pt-14 lg:pt-0">
            <Reveal>
              <p className="eyebrow mb-7">Nosotros</p>
            </Reveal>
            <Reveal delay={90}>
              <h2 className="font-serif text-[clamp(2.3rem,5vw,4.1rem)] leading-[1.03] tracking-[-0.015em] text-[#30241F]">
                Un lugar para reunirse{" "}
                <span className="italic text-[#B86F50] font-normal">alrededor de la mesa.</span>
              </h2>
            </Reveal>
            <Reveal delay={180}>
              <div className="mt-8 h-px w-20 bg-[#68745A]" aria-hidden="true" />
            </Reveal>
            <Reveal delay={220}>
              <p className="mt-8 max-w-[470px] text-[1rem] sm:text-[1.06rem] leading-[1.95] text-[#30241F]/74 font-light">
                En Jany's El Castillo creemos que una buena comida sabe mejor cuando se comparte. 
                Somos un punto de encuentro en La Habana para disfrutar con calma, comer rico y 
                sentirse a gusto desde el primer momento.
              </p>
            </Reveal>
            <Reveal delay={280}>
              <p className="mt-5 max-w-[470px] text-[0.96rem] leading-[1.9] text-[#30241F]/64 font-light">
                Un ambiente cercano, platos con personalidad y la mesa lista para recibirte.
              </p>
            </Reveal>

            <Reveal delay={340} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-[0.66rem] font-semibold tracking-[0.18em] uppercase text-[#68745A] font-[var(--font-ui)]">
              <span className="inline-flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B86F50]" />
                Comida con sabor
              </span>
              <span className="inline-flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B86F50]" />
                Ambiente cercano
              </span>
              <span className="inline-flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B86F50]" />
                Hecho para volver
              </span>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
