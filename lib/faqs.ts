import { siteEmail, siteHours, siteLanguages, sitePhone } from "@/lib/metadata";

export type FaqItem = {
  question: string;
  answer: string;
};

export const faqsByPage = {
  clinica: [
    {
      question: "¿A qué edades acompaña?",
      answer:
        "Evaluación y tratamiento, de 0 a 18 años. En adultos, únicamente perfil sensorial, como evaluación.",
    },
    {
      question: "¿Dónde atiende?",
      answer: `Roldán es la base. Funes y Rosario se evalúan según zona y edad. La atención es de ${siteHours} y se puede consultar en español o italiano. La modalidad y la frecuencia se acuerdan en la primera conversación.`,
    },
    {
      question: "¿Cuál es la diferencia entre evaluación, tratamiento y tratamiento intensivo?",
      answer:
        "La evaluación son cinco encuentros con entrevista familiar, observación cotidiana y exploración del procesamiento sensorial, la praxis y la motricidad; cierra con devolución, informe y objetivos. El tratamiento es semanal, con revisión cada seis meses y alta al cumplir objetivos. El intensivo son diez sesiones continuas para familias del interior.",
    },
    {
      question: "¿La integración sensorial es un servicio separado?",
      answer:
        "No. La integración sensorial es un abordaje dentro de Terapia Ocupacional. Modalidad, cobertura y honorarios son datos informativos, no servicios.",
    },
    {
      question: "¿Qué incluye la alimentación?",
      answer:
        "Es un proceso propio de evaluación y tratamiento, con objetivos y tiempos claros. No es un complemento del tratamiento general.",
    },
    {
      question: "¿Atiende a personas adultas?",
      answer:
        "Solo se ofrece evaluación de perfil sensorial en adultos, con informe. No se anuncia tratamiento para adultos.",
    },
    {
      question: "¿Cómo se inicia una consulta?",
      answer:
        "Podés usar WhatsApp, email o el formulario. WhatsApp suele ser la vía más directa, pero no es obligatoria. No compartas historias clínicas, diagnósticos ni datos sensibles en formularios.",
    },
    {
      question: "¿El acompañamiento tiene un final?",
      answer:
        "Sí. El tratamiento se organiza con objetivos, revisión cada seis meses y alta al cumplirlos, con un cierre acordado.",
    },
  ],
  accesibilidad: [
    {
      question: "¿Qué tipo de organizaciones acompaña?",
      answer:
        "Organizaciones deportivas, culturales y organismos públicos. El trabajo tiene alcance nacional.",
    },
    {
      question: "¿Qué incluye un diagnóstico de accesibilidad?",
      answer:
        "Revisamos experiencias, espacios y procesos para identificar barreras y definir criterios priorizados. El resultado incluye un mapa de barreras y recomendaciones.",
    },
    {
      question: "¿Acompañan durante la producción o solo al final?",
      answer:
        "Acompaño durante la producción, junto a equipos y proveedores, para que las decisiones de accesibilidad lleguen a la implementación.",
    },
    {
      question: "¿La inclusión laboral es una oferta aparte?",
      answer:
        "Sí. Es una de las tres formas de trabajo, junto con diagnóstico y criterios, y acompañamiento en producción. Incluye análisis de puestos, ajustes razonables y acompañamiento.",
    },
    {
      question: "¿Los campos de experiencia son servicios separados?",
      answer:
        "No. Sensorial, cognitivo, físico, eventos y diseño inclusivo son contexto profesional; no se contratan como piezas separadas.",
    },
    {
      question: "¿Cómo se maneja la confidencialidad?",
      answer:
        "No se publican nombres, escudos, fotos ni ciudades de proyectos reservados. La experiencia se muestra solo con autorización y contexto validado.",
    },
    {
      question: "¿Cómo se inicia una consulta?",
      answer:
        "Podés usar email, formulario o WhatsApp. El email suele ser la vía preferida para organizaciones, pero no es excluyente.",
    },
  ],
  formacion: [
    {
      question: "¿A quién está dirigida la formación?",
      answer:
        "A escuelas, equipos, instituciones y familias. El alcance es nacional.",
    },
    {
      question: "¿Qué formatos ofrece?",
      answer:
        "Conferencias, talleres y jornadas, programas y encuentros. Cada propuesta se adapta al público y al momento.",
    },
    {
      question: "¿Las actividades están abiertas?",
      answer:
        "No hay actividades abiertas confirmadas. Las propuestas de formación se coordinan por consulta.",
    },
    {
      question: "¿Cómo pido una propuesta?",
      answer:
        "Por email, con institución o grupo, público estimado, tema o formato de interés y fechas tentativas.",
    },
    {
      question: "¿Se adaptan los contenidos?",
      answer:
        "Sí. Cada propuesta se piensa para el público y el momento; los detalles se acuerdan en la consulta.",
    },
    {
      question: "¿Hay propuestas para familias?",
      answer:
        "Sí, encuentros y propuestas para familias, según la actividad y el estado de cada edición.",
    },
    {
      question: "¿Cómo se confirma una fecha?",
      answer:
        "No hay fechas publicadas. La fecha y las condiciones se acuerdan por email.",
    },
  ],
  welove: [
    {
      question: "¿Qué es We Love TO?",
      answer:
        "Una comunidad de supervisión y recursos para terapeutas ocupacionales y estudiantes. Está en construcción y se ofrece como acceso temprano.",
    },
    {
      question: "¿Para quién es?",
      answer:
        "Para terapeutas ocupacionales y estudiantes de Latinoamérica.",
    },
    {
      question: "¿Ya está abierta la membresía?",
      answer:
        "No. No se presenta como una membresía abierta ni se prometen funciones que todavía no existen. El acceso temprano se coordina por email.",
    },
    {
      question: "¿Qué incluye?",
      answer:
        "Supervisiones, materiales, encuentros en vivo y foro. La disponibilidad de cada espacio se confirma según el estado de la comunidad.",
    },
    {
      question: "¿Dónde funciona la comunidad?",
      answer:
        "La comunidad se gestiona en Kli; el acceso temprano se hace desde la landing de We Love TO.",
    },
    {
      question: "¿Cómo expreso interés?",
      answer: `Entrá a la landing de Kli o escribí a ${siteEmail} para consultar por supervisiones o pedir que te avise cuando la comunidad abra.`,
    },
    {
      question: "¿Hay costo o fecha de apertura?",
      answer: "El precio y la fecha de apertura no están publicados.",
    },
  ],
  trayectoria: [
    {
      question: "¿Quién es María Belén Cortese?",
      answer:
        "Es licenciada en Terapia Ocupacional, con más de 20 años de experiencia en neurodesarrollo, integración sensorial, neurodiversidad e inclusión. Su trabajo reúne práctica clínica, gestión institucional, coordinación de equipos, accesibilidad y formación.",
    },
    {
      question: "¿Cómo se verifican las credenciales?",
      answer:
        "La formación y la experiencia institucional se publican con autorización y contexto. No se publican datos de residentes, pacientes, clientes ni proyectos confidenciales.",
    },
    {
      question: "¿Se publican métricas o nombres de proyectos?",
      answer:
        "No se publican métricas, premios ni resultados. Solo se nombran instituciones cuando existe autorización; los proyectos alcanzados por confidencialidad se publican cuando la institución los anuncie.",
    },
    {
      question: "¿Dónde se ven las áreas de trabajo?",
      answer:
        "En las páginas de Clínica, Accesibilidad e inclusión, Formación y experiencias, y We Love TO.",
    },
  ],
  contacto: [
    {
      question: "¿Qué canal uso para una consulta clínica?",
      answer:
        "Podés usar WhatsApp, email o el formulario. WhatsApp suele ser la vía más directa, pero no es obligatoria. No envíes datos clínicos sensibles en formularios.",
    },
    {
      question: "¿Qué canal uso para una organización?",
      answer:
        "Podés usar email, formulario o WhatsApp. El email suele ser la vía preferida para organizaciones, formación y We Love TO, pero no es excluyente.",
    },
    {
      question: "¿Todos los canales sirven para todas las áreas?",
      answer:
        "Sí. Las preferencias son orientativas; ninguna consulta queda limitada a un canal.",
    },
    {
      question: "¿Qué incluyo en el mensaje?",
      answer:
        "Motivo general, área de interés, nombre y un medio de contacto. Para Clínica, edad y zona; para organización, tipo de proyecto; para formación, público y tema.",
    },
    {
      question: "¿Puedo enviar diagnósticos o historia clínica?",
      answer:
        "No. No se solicitan datos clínicos sensibles para iniciar una consulta.",
    },
    {
      question: "¿Qué canales están disponibles?",
      answer: `El formulario, el email ${siteEmail} y WhatsApp (${sitePhone}). Atención: ${siteHours}, en ${siteLanguages.toLowerCase()}.`,
    },
    {
      question: "¿Hay tiempos de respuesta publicados?",
      answer: "No publicamos tiempos de respuesta.",
    },
  ],
  "accesibilidad-sitio": [
    {
      question: "¿Cómo reduzco el movimiento del sitio?",
      answer:
        "El campo de esferas de la Home respeta prefers-reduced-motion y tiene un control en la navbar para pausarlo. Las demás páginas no tienen movimiento automático.",
    },
    {
      question: "¿Puedo navegar solo con teclado?",
      answer:
        "Sí. Los enlaces, botones, formularios y tarjetas expandibles tienen foco visible y orden de lectura. El sitio incluye un enlace para saltar al contenido.",
    },
    {
      question: "¿Funciona con lector de pantalla?",
      answer:
        "La estructura usa HTML semántico, encabezados jerárquicos, nombres accesibles y contenido en texto. La revisión incluye pruebas con tecnologías de asistencia.",
    },
    {
      question: "¿Cómo reporto una barrera?",
      answer: `Usá el formulario de contacto, área general, o escribí a ${siteEmail} con la página, la barrera encontrada y la tecnología que usás. También podés usar WhatsApp: ${sitePhone}.`,
    },
    {
      question: "¿El sitio declara conformidad WCAG?",
      answer:
        "La base es WCAG 2.2 AA; se busca AAA donde sea viable. No se declara conformidad total.",
    },
  ],
} satisfies Record<string, FaqItem[]>;
