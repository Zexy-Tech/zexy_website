import { Phone } from "@/components/Screens";
import {
  Cards,
  Checklist,
  Closing,
  FanButton,
  FaqSection,
  Head,
  Link,
  PageTop,
  PlayButton,
  Steps,
  Table,
} from "@/components/ui";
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
        {PLAY_URL ? (
          <PlayButton />
        ) : (
          <a href={mailto("Tell me when the Zexy Creator app is out")} className="btn light">
            Email me when it is out
          </a>
        )}
        <FanButton />
      </PageTop>
      <section className="wrap band split">
        <div className="prose">
          <section>
            <h2>For creators: Zexy Creator</h2>
            <p>
              Publish posts, run plans, go live, answer messages and see your insights. The app is in English, Hindi and
              Marathi, with light and dark themes.
            </p>
            {PLAY_URL && <PlayButton />}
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
            <FanButton />
          </section>
          <section>
            <h2>What the creator app asks for</h2>
            <p>
              Camera and microphone when you record or go live, and notifications. It only receives the photos and files
              you pick. The <Link href="/privacy-policy">privacy policy</Link> explains each one.
            </p>
          </section>
          <section>
            <h2>{PLAY_URL ? "Before your first post" : "While you wait"}</h2>
            <p>
              Read <Link href="/guides/start-a-membership">how to start a membership</Link> and{" "}
              <Link href="/guides/what-to-post-for-subscribers">20 ideas for subscriber posts</Link>, and have your
              first five posts ready.
            </p>
          </section>
        </div>
        <div className="scene">
          <Phone />
          <p className="sample">Illustration with sample content</p>
        </div>
      </section>
      <section className="wrap after">
        <Head title="Which one do I need?" />
        <Table
          head={["", "Zexy Creator app", "Fan website"]}
          rows={[
            ["Made for", "People who publish", "People who follow and join"],
            ["Works on", "Android phones", "Phone and tablet browsers"],
            ["Computer", "No", "No"],
            ["Languages", "English, Hindi and Marathi", "English"],
            ["Themes", "Light and dark", "Light and dark, with three text sizes"],
            ["Cost", "Free", "Free"],
          ]}
        />
      </section>
      <section className="band navy">
        <div className="wrap">
          <Head title="Put the fan website on your home screen" />
          <Steps
            steps={[
              ["Open it on your phone", <>Go to <a href={FAN_SITE}>fan.zexy.live</a> in your browser.</>],
              ["Sign in", "Use your Google account and confirm that you are 18 or over."],
              ["Open Settings", "Look for the option to add Zexy to your home screen."],
              ["Turn on alerts", "Allow notifications to hear about lives, posts and messages."],
            ]}
          />
        </div>
      </section>
      <section className="wrap band">
        <Head title="Permissions, explained">You can turn any of them off in your phone’s settings.</Head>
        <Cards
          cards={[
            ["video", "Camera", "Asked for when you record or go live."],
            ["mic", "Microphone", "Asked for when you record sound, video or a live stream."],
            ["bell", "Notifications", "For new subscribers, messages and account news."],
            ["image", "Photos and files", "The app only receives the ones you pick."],
          ]}
        />
      </section>
      <section className="band tint">
        <div className="wrap split start">
          <Head title="Get ready before you install">
            With these done, you can publish on the day you sign in.
          </Head>
          <Checklist
            items={[
              "Choose a username close to your other handles",
              "Pick a clear profile photo",
              "Name your plan and write its one-line promise",
              "Prepare five posts",
              "List ten people to invite",
            ]}
          />
        </div>
      </section>
      <FaqSection
        title="Questions about the app"
        faqs={[
          {
            q: "Is there an iPhone app for creators?",
            a: "No. The Zexy Creator app is for Android. Fans can use the fan website in the browser on an iPhone or an Android phone.",
          },
          {
            q: "Someone sent me a Zexy app file. Is it safe?",
            a: "Do not install it. Use only the link on this page, and tell us who sent the file.",
          },
          {
            q: "Can I use one account as a fan and as a creator?",
            a: "An account is one or the other at a time. You can switch a fan account to a creator account from your profile, and switch back from Settings in the creator app.",
          },
          {
            q: "Why does the fan website not open on my computer?",
            a: "It is built for phones and tablets. Open it on your phone and add it to your home screen from Settings.",
          },
        ]}
      />
      <Closing title="Start with what you already have" text="Your next post is probably on your phone." />
    </>
  );
}
