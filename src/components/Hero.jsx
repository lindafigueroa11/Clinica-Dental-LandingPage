import React from "react";
import { ArrowDown, MessageCircle, ShieldCheck } from "lucide-react";
import { heroBadges, WHATSAPP_URL } from "../data.js";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate min-h-[92svh] overflow-hidden bg-slate-950 pt-20 text-white"
    >
      <img
        src="/images/dentist-hero.png"
        alt="Dentista atendiendo a una paciente en un consultorio dental moderno"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/82 via-dental-900/55 to-dental-700/10" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-white to-transparent" />

      <div className="mx-auto grid min-h-[calc(92svh-5rem)] max-w-7xl items-center px-4 pb-14 pt-12 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md">
            <ShieldCheck className="size-4 text-mint-200" aria-hidden="true" />
            Clínica dental en Ciudad de México
          </div>

          <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-normal text-white sm:text-5xl lg:text-6xl">
            Tu sonrisa en manos profesionales en Ciudad de México
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/86 sm:text-xl">
            Atención dental integral, moderna y personalizada para cuidar tu
            salud bucal con confianza.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-mint-300 px-6 py-4 text-base font-bold text-dental-950 shadow-soft transition hover:-translate-y-0.5 hover:bg-mint-200"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              Agendar por WhatsApp
            </a>
            <a
              href="#servicios"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/35 bg-white/12 px-6 py-4 text-base font-bold text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white/20"
            >
              Ver servicios
              <ArrowDown className="size-5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {heroBadges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-white/22 bg-white/14 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
