import { Screen } from "@/components/Screens";
import { Closing, Link, PageTop } from "@/components/ui";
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
      </PageTop>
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
      <section className="wrap" style={{ paddingBottom: "clamp(56px, 8vw, 104px)" }}>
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
      <Closing title="Find someone worth joining" text="Browse creators on your phone, no account needed." />
    </>
  );
}
