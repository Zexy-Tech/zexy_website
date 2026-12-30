import type { Metadata } from "next";
import { LegalPage, List, Mail, Section } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Delete your account | Zexy" };

export default function DeleteAccount() {
  return (
    <LegalPage title="Delete your Zexy account">
      <Section title="In the Zexy Creator app">
        <p>Open Settings, choose Delete Account and confirm.</p>
      </Section>
      <Section title="On the Zexy fan website">
        <p>
          Sign in at{" "}
          <a href="https://fan.zexy.live/profile/delete-account" className="underline">
            fan.zexy.live
          </a>
          , open Profile, choose Delete account and confirm.
        </p>
      </Section>
      <Section title="If you can't sign in">
        <p>
          Write to <Mail /> from the email address of your Zexy account and ask us to delete it.
        </p>
      </Section>
      <Section title="What happens next">
        <List
          items={[
            "You are signed out and your account is hidden straight away. This cannot be cancelled.",
            "After 30 days we permanently delete your profile, posts, files, messages, subscriptions and login history.",
            "We keep records the law requires, such as payment records, and records of reports made about the account.",
          ]}
        />
      </Section>
    </LegalPage>
  );
}
