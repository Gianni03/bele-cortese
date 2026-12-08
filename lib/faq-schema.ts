import { siteUrl } from "@/lib/metadata";
import type { FaqItem } from "@/lib/faqs";

export function faqSchema(items: readonly FaqItem[], path: string) {
  const pageUrl = new URL(path, siteUrl).toString();

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    url: pageUrl,
    inLanguage: "es-AR",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
