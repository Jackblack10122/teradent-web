"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Calendar } from "lucide-react";
import { CLINIC } from "@/lib/clinic-config";

const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/consulta-online", label: "Consulta Online" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Ubicación" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-gold/20 bg-obsidian/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="group flex flex-col leading-none">
          <span className="font-serif text-3xl font-semibold tracking-wide">
            <span className="text-white">{CLINIC.brandPrefix}</span>
            <span className="gold-text-gradient">{CLINIC.brandSuffix}</span>
          </span>
          <span className="font-script -mt-0.5 text-base text-gold-soft/90">
            {CLINIC.doctorName}
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition ${
                  active ? "text-gold" : "text-slate-300 hover:text-gold-soft"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/agendar"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-plum to-plum-soft px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-plum/40 ring-1 ring-gold/50 transition hover:brightness-110"
          >
            <Calendar className="h-4 w-4 text-gold-soft" />
            Agendar Cita
          </Link>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Abrir menú"
          className="rounded-lg border border-gold/30 p-2 text-gold md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-gold/20 bg-obsidian-card px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-plum/30 hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/agendar"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-gradient-to-r from-plum to-plum-soft px-4 py-2.5 text-center text-sm font-semibold text-white ring-1 ring-gold/50"
            >
              Agendar Cita Ahora
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}