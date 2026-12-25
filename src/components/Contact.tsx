import { ArrowUpRight, Clock, Instagram, Facebook, MapPin, MessageCircle, Phone, UtensilsCrossed } from "lucide-react";
import { business } from "../data/business";
import { Reveal } from "./Reveal";

function whatsappUrl(): string {
  const number = business.whatsappNumber.replace(/\D/g, "");
  const text = encodeURIComponent(business.whatsappMessage);
  return number
    ? `https://wa.me/${number}?text=${text}`
    : `https://api.whatsapp.com/send?text=${text}`;
}

function phoneHref(): string {
  const num = business.phoneNumber.replace(/\s/g, "");
  return num ? `tel:${num}` : "#contacto";
}

export function Contact() {
  return (
    <section id="contacto" className="relative section-pad bg-[#30241F] text-[#F4EFE6] overflow-hidden grain">
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-start">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow eyebrow-light mb-7">Contacto y pedidos</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="font-serif text-[clamp(2.7rem,6.2vw,5.3rem)] leading-[0.98] tracking-[-0.02em] max-w-[760px]">
                Tu próxima comida favorita{" "}
                <span className="italic text-[#D9AE95] font-normal">comienza aquí.</span>
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-8 max-w-[500px] text-[1rem] leading-[1.9] text-[#F4EFE6]/66 font-light">
                Ya sea para venir a comer, consultar el menú o planear tu visita, estamos listos para
                recibirte en Juan Delgado y Carmen.
              </p>
            </Reveal>

            <Reveal delay={240} className="mt-10 flex flex-wrap gap-4">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle size={16} />
                Escribir por WhatsApp
                <ArrowUpRight size={14} />
              </a>
              <a
                href={phoneHref()}
                className="btn-outline"
                onClick={(e) => { if (!business.phoneNumber) e.preventDefault(); }}
              >
                <Phone size={15} />
                Llamar
              </a>
            </Reveal>

            <Reveal delay={300} className="mt-5 flex flex-wrap gap-4">
              <a
                href="#menu"
                onClick={(e) => { e.preventDefault(); document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" }); }}
                className="inline-flex items-center gap-2.5 text-[0.7rem] font-semibold tracking-[0.16em] uppercase text-[#F4EFE6]/78 hover:text-[#D9AE95] transition-colors font-[var(--font-ui)]"
              >
                <UtensilsCrossed size={15} />
                Consultar menú
              </a>
              <span className="text-[#F4EFE6]/20">|</span>
              <a
                href={business.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-[0.7rem] font-semibold tracking-[0.16em] uppercase text-[#F4EFE6]/78 hover:text-[#D9AE95] transition-colors font-[var(--font-ui)]"
              >
                <MapPin size={15} />
                Cómo llegar
              </a>
            </Reveal>

            <Reveal delay={340} className="mt-10">
              <p className="text-[0.6rem] font-bold tracking-[0.22em] uppercase text-[#F4EFE6]/42 font-[var(--font-ui)]">
                Redes sociales · Enlaces configurables
              </p>
              <div className="mt-4 flex items-center gap-4">
                <a
                  href={business.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram (enlace configurable)"
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 border border-[#F4EFE6]/20 text-[0.66rem] font-semibold tracking-[0.14em] uppercase text-[#F4EFE6]/75 hover:border-[#D9AE95] hover:text-[#D9AE95] transition-colors font-[var(--font-ui)]"
                >
                  <Instagram size={15} /> Instagram
                </a>
                <a
                  href={business.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook (enlace configurable)"
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 border border-[#F4EFE6]/20 text-[0.66rem] font-semibold tracking-[0.14em] uppercase text-[#F4EFE6]/75 hover:border-[#D9AE95] hover:text-[#D9AE95] transition-colors font-[var(--font-ui)]"
                >
                  <Facebook size={15} /> Facebook
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={180} className="lg:col-span-4 lg:col-start-9 lg:pt-4">
            <div className="border-t border-[#F4EFE6]/18 pt-8">
              <div className="flex items-center gap-3 text-[#D9AE95]">
                <Clock size={17} strokeWidth={1.5} />
                <span className="text-[0.62rem] font-bold tracking-[0.24em] uppercase font-[var(--font-ui)]">Horarios</span>
              </div>
              <div className="mt-7 space-y-6">
                {business.hours.map((row) => (
                  <div key={row.days} className="flex items-baseline justify-between gap-4 border-b border-[#F4EFE6]/10 pb-4">
                    <span className="text-[0.86rem] text-[#F4EFE6]/78 font-light">{row.days}</span>
                    <span className="text-[0.82rem] text-[#F4EFE6]/52 italic font-light">{row.time}</span>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex items-start gap-3 text-[#F4EFE6]/70">
                <MapPin size={17} strokeWidth={1.5} className="mt-0.5 text-[#D9AE95] shrink-0" />
                <div>
                  <p className="text-[0.6rem] font-bold tracking-[0.22em] uppercase text-[#F4EFE6]/45 mb-2 font-[var(--font-ui)]">Dirección</p>
                  <p className="text-[0.92rem] font-light leading-relaxed">
                    Juan Delgado y Carmen<br />La Habana, Cuba
                  </p>
                </div>
              </div>

              <div className="mt-8 flex items-start gap-3 text-[#F4EFE6]/58">
                <MessageCircle size={17} strokeWidth={1.5} className="mt-0.5 text-[#D9AE95] shrink-0" />
                <div>
                  <p className="text-[0.6rem] font-bold tracking-[0.22em] uppercase text-[#F4EFE6]/45 mb-2 font-[var(--font-ui)]">WhatsApp</p>
                  <p className="text-[0.92rem] font-light">{business.whatsappDisplay}</p>
                </div>
              </div>

              <div className="mt-8 flex items-start gap-3 text-[#F4EFE6]/58">
                <Phone size={17} strokeWidth={1.5} className="mt-0.5 text-[#D9AE95] shrink-0" />
                <div>
                  <p className="text-[0.6rem] font-bold tracking-[0.22em] uppercase text-[#F4EFE6]/45 mb-2 font-[var(--font-ui)]">Teléfono</p>
                  <p className="text-[0.92rem] font-light">{business.phoneDisplay}</p>
                </div>
              </div>

              <p className="mt-8 text-[0.72rem] leading-relaxed text-[#F4EFE6]/40 italic">
                {business.note}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
