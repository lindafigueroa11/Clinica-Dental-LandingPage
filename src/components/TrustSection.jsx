import React from "react";
import { trustCards } from "../data.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

export default function TrustSection() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Confianza desde la primera visita"
          title="Atención profesional, clara y humana"
          text="Cuidamos cada detalle para que entiendas tu salud bucal y tomes decisiones con tranquilidad."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {trustCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.title} delay={index * 80}>
                <article className="h-full rounded-[28px] border border-slate-100 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:border-dental-100 hover:shadow-soft">
                  <span className="mb-5 grid size-12 place-items-center rounded-2xl bg-dental-50 text-dental-700">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-semibold text-slate-950">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {card.text}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
