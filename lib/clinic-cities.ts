import type { FaqItem } from "@/lib/faqs";

export type CityClinic = {
  slug: string;
  city: string;
  kicker: string;
  h1: string;
  lede: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  modalitiesTitle: string;
  modalities: Array<{
    title: string;
    body: string;
    meta: string;
  }>;
  coordination: string;
  faqs: FaqItem[];
};

export const cityClinics = {
  roldan: {
    slug: "roldan",
    city: "Roldán",
    kicker: "Clínica · Roldán",
    h1: "Terapia ocupacional en Roldán.",
    lede:
      "Roldán es la base de atención. Trabajo con niñas, niños y adolescentes de 0 a 18 años en consultorio y, cuando el objetivo lo requiere, en la escuela, la plaza, el club o la casa.",
    image: {
      src: "/img/consul04.jpg",
      alt: "María Belén Cortese en su espacio de trabajo.",
      width: 1229,
      height: 1280,
    },
    modalitiesTitle: "Consultorio, domicilio y entorno.",
    modalities: [
      {
        title: "En consultorio",
        body:
          "Entrevista, evaluación y tratamiento en un espacio preparado con materiales sensoriales. La dirección exacta se comparte al coordinar la consulta.",
        meta: "Base de atención",
      },
      {
        title: "Atención domiciliaria",
        body:
          "Cuando el objetivo es transferir apoyos a la rutina, el acompañamiento puede incluir el hogar y otros espacios cotidianos.",
        meta: "Según objetivos y zona",
      },
      {
        title: "Fuera del consultorio",
        body:
          "Escuela, plaza y club: el entorno se elige según los objetivos y las posibilidades de la familia.",
        meta: "Trabajo en contexto",
      },
    ],
    coordination:
      "La frecuencia y la modalidad se acuerdan en la primera conversación. La base está en Roldán; también se atiende en Funes y Rosario según zona y edad.",
    faqs: [
      {
        question: "¿Dónde queda el consultorio en Roldán?",
        answer:
          "La dirección exacta se comparte cuando se coordina la consulta, para cuidar la privacidad del espacio.",
      },
      {
        question: "¿Se puede trabajar a domicilio?",
        answer:
          "Sí, cuando el objetivo es aplicar apoyos en la rutina. Se evalúa según zona, edad y disponibilidad.",
      },
      {
        question: "¿Atienden familias de otras localidades?",
        answer:
          "Sí. Roldán es la base; también se coordina la atención en Funes y Rosario según zona y edad.",
      },
    ],
  },
  funes: {
    slug: "funes",
    city: "Funes",
    kicker: "Clínica · Funes",
    h1: "Terapia ocupacional en Funes.",
    lede:
      "Atención coordinada para familias de Funes, con la misma mirada clínica y objetivos claros. Según zona y edad, el trabajo puede ser en el consultorio base o en el entorno cotidiano.",
    image: {
      src: "/img/consul01.png",
      alt: "Sesión de terapia ocupacional en una sala con columpios y bloques de colores.",
      width: 851,
      height: 654,
    },
    modalitiesTitle: "Una atención que se coordina.",
    modalities: [
      {
        title: "Atención en Funes",
        body:
          "La atención en Funes se coordina según zona y edad. La primera conversación define si el espacio es el consultorio base o el entorno cotidiano.",
        meta: "Coordinación previa",
      },
      {
        title: "Domicilio y escuela",
        body:
          "Cuando el objetivo es transferir apoyos, el acompañamiento puede incluir casa, escuela o club, junto a la familia.",
        meta: "Trabajo en contexto",
      },
      {
        title: "Continuidad",
        body:
          "Los objetivos se revisan cada seis meses o antes si el caso lo requiere; el alta se acuerda al cumplirlos.",
        meta: "Proceso con cierre",
      },
    ],
    coordination:
      "La atención en consultorio se coordina desde la base de Roldán. Para Funes se evalúa zona, edad y disponibilidad antes de confirmar la sede y la frecuencia.",
    faqs: [
      {
        question: "¿Hay un consultorio permanente en Funes?",
        answer:
          "No se anuncia un consultorio permanente. La atención en Funes se coordina según zona y edad, y puede realizarse en la base de Roldán o en el entorno cotidiano.",
      },
      {
        question: "¿Atienden a domicilio en Funes?",
        answer:
          "Puede incluirse cuando el objetivo lo requiere. Se acuerda en la primera conversación, según zona y disponibilidad.",
      },
      {
        question: "¿Puedo consultar si vivo en otra localidad?",
        answer:
          "Sí. Escribí con tu localidad, la edad de la persona y el motivo de consulta; evaluamos la mejor sede y modalidad.",
      },
    ],
  },
  rosario: {
    slug: "rosario",
    city: "Rosario",
    kicker: "Clínica · Rosario",
    h1: "Terapia ocupacional en Rosario.",
    lede:
      "Rosario es la referencia para muchas familias que viajan a consulta. La atención se coordina según zona, edad y objetivos, en el consultorio base o en el entorno cotidiano.",
    image: {
      src: "/img/consul03.png",
      alt: "Trabajo con bloques y superficies en el espacio de terapia ocupacional.",
      width: 821,
      height: 762,
    },
    modalitiesTitle: "Consultorio y atención fuera del consultorio.",
    modalities: [
      {
        title: "Consulta desde Rosario",
        body:
          "Si venís de Rosario u otra localidad, la primera conversación permite ordenar el motivo y evaluar la sede y la frecuencia.",
        meta: "Familias que viajan",
      },
      {
        title: "Consultorio y entorno",
        body:
          "La atención puede ser en el consultorio base o en casa, escuela o club, según lo que el caso necesite.",
        meta: "Modalidad coordinada",
      },
      {
        title: "Familias que viajan",
        body:
          "Para quienes viajan, se planifican frecuencia, objetivos y, si corresponde, un tratamiento intensivo de diez sesiones continuas.",
        meta: "Planificación",
      },
    ],
    coordination:
      "No se anuncia un consultorio permanente en Rosario. La atención se coordina según zona y edad; la sede y la modalidad se definen en la primera conversación.",
    faqs: [
      {
        question: "¿Atienden en consultorio en Rosario?",
        answer:
          "La atención en Rosario se coordina según zona y edad. No se anuncia un consultorio permanente en la ciudad; según el caso, se define la base de Roldán o el entorno cotidiano.",
      },
      {
        question: "¿Conviene consultar si vivo lejos?",
        answer:
          "Sí. Escribí con tu localidad, la edad de la persona y el motivo; evaluamos sede, frecuencia y si conviene un formato intensivo.",
      },
      {
        question: "¿Qué incluye la primera consulta?",
        answer:
          "Una conversación para entender el motivo, la edad y las prioridades. Después se define la evaluación y la modalidad.",
      },
    ],
  },
} satisfies Record<string, CityClinic>;
