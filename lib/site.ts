// Datos generales del centro. Cambia aquí y se actualiza en toda la web.
export const site = {
  name: "Maxilo Aesthetic Implants",
  doctor: "Dra. Celia Hernández Mauricio",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://maxiloaestheticimplants.com",
  email: "dracelia.maxiloestetica@gmail.com",
  phones: ["(829) 657-2217", "(829) 371-0276"],
  whatsapp: "18296572217",
  // Datos para transferencia bancaria (se muestran en el paso 4 de la agenda)
  bank: {
    holder: "Edelmira Celia Hernández Mauricio",
    name: "Banco Popular Dominicano",
    accounts: [
      { cur: "RD$", number: "807870399" },
      { cur: "US$", number: "813932191" },
    ],
  },
  // Apps para pagar desde el extranjero (depositan en la cuenta en pesos)
  remit: [
    { name: "Wise", url: "https://wise.com/" },
    { name: "Remitly", url: "https://remit.ly/us/en/dominican-republic/pricing" },
    { name: "Western Union", url: "https://www.westernunion.com/us/en/providers/banco-popular.html" },
  ],
  maps: "https://share.google/jq0Id5rWFLBov2GvE",
  // Search Console (propiedad de prefijo https://maxiloaestheticimplants.com/): pegar aquí el código de la etiqueta HTML.
  googleVerification: "MkfAjtHxjzXAiHblUACiqrMqcuEWWopwNZGoEvqVaN4",
  address: {
    // Igual que en el perfil de Google (4 dic 2026): Blvd. Turístico del Atlántico, Las Terrenas 32000
    street: "Blvd. Turístico del Atlántico, Sector La Ceiba",
    locality: "Las Terrenas",
    region: "Samaná",
    postalCode: "32000",
    country: "DO",
  },
  // Coordenadas del perfil de Google Maps (4 dic 2026)
  geo: { lat: 19.3068739, lng: -69.5523154 },
  // Perfiles oficiales (datos estructurados para Google). Clínica / doctora.
  social: {
    instagram: "https://www.instagram.com/maxiloaesthetic.ch/",
    facebook: "https://www.facebook.com/DraCeliaHernandezCBMF/",
    doctorInstagram: "https://www.instagram.com/draceliamaxilofacial/",
  },
};

// Ficha «Antes de su consulta» en «Mi cita» (9 dic 2026). Se activa cuando el Apps Script del centro tenga la versión
// nueva (docs/apps-script/Code.gs con la hoja de pacientes); con la versión anterior, la ficha no se podría guardar.
export const patientSheet = { ficha: false };

export const locales = ["es", "en", "fr", "it", "de"] as const;
export type Locale = (typeof locales)[number];
// Formato de fechas y números de cada idioma
export const intlLocale = (lang: Locale) => (lang === "es" ? "es-DO" : lang === "fr" ? "fr-FR" : lang === "it" ? "it-IT" : lang === "de" ? "de-DE" : "en-US");
// "en Las Terrenas" en el título de cada página
export const inTown = (lang: Locale) => (lang === "es" ? "en Las Terrenas" : lang === "fr" ? "à Las Terrenas" : lang === "it" ? "a Las Terrenas" : "in Las Terrenas");
export const langNames: Record<Locale, string> = { es: "Español", en: "English", fr: "Français", it: "Italiano", de: "Deutsch" };

// Idiomas cuyo mensaje a la clínica llega en español (la clínica no lee francés, italiano ni alemán)
export const msgInSpanish = (lang: Locale) => lang === "fr" || lang === "it" || lang === "de";

export function waLink(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

// Spa del segundo nivel (marca propia, reservas aparte)
export const spa = {
  name: "Terrenas Massage",
  wa: "18293710276",
  instagram: "https://www.instagram.com/terrenasmassage/",
  email: "terrenasmassagerd@gmail.com",
  url: "https://terrenasmassage.com",
};

// Reservas del spa en SU web (los clientes reservan allí, no por WhatsApp). Rutas de su web: /es/reservar, /en/book, /fr/reserver.
const spaBookPath: Record<string, string> = { es: "/es/reservar", en: "/en/book", fr: "/fr/reserver", de: "/en/book" };
export const spaBook = (lang: string, where = "card") =>
  `${spa.url}${spaBookPath[lang] ?? "/es/reservar"}?utm_source=maxiloaestheticimplants&utm_medium=referral&utm_campaign=${where}`;

export const spaWa = (msg: string) => `https://wa.me/${spa.wa}?text=${encodeURIComponent(msg)}`;

// Centros donde atiende la doctora. El principal tiene agenda propia; en los demás atiende por cita (el paciente elige el día y se confirma la hora).
// Centros recomendados para hacerse la radiografía panorámica (implantes, cordales, lesiones de la boca).
// Datos de la doctora (15 nov 2026). "maps" = enlace de Google Maps de cada centro (compartido por Omar).
export const xrayCenters: { name: string; area: string; phone?: string; wa?: string; email?: string; maps?: string }[] = [
  { name: "Odontohealth Consultorio Dental", area: "Las Terrenas", phone: "(809) 240-9530", maps: "https://share.google/QjD7Ie7LHTCKke4iL" },
  { name: "Odontium", area: "Samaná", phone: "(809) 538-0011", maps: "https://share.google/HK1KFFnEGyZBAyTjd" },
  { name: "Aponte Radio 3D Imágenes Diagnósticas", area: "Nagua", phone: "(809) 723-6855", maps: "https://share.google/jSlqxcOdyoZlGj5eF" },
];

export const centers = [
  { id: "maxilo", name: "Maxilo Aesthetic Implants", town: "Las Terrenas", main: true },
  { id: "cmes", name: "Centro Médico de Especialidades Samaná", town: "Samaná", main: false },
  { id: "moya", name: "Clínica Rudy Moya", town: "Sánchez", main: false },
  { id: "rdj", name: "Centro Médico de Ginecología, Obstetricia y Especialidades Doctores Rodríguez y de Jesús", town: "Sánchez", main: false },
] as const;

// Agencia que diseñó la web (crédito en el pie). Cuando exista su web, poner la dirección en `url`.
export const agency: { name: string; url: string | null } = { name: "Efecto Marketing", url: null };

// Medición para anuncios (SEM, 25 nov 2026). Vacíos = no se carga nada y no sale el aviso de cookies.
// ga4: "G-XXXXXXX" · googleAds: "AW-XXXXXXXXX" · adsLabels: etiquetas de conversión de Google Ads · metaPixel: id numérico.
export const tracking = {
  ga4: "",
  googleAds: "",
  adsLabels: { booking: "", contact: "" },
  metaPixel: "",
};

// Logos de las sociedades de la doctora (Omar asume el uso, 2 dic 2026). Archivo en public/instituciones/.
// Si una sigla no tiene logo, la tarjeta muestra la sigla en letra de la marca.
// Versiones monocromas (pizarra) hechas a partir de los logos que envió Omar, que eran de baja calidad.
export const institutionLogos: Record<string, { src: string; w: number; h: number }> = {
  SODOCIBUMAX: { src: "/instituciones/sodocibumax.png", w: 546, h: 500 },
  SDIO: { src: "/instituciones/sdio.png", w: 838, h: 420 },
  CDO: { src: "/instituciones/cdo.png", w: 544, h: 125 },
  "SECOM CyC": { src: "/instituciones/secom-cyc.png", w: 503, h: 500 },
};
