import { Phone } from "@/components/Screens";
import { Link, PageTop } from "@/components/ui";
import { FAN_SITE, PLAY_URL, mailto, meta } from "@/lib/site";

const TITLE = "Get Zexy on your phone";
const LEAD = PLAY_URL
  ? "Creators use the Zexy Creator app for Android. Fans just need a browser."
  : "The Zexy Creator app for Android is on its way to Google Play. Fans can start now in their browser.";
export const metadata = meta(
  "/download",
  TITLE,
  "Get the Zexy Creator app for Android, or open the Zexy fan website on your phone with nothing to install.",
);

export default function Download() {
  return (
    <>
      <PageTop title={TITLE} lead={LEAD} path="/download">
        <a href={PLAY_URL || mailto("Tell me when the Zexy Creator app is out")} className="btn light">
          {PLAY_URL ? "Get it on Google Play" : "Email me when it is out"}
        </a>
        <a href={FAN_SITE} className="btn line">
          Open the fan website
        </a>
      </PageTop>
      <section className="wrap band split">
        <div className="prose">
          <section>
            <h2>For creators: Zexy Creator</h2>
            <p>
              Publish posts, run plans, go live, answer messages and see your insights. The app is in English, Hindi and
              Marathi, with light and dark themes.
            </p>
            {!PLAY_URL && (
              <p>
                It is not in the store yet. If anyone offers you a Zexy app file to install, do not use it. The Google
                Play link will appear on this page.
              </p>
            )}
          </section>
          <section>
            <h2>For fans: nothing to install</h2>
            <p>
              Open <a href={FAN_SITE}>fan.zexy.live</a> in your phone’s browser. You can add it to your home screen from
              Settings.
            </p>
          </section>
          <section>
            <h2>What the creator app asks for</h2>
            <p>
              Camera and microphone when you record or go live, and notifications. It only receives the photos and files
              you pick. The <Link href="/privacy-policy">privacy policy</Link> explains each one.
            </p>
          </section>
          <section>
            <h2>While you wait</h2>
            <p>
              Read <Link href="/guides/start-a-membership">how to start a membership</Link> and{" "}
              <Link href="/guides/what-to-post-for-subscribers">20 ideas for subscriber posts</Link>, and have your
              first five posts ready.
            </p>
          </section>
        </div>
        <div className="scene">
          <div style={{ display: "grid", placeItems: "center" }}>
            <Phone />
          </div>
          <p className="sample">Illustration with sample content</p>
        </div>
      </section>
    </>
  );
}
