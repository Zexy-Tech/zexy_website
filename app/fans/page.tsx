import { Screen } from "@/components/Screens";
import { Cards, Closing, Facts, FaqSection, Head, Link, PageTop, Table } from "@/components/ui";
import { FAQS } from "@/lib/content";
import { FAN_SITE, meta } from "@/lib/site";

const TITLE = "Get closer to the creators you love";
const LEAD = "See the posts that never reach the public feed, join subscriber lives and talk to creators directly.";
export const metadata = meta(
  "/fans",
  TITLE,
  "Join creators on Zexy for exclusive posts, subscriber live streams and direct messages. Free, with nothing to install.",
);

export default function Fans() {
  return (
    <>
      <PageTop title={TITLE} lead={LEAD} path="/fans">
        <a href={`${FAN_SITE}/creators`} className="btn light">
          Find creators
        </a>
        <Link href="/safety" className="btn line">
          How we keep you safe
        </Link>
      </PageTop>
      <section className="wrap after" aria-label="Key facts">
        <Facts
          facts={[
            ["Free", "to join a creator today"],
            ["Nothing", "to install"],
            ["No", "account needed to browse"],
            ["Private", "Creators never get your number or email"],
          ]}
        />
      </section>
      <section className="band tint">
        <div className="wrap">
          <Head title="What you get when you join" />
          <Cards
            cards={[
              ["lock", "Subscriber posts", "Photos, videos and audio that are not shown to anyone else."],
              ["live", "Smaller lives", "Streams where your comment has a real chance of being read."],
              ["message", "Direct messages", "Write to the creator with text, photos, video or voice."],
              ["bell", "Alerts you choose", "Lives, new posts, messages and memberships, each with its own switch."],
              ["heart", "Saved items", "Keep the posts and products you want to find again."],
              ["settings", "Comfortable reading", "Light or dark theme and three text sizes."],
            ]}
          />
        </div>
      </section>
      <section className="wrap band split">
        <div className="stack">
          <h2>Be there while it happens</h2>
          <p className="lead soft">
            Join a live from your phone, ask your question and see it answered. Turn on notifications and we will tell
            you when someone you follow starts.
          </p>
          <p className="soft">Some lives are open to everyone. Others are only for subscribers.</p>
        </div>
        <Screen art="live" />
      </section>
      <section className="band navy">
        <div className="wrap">
          <div className="head">
            <h2>How to join a creator</h2>
          </div>
          <ol className="cols steps">
            <li>
              <h3>Open the website on your phone</h3>
              <p>
                Go to <a href={FAN_SITE}>fan.zexy.live</a>. It is made for phones and tablets and does not open on a
                computer.
              </p>
            </li>
            <li>
              <h3>Look around first</h3>
              <p>Browse creators by category and see their public posts without an account.</p>
            </li>
            <li>
              <h3>Sign in with Google</h3>
              <p>There is no new password to remember. You must be 18 or over.</p>
            </li>
            <li>
              <h3>Choose a plan</h3>
              <p>Pick one of the creator’s plans. Joining is free today.</p>
            </li>
          </ol>
        </div>
      </section>
      <section className="wrap band split flip">
        <Screen art="messages" />
        <div className="stack">
          <h2>Say hello properly</h2>
          <p className="lead soft">
            Subscribers can message the creator with text, photos, video or voice. Creators reply when they can, so be
            kind and be patient.
          </p>
          <p className="soft">
            Creators can see the profile and activity of fans who subscribe to or message them. Our{" "}
            <Link href="/privacy-policy">privacy policy</Link> has the details.
          </p>
        </div>
      </section>
      <section className="wrap after">
        <Head title="Who can see what">
          A quick guide. The <Link href="/privacy-policy">privacy policy</Link> has every detail.
        </Head>
        <Table
          head={["About you", "Creators you join", "Everyone else on Zexy"]}
          rows={[
            ["Username and photo", "Yes", "Not as a member list"],
            ["Plan and membership dates", "Yes", "No"],
            ["Activity, such as posts opened", "Yes", "No"],
            ["Mobile number and email", "Never", "Never"],
            ["Date of birth", "Never. Only age groups in totals", "Never"],
          ]}
        />
      </section>
      <section className="wrap after">
        <Head title="Being a good member" />
        <Cards
          cards={[
            ["smile", "Be specific", "“The second verse gave me chills” means more than a row of hearts."],
            ["clock", "Give them time", "One person is reading all those messages. A reply may take days."],
            ["block", "Do not reshare", "Subscriber posts are for your eyes. Copying them breaks our terms."],
            ["flag", "Speak up", "Report posts, profiles or messages that break the rules. We do not say who reported."],
          ]}
        />
      </section>
      <section className="wrap after">
        <div className="head">
          <h2>Good to know</h2>
        </div>
        <ul className="cols">
          <li>
            <h3>Save your favourites</h3>
            <p className="soft">Like and save posts and products to find them again from your profile.</p>
          </li>
          <li>
            <h3>Add it to your home screen</h3>
            <p className="soft">Open Settings on the fan website to put Zexy next to your other apps.</p>
          </li>
          <li>
            <h3>Please do not reshare</h3>
            <p className="soft">Subscriber posts are for subscribers. Many carry a watermark with your name.</p>
          </li>
          <li>
            <h3>Thinking of creating?</h3>
            <p className="soft">You can switch to a creator account from your profile.</p>
          </li>
        </ul>
      </section>
      <div className="tint">
        <FaqSection title="Questions from fans" faqs={[...FAQS[2].faqs, ...FAQS[3].faqs]} />
      </div>
      <Closing title="Find someone worth joining" text="Browse creators on your phone, no account needed." />
    </>
  );
}
