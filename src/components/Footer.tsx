import { ArrowUp } from "lucide-react";
import { business } from "../data/business";

export function Footer() {
  return (
    <footer className="bg-[#241A15] text-[#F4EFE6]/58 border-t border-[#F4EFE6]/10">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 py-10 sm:py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-serif text-[1.55rem] tracking-[0.04em] text-[#F4EFE6] leading-none">
            {business.name} <span className="text-[#B86F50]">{business.nameAccent}</span>
          </p>
          <p className="mt-2 text-[0.62rem] font-semibold tracking-[0.24em] uppercase text-[#F4EFE6]/40 font-[var(--font-ui)]">
            Restaurante &amp; Cafetería · La Habana
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[0.66rem] tracking-[0.12em] uppercase font-[var(--font-ui)]">
          <a href="#nosotros" className="hover:text-[#F4EFE6] transition-colors">Nosotros</a>
          <a href="#menu" className="hover:text-[#F4EFE6] transition-colors">Menú</a>
          <a href="#galeria" className="hover:text-[#F4EFE6] transition-colors">Galería</a>
          <a href="#ubicacion" className="hover:text-[#F4EFE6] transition-colors">Ubicación</a>
          <a
            href="#inicio"
            aria-label="Volver arriba"
            className="inline-flex items-center justify-center w-9 h-9 border border-[#F4EFE6]/20 text-[#F4EFE6]/70 hover:bg-[#B86F50] hover:border-[#B86F50] hover:text-[#FFFDF8] transition-colors"
          >
            <ArrowUp size={15} />
          </a>
        </div>
      </div>
      <div className="border-t border-[#F4EFE6]/8">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 py-4 flex flex-col sm:flex-row justify-between gap-2 text-[0.66rem] text-[#F4EFE6]/35 font-light">
          <span>© {new Date().getFullYear()} {business.fullName}</span>
          <span>Demo conceptual · Contenido editable</span>
        </div>
      </div>
    </footer>
  );
}
