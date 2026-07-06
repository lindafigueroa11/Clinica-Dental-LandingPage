import React from "react";
import { Facebook, Instagram, MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "../data.js";

const footerServices = [
  "Limpieza dental",
  "Ortodoncia",
  "Blanqueamiento",
  "Urgencias dentales"
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 px-4 py-14 text-white sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
        <div>
          <a href="#inicio" className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-2xl bg-dental-500 text-white">
              <span className="text-lg font-bold">CD</span>
            </span>
            <span>
              <span className="block text-base font-semibold">
                Clínica Dental CDMX
              </span>
              <span className="text-sm text-white/60">
                Salud bucal integral
              </span>
            </span>
          </a>
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/68">
            Atención dental integral, moderna y personalizada en Ciudad de
            México.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href="#contacto"
              aria-label="Instagram"
              className="grid size-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-dental-500"
            >
              <Instagram className="size-5" />
            </a>
            <a
              href="#contacto"
              aria-label="Facebook"
              className="grid size-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-dental-500"
            >
              <Facebook className="size-5" />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="grid size-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-dental-500"
            >
              <MessageCircle className="size-5" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase text-white/92">
            Servicios
          </h3>
          <ul className="mt-5 grid gap-3 text-sm text-white/65">
            {footerServices.map((service) => (
              <li key={service}>
                <a href="#servicios" className="transition hover:text-white">
                  {service}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase text-white/92">
            Contacto
          </h3>
          <ul className="mt-5 grid gap-3 text-sm text-white/65">
            <li>+52 55 0000 0000</li>
            <li>WhatsApp disponible</li>
            <li>Lun-vie 9:00 a 19:00</li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase text-white/92">
            Dirección
          </h3>
          <p className="mt-5 text-sm leading-7 text-white/65">
            Ciudad de México, México
          </p>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-8 text-xs leading-6 text-white/55">
        <p>
          La información de esta página es informativa y no sustituye una
          valoración profesional.
        </p>
        <p className="mt-2">
          Agregar aviso de funcionamiento, responsable sanitario y datos de
          autorización publicitaria cuando el cliente los proporcione.
        </p>
      </div>
    </footer>
  );
}
