import { Cards, Checklist, Closing, FaqSection, Head, Link, LinkList, PageTop, Table } from "@/components/ui";
import { LEGAL_EXTRA } from "@/lib/extras";
import { LEGAL, mailto, meta } from "@/lib/site";

const TITLE = "Safety on Zexy";
const LEAD = "How we protect creators and fans, what you can do yourself and where to get help.";
export const metadata = meta(
  "/safety",
  TITLE,
  "Safety on Zexy: adults only, reporting and blocking, watermarks, account security, and where to get help in India.",
);

const RULES = ["/community-guidelines", "/child-safety", "/grievance-redressal", "/copyright-policy"];

export default function Safety() {
  return (
    <>
      <PageTop title={TITLE} lead={LEAD} path="/safety">
        <a href="#get-help" className="btn light">
          Get help now
        </a>
        <Link href="/community-guidelines" className="btn line">
          Read the rules
        </Link>
      </PageTop>
      <section className="wrap band">
        <div className="head">
          <h2>What is built in</h2>
        </div>
        <ul className="cols">
          <li>
            <h3>Adults only</h3>
            <p className="soft">Everyone gives their date of birth and must be 18 or over.</p>
          </li>
          <li>
            <h3>Messages from subscribers only</h3>
            <p className="soft">Strangers cannot message a creator without joining first.</p>
          </li>
          <li>
            <h3>Blocking</h3>
            <p className="soft">A blocked fan can no longer message the creator.</p>
          </li>
          <li>
            <h3>Reporting</h3>
            <p className="soft">Report posts and accounts inside Zexy. A person reviews every report.</p>
          </li>
          <li>
            <h3>Watermarks</h3>
            <p className="soft">Creators can put the viewing fan’s name over their content.</p>
          </li>
          <li>
            <h3>Session control</h3>
            <p className="soft">See where you are signed in and sign out of every device at once.</p>
          </li>
        </ul>
      </section>
      <section className="band navy">
        <div className="wrap">
          <div className="head">
            <h2>Look after yourself</h2>
          </div>
          <ul className="cols">
            <li>
              <h3>Keep it on Zexy</h3>
              <p>
                Be careful when someone wants to move to another app or asks for money. Zexy does not take payments
                today.
              </p>
            </li>
            <li>
              <h3>Guard your details</h3>
              <p>
                Do not share your address, documents, bank details or one-time codes. We will never ask for your Google
                password.
              </p>
            </li>
            <li>
              <h3>Secure your Google account</h3>
              <p>Turn on two-step verification. Whoever controls your Google account controls your Zexy account.</p>
            </li>
          </ul>
        </div>
      </section>
      <section id="get-help" className="wrap band split start">
        <div className="prose">
          <h2>If something is wrong</h2>
          <ol>
            <li>Take a screenshot in case the content disappears, but never of anything sexual involving a child.</li>
            <li>Report the post or account in Zexy and choose the closest reason.</li>
            <li>
              For private images shared without consent, or anything involving a child, also{" "}
              <a href={mailto("Urgent: safety report")}>email us with “Urgent” in the subject</a>.
            </li>
          </ol>
        </div>
        <div className="prose">
          <h2>Help outside Zexy, in India</h2>
          <ul>
            <li>Immediate danger: call 112.</li>
            <li>A child needs help: call Childline on 1098.</li>
            <li>Online fraud: call 1930.</li>
            <li>
              Cybercrime, including private images: <a href="https://cybercrime.gov.in">cybercrime.gov.in</a>.
            </li>
          </ul>
        </div>
      </section>
      <section className="wrap after">
        <Head title="What happens after you report">A person reviews every report.</Head>
        <Table
          head={["Step", "What we do"]}
          rows={[
            ["Received", "We confirm complaints within 24 hours."],
            ["Urgent cases", "We act on intimate images and impersonation within 2 hours. Child safety comes before everything else."],
            ["Other cases", "We resolve them within 7 days."],
            ["Outcome", "We may remove the content, end a live, or suspend or close an account."],
            ["If you disagree", <>Use the appeal steps in <Link key="g" href="/grievance-redressal">grievance redressal</Link>.</>],
          ]}
        />
      </section>
      <section className="band tint">
        <div className="wrap split start">
          <div>
            <Head title="A five-minute safety check">Worth doing once a month, for creators and fans.</Head>
            <p>
              Creators can go further with the guide to{" "}
              <Link href="/guides/protect-your-content">protecting your content</Link>.
            </p>
          </div>
          <Checklist
            items={[
              "Two-step verification is on for my Google account",
              "I recognise every device in my active sessions",
              "My profile does not show my address or phone number",
              "I know where the block and report options are",
              "I have not shared codes or bank details with anyone",
            ]}
          />
        </div>
      </section>
      <section className="wrap band">
        <Head title="Warning signs" />
        <Cards
          cards={[
            ["rupee", "Requests for money", "For access, fees, gifts or emergencies. Zexy takes no payments today."],
            ["clock", "Pressure to hurry", "Scammers want you to act before you think."],
            ["user", "A profile that copies someone", "Check the username and the linked accounts, then report it."],
            ["lock", "Threats to share images", "Do not pay. Keep the evidence, report it, and contact cybercrime.gov.in."],
          ]}
        />
      </section>
      <section className="wrap after">
        <Head title="The rules in full" />
        <LinkList links={LEGAL.filter((l) => RULES.includes(l.path))} />
      </section>
      <div className="tint">
        <FaqSection
          title="Questions about safety"
          faqs={["/community-guidelines", "/security", "/grievance-redressal"].flatMap((path) =>
            LEGAL_EXTRA[path].faqs.slice(0, 2),
          )}
        />
      </div>
      <Closing />
    </>
  );
}
