import type { Metadata } from "next";
import ContactPage from "@/components/ContactPage";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/faq-schema";
import { faqsByPage } from "@/lib/faqs";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata.contacto;

export default function Page() {
  return (
    <>
      <ContactPage />
      <JsonLd data={faqSchema(faqsByPage.contacto, "/contacto/")} />
    </>
  );
}
