import { ArrowDown, MapPin } from "lucide-react";
import { business } from "../data/business";

export function Hero() {
  const goMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" });
  };
  const goMap = (e: React.MouseEvent) => {
    e.preventDefault();
    document.querySelector("#ubicacion")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="inicio" className="relative min-h-[100svh] flex items-end overflow-hidden bg-[#30241F]">
      {/* Background image - FOOD is the protagonist */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1800&q=80"
          srcSet="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=75 900w, https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1400&q=78 1400w, https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1800&q=80 1800w"
          sizes="100vw"
          alt=""
          className="hero-breathe h-full w-full object-cover object-[center_45%]"
          fetchPriority="high"
          decoding="async"
          width={1800}
          height={1200}
        />
        {/* Subtle dark overlay for legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1e1714]/82 via-[#2a1f1a]/55 to-[#2a1f1a]/18" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1e1714]/88 via-[#1e1714]/18 to-[#1e1714]/28" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1e1714]/35 via-transparent to-transparent" />
      </div>

      {/* Decorative vertical line */}
      <div className="absolute left-8 top-28 bottom-28 w-px bg-[#F4EFE6]/10 hidden xl:block" aria-hidden="true">
        <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[5px] h-[5px] rounded-full bg-[#B86F50]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10 pt-32 pb-16 sm:pb-20 lg:pb-24">
        <div className="max-w-[900px] hero-stagger">
          <p className="eyebrow eyebrow-light mb-8 sm:mb-10" style={{ animationDelay: "120ms" }}>
            <span>La Habana, Cuba</span>
          </p>

          <p
            className="font-[var(--font-ui)] text-[0.7rem] sm:text-[0.76rem] font-semibold tracking-[0.34em] uppercase text-[#F4EFE6]/72 mb-5"
            style={{ animationDelay: "220ms" }}
          >
            {business.name} <span className="text-[#D9AE95]">{business.nameAccent}</span>
            <span className="ml-3 text-[#F4EFE6]/45 tracking-[0.22em] hidden sm:inline">Restaurante &amp; Cafetería</span>
          </p>

          <h1
            className="font-serif text-[clamp(2.8rem,7.5vw,5.8rem)] leading-[0.93] tracking-[-0.02em] text-[#F4EFE6] max-w-[820px]"
            style={{ animationDelay: "340ms" }}
          >
            El placer de compartir
            <span className="block mt-2 sm:mt-3 italic text-[#E9D6C6] font-normal">una buena comida.</span>
          </h1>

          <p
            className="mt-8 sm:mt-10 max-w-[560px] text-[1rem] sm:text-[1.1rem] leading-[1.85] text-[#F4EFE6]/78 font-light"
            style={{ animationDelay: "480ms" }}
          >
            {business.subtitle}
          </p>

          <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row gap-4 sm:items-center" style={{ animationDelay: "620ms" }}>
            <a href="#menu" onClick={goMenu} className="btn-primary">
              Explorar menú
              <ArrowDown size={15} className="opacity-80" />
            </a>
            <a href="#ubicacion" onClick={goMap} className="btn-outline">
              <MapPin size={15} className="opacity-80" />
              Cómo llegar
            </a>
          </div>
        </div>

        <div className="mt-16 sm:mt-20 lg:mt-24 flex items-end justify-between gap-6 hero-stagger">
          <div className="hidden sm:flex items-center gap-6 text-[#F4EFE6]/55" style={{ animationDelay: "860ms" }}>
            <span className="block w-10 h-px bg-[#F4EFE6]/30" aria-hidden="true" />
            <span className="text-[0.62rem] font-semibold tracking-[0.28em] uppercase font-[var(--font-ui)]">
              Pizzas &bull; Platos &bull; Buen ambiente
            </span>
          </div>

          <a
            href="#nosotros"
            onClick={(e) => { e.preventDefault(); document.querySelector("#nosotros")?.scrollIntoView({ behavior: "smooth" }); }}
            className="group ml-auto inline-flex flex-col items-center gap-4 text-[#F4EFE6]/60 hover:text-[#F4EFE6] transition-colors self-end"
            style={{ animationDelay: "960ms" }}
            aria-label="Desplazarse hacia abajo"
          >
            <span className="text-[0.58rem] font-semibold tracking-[0.32em] uppercase [writing-mode:vertical-lr] rotate-180 hidden sm:block font-[var(--font-ui)]">
              Desliza
            </span>
            <span className="relative block h-14 w-px bg-[#F4EFE6]/20 overflow-hidden" aria-hidden="true">
              <span className="scroll-line absolute inset-0 bg-[#D9AE95] origin-top" />
            </span>
          </a>
        </div>
      </div>

      {/* Bottom frame line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#F4EFE6]/20 to-transparent" aria-hidden="true" />
    </section>
  );
}
