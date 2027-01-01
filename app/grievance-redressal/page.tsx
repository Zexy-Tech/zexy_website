import { LegalPage, List, Mail, legalMeta } from "@/components/LegalPage";
import { Link } from "@/components/ui";
import { ADDRESS, COMPANY, GRIEVANCE_OFFICER, mailto } from "@/lib/site";

export const metadata = legalMeta("/grievance-redressal");

export default function GrievanceRedressal() {
  return (
    <LegalPage
      path="/grievance-redressal"
      sections={[
        [
          "Who to contact",
          <>
            <p>
              {GRIEVANCE_OFFICER}
              <br />
              {COMPANY}
              <br />
              {ADDRESS}
              <br />
              Email: <Mail />
            </p>
            <p>
              Use this for complaints about content, accounts, privacy or a decision we made. For everyday help, start
              with the <Link href="/contact">contact page</Link>.
            </p>
          </>,
        ],
        [
          "What to include",
          <List
            key="l"
            items={[
              "Your name and how to reach you.",
              "Your Zexy username, if you have one.",
              "A link, username or screenshot showing the problem. For anything involving a child, send only the link or username.",
              "What happened and what you want us to do.",
            ]}
          />,
        ],
        [
          "How quickly we act",
          <>
            <p>
              These are the limits we work to under India’s Information Technology (Intermediary Guidelines and Digital
              Media Ethics Code) Rules, 2021, as amended in 2026.
            </p>
            <table>
              <thead>
                <tr>
                  <th>Complaint</th>
                  <th>Our limit</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>We confirm we received your complaint</td>
                  <td>24 hours</td>
                </tr>
                <tr>
                  <td>Intimate images, nudity or sexual content of you, or impersonation including edited images</td>
                  <td>Action within 2 hours</td>
                </tr>
                <tr>
                  <td>Other complaints</td>
                  <td>Resolved within 7 days</td>
                </tr>
              </tbody>
            </table>
            <p>
              For intimate images or impersonation, use the report option in Zexy if you can, because it alerts our team
              at once. Otherwise <a href={mailto("Urgent: complaint")}>email us with “Urgent” in the subject</a>. Urgent
              messages are handled first.
            </p>
            <p>
              If the law sets a shorter limit for your complaint, we follow that. We will tell you what we decided and
              why.
            </p>
          </>,
        ],
        [
          "If we removed your content",
          <p key="p">
            Reply to the notice, or write to the address above and explain why you think we were wrong. We will review
            the decision and answer within the same limits.
          </p>,
        ],
        [
          "If you are not satisfied",
          <>
            <p>
              You can appeal to a Grievance Appellate Committee set up by the Government of India at{" "}
              <a href="https://gac.gov.in">gac.gov.in</a>, within 30 days of our decision. This does not affect your
              right to go to court.
            </p>
          </>,
        ],
        [
          "Privacy complaints",
          <p key="p">
            For your personal data, see your rights in the <Link href="/privacy-policy">Privacy Policy</Link>. The same
            officer handles those complaints.
          </p>,
        ],
        [
          "Government and court orders",
          <p key="p">
            Authorised agencies can send orders to the email address above. Please include the legal basis, the exact
            content or account and an official contact. We act within the time the order or the law sets, and give out only
            the data the request legally covers.
          </p>,
        ],
      ]}
    />
  );
}
