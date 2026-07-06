import React from "react";
import { MessageCircle } from "lucide-react";
import { doctors, WHATSAPP_URL } from "../data.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

export default function Doctors() {
  return (
    <section id="doctores" className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Equipo médico"
          title="Especialistas listos para acompañarte"
          text="Tarjetas preparadas para completar con los datos reales del equipo cuando el cliente los proporcione."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {doctors.map((doctor, index) => (
            <Reveal key={doctor.image} delay={index * 90}>
              <article className="overflow-hidden rounded-[30px] border border-slate-100 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-soft">
                <img
                  src={doctor.image}
                  alt={`Foto profesional placeholder de ${doctor.name}`}
                  className="aspect-[4/5] w-full object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-slate-950">
                    {doctor.name}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-dental-700">
                    {doctor.specialty}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {doctor.license}
                  </p>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-dental-100 bg-dental-50 px-4 py-3 text-sm font-bold text-dental-800 transition hover:border-dental-200 hover:bg-dental-100"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" />
                    Agendar con especialista
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
