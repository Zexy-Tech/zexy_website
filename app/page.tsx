import type { Metadata } from "next";
import { Phone, Screen } from "@/components/Screens";
import { Closing, Faqs, JsonLd, Link, LinkList, Status } from "@/components/ui";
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

      <section className="wrap band">
        <div className="head">
          <h2>Everything a small, loyal community needs</h2>
        </div>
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

      <section className="wrap band">
        <div className="head">
          <h2>What Zexy does today</h2>
          <p className="lead soft">We would rather tell you now than surprise you later.</p>
        </div>
        <Status />
      </section>

      <section className="after">
        <div className="wrap">
          <div className="head">
            <h2>Guides for creators</h2>
          </div>
          <LinkList links={GUIDES.map((g) => ({ path: `/guides/${g.slug}`, name: g.name, about: g.description }))} />
        </div>
      </section>

      <section className="wrap after">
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
