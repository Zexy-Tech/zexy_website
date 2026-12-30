import { LegalPage, List, Mail, legalMeta } from "@/components/LegalPage";
import { Link } from "@/components/ui";
import { ADDRESS, COMPANY } from "@/lib/site";

export const metadata = legalMeta("/privacy-policy");

export default function PrivacyPolicy() {
  return (
    <LegalPage
      path="/privacy-policy"
      sections={[
        [
          "1. Who we are",
          <>
            <p>
              {COMPANY} (“Zexy”, “we”) runs zexy.live, the Zexy fan website and the Zexy Creator app. This policy
              explains what personal data we collect, why, and the choices you have.
            </p>
          </>,
        ],
        [
          "2. What we collect",
          <>
            <List
              items={[
                "Google account details when you sign in: your name, email address, Google account ID and profile photo. We never see your Google password.",
                "Profile details you give us: username, mobile number, date of birth, gender, city, state, country, photo, bio and social media links.",
                "What you create: posts, photos, videos, audio, products, messages, live streams and live comments.",
                "What you do on Zexy: subscriptions, likes, saved items, live streams you join, and reports you send or that are made about you.",
                "Device and login data: IP address, device name and type, browser or operating system, login times and notification tokens.",
                "Public follower counts and profile details from social media accounts you link.",
                "What you write to us when you ask for help.",
              ]}
            />
          </>,
        ],
        [
          "3. This website",
          <>
            <p>
              zexy.live has no advertising, no analytics and no sign-up forms. Our hosting provider processes your IP
              address to deliver the pages. The <Link href="/cookie-policy">Cookie Policy</Link> covers what is stored
              in your browser.
            </p>
          </>,
        ],
        [
          "4. App permissions",
          <>
            <p>
              The Zexy Creator app asks for the camera and microphone when you record or go live, and for notifications.
              It only receives the photos and files you pick. You can turn permissions off in your phone settings.
            </p>
          </>,
        ],
        [
          "5. Why we use it",
          <>
            <List
              items={[
                "To run your account and show your posts, messages and live streams to the people you choose.",
                "To confirm that you are at least 18.",
                "To show creators a summary of their audience, such as age groups, places and active hours.",
                "To send notifications and answer support requests.",
                "To review reports, prevent abuse and keep accounts secure.",
                "To meet our legal obligations.",
              ]}
            />
            <p>
              We use your data because you agreed when you created your account, or because the law allows or requires
              it. We do not sell your personal data.
            </p>
          </>,
        ],
        [
          "6. Who can see it",
          <>
            <List
              items={[
                "Creator profiles and public posts can be seen by anyone. Subscribers-only posts can be seen by subscribers.",
                "Creators can see the profile, subscription and activity of fans who subscribe to or message them.",
                "If a creator turns on the watermark, your Zexy name appears over their content on your own screen. Anyone you show a screenshot to can see it.",
                "Messages can be seen by the two people in them, and by our team where needed to investigate a report or meet a legal duty.",
                "Service providers that process data for us: Google (sign-in, notifications and real-time updates), LiveKit (live video), Apify (public social media statistics), and our hosting and backup providers.",
                "Authorities, when the law requires it.",
              ]}
            />
            <p>Some of these providers may process data outside India.</p>
          </>,
        ],
        [
          "7. How long we keep it",
          <>
            <p>
              We keep your data while your account is open. When you delete your account it is hidden straight away and
              your data is permanently deleted after 30 days, except records we must keep by law, such as payment
              records, and records of reports made about an account. See{" "}
              <Link href="/delete-account">how to delete your account</Link>.
            </p>
          </>,
        ],
        [
          "8. Your rights",
          <>
            <p>
              You can see and correct your details in the app, and delete your account at any time. You can also write
              to <Mail /> to:
            </p>
            <List
              items={[
                "ask for a copy of your data and who it has been shared with;",
                "ask us to correct, complete or erase it;",
                "withdraw your consent. We will then stop using the data, which may mean closing your account;",
                "name someone to use these rights for you if you die or cannot act for yourself;",
                "make a complaint. If our answer does not settle it, you can go to the Data Protection Board of India once that route is open to you by law.",
              ]}
            />
            <p>Please write from your account’s email address, so we can be sure it is you.</p>
          </>,
        ],
        [
          "9. Adults only",
          <>
            <p>
              Zexy is only for people aged 18 or over. If you believe a minor is using Zexy, report the account or write
              to <Mail /> and we will act on it.
            </p>
          </>,
        ],
        [
          "10. Security",
          <>
            <p>
              Connections to Zexy are encrypted and access to personal data is limited. No system is completely secure,
              so please keep your Google account protected. If a breach affects your data, we will tell you and the
              authorities as the law requires.
            </p>
          </>,
        ],
        [
          "11. Changes and contact",
          <>
            <p>We will post changes on this page and update the date above.</p>
            <p>
              Questions and complaints: {COMPANY}, {ADDRESS}. Email: <Mail />
            </p>
          </>,
        ],
      ]}
    />
  );
}
