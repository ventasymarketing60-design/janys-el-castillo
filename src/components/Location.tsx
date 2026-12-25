import { ArrowUpRight, MapPin, Navigation } from "lucide-react";
import { business } from "../data/business";
import { Reveal } from "./Reveal";

export function Location() {
  return (
    <section id="ubicacion" className="section-pad bg-[#68745A] text-[#F4EFE6] relative overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow eyebrow-light mb-6">Ubicación</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="font-serif text-[clamp(2.6rem,5.5vw,4.6rem)] leading-[1.02] tracking-[-0.015em]">
                Te esperamos en{" "}
                <span className="italic text-[#F0E2D0] font-normal">La Habana.</span>
              </h2>
            </Reveal>
            <Reveal delay={160} className="mt-8 h-px w-20 bg-[#F4EFE6]/45" />
            <Reveal delay={200} className="mt-8">
              <div className="flex items-start gap-4">
                <MapPin size={20} strokeWidth={1.5} className="mt-1 text-[#F0E2D0] shrink-0" />
                <div>
                  <p className="text-[0.62rem] font-bold tracking-[0.24em] uppercase text-[#F4EFE6]/65 font-[var(--font-ui)]">
                    Encuéntranos en
                  </p>
                  <p className="mt-2 font-serif text-[1.9rem] sm:text-[2.2rem] leading-tight text-[#FFFDF8]">
                    Juan Delgado y Carmen
                  </p>
                  <p className="mt-1 text-[0.95rem] text-[#F4EFE6]/75 font-light">
                    La Habana, Cuba
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={260}>
              <p className="mt-8 max-w-[380px] text-[0.95rem] leading-[1.85] text-[#F4EFE6]/72 font-light">
                Un punto de encuentro fácil de ubicar para disfrutar una buena comida en un ambiente cercano.
              </p>
            </Reveal>
            <Reveal delay={320} className="mt-10">
              <a
                href={business.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <Navigation size={15} />
                Cómo llegar
                <ArrowUpRight size={15} />
              </a>
              <p className="mt-4 text-[0.72rem] text-[#F4EFE6]/60 font-light">
                Se abre en Google Maps
              </p>
            </Reveal>
          </div>

          <Reveal variant="scale" delay={120} className="lg:col-span-7">
            <div className="relative p-2.5 sm:p-3 bg-[#FFFDF8] shadow-[0_24px_70px_rgba(30,22,18,0.18)]">
              <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden bg-[#E8E0D3]">
                <iframe
                  title="Mapa de Juan Delgado y Carmen, La Habana, Cuba"
                  src={business.mapEmbedUrl}
                  className="h-full w-full border-0 grayscale-[0.15] contrast-[1.03]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3 px-2 pb-1">
                <span className="font-serif italic text-[1.15rem] text-[#30241F]">
                  Jany's El Castillo · La Habana
                </span>
                <a
                  href={business.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[0.63rem] font-bold tracking-[0.16em] uppercase text-[#B86F50] hover:text-[#30241F] transition-colors inline-flex items-center gap-1.5 font-[var(--font-ui)]"
                >
                  Abrir indicaciones <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
