import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { business } from "../data/business";

const links = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Nuestro menú", href: "#menu" },
  { label: "Galería", href: "#galeria" },
  { label: "Ubicación", href: "#ubicacion" },
  { label: "Contacto", href: "#contacto" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onResize = () => { if (window.innerWidth >= 1024) setOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const solid = scrolled || open;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        solid
          ? "bg-[#F4EFE6]/96 backdrop-blur-md shadow-[0_1px_0_rgba(48,36,31,0.08)]"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-10 h-[72px] lg:h-[84px]">
        <a
          href="#inicio"
          onClick={(e) => { e.preventDefault(); go("#inicio"); }}
          className="relative z-10 flex flex-col leading-none group"
          aria-label={`${business.fullName} - inicio`}
        >
          <span
            className={`font-serif text-[1.35rem] sm:text-[1.65rem] font-semibold tracking-[0.04em] transition-colors duration-300 ${
              solid ? "text-[#30241F]" : "text-[#F4EFE6]"
            }`}
          >
            {business.name} <span className="text-[#B86F50]">{business.nameAccent}</span>
          </span>
          <span
            className={`mt-1 text-[0.56rem] font-semibold tracking-[0.28em] uppercase transition-colors duration-300 font-[var(--font-ui)] ${
              solid ? "text-[#68745A]" : "text-[#E8E0D3]/80"
            }`}
          >
            Restaurante &amp; Cafetería
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-7 xl:gap-9">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); go(link.href); }}
              className={`link-underline text-[0.69rem] font-semibold tracking-[0.14em] uppercase transition-colors duration-300 font-[var(--font-ui)] ${
                solid ? "text-[#30241F]/80 hover:text-[#30241F]" : "text-[#F4EFE6]/85 hover:text-[#F4EFE6]"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#menu"
            onClick={(e) => { e.preventDefault(); go("#menu"); }}
            className={`inline-flex items-center justify-center px-6 py-3 text-[0.66rem] font-bold tracking-[0.2em] uppercase border transition-all duration-300 font-[var(--font-ui)] ${
              solid
                ? "border-[#30241F] text-[#30241F] hover:bg-[#30241F] hover:text-[#F4EFE6]"
                : "border-[#F4EFE6]/60 text-[#F4EFE6] hover:bg-[#F4EFE6] hover:text-[#30241F]"
            }`}
          >
            Ver menú
          </a>
        </div>

        <button
          type="button"
          className={`lg:hidden relative z-10 inline-flex items-center justify-center w-11 h-11 -mr-2 transition-colors duration-300 ${
            solid ? "text-[#30241F]" : "text-[#F4EFE6]"
          }`}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
        </button>
      </nav>

      <div
        id="mobile-nav"
        className={`lg:hidden overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          open ? "max-h-[520px] border-t border-[#30241F]/10" : "max-h-0"
        } bg-[#F4EFE6]`}
      >
        <div className="px-6 py-8 flex flex-col gap-1">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); go(link.href); }}
              className="py-3 text-[0.76rem] font-semibold tracking-[0.14em] uppercase text-[#30241F]/80 hover:text-[#B86F50] transition-colors font-[var(--font-ui)]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#menu"
            onClick={(e) => { e.preventDefault(); go("#menu"); }}
            className="mt-4 inline-flex items-center justify-center self-start px-7 py-3.5 bg-[#30241F] text-[#F4EFE6] text-[0.66rem] font-bold tracking-[0.2em] uppercase font-[var(--font-ui)]"
          >
            Ver menú
          </a>
          <p className="mt-6 text-[0.72rem] text-[#68745A] tracking-wide">{business.addressShort}</p>
        </div>
      </div>
    </header>
  );
}
