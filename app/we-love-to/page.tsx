import type { Metadata } from "next";
import WeLoveToPage from "@/components/WeLoveToPage";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/faq-schema";
import { faqsByPage } from "@/lib/faqs";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata.welove;

export default function Page() {
  return (
    <>
      <WeLoveToPage />
      <JsonLd data={faqSchema(faqsByPage.welove, "/we-love-to/")} />
    </>
  );
}
