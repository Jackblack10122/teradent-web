import type { Metadata } from "next";
import CalBookingEmbed from "@/components/CalBookingEmbed";
import { CLINIC } from "@/lib/clinic-config";

export const metadata: Metadata = {
  title: "Agendar Cita",
  description: `Reserva tu cita odontológica en ${CLINIC.brandName} Puerto Ordaz en menos de 1 minuto.`,
};

export default function AgendarPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-14">
      <div className="mb-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
          Agenda en Tiempo Real
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-white sm:text-5xl">
          Reserva tu Cita en {CLINIC.brandName}
        </h1>
        <p className="mt-3 text-slate-300">
          Selecciona el tratamiento, elige el día y horario disponible y recibe
          confirmación automática.
        </p>
      </div>

      <CalBookingEmbed />

      <div className="mt-8 rounded-xl border border-gold/25 bg-obsidian-card p-5 text-center text-sm text-slate-300">
        ¿Tienes una urgencia hoy o prefieres coordinar por WhatsApp?{" "}
        <a
          href={`https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(
            "Hola TeraDent, quiero consultar disponibilidad para una cita."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-gold underline underline-offset-4"
        >
          Escríbenos al {CLINIC.phoneDisplay}
        </a>
      </div>
    </section>
  );
}