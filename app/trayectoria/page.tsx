import type { Metadata } from "next";
import TrayectoriaPage from "@/components/TrayectoriaPage";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/faq-schema";
import { faqsByPage } from "@/lib/faqs";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata.trayectoria;

export default function Page() {
  return (
    <>
      <TrayectoriaPage />
      <JsonLd data={faqSchema(faqsByPage.trayectoria, "/trayectoria/")} />
    </>
  );
}
