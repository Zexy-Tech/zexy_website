import { Screen } from "@/components/Screens";
import { Closing, Link, LinkList, PageTop, Status } from "@/components/ui";
import { FEATURES, NICHES } from "@/lib/content";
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
              <p>Share the uncut version of a clip that did well in public.</p>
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
        <div className="head">
          <h2>Your tools</h2>
        </div>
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
        <div className="head">
          <h2>Advice for your kind of work</h2>
        </div>
        <LinkList links={NICHES.map((n) => ({ path: `/creators/${n.slug}`, name: n.name, about: n.description }))} />
      </section>
      <Closing />
    </>
  );
}
