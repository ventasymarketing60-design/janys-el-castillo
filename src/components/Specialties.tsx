import { ArrowUpRight } from "lucide-react";
import { specialtyItems } from "../data/menu";
import { Reveal } from "./Reveal";

export function Specialties() {
  const [lead, second] = specialtyItems;
  if (!lead || !second) return null;

  return (
    <section id="especialidades" className="section-pad bg-[#30241F] text-[#F4EFE6] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-[#F4EFE6]/10" aria-hidden="true" />
      <div className="absolute -right-24 -bottom-32 font-serif text-[clamp(10rem,30vw,26rem)] leading-none text-[#F4EFE6]/[0.025] select-none pointer-events-none" aria-hidden="true">
        Sabor
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <Reveal>
              <p className="eyebrow eyebrow-light mb-6">Especialidades</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="font-serif text-[clamp(2.5rem,5.5vw,4.7rem)] leading-[1] tracking-[-0.015em]">
                Platos que invitan{" "}
                <span className="italic text-[#D9AE95] font-normal">a quedarse.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={140}>
            <p className="max-w-[360px] text-[0.9rem] leading-[1.85] text-[#F4EFE6]/60 font-light">
              Una presentación editorial para destacar lo mejor de la mesa. Contenido de demostración,
              listo para reemplazar por los platos reales del restaurante.
            </p>
          </Reveal>
        </div>

        {/* Editorial spread */}
        <div className="mt-14 sm:mt-18 lg:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <Reveal variant="scale" className="lg:col-span-7 img-reveal relative aspect-[5/4] sm:aspect-[16/11]">
            <img
              src={lead.image}
              alt={lead.alt}
              className="h-full w-full object-cover"
              loading="lazy"
              width={1400}
              height={963}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1e1714]/35 via-transparent to-transparent pointer-events-none" />
            <div className="absolute top-5 left-5 bg-[#F4EFE6] text-[#30241F] px-4 py-2 text-[0.58rem] font-bold tracking-[0.22em] uppercase font-[var(--font-ui)]">
              Propuesta destacada
            </div>
          </Reveal>

          <div className="lg:col-span-5 lg:pl-6">
            <Reveal delay={100}>
              <span className="font-serif italic text-[clamp(3.8rem,9vw,6.5rem)] leading-none text-[#B86F50]/35">01</span>
            </Reveal>
            <Reveal delay={150}>
              <h3 className="mt-4 font-serif text-[clamp(2.2rem,4.5vw,3.7rem)] leading-[1.05] text-[#F4EFE6]">
                {lead.name}
              </h3>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-5 max-w-[410px] text-[1rem] leading-[1.9] text-[#F4EFE6]/68 font-light">
                {lead.description} Una invitación a sentarse, compartir y disfrutar el momento con
                el sabor como protagonista.
              </p>
            </Reveal>
            <Reveal delay={260} className="mt-8 flex items-center gap-6">
              <span className="h-px w-12 bg-[#D9AE95]/60" aria-hidden="true" />
              <span className="text-[0.7rem] font-semibold tracking-[0.16em] uppercase text-[#D9AE95] font-[var(--font-ui)]">
                {lead.price}
              </span>
            </Reveal>

            <Reveal delay={320} className="mt-12 pt-8 border-t border-[#F4EFE6]/12 flex items-center gap-5">
              <div className="img-reveal w-24 sm:w-28 aspect-square shrink-0">
                <img
                  src={second.image}
                  alt={second.alt}
                  className="h-full w-full object-cover"
                  loading="lazy"
                  width={300}
                  height={300}
                />
              </div>
              <div className="min-w-0">
                <p className="text-[0.58rem] font-bold tracking-[0.22em] uppercase text-[#D9AE95] font-[var(--font-ui)]">También en la mesa</p>
                <p className="mt-1.5 font-serif text-[1.55rem] leading-tight">{second.name}</p>
                <p className="mt-1.5 text-[0.82rem] text-[#F4EFE6]/55 font-light leading-relaxed">{second.description}</p>
              </div>
              <a
                href="#menu"
                onClick={(e) => { e.preventDefault(); document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" }); }}
                className="ml-auto hidden sm:inline-flex items-center justify-center w-11 h-11 border border-[#F4EFE6]/25 text-[#F4EFE6]/70 hover:bg-[#B86F50] hover:border-[#B86F50] hover:text-[#FFFDF8] transition-colors shrink-0"
                aria-label="Ver menú completo"
              >
                <ArrowUpRight size={18} />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
