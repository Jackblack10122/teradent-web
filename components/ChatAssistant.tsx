"use client";

import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { CLINIC } from "@/lib/clinic-config";

interface Msg {
  from: "bot" | "user";
  text: string;
}

const QUICK_QUESTIONS = [
  "¿Dónde están ubicados?",
  "¿Cuáles son los horarios?",
  "¿Qué métodos de pago aceptan?",
  "¿Cómo agendo una cita?",
];

function getBotReply(input: string): string {
  const q = input.toLowerCase();
  if (
    q.includes("ubic") ||
    q.includes("direc") ||
    q.includes("donde") ||
    q.includes("dónde")
  ) {
    return `Estamos en ${CLINIC.address.street}, ${CLINIC.address.city}. Puedes ver el mapa interactivo y abrir la ruta directa en la sección Ubicación.`;
  }
  if (
    q.includes("hora") ||
    q.includes("abier") ||
    q.includes("sabado") ||
    q.includes("sábado")
  ) {
    return `Nuestro horario de atención es: ${CLINIC.hours
      .map((h) => `${h.days} (${h.time})`)
      .join(" | ")}.`;
  }
  if (
    q.includes("pago") ||
    q.includes("precio") ||
    q.includes("costo") ||
    q.includes("zelle")
  ) {
    return `Aceptamos: ${CLINIC.paymentMethods.join(
      ", "
    )}. Los presupuestos se confirman previa evaluación clínica o desde nuestra Consulta Online.`;
  }
  if (q.includes("cita") || q.includes("agend") || q.includes("reserv")) {
    return `Puedes elegir tu horario disponible en la sección "Agendar Cita" o coordinar directo por WhatsApp al ${CLINIC.phoneDisplay}.`;
  }
  return `Gracias por escribir a ${CLINIC.brandName}. Para orientarte mejor sobre tu caso, escríbenos por WhatsApp al ${CLINIC.phoneDisplay} o envíanos una Consulta Online.`;
}

export default function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    {
      from: "bot",
      text: `¡Hola! Soy el asistente de ${CLINIC.brandName} (${CLINIC.doctorName}). ¿En qué te podemos ayudar hoy?`,
    },
  ]);

  const sendMessage = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    setMessages((prev) => [
      ...prev,
      { from: "user", text: clean },
      { from: "bot", text: getBotReply(clean) },
    ]);
    setInput("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div className="flex h-[460px] w-[340px] flex-col overflow-hidden rounded-2xl border border-gold/40 bg-obsidian-card shadow-2xl shadow-black/80">
          <div className="flex items-center justify-between border-b border-gold/20 bg-gradient-to-r from-plum to-obsidian-card px-4 py-3">
            <div>
              <p className="font-serif text-lg font-semibold leading-tight">
                <span className="text-white">{CLINIC.brandPrefix}</span>
                <span className="text-gold">{CLINIC.brandSuffix}</span>{" "}
                <span className="font-sans text-xs font-normal text-gold-soft">
                  Asistente
                </span>
              </p>
              <p className="text-[11px] text-purple-200">
                Respuestas inmediatas 24/7
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar chat"
              className="text-slate-300 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 ${
                  m.from === "user"
                    ? "ml-auto bg-plum text-white"
                    : "border border-plum-soft/30 bg-obsidian text-slate-200"
                }`}
              >
                {m.text}
              </div>
            ))}
            <div className="flex flex-wrap gap-1.5 pt-2">
              {QUICK_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className="rounded-full border border-gold/30 bg-obsidian px-3 py-1 text-xs text-gold-soft hover:bg-plum/40"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-gold/20 bg-obsidian p-2.5"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escribe tu pregunta..."
              className="flex-1 bg-transparent px-2 text-sm text-white placeholder:text-slate-500 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Enviar"
              className="rounded-full bg-plum p-2 text-gold-soft ring-1 ring-gold/40 hover:brightness-110"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-full bg-gradient-to-r from-plum to-plum-soft px-5 py-3.5 text-sm font-semibold text-white shadow-xl shadow-black/60 ring-1 ring-gold/50 transition hover:scale-105"
        >
          <MessageCircle className="h-5 w-5 text-gold-soft" />
          ¿Dudas? Chatea aquí
        </button>
      )}
    </div>
  );
}