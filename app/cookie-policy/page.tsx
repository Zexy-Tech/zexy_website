import { LegalPage, Mail, Table, legalMeta } from "@/components/LegalPage";
import { Link } from "@/components/ui";

export const metadata = legalMeta("/cookie-policy");

export default function CookiePolicy() {
  return (
    <LegalPage
      path="/cookie-policy"
      sections={[
        [
          "1. This website",
          <>
<p>zexy.live sets no cookies and runs no scripts. It has no advertising or analytics, and its fonts and images come from our own site. That is why there is no cookie banner.</p>
          </>,
        ],
        [
          "2. The fan website",
          <>
<p>fan.zexy.live stores only what it needs to work:</p><Table head={["What", "Where", "Why", "How long"]} rows={[
["zexy_fan", "Cookie, set by our server. Scripts cannot read it.", "Keeps you signed in", "30 days, renewed while you use Zexy"],
["Basic account details", "Browser storage", "Shows your name and photo without waiting", "Until you sign out"],
["Theme and text size", "Browser storage", "Remembers your settings", "Until you clear them"],
["Notification token and your answer to the notification question", "Browser storage", "Delivers notifications and avoids asking too often", "Until you turn them off or clear them"],
["Google Firebase data", "Browser storage", "Tells the page that new messages are waiting", "Until you sign out or clear it"],
]} /><p>None of this is used for advertising or to follow you on other sites.</p>
          </>,
        ],
        [
          "3. Google sign-in",
          <>
<p>When you sign in, Google may set its own cookies to confirm who you are and prevent abuse. <a href="https://policies.google.com/technologies/cookies">Google’s cookie policy</a> explains them.</p>
          </>,
        ],
        [
          "4. The Zexy Creator app",
          <>
<p>The app does not use browser cookies. It keeps your sign-in in your phone’s secure storage, and your settings in the app’s own storage.</p>
          </>,
        ],
        [
          "5. Your choices",
          <>
<p>Sign out to remove your sign-in. You can also clear site data in your browser settings, which signs you out and resets your preferences. If you block the sign-in cookie, you will not stay signed in. Turn off notifications in your browser or phone settings.</p>
          </>,
        ],
        [
          "6. Changes",
          <>
<p>If we start using other cookies, we will update this page first and ask for your consent where the law requires it. Questions: <Mail />. See also the <Link href="/privacy-policy">Privacy Policy</Link>.</p>
          </>,
        ],
      ]}
    />
  );
}
