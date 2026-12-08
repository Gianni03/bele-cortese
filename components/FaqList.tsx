import { Fragment } from "react";
import { siteEmail } from "@/lib/metadata";
import type { FaqItem } from "@/lib/faqs";

function renderAnswer(answer: string) {
  const parts = answer.split(siteEmail);

  if (parts.length === 1) return answer;

  return parts.map((part, index) => (
    <Fragment key={`${index}-${part.slice(0, 12)}`}>
      {part}
      {index < parts.length - 1 ? (
        <a href={`mailto:${siteEmail}`}>{siteEmail}</a>
      ) : null}
    </Fragment>
  ));
}

export function FaqList({ items }: { items: readonly FaqItem[] }) {
  return (
    <div className="faq">
      {items.map((item) => (
        <details key={item.question}>
          <summary>{item.question}</summary>
          <p>{renderAnswer(item.answer)}</p>
        </details>
      ))}
    </div>
  );
}
