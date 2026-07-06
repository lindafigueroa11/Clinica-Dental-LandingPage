import React from "react";
import { CheckCircle2 } from "lucide-react";
import { benefits } from "../data.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

export default function WhyChooseUs() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] shadow-soft">
            <img
              src="/images/clinic-room.png"
              alt="Consultorio dental moderno, limpio y luminoso"
              className="aspect-[4/3] h-full w-full object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Por qué elegirnos"
              title="Te acompañamos con información clara"
              text="La confianza se construye explicando cada paso, escuchando tus dudas y proponiendo tratamientos acordes a tu valoración."
            />

            <ul className="mt-8 grid gap-4">
              {benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
                >
                  <CheckCircle2
                    className="mt-0.5 size-5 shrink-0 text-mint-500"
                    aria-hidden="true"
                  />
                  <span className="font-medium text-slate-700">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
