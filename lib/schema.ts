import {
  ogImageUrl,
  siteDescription,
  siteEmail,
  siteInstagram,
  siteName,
  sitePhone,
  siteTagline,
  siteUrl,
} from "@/lib/metadata";

const personId = `${siteUrl}/#maria-belen-cortese`;
const serviceId = `${siteUrl}/#bele-cortese`;
const websiteId = `${siteUrl}/#website`;

export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: siteUrl,
      name: siteName,
      description: siteDescription,
      inLanguage: "es-AR",
      publisher: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: "María Belén Cortese",
      alternateName: siteName,
      jobTitle: "Terapeuta Ocupacional",
      description:
        "Terapeuta Ocupacional. Clínica, accesibilidad e inclusión, formación y comunidad profesional.",
      url: `${siteUrl}/trayectoria/`,
      email: siteEmail,
      telephone: sitePhone,
      knowsLanguage: ["es", "it"],
      image: ogImageUrl,
      sameAs: [siteInstagram],
      knowsAbout: [
        "Terapia Ocupacional",
        "Integración sensorial",
        "Accesibilidad e inclusión",
        "Formación y experiencias",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": serviceId,
      name: siteName,
      url: siteUrl,
      image: ogImageUrl,
      description: siteDescription,
      slogan: siteTagline,
      email: siteEmail,
      telephone: sitePhone,
      founder: { "@id": personId },
      sameAs: [siteInstagram],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: siteEmail,
        telephone: sitePhone,
        availableLanguage: ["es", "it"],
        areaServed: "AR",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Áreas de Bele Cortese",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Clínica",
              serviceType: "Terapia Ocupacional",
              url: `${siteUrl}/clinica/`,
              description: "Terapia Ocupacional para niñas, niños y adolescentes.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Accesibilidad e inclusión",
              serviceType: "Accesibilidad e inclusión",
              url: `${siteUrl}/accesibilidad-inclusion/`,
              description: "Diagnóstico, acompañamiento en producción e inclusión laboral para organizaciones.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Formación y experiencias",
              serviceType: "Formación",
              url: `${siteUrl}/formacion/`,
              description: "Conferencias, talleres, jornadas, programas y encuentros.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "We Love TO",
              serviceType: "Comunidad profesional",
              url: `${siteUrl}/we-love-to/`,
              description: "Supervisión y comunidad para terapeutas ocupacionales y estudiantes.",
            },
          },
        ],
      },
      serviceType: "Terapia Ocupacional",
      areaServed: [
        { "@type": "City", name: "Roldán" },
        { "@type": "City", name: "Funes" },
        { "@type": "City", name: "Rosario" },
        { "@type": "Country", name: "Argentina" },
      ],
      availableLanguage: ["es", "it"],
      knowsAbout: [
        "Terapia Ocupacional",
        "Integración sensorial",
        "Accesibilidad e inclusión",
        "Formación y experiencias",
      ],
    },
  ],
};
