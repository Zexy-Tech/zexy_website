import type { Metadata } from "next";
import { Phone, Screen } from "@/components/Screens";
import {
  Cards,
  Closing,
  Facts,
  FanButton,
  FaqSection,
  GetApps,
  Head,
  JsonLd,
  Link,
  LinkList,
  NicheGrid,
  PlayButton,
  Status,
  Steps,
  Table,
  Tabs,
} from "@/components/ui";
import { FAQS, FEATURES, GUIDES } from "@/lib/content";
import { ADDRESS, COMPANY, EMAIL, SITE, meta } from "@/lib/site";

const TITLE = "Zexy: memberships for creators and their fans";
export const metadata: Metadata = {
  ...meta(
    "/",
    TITLE,
    "Zexy is a membership platform for creators in India. Share subscriber-only posts, go live and message the fans who care most. Free to start.",
  ),
  title: { absolute: TITLE },
};

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@graph": [
            { "@type": "WebSite", name: "Zexy", url: SITE },
            {
              "@type": "Organization",
              name: "Zexy",
              legalName: COMPANY,
              url: SITE,
              logo: `${SITE}/icon.png`,
              email: EMAIL,
              address: ADDRESS,
            },
          ],
        }}
      />

      <section className="hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/mark.webp" alt="" className="mark" width={800} height={800} fetchPriority="high" />
        <div className="wrap">
          <div>
            <h1>Give your biggest fans a place of their own</h1>
            <p className="lead">
              Zexy is a membership platform for creators. Share posts that only subscribers see, go live and message the
              people who care most about your work.
            </p>
            <div className="btns">
              <PlayButton />
              <FanButton />
            </div>
            <p className="note">Free for creators and fans aged 18 and over. The profile shown is an example.</p>
          </div>
          <Phone />
        </div>
      </section>

      <section className="wrap band" aria-label="Key facts">
        <Facts
          facts={[
            ["Free", "for creators and fans today"],
            ["No", "follower minimum"],
            ["3", "app languages: English, Hindi and Marathi"],
            ["18+", "adults only, on both sides"],
            ["Zero", "adverts and trackers"],
          ]}
        />
      </section>

      <div className="tint">
        <GetApps />
      </div>

      <section className="wrap band">
        <Head title="Everything a small, loyal community needs">
          Eight tools in one app. Open any of them to see what it does, how to set it up and where its limits are.
        </Head>
        <LinkList links={FEATURES.map((f) => ({ path: `/features/${f.slug}`, name: f.name, about: f.intro }))} />
      </section>

      <section className="band navy">
        <div className="wrap">
          <div className="head">
            <h2>Go live, then keep talking</h2>
            <p className="lead">Open a stream to everyone or only to subscribers, and carry on in messages.</p>
          </div>
          <div className="pair">
            <Screen art="live" />
            <Screen art="messages" />
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <Head title="See inside Zexy">These drawings show sample content.</Head>
          <ul className="gallery">
            {(
              [
                ["plans", "Plans fans can join", "memberships"],
                ["insights", "Know when to post", "audience-insights"],
                ["posts", "Posts for the right people", "exclusive-posts"],
                ["products", "Show what you make", "products"],
              ] as const
            ).map(([art, title, slug]) => (
              <li key={art}>
                <h3>
                  <Link href={`/features/${slug}`}>{title}</Link>
                </h3>
                <Screen art={art} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap band">
        <Head title="What is in it for you" />
        <Tabs
          name="Choose your side"
          tabs={[
            [
              "I make things",
              <Cards
                key="creators"
                cards={[
                  ["users", "Know your regulars", "See who joined, and talk to them by name instead of by number."],
                  ["image", "Post what does not fit", "Drafts, outtakes and voice notes that would be lost in a public feed."],
                  ["live", "Fill a smaller room", "Go live for subscribers and take every question."],
                  ["lock", "Decide who sees what", "Set the audience for each post, and add a watermark that names the viewer."],
                  ["chart", "Plan with facts", "Find your busy hours, your top cities and how your membership is growing."],
                  ["globe", "Work in your language", "Use the app in English, Hindi or Marathi, in a light or dark theme."],
                ]}
              />,
            ],
            [
              "I follow creators",
              <Cards
                key="fans"
                cards={[
                  ["phone", "Nothing to install", "Open the fan website in your phone’s browser and look around first."],
                  ["eye", "See the rest", "Open posts that creators share only with their subscribers."],
                  ["message", "Talk to them", "Send a message, a photo or a voice note once you have joined."],
                  ["bell", "Do not miss a live", "Get an alert when a creator you have joined starts streaming."],
                  ["heart", "Keep your favourites", "Like and save posts and products to find them again."],
                  ["shield", "Stay private", "Creators never receive your mobile number or email address."],
                ]}
              />,
            ],
          ]}
        />
      </section>

      <section className="band">
        <div className="wrap">
          <div className="head">
            <h2>From followers to members in four steps</h2>
          </div>
          <Steps
            steps={[
              ["Set up your profile", "Sign in with Google, choose a username and link your social accounts."],
              ["Create a plan", "Name it, set how long it lasts and say what members get."],
              [
                "Post a little",
                "Share a few public posts and a few for subscribers, so new fans have something to open.",
              ],
              [
                "Share your link",
                "Put your Zexy link in your bio and invite the fans who already reply to everything.",
              ],
            ]}
          />
          <p style={{ marginTop: 36 }}>
            <Link href="/how-it-works" className="more">
              See how it works in detail
            </Link>
          </p>
        </div>
      </section>

      <section className="band cyan">
        <div className="wrap">
          <Head title="Made for people who make things">
            Post ideas, sample plans and a weekly routine for your kind of work.
          </Head>
          <NicheGrid />
        </div>
      </section>

      <section className="wrap band">
        <Head title="A public feed and a membership do different jobs">
          Keep both. One helps people find you, the other looks after the ones who stay.
        </Head>
        <Table
          head={["", "Public social feed", "Your Zexy membership"]}
          rows={[
            ["Who is there", "Anyone passing by", "People who chose to join you"],
            ["Who sees a post", "Mostly decided by a feed", "Everyone, or only your subscribers. You choose"],
            ["Messages", "Requests from strangers", "Only fans with an active subscription"],
            ["Live streams", "Open to all", "Open to all, or only to subscribers"],
            ["Good for", "Being discovered", "Being remembered"],
          ]}
        />
      </section>

      <section className="band navy">
        <div className="wrap">
          <Head title="Built with care for both sides">Protection you can switch on, and people who read reports.</Head>
          <Cards
            cards={[
              ["shield", "People review reports", "A person looks at every report. The most serious ones come first."],
              ["drop", "Watermarks that point back", "Each viewer sees their own Zexy name over protected posts."],
              ["key", "No password to steal", "Everyone signs in with Google, and can protect that account with two-step verification."],
              ["trash", "Leave whenever you like", <>Delete your account yourself. We explain <Link href="/delete-account">what is erased and when</Link>.</>],
            ]}
          />
          <p style={{ marginTop: 28 }}>
            <Link href="/safety" className="more">
              Read about safety on Zexy
            </Link>
          </p>
        </div>
      </section>

      <section className="wrap band">
        <div className="head">
          <h2>What Zexy does today</h2>
          <p className="lead soft">We would rather tell you now than surprise you later.</p>
        </div>
        <Status />
      </section>

      <section className="after">
        <div className="wrap">
          <Head title="Guides for creators">Each one has key points, mistakes to avoid and a checklist.</Head>
          <LinkList links={GUIDES.map((g) => ({ path: `/guides/${g.slug}`, name: g.name, about: g.description }))} />
        </div>
      </section>

      <div className="tint">
        <FaqSection title="Common questions" faqs={[...FAQS[0].faqs, ...FAQS[1].faqs.slice(0, 3)]} />
      </div>

      <Closing />
    </>
  );
}
