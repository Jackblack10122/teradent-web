import Link from "next/link";
import {
  Sparkles,
  Calendar,
  Video,
  MapPin,
  ArrowRight,
  ShieldCheck,
  Star,
  Clock,
} from "lucide-react";
import { CLINIC, SERVICES } from "@/lib/clinic-config";

export default function HomePage() {
  return (
    <div>
      {/* Editorial Hero inspired by the TeraDent clinic aesthetic */}
      <section className="relative overflow-hidden border-b border-gold/20 bg-gradient-to-br from-obsidian via-[#170f24] to-plum/50">
        <div className="pointer-events-none absolute -right-24 top-10 h-[420px] w-[420px] rounded-full bg-plum-soft/25 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />

        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-obsidian/70 px-4 py-1.5 text-xs font-medium text-gold-soft backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              Puerto Ordaz • {CLINIC.address.street}
            </span>

            <h1 className="mt-6 font-serif text-5xl font-semibold leading-[1.08] text-white sm:text-6xl">
              Sonrisas que inspiran confianza en{" "}
              <span className="text-white">{CLINIC.brandPrefix}</span>
              <span className="gold-text-gradient">{CLINIC.brandSuffix}</span>
            </h1>

            <p className="font-script mt-3 text-3xl text-gold-soft">
              {CLINIC.doctorName}
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
              Odontología estética, ortodoncia y cuidado dental familiar en
              Puerto Ordaz. Reserva tu cita presencial en segundos o solicita
              una pre-evaluación online desde tu teléfono.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/agendar"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-plum to-plum-soft px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/50 ring-1 ring-gold/60 transition hover:brightness-110"
              >
                <Calendar className="h-4 w-4 text-gold-soft" />
                Agendar Cita Presencial
              </Link>
              <Link
                href="/consulta-online"
                className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-obsidian/70 px-7 py-3.5 text-sm font-semibold text-gold-soft transition hover:bg-plum/30"
              >
                <Video className="h-4 w-4 text-gold" />
                Consulta Online
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 text-xs text-slate-300">
              <span className="flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-gold text-gold" />
                Atención estética y familiar
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-gold" />
                Protocolos de bioseguridad
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-gold" />
                Agenda online sin esperas
              </span>
            </div>
          </div>

          {/* Signature Brand Card (ready to swap in real doctor/clinic photo later) */}
          <div className="md:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-gold/35 bg-gradient-to-b from-plum/40 via-obsidian-card to-obsidian p-8 shadow-2xl shadow-black/70">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-soft">
                Clínica Odontológica
              </p>
              <div className="mt-6 text-center py-6">
                <p className="font-serif text-5xl font-semibold tracking-wide">
                  <span className="text-white">{CLINIC.brandPrefix}</span>
                  <span className="gold-text-gradient">
                    {CLINIC.brandSuffix}
                  </span>
                </p>
                <p className="font-script mt-1 text-3xl text-gold-soft">
                  {CLINIC.doctorName}
                </p>
                <div className="mx-auto my-5 h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />
                <p className="text-sm text-slate-300">
                  Evaluaciones personalizadas, estética dental de vanguardia y
                  atención cercana para cada etapa de tu vida.
                </p>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-center text-xs">
                <div className="rounded-xl border border-gold/20 bg-obsidian/70 p-3">
                  <p className="font-semibold text-gold">Ubicación</p>
                  <p className="mt-1 text-slate-300">Calle Cachamay</p>
                </div>
                <div className="rounded-xl border border-gold/20 bg-obsidian/70 p-3">
                  <p className="font-semibold text-gold">WhatsApp</p>
                  <p className="mt-1 text-slate-300">{CLINIC.phoneDisplay}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              Especialidades
            </p>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-white">
              Tratamientos Diseñados para Ti
            </h2>
          </div>
          <Link
            href="/servicios"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold hover:text-gold-soft"
          >
            Ver todos los servicios <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <Link
              key={service.slug}
              href={`/servicios/${service.slug}`}
              className="group rounded-2xl border border-gold/20 bg-obsidian-card p-6 transition hover:border-gold/60 hover:bg-[#191326] hover:shadow-xl hover:shadow-plum/20"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-plum/40 px-3 py-1 text-xs font-medium text-gold-soft">
                  {service.duration}
                </span>
                <ArrowRight className="h-4 w-4 text-gold transition group-hover:translate-x-1" />
              </div>
              <h3 className="mt-4 font-serif text-2xl font-semibold text-white group-hover:text-gold-soft">
                {service.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {service.shortDesc}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Dual CTA Banner */}
      <section className="mx-auto max-w-6xl px-4">
        <div className="rounded-3xl border border-gold/30 bg-gradient-to-br from-plum/50 via-obsidian-card to-obsidian p-8 md:p-12">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
                Visítanos en Puerto Ordaz
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-white sm:text-4xl">
                ¿Listo para renovar tu sonrisa?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Te esperamos en {CLINIC.address.street}, {CLINIC.address.city}.
                Reserva directo en nuestra agenda digital o envíanos tu caso por
                Consulta Online.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <Link
                href="/agendar"
                className="rounded-full bg-gold px-6 py-3 text-sm font-bold text-obsidian transition hover:bg-gold-soft"
              >
                Reservar Horario
              </Link>
              <Link
                href="/contacto"
                className="inline-flex items-center gap-2 rounded-full border border-gold/45 px-6 py-3 text-sm font-semibold text-white hover:bg-plum/40"
              >
                <MapPin className="h-4 w-4 text-gold" />
                Ver Mapa
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}