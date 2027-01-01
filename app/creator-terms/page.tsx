import { LegalPage, List, Mail, legalMeta } from "@/components/LegalPage";
import { Link } from "@/components/ui";

export const metadata = legalMeta("/creator-terms");

export default function CreatorTerms() {
  return (
    <LegalPage
      path="/creator-terms"
      sections={[
        [
          "1. Who these are for",
          <p key="p">
            These terms apply if you publish on Zexy as a creator. They add to the{" "}
            <Link href="/terms-of-service">Terms of Service</Link>. You must be 18 or over and use your real details
            when you register.
          </p>,
        ],
        [
          "2. Your work stays yours",
          <p key="p">
            You keep all rights to your content. You are free to post the same work anywhere else. You can delete a post
            at any time. Its files are then deleted, and the permission you gave us to show it ends. Copies may stay in
            backups for about 30 days.
          </p>,
        ],
        [
          "3. What you promise",
          <List
            key="l"
            items={[
              "You made the content or have permission to use it, including music, footage and images.",
              "Everyone who appears in it is 18 or over, or appears with the consent of a parent or guardian in an ordinary, safe setting, such as a family photo.",
              "Everyone who can be recognised has agreed to it being published.",
              "It follows the Community Guidelines and the law, including advertising rules and labels for AI-made content.",
            ]}
          />,
        ],
        [
          "4. Your plans",
          <p key="p">
            Describe your plans honestly and deliver what you describe. If you need a break or want to change a plan,
            tell your members first. Do not take money outside Zexy for access to content on Zexy.
          </p>,
        ],
        [
          "5. Your members' data",
          <p key="p">
            You can see some details of the fans who join or message you, such as username, photo, membership and
            activity. We do not give you their mobile number or email address. Use them only to run your membership. Do not
            publish them, pass them on, sell them or add people to other lists without asking.
          </p>,
        ],
        [
          "6. Live streams",
          <p key="p">
            The same rules apply live as in posts. Zexy does not record your stream, so keep your own copy if you want one. You are responsible for what you show and for managing your comments.
            We may end a stream that breaks the rules.
          </p>,
        ],
        [
          "7. Products",
          <p key="p">
            The product section is a showcase. Fans cannot buy through Zexy. Only show products you may legally sell,
            and describe them accurately.
          </p>,
        ],
        [
          "8. Earnings",
          <p key="p">
            Paid features are not available yet, so nothing is earned or paid out through Zexy. Before they start we
            will publish fees, payout times, tax and refund terms, and ask you to accept them. We do not promise any
            level of members or income.
          </p>,
        ],
        [
          "9. Independence",
          <p key="p">
            You are not our employee, agent or partner. You decide what to make and when, and you are responsible for
            your own taxes and permissions.
          </p>,
        ],
        [
          "10. Stopping",
          <p key="p">
            You can switch back to a fan account, deactivate your account, which hides your
            profile until you write to us, or{" "}
            <Link href="/delete-account">delete it</Link>. We may restrict a creator account that breaks these terms,
            and you can ask us to look again.
          </p>,
        ],
        [
          "11. Contact",
          <p key="p">
            Questions about these terms: <Mail />
          </p>,
        ],
      ]}
    />
  );
}
