import {
  Baby,
  BadgeCheck,
  CalendarCheck,
  CheckCircle2,
  Clock,
  HeartPulse,
  Hospital,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  Syringe,
  Smile,
  UserRoundCheck,
  UsersRound,
  WandSparkles
} from "lucide-react";

export const WHATSAPP_NUMBER_PLACEHOLDER = "520000000000";
export const WHATSAPP_TEXT =
  "Hola, me gustaría agendar una cita en Clínica Dental CDMX.";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER_PLACEHOLDER}?text=${encodeURIComponent(
  WHATSAPP_TEXT
)}`;

export const navItems = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Doctores", href: "#doctores" },
  { label: "Opiniones", href: "#opiniones" },
  { label: "Ubicación", href: "#ubicacion" },
  { label: "Contacto", href: "#contacto" }
];

export const heroBadges = [
  "Atención personalizada",
  "Ubicación en CDMX",
  "Citas por WhatsApp"
];

export const trustCards = [
  {
    icon: UserRoundCheck,
    title: "Doctores certificados",
    text: "Equipo profesional con enfoque ético, claro y cercano."
  },
  {
    icon: Hospital,
    title: "Tecnología dental moderna",
    text: "Herramientas actuales para diagnósticos y tratamientos más precisos."
  },
  {
    icon: UsersRound,
    title: "Atención para toda la familia",
    text: "Servicios pensados para adultos, jóvenes y pacientes pediátricos."
  },
  {
    icon: HeartPulse,
    title: "Tratamientos personalizados",
    text: "Planes adaptados a tus necesidades, tiempos y salud bucal."
  }
];

export const services = [
  {
    icon: Sparkles,
    title: "Limpieza dental",
    text: "Profilaxis profesional para mantener encías y dientes saludables."
  },
  {
    icon: WandSparkles,
    title: "Blanqueamiento",
    text: "Opciones estéticas supervisadas para mejorar el tono de tu sonrisa."
  },
  {
    icon: ShieldCheck,
    title: "Ortodoncia",
    text: "Valoración y alternativas para alinear tus dientes con seguimiento."
  },
  {
    icon: Smile,
    title: "Resinas estéticas",
    text: "Restauraciones discretas para piezas con caries o desgaste."
  },
  {
    icon: Stethoscope,
    title: "Endodoncia",
    text: "Atención especializada para conservar piezas con daño interno."
  },
  {
    icon: Syringe,
    title: "Implantes dentales",
    text: "Valoración individual para rehabilitación oral con enfoque integral."
  },
  {
    icon: Star,
    title: "Diseño de sonrisa",
    text: "Planeación estética responsable según tu rostro y salud bucal."
  },
  {
    icon: Clock,
    title: "Urgencias dentales",
    text: "Atención oportuna para dolor, inflamación o accidentes dentales."
  }
];

export const benefits = [
  "Valoración clara",
  "Plan de tratamiento personalizado",
  "Explicación honesta de opciones",
  "Seguimiento después del tratamiento",
  "Instalaciones limpias y cómodas"
];

export const processSteps = [
  {
    icon: CalendarCheck,
    title: "Agenda tu cita",
    text: "Escríbenos por WhatsApp y elige el horario que mejor se adapte a ti."
  },
  {
    icon: BadgeCheck,
    title: "Recibe una valoración",
    text: "Revisamos tu caso con calma y resolvemos tus dudas iniciales."
  },
  {
    icon: CheckCircle2,
    title: "Conoce tu plan de tratamiento",
    text: "Te explicamos opciones, tiempos y cuidados antes de iniciar."
  },
  {
    icon: MessageCircle,
    title: "Inicia tu tratamiento con seguimiento",
    text: "Avanzamos paso a paso con acompañamiento posterior."
  }
];

export const doctors = [
  {
    image: "/images/doctor-1.png",
    name: "Dra. Nombre Apellido",
    specialty: "Especialidad pendiente de agregar",
    license: "Cédula profesional: Pendiente de agregar"
  },
  {
    image: "/images/doctor-2.png",
    name: "Dr. Nombre Apellido",
    specialty: "Especialidad pendiente de agregar",
    license: "Cédula profesional: Pendiente de agregar"
  },
  {
    image: "/images/doctor-3.png",
    name: "Dra. Nombre Apellido",
    specialty: "Especialidad pendiente de agregar",
    license: "Cédula profesional: Pendiente de agregar"
  }
];

export const testimonials = [
  // Reemplazar por reseñas reales del cliente.
  {
    name: "Paciente placeholder",
    text: "Me explicaron el tratamiento con claridad y la atención fue muy amable.",
    rating: 5
  },
  {
    name: "Paciente placeholder",
    text: "El consultorio se siente limpio, moderno y el equipo transmite confianza.",
    rating: 5
  },
  {
    name: "Paciente placeholder",
    text: "Agendar por WhatsApp fue rápido y recibí seguimiento después de mi cita.",
    rating: 5
  }
];

export const faqs = [
  {
    question: "¿Cómo puedo agendar una cita?",
    answer:
      "Puedes escribirnos por WhatsApp desde los botones de la página. El equipo confirmará disponibilidad y datos de tu cita."
  },
  {
    question: "¿Atienden urgencias dentales?",
    answer:
      "Sí, contamos con atención para urgencias dentales sujeta a disponibilidad. Escríbenos para orientarte y revisar horarios."
  },
  {
    question: "¿Cuánto dura una limpieza dental?",
    answer:
      "Generalmente una limpieza toma entre 45 y 60 minutos, aunque puede variar según la valoración profesional."
  },
  {
    question: "¿Tienen tratamientos para niños?",
    answer:
      "Sí, ofrecemos atención familiar y opciones para pacientes pediátricos de acuerdo con la valoración del especialista."
  },
  {
    question: "¿Aceptan pagos con tarjeta?",
    answer:
      "Sí, se contempla pago con tarjeta. Confirma métodos disponibles al agendar tu cita."
  },
  {
    question: "¿La primera valoración tiene costo?",
    answer:
      "El costo de valoración debe confirmarse directamente con la clínica, ya que puede cambiar según promociones o tipo de consulta."
  }
];

export const locationInfo = [
  {
    icon: MapPin,
    label: "Dirección",
    value: "Ciudad de México, México"
  },
  {
    icon: Clock,
    label: "Horario",
    value: "Lunes a viernes 9:00 a 19:00 | Sábado 9:00 a 14:00"
  },
  {
    icon: MessageCircle,
    label: "Teléfono",
    value: "+52 55 0000 0000"
  }
];
