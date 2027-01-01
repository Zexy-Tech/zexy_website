import { Cards, Closing, FaqSection, Head, Link, PageTop, Status, Steps, Table } from "@/components/ui";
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
      <PageTop title={TITLE} lead={LEAD} path="/pricing">
        <Link href="/download" className="btn light">
          Start free
        </Link>
        <Link href="/features" className="btn line">
          See all features
        </Link>
      </PageTop>
      <section className="wrap band">
        <Status />
      </section>
      <section className="wrap after">
        <Head title="What everything costs today" />
        <Table
          head={["", "For creators", "For fans"]}
          rows={[
            ["Account", "Free", "Free"],
            ["Posts", "Free to publish", "Free to open, if you have joined"],
            ["Membership", "Free to offer, one plan", "Free to join"],
            ["Live streams", "Free to host", "Free to watch"],
            ["Messages", "Free", "Free, with an active subscription"],
            ["Products", "Free to show, up to three", "For viewing only"],
            ["Card or bank details", "Not asked for", "Not asked for"],
          ]}
        />
      </section>
      <section className="band navy">
        <div className="wrap">
          <Head title="What happens before paid features start">In this order, with no surprises.</Head>
          <Steps
            steps={[
              ["We publish prices", "Fees, taxes and payout terms appear on this page first."],
              ["We update the terms", "Refund, cancellation and creator terms are rewritten in full."],
              ["You decide", "Creators accept the terms before they can charge. Fans choose whether to pay."],
              ["Free stays free", "A free membership does not turn into a paid one unless you agree."],
            ]}
          />
        </div>
      </section>
      <section className="wrap band">
        <Head title="Spot a payment scam">Zexy takes no payments today, so every request for money is a fake.</Head>
        <Cards
          cards={[
            ["rupee", "“Pay to activate your account”", "There is no activation fee. Do not pay."],
            ["key", "“Share the code we sent you”", "We never ask for a one-time code or your Google password."],
            ["download", "“Install this app file”", <>Use only the link on our <Link href="/download">download page</Link>.</>],
            ["phone", "Already paid?", "Call 1930, the national cyber fraud helpline, and tell your bank at once."],
          ]}
        />
      </section>
      <div className="tint">
        <FaqSection title="Questions about price" faqs={QUESTIONS} />
      </div>
      <Closing />
    </>
  );
}
