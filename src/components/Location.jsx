import React from "react";
import { MessageCircle, Navigation } from "lucide-react";
import { locationInfo, WHATSAPP_URL } from "../data.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

export default function Location() {
  return (
    <section id="ubicacion" className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Ubicación"
          title="Fácil acceso en CDMX"
          text="Información preparada para actualizarse con dirección, teléfono y mapa reales del consultorio."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="rounded-[30px] border border-slate-100 bg-white p-6 shadow-card">
              <div className="grid gap-4">
                {locationInfo.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex gap-4 rounded-2xl bg-slate-50 p-4"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-dental-50 text-dental-700">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-slate-950">
                          {item.label}
                        </p>
                        <p className="mt-1 text-sm leading-6 text-slate-600">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-dental-600 px-5 py-4 text-base font-bold text-white shadow-card transition hover:-translate-y-0.5 hover:bg-dental-700"
              >
                <MessageCircle className="size-5" aria-hidden="true" />
                Enviar WhatsApp
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative grid min-h-[360px] overflow-hidden rounded-[30px] border border-dental-100 bg-dental-50 shadow-soft">
              <div className="absolute inset-0 map-grid opacity-60" />
              <div className="relative m-auto flex max-w-sm flex-col items-center px-6 text-center">
                <span className="grid size-16 place-items-center rounded-3xl bg-white text-dental-700 shadow-card">
                  <Navigation className="size-8" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-2xl font-semibold text-slate-950">
                  Mapa de ubicación
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Ciudad de México, México
                </p>
                <p className="mt-2 text-sm font-semibold text-dental-700">
                  Fácil acceso en CDMX
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
