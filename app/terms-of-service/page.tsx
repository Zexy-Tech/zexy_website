import { LegalPage, List, Mail, legalMeta } from "@/components/LegalPage";
import { Link } from "@/components/ui";
import { ADDRESS, COMPANY } from "@/lib/site";

export const metadata = legalMeta("/terms-of-service");

export default function TermsOfService() {
  return (
    <LegalPage
      path="/terms-of-service"
      sections={[
        [
          "1. The agreement",
          <>
            <p>
              These terms are between you and {COMPANY} (“Zexy”, “we”). They cover zexy.live, the Zexy fan website and
              the Zexy Creator app. By creating an account or using Zexy you agree to them, to our{" "}
              <Link href="/privacy-policy">Privacy Policy</Link> and to our{" "}
              <Link href="/community-guidelines">Community Guidelines</Link>. If you publish on Zexy, the{" "}
              <Link href="/creator-terms">Creator Terms</Link> apply too.
            </p>
          </>,
        ],
        [
          "2. Your account",
          <>
            <p>
              You must be at least 18 and give accurate details. Accounts are personal: you are responsible for what
              happens on yours and for keeping your Google account secure. Tell us quickly if you think someone else is
              using it.
            </p>
            <p>
              If we have closed your account for breaking these terms, you may not open another without our permission.
            </p>
          </>,
        ],
        [
          "3. Your content",
          <>
            <p>
              You own what you post. You allow us to store, process and show it so that Zexy can work as intended, for
              as long as it is on Zexy. This includes making smaller copies, converting video and showing posts to the
              people you choose. You must have the rights to everything you post, and the consent of everyone shown in
              it.
            </p>
          </>,
        ],
        [
          "4. Other people's content",
          <>
            <p>
              A membership lets you view a creator’s content on Zexy for your own personal use. It does not give you any
              right to copy, record, reshare, sell or publicly show it. Zexy’s own name, logo, design and software
              belong to us.
            </p>
          </>,
        ],
        [
          "5. What is not allowed",
          <>
            <List
              items={[
                "Any sexual or exploitative content involving minors. We remove it and report it to the authorities.",
                "Pornography or sexually explicit content, and offering sexual services.",
                "Private or intimate images shared without consent, including edited or AI-generated ones.",
                "Harassment, hate, threats, or content that promotes violence or self-harm.",
                "Pretending to be someone else, scams, spam and misleading offers.",
                "Content that infringes copyright or breaks any law.",
                "Copying, recording or resharing a creator's content without permission.",
                "Trying to break, overload, scrape or get around the security of Zexy.",
              ]}
            />
            <p>
              The <Link href="/community-guidelines">Community Guidelines</Link> explain these in more detail.
            </p>
          </>,
        ],
        [
          "6. Reports and enforcement",
          <>
            <p>
              You can report a post or account inside Zexy, or write to <Mail />. We review reports and may remove
              content or suspend or delete accounts that break these terms or the law. If you think we made a mistake,
              write to us and we will look again. The steps and time limits are in{" "}
              <Link href="/grievance-redressal">Grievance Redressal</Link>.
            </p>
          </>,
        ],
        [
          "7. Copyright complaints",
          <p key="p">
            Follow our <Link href="/copyright-policy">Copyright Policy</Link>.
          </p>,
        ],
        [
          "8. Memberships and payments",
          <>
            <p>
              Paid features are not available yet, and joining a creator is free. We will publish prices, payment and
              refund terms before they start. Until then the{" "}
              <Link href="/refund-policy">Refund and Cancellation Policy</Link> explains how things stand.
            </p>
          </>,
        ],
        [
          "9. Services from others",
          <>
            <p>
              Zexy uses services such as Google sign-in, and people may post links to other sites. Those services have
              their own terms, and we are not responsible for them.
            </p>
          </>,
        ],
        [
          "10. Leaving Zexy",
          <>
            <p>
              You can <Link href="/delete-account">delete your account</Link> at any time. We may suspend or end your
              access if you break these terms, if the law requires it or if we stop running Zexy. If we stop running it,
              we will give you reasonable notice where we can.
            </p>
          </>,
        ],
        [
          "11. Our responsibility",
          <>
            <p>
              Creators, not Zexy, are responsible for what they post. We provide Zexy as it is and cannot promise that
              it will always be available or free of errors. To the extent the law allows, we are not liable for
              indirect losses. Nothing here limits rights you have by law.
            </p>
          </>,
        ],
        [
          "12. Your responsibility",
          <>
            <p>
              If someone makes a claim against us because of content you posted, or because you broke these terms or the
              law, you agree to cover the reasonable losses and costs that result.
            </p>
          </>,
        ],
        [
          "13. Changes, law and contact",
          <>
            <p>
              We will post changes here and update the date above. If a change matters to you, we will take reasonable
              steps to tell you. If one part of these terms cannot be enforced, the rest still applies.
            </p>
            <p>The laws of India apply, and Indian courts have jurisdiction.</p>
            <p>
              Questions and complaints: {COMPANY}, {ADDRESS}. Email: <Mail />
            </p>
          </>,
        ],
      ]}
    />
  );
}
