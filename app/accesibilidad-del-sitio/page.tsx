import type { Metadata } from "next";
import AccesibilidadSitioPage from "@/components/AccesibilidadSitioPage";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/faq-schema";
import { faqsByPage } from "@/lib/faqs";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata["accesibilidad-sitio"];

export default function Page() {
  return (
    <>
      <AccesibilidadSitioPage />
      <JsonLd data={faqSchema(faqsByPage["accesibilidad-sitio"], "/accesibilidad-del-sitio/")} />
    </>
  );
}
