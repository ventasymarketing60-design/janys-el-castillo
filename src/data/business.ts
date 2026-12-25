export const business = {
  name: "JANY'S",
  nameAccent: "EL CASTILLO",
  nameSuffix: "RESTAURANTE & CAFETERÍA",
  fullName: "Jany's El Castillo",
  tagline: "El placer de compartir una buena comida.",
  subtitle:
    "Sabores, buenos momentos y una experiencia para disfrutar en cada visita.",
  address: "Juan Delgado y Carmen, La Habana, Cuba",
  addressShort: "Juan Delgado y Carmen, La Habana",
  mapDirectionsUrl:
    "https://www.google.com/maps/dir//Juan+Delgado,+%26+Carmen,+La+Habana,+Cuba/data=!4m6!4m5!1m1!4e2!1m2!1m1!1s0x88cd7b0079ae61b3:0x829cf9fbc31c3651",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Juan+Delgado+y+Carmen,+La+Habana,+Cuba&output=embed",
  // Datos configurables (sustituir con los datos reales del negocio)
  whatsappNumber: "", // Ej: "535XXXXXXXX"
  whatsappDisplay: "+53 5 XXX XXXX",
  whatsappMessage:
    "Hola, me gustaría conocer más sobre Jany's El Castillo y su menú.",
  phoneNumber: "", // Ej: "+535XXXXXXXX"
  phoneDisplay: "+53 5 XXX XXXX",
  instagramUrl: "https://instagram.com/", // sustituir por el perfil real
  facebookUrl: "https://facebook.com/", // sustituir por el perfil real
  hours: [
    { days: "Lunes a Viernes", time: "Horario por confirmar" },
    { days: "Sábados y Domingos", time: "Horario por confirmar" },
  ],
  note: "Horarios, precios y contacto sujetos a confirmación por el negocio.",
} as const;

export type Business = typeof business;
