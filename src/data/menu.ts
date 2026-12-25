export type MenuCategory =
  | "Pizzas"
  | "Platos principales"
  | "Entrantes"
  | "Hamburguesas"
  | "Bocadillos"
  | "Bebidas"
  | "Postres"
  | "Especialidades";

export interface MenuItem {
  id: string;
  category: MenuCategory;
  name: string;
  description: string;
  price: string;
  image: string;
  alt: string;
  note?: string;
}

export const menuCategories: { id: MenuCategory; label: string; hint: string }[] = [
  { id: "Pizzas", label: "Pizzas", hint: "La referencia más recordada de la casa" },
  { id: "Platos principales", label: "Platos principales", hint: "Sabores para compartir en la mesa" },
  { id: "Entrantes", label: "Entrantes", hint: "Para abrir el apetito" },
  { id: "Hamburguesas", label: "Hamburguesas", hint: "Jugosas y hechas al momento" },
  { id: "Bocadillos", label: "Bocadillos", hint: "Un bocado siempre bienvenido" },
  { id: "Bebidas", label: "Bebidas", hint: "Para acompañar cada momento" },
  { id: "Postres", label: "Postres", hint: "El cierre perfecto" },
  { id: "Especialidades", label: "Especialidades", hint: "Selección destacada" },
];

/**
 * CONTENIDO DE DEMOSTRACIÓN.
 * Las categorías son una propuesta de organización, no confirmación del menú actual.
 * "Pizzas" se incluye como ejemplo visual provisional por referencia histórica conocida.
 * Sustituir nombres, descripciones, precios, fotos y disponibilidad por la carta real.
 */
export const menuItems: MenuItem[] = [
  // Pizzas (referencia histórica conocida; contenido provisional)
  {
    id: "p1",
    category: "Pizzas",
    name: "Pizza de la Casa",
    description: "Masa dorada, salsa de tomate y el toque casero que invita a repetir.",
    price: "Precio por confirmar",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80",
    alt: "Pizza artesanal recién horneada servida en mesa",
    note: "Ejemplo visual",
  },
  {
    id: "p2",
    category: "Pizzas",
    name: "Pizza Mixta",
    description: "Generosa, sabrosa y perfecta para compartir entre amigos.",
    price: "Precio por confirmar",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=80",
    alt: "Pizza mixta con ingredientes frescos",
    note: "Ejemplo visual",
  },
  {
    id: "p3",
    category: "Pizzas",
    name: "Pizza Clásica",
    description: "Sencilla, bien hecha y con ese sabor de siempre.",
    price: "Precio por confirmar",
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1200&q=80",
    alt: "Pizza clásica con queso fundido",
    note: "Ejemplo visual",
  },

  // Platos principales
  {
    id: "m1",
    category: "Platos principales",
    name: "Plato Principal de la Casa",
    description: "Una propuesta abundante, bien servida y pensada para disfrutar sin prisa.",
    price: "Precio por confirmar",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80",
    alt: "Plato principal servido en mesa con presentación cuidada",
    note: "Ejemplo visual",
  },
  {
    id: "m2",
    category: "Platos principales",
    name: "Especialidad del Día",
    description: "Cocina cercana con sabor honesto y presentación cuidada.",
    price: "Precio por confirmar",
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1200&q=80",
    alt: "Plato de cocina servido con guarnición",
    note: "Ejemplo visual",
  },

  // Entrantes
  {
    id: "e1",
    category: "Entrantes",
    name: "Entrante para Compartir",
    description: "El comienzo ideal para una buena sobremesa.",
    price: "Precio por confirmar",
    image:
      "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=1200&q=80",
    alt: "Entrante servido para compartir en la mesa",
    note: "Ejemplo visual",
  },
  {
    id: "e2",
    category: "Entrantes",
    name: "Aperitivo de la Casa",
    description: "Ligero, sabroso y perfecto antes del plato principal.",
    price: "Precio por confirmar",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
    alt: "Aperitivo variado con presentación atractiva",
    note: "Ejemplo visual",
  },

  // Hamburguesas
  {
    id: "h1",
    category: "Hamburguesas",
    name: "Hamburguesa Clásica",
    description: "Pan suave, carne jugosa y el equilibrio justo en cada bocado.",
    price: "Precio por confirmar",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80",
    alt: "Hamburguesa clásica servida con acompañamiento",
    note: "Ejemplo visual",
  },
  {
    id: "h2",
    category: "Hamburguesas",
    name: "Hamburguesa Especial",
    description: "Más sabor, más carácter y una combinación que conquista.",
    price: "Precio por confirmar",
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=80",
    alt: "Hamburguesa especial con queso y vegetales frescos",
    note: "Ejemplo visual",
  },

  // Bocadillos
  {
    id: "b1",
    category: "Bocadillos",
    name: "Bocadillo Clásico",
    description: "Sencillo, bien preparado y perfecto para cualquier momento.",
    price: "Precio por confirmar",
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=1200&q=80",
    alt: "Bocadillo recién preparado en pan crujiente",
    note: "Ejemplo visual",
  },
  {
    id: "b2",
    category: "Bocadillos",
    name: "Bocadillo de la Casa",
    description: "Un clásico de siempre, servido con generosidad.",
    price: "Precio por confirmar",
    image:
      "https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&w=1200&q=80",
    alt: "Sándwich servido en plato con guarnición",
    note: "Ejemplo visual",
  },

  // Bebidas
  {
    id: "dr1",
    category: "Bebidas",
    name: "Bebida Natural",
    description: "Fresca y ligera, ideal para acompañar tu comida.",
    price: "Precio por confirmar",
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1200&q=80",
    alt: "Bebida natural servida con hielo",
    note: "Ejemplo visual",
  },
  {
    id: "dr2",
    category: "Bebidas",
    name: "Batido / Refresco",
    description: "Una opción refrescante para cualquier momento del día.",
    price: "Precio por confirmar",
    image:
      "https://images.unsplash.com/photo-1638176066666-ffb2f013c7dd?auto=format&fit=crop&w=1200&q=80",
    alt: "Batido cremoso servido en vaso alto",
    note: "Ejemplo visual",
  },

  // Postres
  {
    id: "po1",
    category: "Postres",
    name: "Postre del Día",
    description: "Un dulce final para cerrar la experiencia con una sonrisa.",
    price: "Precio por confirmar",
    image:
      "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1200&q=80",
    alt: "Porción de postre artesanal servida en plato",
    note: "Ejemplo visual",
  },
  {
    id: "po2",
    category: "Postres",
    name: "Dulce Casero",
    description: "Sabor cercano, textura suave y el capricho perfecto.",
    price: "Precio por confirmar",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1200&q=80",
    alt: "Postre cremoso servido en copa",
    note: "Ejemplo visual",
  },

  // Especialidades
  {
    id: "s1",
    category: "Especialidades",
    name: "La Pizza del Castillo",
    description:
      "Nuestra propuesta insignia de demostración: masa dorada, ingredientes generosos y ese sabor que se recuerda.",
    price: "Precio por confirmar",
    image:
      "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=1400&q=80",
    alt: "Pizza artesanal con ingredientes abundantes recién salida del horno",
    note: "Ejemplo destacado",
  },
  {
    id: "s2",
    category: "Especialidades",
    name: "La Mesa para Compartir",
    description:
      "Una combinación pensada para reuniones, conversaciones largas y buen apetito.",
    price: "Precio por confirmar",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=80",
    alt: "Mesa con platos servidos listos para compartir",
    note: "Ejemplo destacado",
  },
];

export const specialtyItems = menuItems.filter((i) => i.category === "Especialidades");
