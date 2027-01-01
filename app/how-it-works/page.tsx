import { Screen } from "@/components/Screens";
import {
  Cards,
  Checklist,
  Closing,
  FaqSection,
  Head,
  Link,
  LinkList,
  OnThisPage,
  PageTop,
  Steps,
  Table,
  anchor,
} from "@/components/ui";
import { FAQS, GUIDES } from "@/lib/content";
import { FAN_SITE, meta } from "@/lib/site";

const TITLE = "How Zexy works";
const LEAD = "From signing in to your first subscriber, step by step, for creators and for fans.";
export const metadata = meta(
  "/how-it-works",
  TITLE,
  "How to set up a creator profile, create a membership plan, publish posts and invite fans on Zexy, and how fans join.",
);

const STEPS: [string, React.ReactNode][] = [
  [
    "Sign in with Google",
    <p key="1">
      Creators use the <Link href="/download">Zexy Creator app</Link>. Sign in with Google and confirm that you are 18
      or over. There is no separate password.
    </p>,
  ],
  [
    "Build your profile",
    <p key="2">
      Choose a username, which becomes your link: zexy.live/@yourname. Add a photo, a short introduction and links to
      your social accounts. Pick the category fans will find you in.
    </p>,
  ],
  [
    "Create a membership plan",
    <p key="3">
      Give your <Link href="/features/memberships">plan</Link> a name, a length and a description. One plan is enough to
      begin with.
    </p>,
  ],
  [
    "Publish your first posts",
    <p key="4">
      Upload photos, video or audio. For each <Link href="/features/exclusive-posts">post</Link>, choose whether
      everyone can see it, only subscribers, or only certain plans.
    </p>,
  ],
  [
    "Invite your fans",
    <p key="5">
      Share your link in your bio and in your next post. Fans open it on their phone and choose a plan. Read{" "}
      <Link href="/guides/start-a-membership">how to start a membership</Link> for what to say.
    </p>,
  ],
  [
    "Go live and stay in touch",
    <p key="6">
      Start a <Link href="/features/live-streaming">live stream</Link> for everyone or for subscribers, and answer{" "}
      <Link href="/features/messages">messages</Link> when it suits you.
    </p>,
  ],
  [
    "Learn what works",
    <p key="7">
      Check your <Link href="/features/audience-insights">audience insights</Link> each month to see who joined, where
      they live and when they are active.
    </p>,
  ],
  [
    "If you are a fan",
    <p key="8">
      Open <a href={FAN_SITE}>fan.zexy.live</a> on your phone and browse. Sign in with Google when you want to join a
      creator, comment in a live or send a message.
    </p>,
  ],
];

export default function HowItWorks() {
  return (
    <>
      <PageTop title={TITLE} lead={LEAD} path="/how-it-works">
        <Link href="/download" className="btn light">
          Start as a creator
        </Link>
        <a href="#if-you-are-a-fan" className="btn line">
          I am a fan
        </a>
      </PageTop>
      <section className="wrap after">
        <Head title="Two parts, one community" />
        <Table
          head={["", "Creators", "Fans"]}
          rows={[
            ["Where", "The Zexy Creator app for Android", "fan.zexy.live in a phone browser"],
            ["Sign in with", "Google", "Google, once you want to join"],
            ["Main jobs", "Publish, go live, reply, plan", "Browse, join, watch, message"],
            ["Cost today", "Free", "Free"],
          ]}
        />
      </section>
      <div className="wrap band aside">
        <article className="prose">
          {STEPS.map(([title, body]) => (
            <section key={title}>
              <h2 id={anchor(title)}>{title}</h2>
              {body}
            </section>
          ))}
        </article>
        <OnThisPage headings={STEPS.map(([title]) => title)} />
      </div>
      <section className="band navy">
        <div className="wrap">
          <Head title="Your first week, planned">About half an hour a day is enough.</Head>
          <Steps
            steps={[
              ["Day 1", "Sign in, choose a username and write two lines about what you make."],
              ["Days 2 to 4", "Create your plan and publish five posts, some public and some for subscribers."],
              ["Day 5", "Add your link to your bio and message five people who always reply."],
              ["Day 7", "Go live for twenty minutes, answer questions and say when the next one is."],
            ]}
          />
        </div>
      </section>
      <section className="wrap band split start">
        <div>
          <Head title="Have these ready">It makes setting up much quicker.</Head>
          <Checklist
            items={[
              "A Google account with two-step verification",
              "A clear photo of you or your work",
              "Two lines about what you make",
              "The names of up to three social accounts",
              "One promise you can keep every week",
              "Five things to post",
            ]}
          />
        </div>
        <Screen art="profile" />
      </section>
      <section className="band tint">
        <div className="wrap">
          <Head title="What Zexy checks along the way" />
          <Cards
            cards={[
              ["calendar", "Age", "Everyone gives a date of birth. Anyone under 18 is refused."],
              ["lock", "Membership", "Subscriber posts and lives open only for fans with an active subscription."],
              ["key", "Devices", "A fan account works on one device at a time, a creator account on up to five."],
              ["flag", "Reports", "Posts are not checked before they appear. A person reviews every report."],
            ]}
          />
        </div>
      </section>
      <section className="wrap band">
        <Head title="Go deeper" />
        <LinkList links={GUIDES.map((g) => ({ path: `/guides/${g.slug}`, name: g.name, about: g.description }))} />
      </section>
      <div className="tint">
        <FaqSection title="Questions about getting started" faqs={[...FAQS[0].faqs, FAQS[1].faqs[0], FAQS[2].faqs[0]]} />
      </div>
      <Closing />
    </>
  );
}
