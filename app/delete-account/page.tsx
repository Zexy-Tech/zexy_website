import { LegalPage, List, Mail, legalMeta } from "@/components/LegalPage";
import { Link } from "@/components/ui";
import { FAN_SITE } from "@/lib/site";

export const metadata = legalMeta("/delete-account");

export default function DeleteAccount() {
  return (
    <LegalPage
      path="/delete-account"
      sections={[
        ["In the Zexy Creator app", <p key="p">Open Settings, choose Delete Account and confirm.</p>],
        [
          "On the Zexy fan website",
          <p key="p">
            Sign in at <a href={`${FAN_SITE}/profile/delete-account`}>fan.zexy.live</a> on your phone, open Profile,
            choose Delete account and confirm.
          </p>,
        ],
        [
          "If you can't sign in",
          <p key="p">
            Write to <Mail /> from the email address of your Zexy account and ask us to delete it.
          </p>,
        ],
        [
          "What happens next",
          <List
            key="l"
            items={[
              "You are signed out and your account is hidden straight away. This cannot be cancelled.",
              "After 30 days we permanently delete your profile, posts, files, messages, subscriptions and login history.",
              "We keep records the law requires, such as payment records, and records of reports made about the account.",
            ]}
          />,
        ],
        [
          "If you only want a break",
          <p key="p">
            Creators can deactivate their account in Settings instead. Fans can turn off notifications. The{" "}
            <Link href="/privacy-policy">Privacy Policy</Link> explains how long we keep data.
          </p>,
        ],
      ]}
    />
  );
}
