import type { Metadata } from "next";
import ClinicaPage from "@/components/ClinicaPage";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/faq-schema";
import { faqsByPage } from "@/lib/faqs";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata.clinica;

export default function Page() {
  return (
    <>
      <ClinicaPage />
      <JsonLd data={faqSchema(faqsByPage.clinica, "/clinica/")} />
    </>
  );
}
