import React from "react";
import { Star } from "lucide-react";
import { testimonials } from "../data.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

export default function Testimonials() {
  return (
    <section
      id="opiniones"
      className="bg-slate-50 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Opiniones"
          title="Experiencias de pacientes"
          text="Contenido de ejemplo listo para sustituirse por reseñas verificadas del cliente."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={`${testimonial.name}-${index}`} delay={index * 90}>
              <article className="h-full rounded-[28px] border border-white bg-white p-6 shadow-card">
                <div className="mb-5 flex gap-1 text-amber-400">
                  {Array.from({ length: testimonial.rating }).map((_, star) => (
                    <Star
                      key={star}
                      className="size-5 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="text-base leading-8 text-slate-700">
                  “{testimonial.text}”
                </p>
                <p className="mt-5 text-sm font-semibold text-slate-950">
                  {testimonial.name}
                </p>
                <p className="mt-1 text-xs font-medium uppercase text-slate-400">
                  Placeholder
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
