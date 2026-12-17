import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Great_Vibes,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { CLINIC } from "@/lib/clinic-config";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatAssistant from "@/components/ChatAssistant";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-great-vibes",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL(CLINIC.siteUrl),
  title: {
    default: `${CLINIC.legalName} | Odontólogo en Puerto Ordaz`,
    template: `%s | ${CLINIC.brandName} Puerto Ordaz`,
  },
  description:
    "Clínica odontológica en Calle Cachamay, Puerto Ordaz. Diseño de sonrisa, ortodoncia, blanqueamiento, limpiezas y consulta online con el Od. Antonio Terán.",
  keywords: [
    "odontólogo Puerto Ordaz",
    "clínica dental Ciudad Guayana",
    "TeraDent",
    "Od. Antonio Terán",
    "diseño de sonrisa Puerto Ordaz",
    "ortodoncia Puerto Ordaz",
  ],
  openGraph: {
    type: "website",
    locale: "es_VE",
    siteName: CLINIC.brandName,
    title: `${CLINIC.legalName} | Odontología en Puerto Ordaz`,
    description:
      "Agenda tu cita presencial o solicita tu pre-evaluación dental online.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const dentistSchema = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: CLINIC.legalName,
    url: CLINIC.siteUrl,
    telephone: CLINIC.phoneInternational,
    sameAs: [CLINIC.instagramUrl, CLINIC.address.mapsUrl],
    address: {
      "@type": "PostalAddress",
      streetAddress: CLINIC.address.street,
      addressLocality: "Puerto Ordaz",
      addressRegion: CLINIC.address.state,
      postalCode: CLINIC.address.postalCode,
      addressCountry: CLINIC.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: CLINIC.address.lat,
      longitude: CLINIC.address.lng,
    },
  };

  return (
    <html
      lang="es"
      className={`${cormorant.variable} ${greatVibes.variable} ${jakarta.variable}`}
    >
      <body className="min-h-screen bg-obsidian text-slate-100 antialiased selection:bg-plum selection:text-gold-soft">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(dentistSchema) }}
        />
        <Navbar />
        <main className="pt-20">{children}</main>
        <Footer />
        <ChatAssistant />
      </body>
    </html>
  );
}