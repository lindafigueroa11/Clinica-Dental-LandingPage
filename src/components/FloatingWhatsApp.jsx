import React from "react";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "../data.js";

export default function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-50 inline-flex size-14 items-center justify-center rounded-full bg-mint-400 text-dental-950 shadow-soft transition hover:-translate-y-1 hover:bg-mint-300 focus:outline-none focus:ring-4 focus:ring-mint-200"
      aria-label="Enviar WhatsApp"
    >
      <MessageCircle className="size-7" aria-hidden="true" />
    </a>
  );
}
