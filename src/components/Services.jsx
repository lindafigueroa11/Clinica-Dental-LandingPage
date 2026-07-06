import React from "react";
import { ArrowRight } from "lucide-react";
import { services } from "../data.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

export default function Services() {
  return (
    <section
      id="servicios"
      className="bg-slate-50 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Servicios"
          title="Tratamientos dentales para cada etapa"
          text="Opciones integrales con valoración profesional y explicación clara antes de iniciar cualquier procedimiento."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={(index % 4) * 70}>
                <article className="flex h-full flex-col rounded-[28px] border border-white bg-white p-6 shadow-card transition hover:-translate-y-1 hover:border-dental-100 hover:shadow-soft">
                  <span className="grid size-12 place-items-center rounded-2xl bg-mint-50 text-mint-500">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-slate-950">
                    {service.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                    {service.text}
                  </p>
                  <a
                    href="#contacto"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-dental-700 transition hover:text-dental-900"
                  >
                    Más información
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
