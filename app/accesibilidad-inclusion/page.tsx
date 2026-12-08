import type { Metadata } from "next";
import AccesibilidadPage from "@/components/AccesibilidadPage";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/faq-schema";
import { faqsByPage } from "@/lib/faqs";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata.accesibilidad;

export default function Page() {
  return (
    <>
      <AccesibilidadPage />
      <JsonLd data={faqSchema(faqsByPage.accesibilidad, "/accesibilidad-inclusion/")} />
    </>
  );
}
