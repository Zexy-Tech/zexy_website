import { LegalPage, List, Mail, legalMeta } from "@/components/LegalPage";
import { Link } from "@/components/ui";

export const metadata = legalMeta("/refund-policy");

export default function RefundPolicy() {
  return (
    <LegalPage
      path="/refund-policy"
      sections={[
        [
          "1. Where things stand",
          <p key="p">
            Zexy does not take payments at the moment. Joining Zexy, publishing and subscribing to creators are free.
            There is nothing to refund, because nothing is charged.
          </p>,
        ],
        [
          "2. Ending a membership",
          <>
            <p>
              A membership lasts for the number of days shown on the plan and then ends. It does not renew by itself, so
              you do not have to cancel it. If you want one removed sooner, write to <Mail /> from your account’s email
              address.
            </p>
            <p>
              If you <Link href="/delete-account">delete your account</Link>, your memberships are deleted with it.
            </p>
          </>,
        ],
        [
          "3. When paid features start",
          <>
            <p>Before anyone can pay on Zexy, we will replace this page with full terms covering:</p>
            <List
              items={[
                "prices, taxes and how renewals work;",
                "how to cancel, and until when you keep access;",
                "when you can get a refund, for example for a double charge or something you did not receive;",
                "how to ask for one and how long the money takes to reach you.",
              ]}
            />
            <p>Free memberships will not turn into paid ones unless you agree.</p>
          </>,
        ],
        [
          "4. Products, shipping and delivery",
          <p key="p">
            Products on creator profiles are for display. They cannot be bought on Zexy, and Zexy does not take orders,
            ship goods or deliver downloads. If you buy something directly from a creator somewhere else, that sale is
            between you and them.
          </p>,
        ],
        [
          "5. If someone asks you for money",
          <p key="p">
            Anyone who asks for a payment in Zexy’s name is not from Zexy. Do not pay. Send us the details at <Mail />.
            If you have already paid, call 1930, the national cyber fraud helpline, as soon as you can and tell your
            bank.
          </p>,
        ],
      ]}
    />
  );
}
