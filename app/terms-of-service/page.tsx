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
<p>These terms are between you and {COMPANY} (“Zexy”, “we”). They cover zexy.live, the Zexy fan website and the Zexy Creator app. By creating an account or using Zexy you agree to them and to our <Link href="/community-guidelines">Community Guidelines</Link>. The <Link href="/privacy-policy">Privacy Policy</Link> explains how we use your data. If you publish on Zexy, the <Link href="/creator-terms">Creator Terms</Link> apply too.</p>
          </>,
        ],
        [
          "2. Your account",
          <>
<List items={["You must be at least 18 and give accurate details.", "You sign in with Google. Keep that account secure, because whoever controls it controls your Zexy account.", "Accounts are personal. Do not share, sell or lend yours.", "A fan account can be signed in on one device at a time, and a creator account on up to five.", "Tell us quickly if you think someone else is using your account.", "If we closed your account for breaking these terms, do not open another without our permission."]} />
          </>,
        ],
        [
          "3. What Zexy is",
          <>
<p>Zexy gives creators tools to publish posts, run memberships, go live, exchange messages with subscribers and show products. Creators decide what they publish. We do not check posts before they appear, and we act when something is reported or we learn of it in another way.</p>
          </>,
        ],
        [
          "4. Your content",
          <>
<p>You own what you post. You give us a free, worldwide permission to store, copy, convert and show it, only so that Zexy can work, such as making smaller images, converting video and showing a post to the people you chose. The permission ends when the content is deleted, apart from short-lived backups and anything the law requires us to keep.</p><p>You must have the rights to everything you post, and the consent of everyone who can be recognised in it.</p>
          </>,
        ],
        [
          "5. Memberships",
          <>
<p>A membership opens a creator’s subscriber posts, subscriber lives and messages for the number of days shown on the plan. It is for you alone, for personal viewing. You may not copy, record, reshare, sell or publicly show a creator’s content. Creators may put a watermark with your Zexy name over it.</p><p>A creator can change or stop a plan, or block a fan. We do not promise that a creator will post or reply.</p>
          </>,
        ],
        [
          "6. Messages and live streams",
          <>
<p>Fans need an active membership to message a creator. Either person can delete messages, and deleting one removes it for both. Lives may be open to everyone or to subscribers. Creators can remove comments and viewers must follow the same rules as everywhere else on Zexy.</p>
          </>,
        ],
        [
          "7. What is not allowed",
          <>
<List items={["Sexual or exploitative content involving minors. We remove it and report it to the authorities.", "Pornography or sexually explicit content, and offering or asking for sexual services.", "Private or intimate images shared without consent, including edited or AI-generated ones.", "Harassment, hate, threats, or content that promotes violence, terrorism or self-harm.", "Pretending to be someone else, scams, spam and misleading offers.", "Realistic AI-made content that is not labelled.", "Content that infringes someone's rights or breaks any law.", "Copying, recording or resharing a creator's content without permission.", "Trying to break, overload, scrape or get around the security or access limits of Zexy."]} /><p>The <Link href="/community-guidelines">Community Guidelines</Link> explain these in more detail.</p>
          </>,
        ],
        [
          "8. Reports and enforcement",
          <>
<p>Report a post or account inside Zexy, or write to <Mail />. A person reviews every report. Depending on how serious it is, we may remove content, end a live, or suspend or close an account. If you think we made a mistake, write to us and we will look again. The steps and time limits are in <Link href="/grievance-redressal">Grievance Redressal</Link>, and copyright complaints follow our <Link href="/copyright-policy">Copyright Policy</Link>.</p>
          </>,
        ],
        [
          "9. Payments",
          <>
<p>Zexy is free today. Paid memberships, tips, product sales and payouts are not available. Before they start we will publish prices and terms, and nothing will be charged unless you agree. See the <Link href="/refund-policy">Refund and Cancellation Policy</Link>.</p>
          </>,
        ],
        [
          "10. Products",
          <>
<p>Products on profiles are for display only. We are not the seller, and we do not take orders or deliver anything. If you buy from a creator elsewhere, that deal is between the two of you.</p>
          </>,
        ],
        [
          "11. Our name and software",
          <>
<p>The Zexy name, logo, design and software belong to us or our licensors. You may use the service, but not copy, resell or take apart the software, except where the law allows it.</p>
          </>,
        ],
        [
          "12. Services from others",
          <>
<p>Zexy relies on services such as Google sign-in, and people may link to other sites. Those services have their own terms, and we are not responsible for them.</p>
          </>,
        ],
        [
          "13. Leaving or being removed",
          <>
<p>You can <Link href="/delete-account">delete your account</Link> at any time. We may suspend or end your access if you break these terms, if the law requires it or if we stop running Zexy. We will tell you why unless the law prevents it. If we close Zexy, we will give reasonable notice where we can, so you can save your work.</p>
          </>,
        ],
        [
          "14. Our responsibility",
          <>
<p>People who post are responsible for what they post. We provide Zexy as it is, and cannot promise that it will always be available, free of errors or safe from copying. To the extent the law allows, we are not liable for indirect losses, lost income or lost content, so keep your own copies. Nothing here limits rights the law gives you, or our responsibility where the law does not allow it to be limited.</p>
          </>,
        ],
        [
          "15. Your responsibility",
          <>
<p>If someone makes a claim against us because of content you posted, or because you broke these terms or the law, you agree to cover the reasonable losses and costs that result.</p>
          </>,
        ],
        [
          "16. Changes, law and contact",
          <>
<p>We will post changes here and update the date above. We will tell you about important changes before they apply. If you do not agree, you can delete your account. If one part of these terms cannot be enforced, the rest still applies.</p><p>The laws of India apply, and Indian courts have jurisdiction. Please write to us first, since most problems can be settled that way.</p><p>{COMPANY}, {ADDRESS}. Email: <Mail /></p>
          </>,
        ],
      ]}
    />
  );
}
