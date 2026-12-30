import { Closing, Faqs, PageTop, Status } from "@/components/ui";
import { meta } from "@/lib/site";

const TITLE = "Zexy is free today";
const LEAD = "No sign-up fee, no monthly fee and no card needed, for creators and for fans.";
export const metadata = meta(
  "/pricing",
  "Pricing: free for creators and fans",
  "Zexy is free for creators and fans today. See what is included, what is not available yet and what happens before paid features start.",
);

const QUESTIONS = [
  {
    q: "Will Zexy always be free?",
    a: "We plan to add paid features, such as paid memberships. We will publish prices and fees on this page before they start, and nothing will be charged without you agreeing to it first.",
  },
  {
    q: "Will free memberships turn into paid ones?",
    a: "No one is charged automatically. We do not hold any card or bank details, so a fan would have to choose to pay.",
  },
  {
    q: "What will Zexy's fee be?",
    a: "It has not been announced. We will publish it here, with payout terms, before creators can charge.",
  },
  {
    q: "Someone asked me to pay for Zexy. Is that real?",
    a: "No. Zexy does not take payments today. Do not pay, and tell us through the contact page.",
  },
];

export default function Pricing() {
  return (
    <>
      <PageTop title={TITLE} lead={LEAD} path="/pricing" />
      <section className="wrap band">
        <Status />
      </section>
      <section className="wrap" style={{ paddingBottom: "clamp(56px, 8vw, 104px)" }}>
        <div className="head">
          <h2>Questions about price</h2>
        </div>
        <Faqs faqs={QUESTIONS} />
      </section>
      <Closing />
    </>
  );
}
