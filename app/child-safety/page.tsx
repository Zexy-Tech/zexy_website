import { LegalPage, List, Mail, legalMeta } from "@/components/LegalPage";
import { Link } from "@/components/ui";
import { COMPANY, mailto } from "@/lib/site";

export const metadata = legalMeta("/child-safety");

export default function ChildSafety() {
  return (
    <LegalPage
      path="/child-safety"
      sections={[
        [
          "Our standard",
          <>
            <p>
              Zexy and the Zexy Creator app, made by {COMPANY}, do not tolerate child sexual abuse and exploitation
              (CSAE) in any form. This applies to everyone, and to posts, profiles, messages, live streams, comments and
              products.
            </p>
          </>,
        ],
        [
          "What is prohibited",
          <List
            key="l"
            items={[
              "Child sexual abuse material (CSAM) of any kind, including drawings, edited images and AI-generated content.",
              "Sexual comments about a child, or content that presents a child in a sexual way.",
              "Grooming: building contact with a child for sexual purposes.",
              "Threatening or blackmailing a child with images or information.",
              "Trafficking, advertising or asking for any of the above.",
              "Sharing links or directions to such material elsewhere.",
            ]}
          />,
        ],
        [
          "Adults only",
          <p key="p">
            You must be 18 or over to use Zexy. We ask for a date of birth and refuse accounts for anyone younger. If we
            learn that an account belongs to a child, we close it.
          </p>,
        ],
        [
          "How to report it",
          <>
            <p>
              In the app or on the fan website, use the report option on the post or profile, or in messages, and choose
              the child safety reason. You can also{" "}
              <a href={mailto("Urgent: child safety")}>email us with “Urgent” in the subject</a>. You do
              not need an account to write to us.
            </p>
            <p>Please do not download, copy or forward the material, even as proof. Send us the username or link.</p>
            <p>
              If a child is in danger now, call 112. In India you can also call Childline on 1098 or report at{" "}
              <a href="https://cybercrime.gov.in">cybercrime.gov.in</a>.
            </p>
          </>,
        ],
        [
          "What we do",
          <List
            key="l"
            items={[
              "We put child safety reports ahead of all others.",
              "We remove the content and close the accounts involved.",
              "We keep a record of the report and our decision, and report confirmed material to the authorities, including the National Cyber Crime Reporting Portal in India and, where it applies, the National Center for Missing & Exploited Children (NCMEC).",
              "We cooperate with lawful requests from the police.",
            ]}
          />,
        ],
        [
          "Our child safety contact",
          <p key="p">
            For authorities, app stores and safety organisations: <Mail />. This contact can explain our practices and
            act on reports.
          </p>,
        ],
        [
          "Compliance",
          <p key="p">
            We follow the child safety laws that apply to us, including the Protection of Children from Sexual Offences
            Act, 2012 and the Information Technology Act, 2000. Read these standards with our{" "}
            <Link href="/community-guidelines">Community Guidelines</Link>.
          </p>,
        ],
      ]}
    />
  );
}
