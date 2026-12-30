import type { Metadata } from "next";
import Link from "next/link";
import { ADDRESS, COMPANY, GRIEVANCE_OFFICER, LegalPage, List, Mail, Section } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Terms of Service | Zexy" };

export default function TermsOfService() {
  return (
    <LegalPage title="Terms of Service">
      <Section title="1. The agreement">
        <p>
          These terms are between you and {COMPANY} (&quot;Zexy&quot;, &quot;we&quot;). By creating an account or using
          Zexy you agree to them and to our{" "}
          <Link href="/privacy-policy" className="underline">
            Privacy Policy
          </Link>
          .
        </p>
      </Section>

      <Section title="2. Your account">
        <p>
          You must be at least 18 and give accurate details. Accounts are personal: you are responsible for what happens
          on yours and for keeping your Google account secure.
        </p>
      </Section>

      <Section title="3. Your content">
        <p>
          You own what you post. You allow us to store, process and show it so that Zexy can work as intended, for as
          long as it is on Zexy. You must have the rights to everything you post, and the consent of everyone shown in
          it.
        </p>
      </Section>

      <Section title="4. What is not allowed">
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
      </Section>

      <Section title="5. Reports and enforcement">
        <p>
          You can report a post or account inside Zexy, or write to <Mail />. We review reports and may remove content or
          suspend or delete accounts that break these terms or the law. If you think we made a mistake, write to us and
          we will look again.
        </p>
      </Section>

      <Section title="6. Copyright complaints">
        <p>
          Send us a link to the content, proof that the work is yours and your contact details at <Mail />.
        </p>
      </Section>

      <Section title="7. Subscriptions and payments">
        <p>
          Paid features are not available yet. We will publish prices, payment and refund terms here before they start.
        </p>
      </Section>

      <Section title="8. Leaving Zexy">
        <p>
          You can{" "}
          <Link href="/delete-account" className="underline">
            delete your account
          </Link>{" "}
          at any time.
        </p>
      </Section>

      <Section title="9. Our responsibility">
        <p>
          Creators, not Zexy, are responsible for what they post. We provide Zexy as it is and cannot promise that it
          will always be available or free of errors. To the extent the law allows, we are not liable for indirect
          losses. Nothing here limits rights you have by law.
        </p>
      </Section>

      <Section title="10. Changes, law and contact">
        <p>
          We will post changes here and update the date above. The laws of India apply, and Indian courts have
          jurisdiction.
        </p>
        <p>
          Grievance officer: {GRIEVANCE_OFFICER}, {COMPANY}, {ADDRESS}. Email: <Mail />
        </p>
      </Section>
    </LegalPage>
  );
}
