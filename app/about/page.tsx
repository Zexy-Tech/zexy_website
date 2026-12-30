import { Closing, Link, PageTop } from "@/components/ui";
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
      <div className="wrap band split" style={{ alignItems: "start" }}>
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
          <h2>What we hold ourselves to</h2>
          <ul>
            <li>Creators own their work.</li>
            <li>We do not sell personal data.</li>
            <li>We say plainly what works and what does not work yet.</li>
            <li>We publish prices before we charge anyone.</li>
            <li>Leaving is as easy as joining.</li>
          </ul>
        </section>
      </div>
      <Closing />
    </>
  );
}
