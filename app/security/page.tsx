import { LegalPage, List, Mail, legalMeta } from "@/components/LegalPage";
import { Link } from "@/components/ui";

export const metadata = legalMeta("/security");

export default function Security() {
  return (
    <LegalPage
      path="/security"
      sections={[
        [
          "How we protect accounts",
          <>
<List items={["You sign in with Google, so there is no Zexy password to guess or leak.", "Connections to Zexy are encrypted.", "Sign-in tokens expire quickly and are renewed while you use Zexy.", "Files in subscriber posts open through temporary links, after a membership check.", "Creators can see their active sessions and sign out of any of them."]} />
          </>,
        ],
        [
          "Protect yourself",
          <>
<p>Turn on two-step verification for your Google account. We never ask for your password, a one-time code or a payment. If you think someone is using your account, sign out of all sessions, secure your Google account and write to <Mail />.</p>
          </>,
        ],
        [
          "Report a weakness",
          <>
<p>If you find a security problem, write to <Mail /> with the subject “Security”. Tell us where it is, how to repeat it and what someone could do with it. Please give us reasonable time to fix it before you tell anyone else.</p>
          </>,
        ],
        [
          "Rules for testing",
          <>
<List items={["Use only accounts you own.", "Do not open, change, keep or share other people's data. If you come across some, stop and tell us.", "Do not slow down or interrupt Zexy, send spam, or try to trick our users or team."]} /><p>If you act in good faith and follow these rules, we will not take legal action against you for your report. We do not pay rewards at the moment.</p>
          </>,
        ],
        [
          "If data is exposed",
          <>
<p>We will contain the problem, and tell the people affected and the authorities as the law requires. The <Link href="/privacy-policy">Privacy Policy</Link> explains what data we hold.</p>
          </>,
        ],
      ]}
    />
  );
}
