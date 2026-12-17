export const CLINIC = {
  brandName: "TeraDent",
  brandPrefix: "Tera",
  brandSuffix: "Dent",
  legalName: "TeraDent | Od. Antonio Terán",
  doctorName: "Od. Antonio Terán",
  tagline: "Odontología Estética, Familiar y Especializada en Puerto Ordaz",
  siteUrl: "https://teradentpzo.com", // Update once domain is purchased
  phoneDisplay: "0414-982-1780",
  phoneInternational: "+584149821780",
  whatsappNumber: "584149821780", // Replace if secretary uses a different number
  instagramHandle: "@od.antonioteran", // Update with exact Instagram handle
  instagramUrl: "https://www.instagram.com/od.antonioteran",
  calUsername: "teradent", // Match your free Cal.com username
  address: {
    street: "C.C. Mamy, 1er piso, local 43, Alta Vista", // Add building/office number once confirmed
    city: "Puerto Ordaz, Ciudad Guayana",
    state: "Bolívar",
    postalCode: "8050",
    country: "VE",
    mapsUrl:
      "https://www.google.com/maps/place/TERADENT+OD+ANTONIO+TOVAR+F.P./@8.2974608,-62.7299239,17z",
    lat: 8.2974608,
    lng: -62.7299239,
  },
  hours: [
    { days: "Lunes a Viernes", time: "8:00 AM – 5:00 PM" },
    { days: "Sábados", time: "8:30 AM – 1:00 PM (Previa Cita)" },
  ],
  paymentMethods: [
    "Pago Móvil",
    "Efectivo (USD / Bs.)",
    "Zelle",
    "Planes de financiamiento (previa evaluación)",
  ],
} as const;

export interface DentalService {
  slug: string;
  name: string;
  shortDesc: string;
  duration: string;
  calEventSlug: string;
  seoKeywords: string[];
  highlights: string[];
}

export const SERVICES: DentalService[] = [
  {
    slug: "diseno-de-sonrisa",
    name: "Diseño de Sonrisa",
    shortDesc:
      "Carillas estéticas y armonización dental diseñadas a medida para resaltar tus rasgos naturales.",
    duration: "45 min evaluación",
    calEventSlug: "evaluacion-estetica",
    seoKeywords: [
      "diseño de sonrisa Puerto Ordaz",
      "carillas dentales Ciudad Guayana",
    ],
    highlights: [
      "Evaluación fotográfica y planificación personalizada",
      "Acabado natural con materiales de alta estética",
      "Presupuesto claro antes de comenzar",
    ],
  },
  {
    slug: "ortodoncia",
    name: "Ortodoncia",
    shortDesc:
      "Corrección de mordida y alineación dental para jóvenes y adultos con controles puntuales.",
    duration: "45 min evaluación",
    calEventSlug: "ortodoncia",
    seoKeywords: ["ortodoncia Puerto Ordaz", "brackets Ciudad Guayana"],
    highlights: [
      "Diagnóstico completo de mordida y alineación",
      "Opciones metálicas y estéticas",
      "Seguimiento mensual sin largas esperas",
    ],
  },
  {
    slug: "blanqueamiento-dental",
    name: "Blanqueamiento Dental",
    shortDesc:
      "Aclaramiento profesional seguro en consultorio con cuidado especial para dientes sensibles.",
    duration: "60 min",
    calEventSlug: "blanqueamiento",
    seoKeywords: [
      "blanqueamiento dental Puerto Ordaz",
      "aclaramiento dental Bolívar",
    ],
    highlights: [
      "Resultados visibles desde la primera sesión",
      "Protocolo protector contra la sensibilidad",
      "Supervisión odontológica directa",
    ],
  },
  {
    slug: "limpieza-y-profilaxis",
    name: "Limpieza Dental y Prevención",
    shortDesc:
      "Profilaxis con ultrasonido, eliminación de sarro y control preventivo para adultos y niños.",
    duration: "30 min",
    calEventSlug: "limpieza-dental",
    seoKeywords: [
      "limpieza dental Puerto Ordaz",
      "odontólogo Calle Cachamay",
      "odontología familiar Puerto Ordaz",
    ],
    highlights: [
      "Limpieza profunda con ultrasonido sin dolor",
      "Revisión integral de encías y caries",
      "Atención amable para toda la familia",
    ],
  },
  {
    slug: "implantes-y-rehabilitacion",
    name: "Implantes y Rehabilitación",
    shortDesc:
      "Coronas, prótesis e implantes para recuperar la seguridad al hablar, masticar y sonreír.",
    duration: "45 min evaluación",
    calEventSlug: "rehabilitacion",
    seoKeywords: [
      "implantes dentales Puerto Ordaz",
      "prótesis dentales Ciudad Guayana",
    ],
    highlights: [
      "Materiales biocompatibles y duraderos",
      "Planificación clínica paso a paso",
      "Restauración funcional y estética",
    ],
  },
  {
    slug: "urgencias-odontologicas",
    name: "Urgencias Odontológicas",
    shortDesc:
      "Atención prioritaria para dolor dental agudo, fracturas, sensibilidad intensa o inflamación.",
    duration: "30 min",
    calEventSlug: "urgencia",
    seoKeywords: [
      "emergencia dental Puerto Ordaz",
      "dolor de muela odontólogo Puerto Ordaz",
    ],
    highlights: [
      "Alivio rápido del dolor y diagnóstico inmediato",
      "Coordinación directa por WhatsApp",
      "Plan de solución definitiva",
    ],
  },
];