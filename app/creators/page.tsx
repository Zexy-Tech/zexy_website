import { Screen } from "@/components/Screens";
import {
  Cards,
  Closing,
  Facts,
  FaqSection,
  Head,
  Link,
  LinkList,
  ListData,
  NicheSlider,
  PageTop,
  Status,
  Table,
} from "@/components/ui";
import { FAQS, FEATURES, NICHES } from "@/lib/content";
import { meta } from "@/lib/site";

const TITLE = "A membership platform for creators";
const LEAD = "Build a smaller, closer community alongside the platforms you already use, and run it from your phone.";
export const metadata = meta(
  "/creators",
  TITLE,
  "Zexy helps creators in India build a membership with exclusive posts, live streams and messages. No follower minimum, free to start.",
);

export default function Creators() {
  return (
    <>
      <PageTop title={TITLE} lead={LEAD} path="/creators">
        <Link href="/download" className="btn light">
          Get the creator app
        </Link>
        <Link href="/how-it-works" className="btn line">
          How it works
        </Link>
      </PageTop>
      <ListData name={TITLE} links={NICHES.map((n) => ({ path: `/creators/${n.slug}`, name: n.name }))} />
      <section className="wrap after" aria-label="Key facts">
        <Facts
          facts={[
            ["Free", "to start, with no card"],
            ["None", "follower minimum"],
            ["Yours", "You own what you post"],
            ["3", "languages in the app"],
          ]}
        />
      </section>
      <section className="wrap band split">
        <div className="stack">
          <h2>Keep Instagram and YouTube. Add a room behind them.</h2>
          <p className="lead soft">
            Public platforms are good at finding you new people. They are less good at looking after the ones who have
            been there since the beginning. When a fan joins you on Zexy, your posts are there for them because they
            asked for them.
          </p>
          <p className="soft">There is no follower minimum. A membership of thirty people who turn up is a real one.</p>
        </div>
        <Screen art="plans" />
      </section>
      <section className="band navy">
        <div className="wrap">
          <div className="head">
            <h2>A week on Zexy might look like this</h2>
          </div>
          <ol className="cols steps">
            <li>
              <h3>Monday</h3>
              <p>Post a two-minute voice note about what you are working on.</p>
            </li>
            <li>
              <h3>Wednesday</h3>
              <p>Share the part you cut from a clip that did well in public.</p>
            </li>
            <li>
              <h3>Friday</h3>
              <p>Go live for subscribers in your busiest hour and take requests.</p>
            </li>
            <li>
              <h3>Sunday</h3>
              <p>Reply to messages, look at your insights and plan the next one.</p>
            </li>
          </ol>
        </div>
      </section>
      <section className="wrap band">
        <Head title="Your tools">Everything runs from the Zexy Creator app on your phone.</Head>
        <LinkList links={FEATURES.map((f) => ({ path: `/features/${f.slug}`, name: f.name, about: f.intro }))} />
      </section>
      <section className="wrap">
        <div className="head">
          <h2>Can you earn on Zexy today?</h2>
          <p className="lead soft">Not yet. You can build the membership now, so it is ready when payments are.</p>
        </div>
        <Status />
      </section>
      <section className="wrap band">
        <Head title="Advice for your kind of work">Post ideas, sample plans, a weekly routine and answers.</Head>
        <NicheSlider />
      </section>
      <section className="band tint">
        <div className="wrap">
          <Head title="Is a membership right for you?">Be honest with yourself. It is fine to wait.</Head>
          <Table
            head={["A good sign", "A reason to wait"]}
            rows={[
              ["The same people reply to most of your posts", "Nobody has asked for more yet"],
              ["You have drafts and outtakes you never share", "You struggle to post once a week as it is"],
              ["You enjoy answering questions", "You want fans without the conversations"],
              ["You can name ten people who would join", "You need income from Zexy this month"],
            ]}
          />
        </div>
      </section>
      <section className="wrap band">
        <Head title="You stay in charge" />
        <Cards
          cards={[
            ["check", "Own your work", "You keep all rights and can post the same work anywhere else."],
            ["block", "Choose your company", "Block a fan and they can no longer message you."],
            ["drop", "Trace a leak", "Turn on the watermark to show each viewer’s name over your posts."],
            ["clock", "Work at your pace", "Save drafts, take breaks and reply when it suits you."],
            ["refresh", "Change your mind", "Switch back to a fan account, deactivate or delete whenever you want."],
            ["file", "Read fair terms", <>The <Link href="/creator-terms">creator terms</Link> are short and start with a summary.</>],
          ]}
        />
      </section>
      <div className="tint">
        <FaqSection title="Questions from creators" faqs={FAQS[1].faqs} />
      </div>
      <Closing />
    </>
  );
}
