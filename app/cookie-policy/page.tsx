import { LegalPage, List, Mail, legalMeta } from "@/components/LegalPage";
import { Link } from "@/components/ui";

export const metadata = legalMeta("/cookie-policy");

export default function CookiePolicy() {
  return (
    <LegalPage
      path="/cookie-policy"
      sections={[
        [
          "This website",
          <p key="p">
            zexy.live does not set cookies. It has no advertising, analytics or tracking scripts, and its fonts come
            from our own site. That is why you do not see a cookie banner.
          </p>,
        ],
        [
          "The fan website",
          <>
            <p>fan.zexy.live keeps some information in your browser’s storage because it cannot work without it:</p>
            <List
              items={[
                "Sign-in tokens and basic account details, so that you stay signed in.",
                "Your settings, such as light or dark theme and text size.",
                "If you allow notifications, what your browser needs to receive them.",
              ]}
            />
            <p>We do not use this for advertising.</p>
          </>,
        ],
        [
          "Google sign-in",
          <p key="p">
            When you sign in with Google, Google may set its own cookies to confirm who you are and prevent abuse.{" "}
            <a href="https://policies.google.com/technologies/cookies">Google’s cookie policy</a> explains them.
          </p>,
        ],
        [
          "The Zexy Creator app",
          <p key="p">The app does not use browser cookies. It stores your sign-in and settings on your phone.</p>,
        ],
        [
          "Your choices",
          <p key="p">
            Sign out to remove your sign-in tokens. You can also clear site data in your browser settings, which signs
            you out and resets your preferences. Turn off notifications in your browser or phone settings.
          </p>,
        ],
        [
          "Changes",
          <p key="p">
            If we start using other cookies, we will update this page first and ask for your consent where the law
            requires it. Questions: <Mail />. See also the <Link href="/privacy-policy">Privacy Policy</Link>.
          </p>,
        ],
      ]}
    />
  );
}
