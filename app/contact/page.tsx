import { Icon, type IconName } from "@/components/Icon";
import { Checklist, FaqSection, Head, JsonLd, Link, LinkList, PageTop, Table } from "@/components/ui";
import { ADDRESS, COMPANY, EMAIL, SITE, mailto, meta } from "@/lib/site";

const TITLE = "Contact Zexy";
const LEAD = "Tell us what is going on. Choosing a topic helps the right message get seen first.";
export const metadata = meta(
  "/contact",
  TITLE,
  "Contact Zexy for help with your account, safety reports, copyright, privacy requests, press and partnerships.",
);

const TOPICS: [topic: string, about: string, icon: IconName][] = [
  ["Help with my account", "Include the email address you use to sign in and what you expected to happen.", "user"],
  ["Urgent: safety report", "For private images, threats or anything involving a child. Include a link or username.", "shield"],
  ["Copyright complaint", "Include a link to the copy and proof that the work is yours.", "flag"],
  ["Privacy request", "To see, correct or erase your data. Write from your account's email address.", "eye"],
  ["Press and partnerships", "Tell us who you are and when you need a reply.", "mail"],
];

export default function Contact() {
  return (
    <>
      <PageTop title={TITLE} lead={LEAD} path="/contact" />
      <JsonLd
        data={{
          "@type": "ContactPage",
          name: TITLE,
          url: `${SITE}/contact`,
          mainEntity: {
            "@type": "Organization",
            name: "Zexy",
            url: SITE,
            contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: EMAIL },
          },
        }}
      />
      <section className="wrap after">
        <Head title="Choose a topic">Each one opens an email with the subject filled in.</Head>
        <ul className="links">
          {TOPICS.map(([topic, about, icon]) => (
            <li key={topic}>
              <a href={mailto(topic)}>
                <Icon name={icon} />
                <span>
                  <strong>{topic}</strong>
                  <span className="soft">{about}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="cols" style={{ marginTop: 56 }}>
          <div>
            <h3>Email</h3>
            <p>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
          </div>
          <div>
            <h3>Post</h3>
            <p>
              {COMPANY}
              <br />
              {ADDRESS}
            </p>
          </div>
          <div>
            <h3>Formal complaints</h3>
            <p>
              See <Link href="/grievance-redressal">grievance redressal</Link> for who handles them and how long it
              takes.
            </p>
          </div>
        </div>
      </section>
      <section className="band tint">
        <div className="wrap split start">
          <Head title="Before you press send">
            A complete message saves you a second one. Never send passwords, codes or bank details.
          </Head>
          <Checklist
            items={[
              "I am writing from my Zexy account’s email address",
              "I included my username",
              "I added a link or a screenshot of the problem",
              "I said what I expected to happen",
              "I named my phone and browser, if something is broken",
            ]}
          />
        </div>
      </section>
      <section className="wrap band">
        <Head title="How quickly we answer formal complaints" />
        <Table
          head={["What", "Our limit"]}
          rows={[
            ["We confirm that we received it", "24 hours"],
            ["Intimate images and impersonation", "Action within 2 hours"],
            ["Other complaints", "Resolved within 7 days"],
            ["Requests about your data", "Answered within 7 days"],
          ]}
        />
      </section>
      <section className="wrap after">
        <Head title="In immediate danger?">
          Zexy is not an emergency service. In India, call 112. For a child, call 1098. For online fraud, call 1930.
        </Head>
      </section>
      <section className="wrap after">
        <Head title="You may not need to write" />
        <LinkList
          links={[
            { path: "/faq", name: "Questions", about: "Short answers about accounts, safety and price." },
            { path: "/delete-account", name: "Delete your account", about: "Do it yourself in a few taps." },
            { path: "/safety", name: "Safety", about: "How to report, block and get help." },
          ]}
        />
      </section>
      <div className="tint">
        <FaqSection
          title="Questions about contacting us"
          faqs={[
            {
              q: "Is there a phone number for Zexy support?",
              a: "No. We answer by email. Anyone who calls you as Zexy support and asks for codes or money is not from Zexy.",
            },
            {
              q: "Can I report something without an account?",
              a: "Yes. Email us with a link or username. Put “Urgent” in the subject if it involves a child, private images or threats.",
            },
            {
              q: "Can you help me recover my Google account?",
              a: "No, only Google can do that. Once you can sign in to Google again, you can sign in to Zexy.",
            },
          ]}
        />
      </div>
    </>
  );
}
