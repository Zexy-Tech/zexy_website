import { Cards, Closing, Facts, FaqSection, Head, Link, LinkList, PageTop, Photo, Status } from "@/components/ui";
import { FAQS } from "@/lib/content";
import { ADDRESS, COMPANY, meta } from "@/lib/site";

const TITLE = "About Zexy";
const LEAD = "We are building a calmer place for creators and the people who genuinely follow them.";
export const metadata = meta(
  "/about",
  TITLE,
  "Zexy is a membership platform for creators and fans, made in Pune by Adysun Ventures Pvt. Ltd.",
);

export default function About() {
  return (
    <>
      <PageTop title={TITLE} lead={LEAD} path="/about" />
      <section className="wrap after" aria-label="Key facts">
        <Facts
          facts={[
            ["Pune", "where Zexy is made"],
            ["2", "parts: a creator app and a fan website"],
            ["3", "languages in the creator app"],
            ["Zero", "adverts"],
          ]}
        />
      </section>
      <div className="wrap band split start">
        <article className="prose">
          <section>
            <h2>Why it exists</h2>
            <p>
              Most creators have two audiences. One scrolls past. The other remembers the song from three years ago,
              asks good questions and turns up every time.
            </p>
            <p>
              Public platforms treat both the same. Zexy is for the second one: a place where creators can share more,
              and fans can be sure they will see it.
            </p>
          </section>
          <section>
            <h2>What we have made</h2>
            <p>
              There are two parts. Creators use the Zexy Creator app to publish, go live and reply. Fans use a website
              on their phone, with nothing to install. The <Link href="/features">features page</Link> shows what is
              ready.
            </p>
          </section>
          <section>
            <h2>Who is behind it</h2>
            <p>Zexy is made by {COMPANY}, based in Pune.</p>
            <p>{ADDRESS}</p>
            <p>
              <Link href="/contact">Contact us</Link>
            </p>
          </section>
        </article>
        <section className="prose">
          <Photo photo="guitar.webp" alt="A hand plucking the strings of an acoustic guitar" />
          <h2 style={{ marginTop: 30 }}>What we hold ourselves to</h2>
          <ul>
            <li>Creators own their work.</li>
            <li>We do not sell personal data.</li>
            <li>We say plainly what works and what does not work yet.</li>
            <li>We publish prices before we charge anyone.</li>
            <li>Leaving is as easy as joining.</li>
          </ul>
        </section>
      </div>
      <section className="band navy">
        <div className="wrap">
          <Head title="How we make decisions" />
          <Cards
            cards={[
              ["users", "Small rooms over big crowds", "We would rather help thirty people talk than three thousand scroll."],
              ["eye", "Say it plainly", "If something is missing or has a limit, the page about it says so."],
              ["lock", "Collect less", "No adverts and no analytics trackers, on this website or the fan website."],
              ["phone", "Phones first", "Creators publish from a phone, and fans join from one."],
            ]}
          />
        </div>
      </section>
      <section className="wrap band">
        <Head title="Who Zexy is for, and who it is not" />
        <div className="pair">
          <div className="panel" style={{ maxWidth: "none", border: "1px solid var(--line)" }}>
            <h3>A good fit</h3>
            <ul className="ticks">
              <li>Creators with a few loyal fans and something to share</li>
              <li>Teachers and coaches who work with adults</li>
              <li>Fans who want to talk, not only scroll</li>
            </ul>
          </div>
          <div className="panel later" style={{ maxWidth: "none", border: "1px solid var(--line)" }}>
            <h3>Not a fit</h3>
            <ul className="ticks">
              <li>Anyone under 18</li>
              <li>Sexual content of any kind</li>
              <li>Anyone who needs to take payments today</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="wrap after">
        <Head title="Where things stand" />
        <Status />
      </section>
      <section className="wrap after">
        <Head title="Get to know Zexy" />
        <LinkList
          links={[
            { path: "/how-it-works", name: "How it works", about: "Both sides, step by step." },
            { path: "/safety", name: "Safety", about: "What is built in and where to get help." },
            { path: "/legal", name: "Policies", about: "Every policy, with a short summary." },
          ]}
        />
      </section>
      <div className="tint">
        <FaqSection title="Questions about Zexy" faqs={FAQS[0].faqs} />
      </div>
      <Closing />
    </>
  );
}
