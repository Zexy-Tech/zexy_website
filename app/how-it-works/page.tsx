import { Closing, Link, OnThisPage, PageTop, anchor } from "@/components/ui";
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
      <PageTop title={TITLE} lead={LEAD} path="/how-it-works" />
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
      <Closing />
    </>
  );
}
