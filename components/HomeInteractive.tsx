"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import {
  Sparkles,
  Calendar,
  Video,
  MapPin,
  ArrowRight,
  ShieldCheck,
  Star,
  Clock,
  MoveHorizontal,
  Award,
  HeartHandshake,
  CheckCircle2,
} from "lucide-react";
import { CLINIC, SERVICES } from "@/lib/clinic-config";

const MARQUEE_ITEMS = [
  "Diseño de Sonrisa",
  "Ortodoncia Estética",
  "Blanqueamiento Dental",
  "Odontología Familiar",
  "Implantes y Rehabilitación",
  "C.C. Mamy • Local 43",
  "Puerto Ordaz",
  "Agenda en Vivo 24/7",
];

const EXPERIENCE_STEPS = [
  {
    number: "01",
    title: "Diagnóstico Digital y Escucha Real",
    desc: "Evaluamos tu sonrisa, mordida y armonía facial sin prisas. Te explicamos cada opción con claridad antes de tomar cualquier decisión.",
    tag: "Primera Visita",
    icon: ShieldCheck,
  },
  {
    number: "02",
    title: "Diseño a la Medida de tu Rostro",
    desc: "Nada de sonrisas artificiales. Planificamos proporciones, tono y textura con materiales de alta estética pensados para verse naturales.",
    tag: "Precisión Estética",
    icon: Award,
  },
  {
    number: "03",
    title: "Comodidad y Seguimiento Cercano",
    desc: "Atención cálida para adultos y niños, controles puntuales y soporte directo por WhatsApp para acompañarte en cada etapa.",
    tag: "Experiencia TeraDent",
    icon: HeartHandshake,
  },
];

