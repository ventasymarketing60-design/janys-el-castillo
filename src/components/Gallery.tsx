import { useEffect, useState } from "react";
import { Maximize2, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Reveal } from "./Reveal";

interface GalleryPhoto {
  src: string;
  alt: string;
  caption: string;
  span: string;
  ratio: string;
  delay: number;
}

/**
 * NOTA: Fotos de referencia gastronómica/ambiente para la demo.
 * Prioridad: reemplazar por fotografías reales de Jany's El Castillo
 * (platos, pizzas, interior, ambiente). Ver public/images/README.md
 */
const photos: GalleryPhoto[] = [
  {
    src: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1400&q=80",
    alt: "Pizza artesanal recién horneada, protagonista en la mesa",
    caption: "La pizza, siempre protagonista",
    span: "md:col-span-7 md:row-span-2",
    ratio: "aspect-[4/3] md:aspect-auto md:h-full",
    delay: 0,
  },
  {
    src: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80",
    alt: "Plato principal servido con cuidado en mesa de restaurante",
    caption: "Platos con carácter",
    span: "md:col-span-5",
    ratio: "aspect-[5/4] md:aspect-[5/4.3]",
    delay: 90,
  },
  {
    src: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1000&q=80",
    alt: "Hamburguesa gourmet con ingredientes frescos",
    caption: "Para antojarse",
    span: "md:col-span-5",
    ratio: "aspect-[5/4] md:aspect-[5/4.3]",
    delay: 160,
  },
  {
    src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80",
    alt: "Ambiente acogedor de restaurante con mesas y luz cálida",
    caption: "Un ambiente para quedarse",
    span: "md:col-span-4",
    ratio: "aspect-[4/3]",
    delay: 60,
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80",
    alt: "Mesa con platos servidos listos para compartir",
    caption: "Momentos para compartir",
    span: "md:col-span-4",
    ratio: "aspect-[4/3]",
    delay: 140,
  },
  {
    src: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=1000&q=80",
    alt: "Plato de comida con presentación apetitosa",
    caption: "Sabor en cada detalle",
    span: "md:col-span-4",
    ratio: "aspect-[4/3]",
    delay: 220,
  },
  {
    src: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1400&q=80",
    alt: "Plato de cocina servido con guarnición y presentación cuidada",
    caption: "Cocina para disfrutar",
    span: "md:col-span-6",
    ratio: "aspect-[16/10]",
    delay: 80,
  },
  {
    src: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1400&q=80",
    alt: "Interior de cafetería restaurante con mesas de madera y luz natural",
    caption: "Tu mesa te espera",
    span: "md:col-span-6",
    ratio: "aspect-[16/10]",
    delay: 180,
  },
];

export function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const step = (delta: number) => {
    setLightbox((prev) => (prev === null ? null : (prev + delta + photos.length) % photos.length));
  };

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  return (
    <section id="galeria" className="section-pad bg-[#F4EFE6]">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <Reveal>
              <p className="eyebrow mb-6">Galería</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="font-serif text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1] text-[#30241F]">
                El sabor también{" "}
                <span className="italic text-[#B86F50] font-normal">entra por los ojos.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={140}>
            <p className="text-[0.88rem] leading-[1.8] text-[#30241F]/62 font-light max-w-[340px]">
              Galería de demostración con estética gastronómica. Lista para incorporar las fotos reales
              del restaurante y sus platos.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 lg:gap-6 md:auto-rows-[230px] lg:auto-rows-[280px]">
          {photos.map((photo, index) => (
            <Reveal
              key={photo.src}
              delay={photo.delay}
              className={`${photo.span} img-reveal group relative bg-[#E8E0D3]`}
            >
              <button
                type="button"
                onClick={() => setLightbox(index)}
                className="block w-full h-full text-left focus-visible:outline-2 focus-visible:outline-offset-2"
                aria-label={`Ampliar imagen: ${photo.caption}`}
              >
                <div className={`${photo.ratio} w-full h-full`}>
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="h-full w-full object-cover transition-transform duration-700"
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={900}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#30241F]/70 via-[#30241F]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  <span className="font-serif italic text-[1.35rem] text-[#F4EFE6]">{photo.caption}</span>
                  <span className="text-[#F4EFE6]/80 shrink-0"><Maximize2 size={16} /></span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] bg-[#1c1613]/96 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Visor de galería"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            className="absolute top-5 right-5 text-[#F4EFE6]/80 hover:text-[#F4EFE6] p-2"
            aria-label="Cerrar"
          >
            <X size={28} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); step(-1); }}
            className="absolute left-3 sm:left-8 text-[#F4EFE6]/80 hover:text-[#F4EFE6] p-2"
            aria-label="Imagen anterior"
          >
            <ChevronLeft size={32} strokeWidth={1.5} />
          </button>
          <figure className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={photos[lightbox].src}
              alt={photos[lightbox].alt}
              className="w-full max-h-[76vh] object-contain"
            />
            <figcaption className="mt-4 text-center font-serif italic text-[1.3rem] text-[#F4EFE6]/80">
              {photos[lightbox].caption}
              <span className="ml-4 font-sans not-italic text-[0.66rem] tracking-[0.2em] text-[#F4EFE6]/45 font-[var(--font-ui)]">
                {String(lightbox + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
              </span>
            </figcaption>
          </figure>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); step(1); }}
            className="absolute right-3 sm:right-8 text-[#F4EFE6]/80 hover:text-[#F4EFE6] p-2"
            aria-label="Imagen siguiente"
          >
            <ChevronRight size={32} strokeWidth={1.5} />
          </button>
        </div>
      )}
    </section>
  );
}
