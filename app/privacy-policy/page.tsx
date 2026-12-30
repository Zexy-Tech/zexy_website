import type { Metadata } from "next";
import Link from "next/link";
import { ADDRESS, COMPANY, GRIEVANCE_OFFICER, LegalPage, List, Mail, Section } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy | Zexy" };

export default function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy">
      <Section title="1. Who we are">
        <p>
          {COMPANY} (&quot;Zexy&quot;, &quot;we&quot;) runs zexy.live, the Zexy fan website and the Zexy Creator app.
          This policy explains what personal data we collect, why, and the choices you have.
        </p>
      </Section>

      <Section title="2. What we collect">
        <List
          items={[
            "Google account details when you sign in: your name, email address, Google account ID and profile photo. We never see your Google password.",
            "Profile details you give us: username, mobile number, date of birth, gender, city, state, country, photo, bio and social media links.",
            "What you create: posts, photos, videos, audio, products, messages, live streams and live chat.",
            "What you do on Zexy: subscriptions, likes, saved items, live streams you join, and reports you send or that are made about you.",
            "Device and login data: IP address, device name and type, browser or operating system, login times and notification tokens.",
            "Public follower counts and profile details from social media accounts you link.",
          ]}
        />
      </Section>

      <Section title="3. App permissions">
        <p>
          The Zexy Creator app asks for the camera and microphone when you record or go live, and for notifications.
          It only receives the photos and files you pick. You can turn permissions off in your phone settings.
        </p>
      </Section>

      <Section title="4. Why we use it">
        <List
          items={[
            "To run your account and show your posts, messages and live streams to the people you choose.",
            "To confirm that you are at least 18.",
            "To send notifications and answer support requests.",
            "To review reports, prevent abuse and keep accounts secure.",
            "To meet our legal obligations.",
          ]}
        />
        <p>We do not sell your personal data.</p>
      </Section>

      <Section title="5. Who can see it">
        <List
          items={[
            "Creator profiles and public posts can be seen by anyone. Subscribers-only posts can be seen by subscribers.",
            "Creators can see the profile, subscription and activity of fans who subscribe to or message them.",
            "Messages can be seen by the two people in them, and by our team where needed to investigate a report or meet a legal duty.",
            "Service providers that process data for us: Google (sign-in, notifications and real-time updates), LiveKit (live video), Apify (public social media statistics), and our hosting, backup and error-monitoring providers.",
            "Authorities, when the law requires it.",
          ]}
        />
        <p>Some of these providers may process data outside India.</p>
      </Section>

      <Section title="6. How long we keep it">
        <p>
          We keep your data while your account is open. When you delete your account it is hidden straight away and your
          data is permanently deleted after 30 days, except records we must keep by law, such as payment records, and
          records of reports made about an account. See{" "}
          <Link href="/delete-account" className="underline">
            how to delete your account
          </Link>
          .
        </p>
      </Section>

      <Section title="7. Your rights">
        <p>
          You can see and correct your details in the app, and delete your account at any time. You can also ask us for
          a copy of your data, ask us to correct or erase it, withdraw consent, or make a complaint by writing to{" "}
          <Mail />.
        </p>
      </Section>

      <Section title="8. Adults only">
        <p>
          Zexy is only for people aged 18 or over. If you believe a minor is using Zexy, report the account or write to{" "}
          <Mail /> and we will act on it.
        </p>
      </Section>

      <Section title="9. Security">
        <p>
          Connections to Zexy are encrypted and access to personal data is limited. No system is completely secure, so
          please keep your Google account protected.
        </p>
      </Section>

      <Section title="10. Changes and contact">
        <p>We will post changes on this page and update the date above.</p>
        <p>
          Grievance officer: {GRIEVANCE_OFFICER}, {COMPANY}, {ADDRESS}. Email: <Mail />
        </p>
      </Section>
    </LegalPage>
  );
}
