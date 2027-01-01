import { Cards, Closing, FaqData, Faqs, Head, Link, LinkList, PageTop, anchor } from "@/components/ui";
import { FAQS, FEATURES } from "@/lib/content";
import { FEATURE_EXTRA } from "@/lib/extras";
import { meta } from "@/lib/site";

const TITLE = "Questions and answers";
const LEAD = "What Zexy is, how it works for creators and fans, and how to look after your account.";
export const metadata = meta("/faq", TITLE, LEAD);

const GROUPS = [
  ...FAQS,
  {
    group: "Posts, lives and plans",
    faqs: ["exclusive-posts", "live-streaming", "memberships", "creator-profile"].flatMap((s) => FEATURE_EXTRA[s].faqs),
  },
  {
    group: "Messages and protection",
    faqs: [
      ...["messages", "content-protection"].flatMap((s) => FEATURE_EXTRA[s].faqs),
      FEATURES.find((f) => f.slug === "content-protection")!.faqs[0],
    ],
  },
];

export default function Faq() {
  return (
    <>
      <PageTop title={TITLE} lead={LEAD} path="/faq" />
      <FaqData faqs={GROUPS.flatMap((g) => g.faqs)} />
      <nav className="wrap" aria-label="Question topics">
        <ul className="chips">
          {GROUPS.map(({ group }) => (
            <li key={group}>
              <a href={`#${anchor(group)}`}>{group}</a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="wrap band" style={{ display: "grid", gap: 64 }}>
        {GROUPS.map(({ group, faqs }) => (
          <section key={group}>
            <h2 id={anchor(group)} style={{ marginBottom: 14 }}>
              {group}
            </h2>
            <Faqs faqs={faqs} />
          </section>
        ))}
      </div>
      <section className="band tint">
        <div className="wrap">
          <Head title="Go straight to it" />
          <Cards
            cards={[
              ["trash", "Delete my account", <>Follow the <Link href="/delete-account">steps for the app or website</Link>.</>],
              ["flag", "Report something", <>See <Link href="/safety">what to do and who can help</Link>.</>],
              ["eye", "See my data", <>Read <Link href="/privacy-policy">your rights</Link> and how to use them.</>],
              ["rupee", "Check the price", <>Look at <Link href="/pricing">what is free and what comes later</Link>.</>],
            ]}
          />
        </div>
      </section>
      <section className="wrap band">
        <Head title="Still looking?" />
        <LinkList
          links={[
            { path: "/how-it-works", name: "How Zexy works", about: "The whole journey, step by step." },
            { path: "/guides", name: "Guides", about: "Practical reading with checklists." },
            { path: "/contact", name: "Write to us", about: "Pick a topic so the right message is seen first." },
          ]}
        />
      </section>
      <Closing />
    </>
  );
}
