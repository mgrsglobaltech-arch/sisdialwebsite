import type { Content } from "@/content/types";
import { JsonLd, faqLd } from "@/lib/seo";
import { Split } from "@/components/Split";

export function Faq({ content }: { content: Content }) {
  return (
    <section className="faq light" id="faq" aria-labelledby="faqTitle">
      <div className="wrap">
        <p className="eyebrow rv">Questions</p>
        <Split id="faqTitle">Vehicle advertising, <em>answered.</em></Split>
        <div className="faq-list">
          {content.faqs.map((f, i) => (
            <details className="rv" key={f.question} open={i === 0}><summary>{f.question}<i aria-hidden="true"></i></summary><p>{f.answer}</p></details>
          ))}
        </div>
      </div>
      <JsonLd data={faqLd(content)} />
    </section>
  );
}
