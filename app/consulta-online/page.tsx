"use client";

import { useState } from "react";
import { Camera, Send, ShieldCheck } from "lucide-react";
import { CLINIC, SERVICES } from "@/lib/clinic-config";

export default function ConsultaOnlinePage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [treatment, setTreatment] = useState(SERVICES[0].name);
  const [details, setDetails] = useState("");
  const [photoName, setPhotoName] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      `*PRE-EVALUACIÓN ONLINE — ${CLINIC.brandName}*`,
      `• Paciente: ${name}`,
      `• Teléfono: ${phone}`,
      `• Tratamiento de interés: ${treatment}`,
      `• Motivo / Detalles: ${details}`,
      photoName
        ? `• Foto lista para adjuntar: Sí (${photoName}) — la envío en el siguiente mensaje.`
        : "• Foto adjunta: No",
    ].join("\n");

    window.open(
      `https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(
        message
      )}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section className="mx-auto max-w-2xl px-4 py-14">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
        Evaluación a Distancia
      </p>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-white sm:text-5xl">
        Consulta Dental Online
      </h1>
      <p className="mt-3 text-slate-300">
        Cuéntanos qué deseas mejorar o qué molestia presentas. Recibirás
        orientación inicial y opciones de cita directamente con el equipo del{" "}
        {CLINIC.doctorName}.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-5 rounded-2xl border border-gold/25 bg-obsidian-card p-6"
      >
        <div>
          <label className="mb-1.5 block text-sm text-gold-soft">
            Nombre completo
          </label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ej. María González"
            className="w-full rounded-xl border border-plum-soft/40 bg-obsidian px-4 py-3 text-sm text-white focus:border-gold focus:outline-none"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm text-gold-soft">
              WhatsApp / Teléfono
            </label>
            <input
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="0414-000-0000"
              className="w-full rounded-xl border border-plum-soft/40 bg-obsidian px-4 py-3 text-sm text-white focus:border-gold focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm text-gold-soft">
              Tratamiento
            </label>
            <select
              value={treatment}
              onChange={(e) => setTreatment(e.target.value)}
              className="w-full rounded-xl border border-plum-soft/40 bg-obsidian px-4 py-3 text-sm text-white focus:border-gold focus:outline-none"
            >
              {SERVICES.map((s) => (
                <option key={s.slug} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm text-gold-soft">
            Describe tu caso o dudas
          </label>
          <textarea
            required
            rows={4}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Ej. Quiero saber si soy candidato para diseño de sonrisa o presupuesto aproximado..."
            className="w-full rounded-xl border border-plum-soft/40 bg-obsidian px-4 py-3 text-sm text-white focus:border-gold focus:outline-none"
          />
        </div>

        <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-gold/40 bg-obsidian/60 p-4 text-sm text-slate-300 hover:border-gold">
          <Camera className="h-5 w-5 shrink-0 text-gold" />
          <span>
            {photoName
              ? `Foto seleccionada: ${photoName} (se adjunta en WhatsApp)`
              : "Opcional: selecciona una foto de tu sonrisa o radiografía"}
          </span>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => setPhotoName(e.target.files?.[0]?.name ?? null)}
          />
        </label>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-plum to-plum-soft py-3.5 text-sm font-semibold text-white ring-1 ring-gold/50 transition hover:brightness-110"
        >
          <Send className="h-4 w-4 text-gold-soft" />
          Enviar Pre-Evaluación por WhatsApp
        </button>

        <p className="flex items-center justify-center gap-2 text-xs text-slate-400">
          <ShieldCheck className="h-4 w-4 text-gold" />
          Tus fotos se envían únicamente por chat privado de WhatsApp con la
          clínica.
        </p>
      </form>
    </section>
  );
}