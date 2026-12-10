import type { Metadata } from "next";
import CityClinicPage from "@/components/CityClinicPage";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/faq-schema";
import { cityClinics } from "@/lib/clinic-cities";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata["clinica-funes"];

export default function Page() {
  const content = cityClinics.funes;

  return (
    <>
      <CityClinicPage content={content} />
      <JsonLd data={faqSchema(content.faqs, `/clinica/${content.slug}/`)} />
    </>
  );
}
