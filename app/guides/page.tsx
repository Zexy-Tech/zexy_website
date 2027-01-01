import {
  Cards,
  Closing,
  FaqSection,
  Head,
  Link,
  LinkList,
  ListData,
  NicheSlider,
  PageTop,
  Photo,
  Slider,
  Steps,
} from "@/components/ui";
import { GUIDES } from "@/lib/content";
import { GUIDE_EXTRA } from "@/lib/extras";
import { meta } from "@/lib/site";

const TITLE = "Guides for creators";
const LEAD = "Short, practical reading on memberships, live streams, posting and protecting your work.";
export const metadata = meta("/guides", TITLE, `${LEAD} Each has a checklist you can tick off.`);

const go = (slug: string, text: string) => <Link href={`/guides/${slug}`}>{text}</Link>;

export default function Guides() {
  return (
    <>
      <PageTop title={TITLE} lead={LEAD} path="/guides" />
      <ListData name={TITLE} links={GUIDES.map((g) => ({ path: `/guides/${g.slug}`, name: g.title }))} />
      <section className="wrap after">
        <Head title="All guides" />
        <Slider label="Guides">
          {GUIDES.map((g) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}`} className="photo-card">
                <Photo photo={GUIDE_EXTRA[g.slug].photo} alt="" />
                <span>
                  <strong>{g.title}</strong>
                  <span className="soft">
                    {g.description} {g.minutes} minute read.
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </Slider>
      </section>
      <section className="band navy">
        <div className="wrap">
          <Head title="New here? Read them in this order" />
          <Steps
            steps={[
              ["Plan it", go("start-a-membership", "Decide what you offer")],
              ["Fill it", go("what-to-post-for-subscribers", "Collect your first posts")],
              ["Show up", go("first-live-stream", "Prepare a live stream")],
              ["Protect it", go("protect-your-content", "Look after your work")],
            ]}
          />
        </div>
      </section>
      <section className="wrap band">
        <Head title="Advice by type of creator" />
        <NicheSlider />
      </section>
      <section className="band tint">
        <div className="wrap">
          <Head title="Five-minute wins">Small things you can do before your tea gets cold.</Head>
          <Cards
            cards={[
              ["user", "Rewrite your first line", "Say what you make and who it is for, in under fifteen words."],
              ["key", "Turn on two-step verification", "Your Google account is the key to your Zexy account."],
              ["mic", "Record one voice note", "Talk about what you worked on today. Post it without editing."],
              ["link", "Test your link", "Open your profile on a friend’s phone and watch what they tap."],
              ["heart", "Thank one fan", "Name the exact thing they did."],
              ["calendar", "Pick your live hour", "Same day, same time, four weeks in a row."],
            ]}
          />
        </div>
      </section>
      <section className="wrap band">
        <Head title="Words you will come across" />
        <dl className="words">
          <div>
            <dt>Plan</dt>
            <dd>The membership you offer, with a name, a length in days and a description.</dd>
          </div>
          <div>
            <dt>Subscriber post</dt>
            <dd>A post that opens only for fans with an active membership.</dd>
          </div>
          <div>
            <dt>Retention</dt>
            <dd>How many members stay or come back after their plan ends.</dd>
          </div>
          <div>
            <dt>Watermark</dt>
            <dd>The viewer’s Zexy name and the date, shown over your content so a leak can be traced.</dd>
          </div>
        </dl>
      </section>
      <section className="wrap after">
        <Head title="See the tools" />
        <LinkList
          links={[
            { path: "/features", name: "Features", about: "Everything Zexy can do, with its limits." },
            { path: "/how-it-works", name: "How Zexy works", about: "From signing in to your first subscriber." },
            { path: "/faq", name: "Questions", about: "Short answers about accounts, safety and price." },
          ]}
        />
      </section>
      <div className="tint">
        <FaqSection title="Questions about growing a membership" faqs={GUIDES.flatMap((g) => GUIDE_EXTRA[g.slug].faqs)} />
      </div>
      <Closing />
    </>
  );
}
