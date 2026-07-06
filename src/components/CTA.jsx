import React from "react";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "../data.js";
import Reveal from "./Reveal.jsx";

export default function CTA() {
  return (
    <section
      id="contacto"
      className="bg-dental-100 px-4 py-20 sm:px-6 lg:px-8"
    >
      <Reveal>
        <div className="mx-auto max-w-5xl text-center">
          <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-dental-700 shadow-sm">
            Agenda por WhatsApp
          </span>
          <h2 className="mt-6 text-3xl font-semibold tracking-normal text-slate-950 sm:text-4xl">
            Agenda tu cita y da el primer paso hacia una sonrisa más sana.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-600">
            Nuestro equipo resolverá tus dudas iniciales y te ayudará a elegir
            un horario disponible.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-dental-700 px-8 py-4 text-base font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-dental-800"
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            Enviar WhatsApp
          </a>
        </div>
      </Reveal>
    </section>
  );
}
