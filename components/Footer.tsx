import Link from "next/link";
import { MapPin, Phone, Clock } from "lucide-react";
import { CLINIC } from "@/lib/clinic-config";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-gold/20 bg-gradient-to-b from-obsidian-card to-obsidian">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-3">
        <div>
          <p className="font-serif text-3xl font-semibold tracking-wide">
            <span className="text-white">{CLINIC.brandPrefix}</span>
            <span className="gold-text-gradient">{CLINIC.brandSuffix}</span>
          </p>
          <p className="font-script text-xl text-gold-soft">
            {CLINIC.doctorName}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            {CLINIC.tagline}. Atención moderna, cálida y resultados estéticos
            naturales para adultos y niños.
          </p>
        </div>

        <div className="space-y-3 text-sm text-slate-300">
          <p className="font-semibold text-gold-soft">Contacto y Ubicación</p>
          <p className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
            <span>
              {CLINIC.address.street}, {CLINIC.address.city},{" "}
              {CLINIC.address.state}
            </span>
          </p>
          <p className="flex items-center gap-2.5">
            <Phone className="h-4 w-4 shrink-0 text-gold" />
            <a
              href={`tel:${CLINIC.phoneInternational}`}
              className="hover:text-gold"
            >
              {CLINIC.phoneDisplay}
            </a>
          </p>
          <div className="flex items-start gap-2.5">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
            <div>
              {CLINIC.hours.map((h) => (
                <p key={h.days}>
                  {h.days}: {h.time}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-3 text-sm">
          <p className="font-semibold text-gold-soft">Enlaces Rápidos</p>
          <ul className="space-y-2 text-slate-300">
            <li>
              <Link href="/servicios" className="hover:text-gold">
                Tratamientos
              </Link>
            </li>
            <li>
              <Link href="/agendar" className="hover:text-gold">
                Agendar Cita
              </Link>
            </li>
            <li>
              <Link href="/consulta-online" className="hover:text-gold">
                Consulta Online
              </Link>
            </li>
            <li>
              <Link href="/nosotros" className="hover:text-gold">
                Sobre Nosotros
              </Link>
            </li>
            <li>
              <Link href="/contacto" className="hover:text-gold">
                Cómo Llegar
              </Link>
            </li>
          </ul>
          <a
            href={CLINIC.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold/35 px-4 py-2 text-xs font-medium text-gold-soft transition hover:bg-plum/40"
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
            {CLINIC.instagramHandle}
          </a>
        </div>
      </div>

      <div className="border-t border-gold/10 py-5 text-center text-xs text-slate-500">
        © 2026 {CLINIC.legalName}. Todos los derechos reservados.
      </div>
    </footer>
  );
}