import type { Metadata } from "next";
import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  CreditCard,
} from "lucide-react";
import { CLINIC } from "@/lib/clinic-config";

export const metadata: Metadata = {
  title: "Ubicación y Contacto",
  description: `Dirección, horarios, teléfono y mapa de ${CLINIC.legalName} en Calle Cachamay, Puerto Ordaz.`,
};

export default function ContactoPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
        Encuéntranos en Puerto Ordaz
      </p>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-white sm:text-5xl">
        Ubicación y Contacto
      </h1>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <div className="space-y-6 rounded-2xl border border-gold/25 bg-obsidian-card p-7">
          <div className="flex items-start gap-3">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" />
            <div>
              <p className="font-semibold text-gold-soft">Dirección</p>
              <p className="text-sm text-slate-300">
                {CLINIC.address.street}, {CLINIC.address.city},{" "}
                {CLINIC.address.state} {CLINIC.address.postalCode}
              </p>
              <a
                href={CLINIC.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-xs font-semibold text-gold underline underline-offset-4"
              >
                Abrir ruta en Google Maps
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="mt-1 h-5 w-5 shrink-0 text-gold" />
            <div>
              <p className="font-semibold text-gold-soft">
                Horarios de Atención
              </p>
              {CLINIC.hours.map((h) => (
                <p key={h.days} className="text-sm text-slate-300">
                  {h.days}: {h.time}
                </p>
              ))}
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="mt-1 h-5 w-5 shrink-0 text-gold" />
            <div>
              <p className="font-semibold text-gold-soft">
                Teléfono / WhatsApp
              </p>
              <p className="text-sm text-slate-300">{CLINIC.phoneDisplay}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CreditCard className="mt-1 h-5 w-5 shrink-0 text-gold" />
            <div>
              <p className="font-semibold text-gold-soft">Métodos de Pago</p>
              <p className="text-sm text-slate-300">
                {CLINIC.paymentMethods.join(" • ")}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={`https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(
                "Hola TeraDent, quisiera más información sobre sus servicios."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-plum to-plum-soft px-5 py-2.5 text-sm font-semibold text-white ring-1 ring-gold/50 hover:brightness-110"
            >
              <MessageCircle className="h-4 w-4 text-gold-soft" />
              Escribir por WhatsApp
            </a>
            <a
              href={CLINIC.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-gold/45 px-5 py-2.5 text-sm font-semibold text-gold-soft hover:bg-plum/30"
            >
              <svg
                className="h-4 w-4 text-gold"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              Instagram
            </a>
          </div>
        </div>

        <div className="min-h-[400px] overflow-hidden rounded-2xl border border-gold/25 bg-obsidian-card">
          <iframe
            title="Mapa de TeraDent Od. Antonio Terán"
            src={`https://www.google.com/maps?q=${CLINIC.address.lat},${CLINIC.address.lng}&z=17&output=embed`}
            className="h-full min-h-[400px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}