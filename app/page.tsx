import type { Metadata } from "next";
import { Phone, Screen } from "@/components/Screens";
import { Closing, Facets, Faqs, JsonLd, Link, LinkList, Status } from "@/components/ui";
import { FAQS, FEATURES, GUIDES, NICHES } from "@/lib/content";
import { ADDRESS, COMPANY, EMAIL, FAN_SITE, SITE, meta } from "@/lib/site";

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
        <Facets className="facets" />
        <div className="wrap">
          <div>
            <h1>Give your biggest fans a place of their own</h1>
            <p className="lead">
              Zexy is a membership platform for creators. Share posts that only subscribers see, go live and message the
              people who care most about your work.
            </p>
            <div className="btns">
              <Link href="/download" className="btn light">
                Start as a creator
              </Link>
              <a href={`${FAN_SITE}/creators`} className="btn line">
                Find creators
              </a>
            </div>
            <p className="note">Free for creators and fans aged 18 and over. The profile shown is an example.</p>
          </div>
          <Phone />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="head">
            <h2>Everything a small, loyal community needs</h2>
            <p className="lead soft">Post, stream, talk and learn who your fans are, from one app on your phone.</p>
          </div>
          {FEATURES.slice(0, 4).map((f, i) => (
            <section key={f.slug} className={i % 2 ? "split flip" : "split"}>
              <Screen art={f.art} />
              <div className="stack">
                <h2>{f.name}</h2>
                <p className="lead soft">{f.intro}</p>
                <Link href={`/features/${f.slug}`} className="more">{`More about ${f.name.toLowerCase()}`}</Link>
              </div>
            </section>
          ))}
        </div>
      </section>

      <section className="band navy">
        <div className="wrap split">
          <div className="stack">
            <h2>See who shows up, and when</h2>
            <p className="lead">
              Audience insights show how your subscribers grow, where they live and the hours they are most active. Your
              product showcase shows what they like enough to save.
            </p>
            <p>
              <Link href="/features/audience-insights" className="more">
                Audience insights
              </Link>
              {" and "}
              <Link href="/features/products" className="more">
                product showcase
              </Link>
            </p>
          </div>
          <Screen art="insights" />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="head">
            <h2>From followers to members in four steps</h2>
          </div>
          <ol className="cols steps">
            <li>
              <h3>Set up your profile</h3>
              <p>Sign in with Google, choose a username and link your social accounts.</p>
            </li>
            <li>
              <h3>Create a plan</h3>
              <p>Name it, set how long it lasts and say what members get.</p>
            </li>
            <li>
              <h3>Post a little</h3>
              <p>Share a few public posts and a few for subscribers, so new fans have something to open.</p>
            </li>
            <li>
              <h3>Share your link</h3>
              <p>Put your Zexy link in your bio and invite the fans who already reply to everything.</p>
            </li>
          </ol>
          <p style={{ marginTop: 36 }}>
            <Link href="/how-it-works" className="more">
              See how it works in detail
            </Link>
          </p>
        </div>
      </section>

      <section className="band cyan">
        <div className="wrap">
          <div className="head">
            <h2>Made for people who make things</h2>
            <p className="lead">Ideas and advice for your kind of work.</p>
          </div>
          <ul className="chips">
            {NICHES.map((n) => (
              <li key={n.slug}>
                <Link href={`/creators/${n.slug}`}>{n.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="head">
            <h2>You stay in control</h2>
            <p className="lead soft">Your work and your time are yours. Zexy gives you the switches.</p>
          </div>
          <ul className="cols">
            <li>
              <h3>Choose who sees each post</h3>
              <p className="soft">Everyone, all subscribers or only the plans you pick.</p>
            </li>
            <li>
              <h3>Trace leaks</h3>
              <p className="soft">A watermark puts the viewing fan’s name over your content.</p>
            </li>
            <li>
              <h3>Block and report</h3>
              <p className="soft">Stop a fan from messaging you, and ask our team to review them.</p>
            </li>
            <li>
              <h3>Leave when you like</h3>
              <p className="soft">Delete your account from settings. Your data is erased after 30 days.</p>
            </li>
          </ul>
          <p style={{ marginTop: 36 }}>
            <Link href="/safety" className="more">
              Read about safety on Zexy
            </Link>
          </p>
        </div>
      </section>

      <section className="wrap">
        <div className="head">
          <h2>What Zexy does today</h2>
          <p className="lead soft">We would rather tell you now than surprise you later.</p>
        </div>
        <Status />
      </section>

      <section className="band">
        <div className="wrap">
          <div className="head">
            <h2>Guides for creators</h2>
          </div>
          <LinkList links={GUIDES.map((g) => ({ path: `/guides/${g.slug}`, name: g.name, about: g.description }))} />
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: "clamp(56px, 8vw, 104px)" }}>
        <div className="head">
          <h2>Common questions</h2>
        </div>
        <Faqs faqs={FAQS[0].faqs} />
        <p style={{ marginTop: 24 }}>
          <Link href="/faq" className="more">
            All questions
          </Link>
        </p>
      </section>

      <Closing />
    </>
  );
}
