import { useState } from "react";
import { menuCategories, menuItems, type MenuCategory } from "../data/menu";
import { Reveal } from "./Reveal";

export function Menu() {
  const [active, setActive] = useState<MenuCategory>("Pizzas");
  const visible = menuItems.filter((item) => item.category === active);
  const current = menuCategories.find((c) => c.id === active);

  return (
    <section id="menu" className="section-pad bg-[#FFFFFF] relative">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 pb-10 sm:pb-14 border-b border-[#30241F]/12">
          <div>
            <Reveal>
              <p className="eyebrow mb-6">Nuestro menú</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="font-serif text-[clamp(2.5rem,5.5vw,4.6rem)] leading-[1] text-[#30241F]">
                Sabores que se disfrutan{" "}
                <span className="italic text-[#B86F50] font-normal">en buena compañía.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={140} className="max-w-[390px]">
            <p className="text-[0.9rem] leading-[1.85] text-[#30241F]/64 font-light">
              Una muestra visual del menú digital. Los productos, descripciones, precios y
              disponibilidad deben confirmarse con el restaurante antes de publicar.
            </p>
            <span className="mt-4 inline-block text-[0.6rem] font-bold tracking-[0.2em] uppercase text-[#68745A] border border-[#68745A]/35 px-3 py-1.5 font-[var(--font-ui)]">
              Contenido de demostración
            </span>
          </Reveal>
        </div>

        {/* Category tabs */}
        <div
          className="mt-8 sm:mt-10 flex gap-2.5 overflow-x-auto pb-3 -mx-5 px-5 sm:mx-0 sm:px-0 sm:flex-wrap sm:gap-3 no-scrollbar"
          role="tablist"
          aria-label="Categorías del menú"
        >
          {menuCategories.map((cat) => {
            const isActive = cat.id === active;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="menu-panel"
                onClick={() => setActive(cat.id)}
                className={`shrink-0 px-5 sm:px-6 py-3 text-[0.66rem] sm:text-[0.7rem] font-bold tracking-[0.14em] uppercase border transition-all duration-300 font-[var(--font-ui)] ${
                  isActive
                    ? "bg-[#30241F] border-[#30241F] text-[#F4EFE6]"
                    : "bg-transparent border-[#30241F]/15 text-[#30241F]/65 hover:border-[#B86F50] hover:text-[#B86F50]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div id="menu-panel" role="tabpanel" className="mt-8 sm:mt-12">
          <div className="flex items-baseline justify-between gap-4 mb-8">
            <p className="font-serif italic text-[1.45rem] sm:text-[1.75rem] text-[#68745A]">
              {current?.hint}
            </p>
            <span className="text-[0.62rem] font-semibold tracking-[0.2em] uppercase text-[#30241F]/40 font-[var(--font-ui)]">
              {String(visible.length).padStart(2, "0")} propuestas
            </span>
          </div>

          <div key={active} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 lg:gap-y-14">
            {visible.map((item, idx) => (
              <article
                key={item.id}
                className="group reveal is-visible"
                style={{ ["--delay" as never]: `${idx * 70}ms` }}
              >
                <div className="img-reveal relative aspect-[4/3] bg-[#F4EFE6] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="h-full w-full object-cover"
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={900}
                  />
                  {item.note && (
                    <span className="absolute top-4 left-4 bg-[#FFFFFF]/95 text-[#30241F] px-3 py-1.5 text-[0.58rem] font-bold tracking-[0.16em] uppercase font-[var(--font-ui)]">
                      {item.note}
                    </span>
                  )}
                  <span className="absolute bottom-0 right-0 bg-[#FFFFFF]/95 px-4 py-2.5 text-[0.7rem] font-semibold tracking-[0.02em] text-[#B86F50] font-[var(--font-ui)]">
                    {item.price}
                  </span>
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-[1.7rem] sm:text-[1.85rem] leading-tight text-[#30241F] group-hover:text-[#B86F50] transition-colors duration-300">
                      {item.name}
                    </h3>
                    <p className="mt-2.5 text-[0.9rem] leading-[1.75] text-[#30241F]/62 font-light max-w-[38ch]">
                      {item.description}
                    </p>
                  </div>
                </div>
                <div className="mt-5 h-px w-full bg-[#30241F]/10 relative overflow-hidden">
                  <span className="absolute inset-y-0 left-0 w-0 bg-[#B86F50] transition-all duration-500 group-hover:w-full" />
                </div>
              </article>
            ))}
          </div>

          <p className="mt-10 text-[0.74rem] leading-relaxed text-[#30241F]/45 font-light max-w-2xl">
            * Las pizzas se muestran como propuesta visual basada en una referencia histórica conocida del lugar. 
            La disponibilidad real y los precios deben confirmarse directamente con Jany's El Castillo.
          </p>
        </div>
      </div>
    </section>
  );
}
