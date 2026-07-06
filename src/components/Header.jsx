import React from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { navItems, WHATSAPP_URL } from "../data.js";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/50 bg-white/88 shadow-sm backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#inicio" className="group flex min-w-0 items-center">
          <img
            src="/images/logo-clinica-dental-cdmx.png"
            alt="Clínica Dental CDMX"
            className="h-12 w-auto max-w-[210px] object-contain transition-transform group-hover:-translate-y-0.5 sm:h-14 sm:max-w-[260px] lg:h-16 lg:max-w-[310px]"
          />
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-dental-700"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-dental-600 px-5 py-3 text-sm font-semibold text-white shadow-card transition hover:-translate-y-0.5 hover:bg-dental-700 hover:shadow-soft"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Agendar cita
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex size-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-dental-200 hover:text-dental-700 lg:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-100 bg-white px-4 py-5 shadow-soft lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-dental-50 hover:text-dental-700"
              >
                {item.label}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-dental-600 px-5 py-3 text-sm font-semibold text-white shadow-card"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Agendar cita
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
