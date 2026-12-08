import type { Metadata } from "next";
import FormacionPage from "@/components/FormacionPage";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/faq-schema";
import { faqsByPage } from "@/lib/faqs";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata.formacion;

export default function Page() {
  return (
    <>
      <FormacionPage />
      <JsonLd data={faqSchema(faqsByPage.formacion, "/formacion/")} />
    </>
  );
}
