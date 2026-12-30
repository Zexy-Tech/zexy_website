import { Closing, Faqs, JsonLd, Link, PageTop } from "@/components/ui";
import { FAQS } from "@/lib/content";
import { meta } from "@/lib/site";

const TITLE = "Questions and answers";
const LEAD = "What Zexy is, how it works for creators and fans, and how to look after your account.";
export const metadata = meta("/faq", TITLE, LEAD);

export default function Faq() {
  return (
    <>
      <PageTop title={TITLE} lead={LEAD} path="/faq" />
      <JsonLd
        data={{
          "@type": "FAQPage",
          mainEntity: FAQS.flatMap((g) => g.faqs).map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }}
      />
      <div className="wrap band" style={{ display: "grid", gap: 64 }}>
        {FAQS.map(({ group, faqs }) => (
          <section key={group}>
            <h2 style={{ marginBottom: 14 }}>{group}</h2>
            <Faqs faqs={faqs} />
          </section>
        ))}
        <p>
          Something else? <Link href="/contact">Write to us</Link>.
        </p>
      </div>
      <Closing />
    </>
  );
}
