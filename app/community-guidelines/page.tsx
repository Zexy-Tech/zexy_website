import { LegalPage, List, Mail, legalMeta } from "@/components/LegalPage";
import { Link } from "@/components/ui";

export const metadata = legalMeta("/community-guidelines");

export default function CommunityGuidelines() {
  return (
    <LegalPage
      path="/community-guidelines"
      sections={[
        [
          "The short version",
          <p key="p">
            Be a decent person, share only what is yours to share and keep Zexy free of sexual content. These guidelines
            apply to posts, products, profiles, messages, live streams and comments.
          </p>,
        ],
        [
          "Children",
          <p key="p">
            Zexy is for adults. We do not allow any content that sexualises, exploits or endangers a child, and we do
            not allow accounts run by or for anyone under 18. Read our{" "}
            <Link href="/child-safety">Child Safety Standards</Link>.
          </p>,
        ],
        [
          "Nudity and sexual content",
          <>
            <p>“Subscribers only” does not mean “anything goes”. Not allowed anywhere on Zexy:</p>
            <List
              items={[
                "Pornography, sexual acts or sexually explicit images, video, audio or text.",
                "Offering, asking for or advertising sexual services.",
                "Unwanted sexual messages or comments.",
              ]}
            />
          </>,
        ],
        [
          "Consent and privacy",
          <List
            key="l"
            items={[
              "Get permission from everyone who can be recognised in your posts.",
              "Never share private or intimate images of someone without their consent, including edited or AI-generated ones.",
              "Do not publish anyone's address, phone number, documents or bank details.",
            ]}
          />,
        ],
        [
          "Harassment, hate and violence",
          <List
            key="l"
            items={[
              "No threats, bullying, stalking or encouraging others to target someone.",
              "No attacks on people for their religion, caste, race, gender, sexuality, disability, language or place of birth.",
              "No praise for terrorism or violent groups, and no instructions for hurting people.",
              "No content that encourages suicide, self-harm or eating disorders.",
            ]}
          />,
        ],
        [
          "Honesty",
          <List
            key="l"
            items={[
              "Do not pretend to be another person, brand or organisation. Clearly labelled parody is fine.",
              "No scams, fake giveaways, guaranteed returns or misleading health claims.",
              "Say so when a post is paid for or sponsored.",
              "If an image, video or voice was made or changed with AI and could be taken as real, label it clearly in the post.",
            ]}
          />,
        ],
        [
          "Illegal goods",
          <p key="p">
            Do not sell, show off or promote illegal drugs, weapons, betting, stolen goods, prescription medicine or
            anything else that is against the law in India or where you live.
          </p>,
        ],
        [
          "Other people's work",
          <p key="p">
            Post what you made or have permission to use. Do not record, copy or reshare what creators post for their
            subscribers. See the <Link href="/copyright-policy">Copyright Policy</Link>.
          </p>,
        ],
        [
          "Using Zexy fairly",
          <p key="p">
            No spam, fake accounts, bought engagement, scraping or attempts to get around blocks and access limits.
          </p>,
        ],
        [
          "What happens if you break these",
          <>
            <p>
              It depends on how serious it is and whether it has happened before. We may remove the content, end a live
              stream, suspend an account or delete it. For the most serious cases, such as child sexual abuse, credible
              threats or intimate images shared without consent, we act at once and may report it to the authorities.
            </p>
            <p>
              If you think we got it wrong, use the steps in{" "}
              <Link href="/grievance-redressal">Grievance Redressal</Link>.
            </p>
          </>,
        ],
        [
          "How to report",
          <p key="p">
            Use the report option on a post or profile, or in messages. You can also write to <Mail />. We do not tell
            the other person who reported them.
          </p>,
        ],
      ]}
    />
  );
}
