import React from "react";
import { processSteps } from "../data.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

export default function Process() {
  return (
    <section className="bg-dental-50 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Proceso de atención"
          title="Un camino sencillo para cuidar tu sonrisa"
          text="Desde el primer mensaje hasta el seguimiento, mantenemos una comunicación cercana y ordenada."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.title} delay={index * 90}>
                <article className="relative h-full rounded-[28px] border border-white/70 bg-white p-6 shadow-card">
                  <span className="mb-5 flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl bg-dental-600 text-white">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <span className="text-4xl font-semibold text-dental-100">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <h3 className="text-lg font-semibold text-slate-950">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {step.text}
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