export default function HomeInteractive() {
  // Global scroll progress bar
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  // Hero parallax tracking
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const cardY = useTransform(heroScroll, [0, 1], [0, -70]);
  const cardRotate = useTransform(heroScroll, [0, 1], [0, -2.5]);
  const badgeTopY = useTransform(heroScroll, [0, 1], [0, -110]);
  const badgeBottomY = useTransform(heroScroll, [0, 1], [0, 65]);
  const glowY = useTransform(heroScroll, [0, 1], [0, 120]);

  // Sticky showcase scroll tracking
  const showcaseRef = useRef<HTMLElement>(null);
  const { scrollYProgress: showcaseScroll } = useScroll({
    target: showcaseRef,
    offset: ["start end", "end start"],
  });
  const showcaseScale = useTransform(showcaseScroll, [0, 0.5, 1], [0.92, 1.03, 0.96]);
  const showcaseGlowX = useTransform(showcaseScroll, [0, 1], [-40, 40]);

  // Interactive Before/After slider state
  const [sliderPos, setSliderPos] = useState(52);

  return (
    <div className="relative">
      {/* Top Gold Scroll Progress Bar */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="fixed inset-x-0 top-20 z-50 h-[2px] origin-left bg-gradient-to-r from-plum-soft via-gold to-gold-soft"
      />

      {/* 1. PARALLAX HERO SECTION */}
      <section
        ref={heroRef}
        className="relative overflow-hidden border-b border-gold/20 bg-gradient-to-br from-obsidian via-[#170f24] to-plum/50"
      >
        {/* Moving ambient light orbs */}
        <motion.div
          style={{ y: glowY }}
          className="pointer-events-none absolute -right-24 top-10 h-[440px] w-[440px] rounded-full bg-plum-soft/30 blur-3xl"
        />
        <motion.div
          style={{ y: badgeTopY }}
          className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-gold/15 blur-3xl"
        />

        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 md:grid-cols-12 md:py-28">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="md:col-span-7"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-obsidian/70 px-4 py-1.5 text-xs font-medium text-gold-soft backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              Puerto Ordaz • {CLINIC.address.street}
            </span>

            <h1 className="mt-6 font-serif text-5xl font-semibold leading-[1.06] text-white sm:text-6xl">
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
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-plum to-plum-soft px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/50 ring-1 ring-gold/60 transition hover:scale-[1.03] hover:brightness-110"
              >
                <Calendar className="h-4 w-4 text-gold-soft" />
                Agendar Cita Presencial
              </Link>
              <Link
                href="/consulta-online"
                className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-obsidian/70 px-7 py-3.5 text-sm font-semibold text-gold-soft transition hover:scale-[1.03] hover:bg-plum/30"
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
          </motion.div>

          {/* Right Parallax Layered Card Stack */}
          <div className="relative md:col-span-5">
            {/* Floating Top Badge (moves faster upward on scroll) */}
            <motion.div
              style={{ y: badgeTopY }}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="absolute -right-2 -top-6 z-20 hidden rounded-2xl border border-gold/40 bg-obsidian-card/90 px-4 py-2.5 shadow-xl shadow-black/70 backdrop-blur-md sm:flex sm:items-center sm:gap-2.5"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold/20 text-gold">
                <Star className="h-4 w-4 fill-gold" />
              </span>
              <div>
                <p className="text-xs font-bold text-white">Alta Estética</p>
                <p className="text-[11px] text-gold-soft">Diseño Personalizado</p>
              </div>
            </motion.div>

            {/* Main Brand Card (glides & tilts subtly on scroll) */}
            <motion.div
              style={{ y: cardY, rotate: cardRotate }}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative overflow-hidden rounded-3xl border border-gold/35 bg-gradient-to-b from-plum/45 via-obsidian-card to-obsidian p-8 shadow-2xl shadow-black/80"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-soft">
                Clínica Odontológica
              </p>

              {/* TIP: When you have the doctor's high-res photo, place it in public/doctor.jpg and render an <img src="/doctor.jpg" ... /> right here */}
              <div className="py-7 text-center">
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
                  atención cercana para adultos y niños.
                </p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 text-center text-xs">
                <div className="rounded-xl border border-gold/20 bg-obsidian/75 p-3">
                  <p className="font-semibold text-gold">Ubicación</p>
                  <p className="mt-1 text-slate-300">C.C. Mamy, Local 43</p>
                </div>
                <div className="rounded-xl border border-gold/20 bg-obsidian/75 p-3">
                  <p className="font-semibold text-gold">WhatsApp</p>
                  <p className="mt-1 text-slate-300">{CLINIC.phoneDisplay}</p>
                </div>
              </div>
            </motion.div>

            {/* Floating Bottom Badge (glides downward on scroll for opposite parallax) */}
            <motion.div
              style={{ y: badgeBottomY }}
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="absolute -bottom-5 -left-3 z-20 hidden rounded-2xl border border-gold/40 bg-obsidian-card/90 px-4 py-2.5 shadow-xl shadow-black/70 backdrop-blur-md sm:flex sm:items-center sm:gap-2.5"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <p className="text-xs font-medium text-slate-200">
                Citas disponibles esta semana
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. INFINITE MOVING LUXURY MARQUEE */}
      <div className="overflow-hidden border-b border-gold/15 bg-obsidian-card/70 py-4">
        <div className="animate-marquee flex items-center gap-8">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={idx} className="flex items-center gap-8">
              <span className="font-serif text-lg tracking-wider text-gold-soft/90">
                {item}
              </span>
              <Sparkles className="h-3.5 w-3.5 text-gold/70" />
            </div>
          ))}
        </div>
      </div>

      {/* 3. STICKY SCROLL STORYTELLING SECTION */}
      <section
        ref={showcaseRef}
        className="relative mx-auto max-w-6xl px-4 py-24"
      >
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Sticky Moving Visual */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              El Método TeraDent
            </p>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-white">
              Odontología que se siente diferente desde el primer minuto
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Desliza hacia abajo para ver cómo transformamos cada visita en una
              experiencia clara, moderna y sin estrés.
            </p>

            <motion.div
              style={{ scale: showcaseScale }}
              className="relative mt-8 overflow-hidden rounded-3xl border border-gold/30 bg-gradient-to-br from-plum/50 via-obsidian-card to-obsidian p-7 shadow-2xl shadow-black/60"
            >
              <motion.div
                style={{ x: showcaseGlowX }}
                className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-gold/20 blur-3xl"
              />
              <div className="relative z-10 space-y-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-obsidian/70 px-3 py-1 text-xs text-gold-soft">
                  <Sparkles className="h-3.5 w-3.5 text-gold" />
                  Estética + Salud Bucal
                </span>
                <p className="font-serif text-3xl font-semibold text-white">
                  Resultados que se ven naturales y duran años
                </p>
                <div className="space-y-2 pt-2 text-xs text-slate-300">
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-gold" />
                    Evaluación presencial o pre-evaluación online
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-gold" />
                    Tecnología actual y materiales certificados
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-gold" />
                    Alta Vista, Puerto Ordaz
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Scrolling Step Cards */}
          <div className="space-y-6 lg:col-span-7">
            {EXPERIENCE_STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.6, delay: index * 0.08 }}
                  className="group relative overflow-hidden rounded-3xl border border-gold/20 bg-obsidian-card p-8 transition hover:border-gold/55"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-plum/40 px-3.5 py-1 text-xs font-medium text-gold-soft">
                      {step.tag}
                    </span>
                    <span className="font-serif text-4xl font-semibold text-gold/30 transition group-hover:text-gold/70">
                      {step.number}
                    </span>
                  </div>

                  <div className="mt-5 flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-gold/30 bg-obsidian text-gold">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-white">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE DRAGGABLE BEFORE / AFTER SMILE SLIDER */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="grid items-center gap-10 rounded-3xl border border-gold/25 bg-obsidian-card p-6 sm:p-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              Transformaciones Reales
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-white sm:text-4xl">
              Desliza para ver el cambio
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Desde aclaramiento dental hasta diseño de sonrisa completo:
              cuidamos la proporción, el brillo y la salud de tus encías para un
              acabado armónico.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/consulta-online"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs font-bold text-obsidian transition hover:bg-gold-soft"
              >
                Evalúa tu sonrisa online
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={CLINIC.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-5 py-2.5 text-xs font-semibold text-gold-soft hover:bg-plum/30"
              >
                Ver casos en Instagram
              </a>
            </div>
          </div>

          {/* Interactive Comparison Frame */}
          <div className="lg:col-span-7">
            <div className="relative h-72 w-full select-none overflow-hidden rounded-2xl border border-gold/35 bg-obsidian sm:h-80">
              {/* AFTER Layer (Right / Full background) */}
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-plum/70 via-[#2a1746] to-obsidian p-6 text-center">
                <Sparkles className="h-10 w-10 text-gold" />
                <p className="mt-3 font-serif text-3xl font-semibold text-white">
                  Después en {CLINIC.brandName}
                </p>
                <p className="mt-1 max-w-xs text-xs text-gold-soft">
                  Sonrisa luminosa, alineada y diseñada según tu rostro
                </p>
                <span className="absolute right-4 top-4 rounded-full bg-gold px-3 py-1 text-[11px] font-bold text-obsidian">
                  DESPUÉS
                </span>
              </div>

              {/* BEFORE Layer (Clipped dynamically by sliderPos) */}
              <div
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-obsidian-card to-black p-6 text-center"
              >
                <div className="h-10 w-10 rounded-full border border-slate-600/60 bg-slate-800/60" />
                <p className="mt-3 font-serif text-3xl font-semibold text-slate-300">
                  Evaluación Inicial
                </p>
                <p className="mt-1 max-w-xs text-xs text-slate-400">
                  Manchas, desgaste o desalineación antes del tratamiento
                </p>
                <span className="absolute left-4 top-4 rounded-full border border-slate-500/50 bg-obsidian/80 px-3 py-1 text-[11px] font-semibold text-slate-200">
                  ANTES
                </span>
              </div>

              {/* Gold Vertical Divider + Handle */}
              <div
                style={{ left: `${sliderPos}%` }}
                className="pointer-events-none absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 bg-gold shadow-[0_0_15px_#d4af5a]"
              >
                <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-gold-soft bg-obsidian text-gold shadow-lg">
                  <MoveHorizontal className="h-4 w-4" />
                </div>
              </div>

              {/* Invisible Accessible Range Input (smooth mouse + mobile touch) */}
              <input
                type="range"
                min={8}
                max={92}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label="Deslizar para comparar antes y después"
                className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>
            <p className="mt-2 text-center text-[11px] text-slate-400">
              Arrastra el control dorado hacia los lados para comparar
            </p>
          </div>
        </motion.div>
      </section>

      {/* 5. STAGGERED ANIMATED SERVICES GRID */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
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
        </motion.div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
              whileHover={{ y: -6 }}
            >
              <Link
                href={`/servicios/${service.slug}`}
                className="group block h-full rounded-2xl border border-gold/20 bg-obsidian-card p-6 transition hover:border-gold/65 hover:bg-[#191326] hover:shadow-xl hover:shadow-plum/25"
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
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. DUAL CTA BANNER */}
      <section className="mx-auto max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-gold/30 bg-gradient-to-br from-plum/55 via-obsidian-card to-obsidian p-8 md:p-12"
        >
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
                className="rounded-full bg-gold px-6 py-3 text-sm font-bold text-obsidian transition hover:scale-105 hover:bg-gold-soft"
              >
                Reservar Horario
              </Link>
              <Link
                href="/contacto"
                className="inline-flex items-center gap-2 rounded-full border border-gold/45 px-6 py-3 text-sm font-semibold text-white transition hover:bg-plum/40"
              >
                <MapPin className="h-4 w-4 text-gold" />
                Ver Mapa
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}