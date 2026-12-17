import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { CLINIC, SERVICES } from "@/lib/clinic-config";

export const metadata: Metadata = {
  title: "Servicios Odontológicos",
  description: `Conoce los tratamientos de ${CLINIC.brandName} en Puerto Ordaz: diseño de sonrisa, ortodoncia, blanqueamiento, limpiezas e implantes.`,
};

export default function ServiciosPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
          Catálogo Clínico
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-white sm:text-5xl">
          Servicios Odontológicos en Puerto Ordaz
        </h1>
        <p className="mt-3 text-slate-300">
          Cada plan se adapta a tu diagnóstico clínico y objetivos estéticos.
          Selecciona un tratamiento para ver detalles y agendar tu evaluación.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {SERVICES.map((service) => (
          <div
            key={service.slug}
            className="flex flex-col justify-between rounded-2xl border border-gold/20 bg-obsidian-card p-7"
          >
            <div>
              <span className="rounded-full bg-plum/40 px-3 py-1 text-xs font-medium text-gold-soft">
                {service.duration}
              </span>
              <h2 className="mt-4 font-serif text-3xl font-semibold text-white">
                {service.name}
              </h2>
              <p className="mt-2 text-sm text-slate-300">{service.shortDesc}</p>
              <ul className="mt-5 space-y-2 text-sm text-slate-300">
                {service.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-gold/10 pt-4">
              <Link
                href={`/servicios/${service.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold hover:text-gold-soft"
              >
                Ver detalles <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/agendar"
                className="ml-auto rounded-full bg-gradient-to-r from-plum to-plum-soft px-4 py-2 text-xs font-semibold text-white ring-1 ring-gold/45 hover:brightness-110"
              >
                Agendar este servicio
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}