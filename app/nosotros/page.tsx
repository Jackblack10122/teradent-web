import type { Metadata } from "next";
import Link from "next/link";
import { Award, ShieldCheck, HeartHandshake, Calendar } from "lucide-react";
import { CLINIC } from "@/lib/clinic-config";

export const metadata: Metadata = {
  title: "Nosotros",
  description: `Conoce al ${CLINIC.doctorName} y el enfoque clínico de ${CLINIC.brandName} en Puerto Ordaz.`,
};

export default function NosotrosPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-14">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
        Nuestra Clínica
      </p>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-white sm:text-5xl">
        <span className="text-white">{CLINIC.brandPrefix}</span>
        <span className="gold-text-gradient">{CLINIC.brandSuffix}</span>
      </h1>
      <p className="font-script mt-1 text-3xl text-gold-soft">
        {CLINIC.doctorName}
      </p>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-300">
        En {CLINIC.brandName} combinamos precisión clínica, estética dental
        moderna y un trato cálido para que cada visita al odontólogo —tanto para
        adultos como para niños— sea cómoda, clara y sin estrés.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {[
          {
            icon: Award,
            title: "Excelencia Estética",
            text: "Diagnósticos precisos y planificación personalizada adaptada a la armonía facial de cada paciente.",
          },
          {
            icon: ShieldCheck,
            title: "Bioseguridad Rigurosa",
            text: "Protocolos estrictos de esterilización y materiales odontológicos certificados.",
          },
          {
            icon: HeartHandshake,
            title: "Trato Cercano y Familiar",
            text: "Explicamos cada paso de tu tratamiento con total transparencia antes de iniciar.",
          },
        ].map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="rounded-2xl border border-gold/20 bg-obsidian-card p-6"
          >
            <Icon className="h-7 w-7 text-gold" />
            <h2 className="mt-4 font-serif text-2xl font-semibold text-white">
              {title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">{text}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-gold/25 bg-gradient-to-br from-plum/35 to-obsidian-card p-8">
        <h2 className="font-serif text-3xl font-semibold text-gold-soft">
          Sobre el {CLINIC.doctorName}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          {/* Replace with official university, specialties & bio once the doctor sends them */}
          Odontólogo dedicado a la salud bucal integral y la estética dental en
          Puerto Ordaz. Comprometido con la actualización constante en
          rehabilitación, estética y odontología preventiva para toda la familia.
        </p>
        <Link
          href="/agendar"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-plum to-plum-soft px-6 py-3 text-sm font-semibold text-white ring-1 ring-gold/50 hover:brightness-110"
        >
          <Calendar className="h-4 w-4 text-gold-soft" />
          Conócenos en tu primera cita
        </Link>
      </div>
    </section>
  );
}