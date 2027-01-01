import { LegalPage, List, Mail, legalMeta } from "@/components/LegalPage";
import { Link } from "@/components/ui";
import { FAN_SITE } from "@/lib/site";

export const metadata = legalMeta("/delete-account");

export default function DeleteAccount() {
  return (
    <LegalPage
      path="/delete-account"
      sections={[
        [
          "In the Zexy Creator app",
          <>
<p>Open Settings, choose Delete Account and confirm.</p>
          </>,
        ],
        [
          "On the Zexy fan website",
          <>
<p>Sign in at <a href={`${FAN_SITE}/profile/delete-account`}>fan.zexy.live</a> on your phone, open Profile, choose Delete account and confirm.</p>
          </>,
        ],
        [
          "If you can't sign in",
          <>
<p>Write to <Mail /> from the email address of your Zexy account and ask us to delete it.</p>
          </>,
        ],
        [
          "What happens next",
          <>
<List items={["You are signed out everywhere and your account is hidden straight away. You cannot cancel this or sign in again during the 30 days.", "After 30 days we permanently delete your profile, posts, files, products, messages, memberships and login history. Messages you exchanged disappear for the other person too.", "We keep a few registration details until day 180, listed below, and then erase them.", "Copies in our backups expire within about 30 more days.", "After the 30 days you can use the same Google account to start again from nothing."]} />
          </>,
        ],
        [
          "What we keep",
          <>
<List items={["For 180 days from the day you delete: your name, username, email address, mobile number, sign-up date, and the time and IP address of your last login. India's Information Technology Rules, 2021 require this. We store them apart, and use them only to answer lawful requests.", "An empty account record marked as deleted, without your name, email, phone number or other details.", "Payment records, if you have any, because tax and accounting law requires them.", "Reports that were made about the account."]} />
          </>,
        ],
        [
          "Before you delete",
          <>
<p>Save anything you want to keep, because we cannot bring it back. To get a copy of your data first, write to <Mail />. Your memberships end with your account.</p>
          </>,
        ],
        [
          "If you only want a break",
          <>
<p>Creators can deactivate their account in Settings. That hides the profile and signs you out. Write to us when you want it opened again. Fans can turn off notifications. The <Link href="/privacy-policy">Privacy Policy</Link> explains how long we keep data.</p>
          </>,
        ],
      ]}
    />
  );
}
