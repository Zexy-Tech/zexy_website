import { Closing, Link, LinkList, PageTop } from "@/components/ui";
import { LEGAL, meta } from "@/lib/site";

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
      <PageTop title={TITLE} lead={LEAD} path="/safety" />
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
      <section className="wrap band split" style={{ alignItems: "start" }}>
        <div className="prose">
          <h2>If something is wrong</h2>
          <ol>
            <li>Take a screenshot in case the content disappears, but never of anything sexual involving a child.</li>
            <li>Report the post or account in Zexy and choose the closest reason.</li>
            <li>
              For private images shared without consent, or anything involving a child, also{" "}
              <Link href="/contact">write to us</Link> with “Urgent” in the subject.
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
      <section className="wrap" style={{ paddingBottom: "clamp(56px, 8vw, 104px)" }}>
        <div className="head">
          <h2>The rules in full</h2>
        </div>
        <LinkList links={LEGAL.filter((l) => RULES.includes(l.path))} />
      </section>
      <Closing />
    </>
  );
}
