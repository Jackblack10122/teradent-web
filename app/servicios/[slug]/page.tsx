import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, CheckCircle2, Video } from "lucide-react";
import { CLINIC, SERVICES } from "@/lib/clinic-config";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: `${service.name} en Puerto Ordaz`,
    description: `${service.shortDesc} Agenda tu cita en ${CLINIC.legalName}, Calle Cachamay, Puerto Ordaz.`,
    keywords: service.seoKeywords,
  };
}

export default async function ServicioDetallePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <section className="mx-auto max-w-4xl px-4 py-14">
      <Link
        href="/servicios"
        className="inline-flex items-center gap-2 text-sm text-gold hover:text-gold-soft"
      >
        <ArrowLeft className="h-4 w-4" /> Volver a servicios
      </Link>

      <div className="mt-6 rounded-3xl border border-gold/25 bg-obsidian-card p-8 md:p-10">
        <span className="rounded-full bg-plum/40 px-3.5 py-1 text-xs font-medium text-gold-soft">
          Duración estimada: {service.duration}
        </span>
        <h1 className="mt-4 font-serif text-4xl font-semibold text-white sm:text-5xl">
          {service.name} en Puerto Ordaz
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-300">
          {service.shortDesc}
        </p>

        <div className="mt-8 border-t border-gold/15 pt-6">
          <h2 className="font-serif text-2xl font-semibold text-gold-soft">
            ¿Qué incluye tu atención en {CLINIC.brandName}?
          </h2>
          <ul className="mt-4 space-y-3 text-slate-200">
            {service.highlights.map((h) => (
              <li key={h} className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-gold" />
                {h}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/agendar"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-plum to-plum-soft px-6 py-3 text-sm font-semibold text-white ring-1 ring-gold/50 hover:brightness-110"
          >
            <Calendar className="h-4 w-4 text-gold-soft" />
            Agendar {service.name}
          </Link>
          <Link
            href="/consulta-online"
            className="inline-flex items-center gap-2 rounded-full border border-gold/45 px-6 py-3 text-sm font-semibold text-gold-soft hover:bg-plum/30"
          >
            <Video className="h-4 w-4 text-gold" />
            Solicitar Pre-Evaluación Online
          </Link>
        </div>
      </div>
    </section>
  );
}