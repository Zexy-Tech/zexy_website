import { Screen } from "@/components/Screens";
import {
  Cards,
  Closing,
  FaqSection,
  Head,
  Link,
  LinkList,
  ListData,
  PageTop,
  Slider,
  Status,
  Table,
} from "@/components/ui";
import { FEATURES } from "@/lib/content";
import { meta } from "@/lib/site";

const TITLE = "Features for creators and fan communities";
const LEAD =
  "Memberships, exclusive posts, live streams, messages, a product showcase and audience insights, together in one app.";
export const metadata = meta("/features", TITLE, LEAD);

const LINKS = FEATURES.map((f) => ({ path: `/features/${f.slug}`, name: f.name, about: f.intro }));
const to = (slug: string, text: string) => <Link href={`/features/${slug}`}>{text}</Link>;

export default function Features() {
  return (
    <>
      <PageTop title={TITLE} lead={LEAD} path="/features">
        <Link href="/download" className="btn light">
          Get the creator app
        </Link>
        <Link href="/pricing" className="btn line">
          What it costs
        </Link>
      </PageTop>
      <ListData name={TITLE} links={LINKS} />
      <section className="wrap after">
        <Head title="All features" />
        <LinkList links={LINKS} />
      </section>
      <section className="band tint">
        <div className="wrap">
          <Head title="A look at each one">Swipe or scroll sideways to move through the screens.</Head>
          <Slider label="Feature screens" wide>
            {(["plans", "posts", "live", "messages", "products", "insights"] as const).map((art) => (
              <li key={art}>
                <Screen art={art} />
              </li>
            ))}
          </Slider>
        </div>
      </section>
      <section className="wrap band">
        <Head title="Start from what you want to do" />
        <Table
          head={["I want to", "Use", "Why it fits"]}
          rows={[
            ["Give loyal fans something extra", to("exclusive-posts", "Exclusive posts"), "Only subscribers can open them"],
            ["Talk to fans in real time", to("live-streaming", "Live streaming"), "Open to all, or only for subscribers"],
            ["Answer one person properly", to("messages", "Messages"), "Text, photos, video and voice, one to one"],
            ["Find out what to print", to("products", "Product showcase"), "Likes and saves show what people want"],
            ["Choose a time to post", to("audience-insights", "Audience insights"), "Shows your fans’ busiest hours"],
            ["Share one link everywhere", to("creator-profile", "Creator profile"), "zexy.live, then your username"],
            ["Discourage leaks", to("content-protection", "Content protection"), "Watermarks, expiry and membership checks"],
          ]}
        />
      </section>
      <section className="band navy">
        <div className="wrap">
          <Head title="Small things that help every day" />
          <Cards
            cards={[
              ["globe", "Three languages", "The creator app is in English, Hindi and Marathi."],
              ["moon", "Light and dark themes", "Pick one, or follow your phone’s setting."],
              ["eye", "Preview as a fan", "Check how your profile looks before you share it."],
              ["file", "Drafts", "Save a post and finish it later."],
              ["clock", "Activity log", "Look back at what you posted and changed, day by day."],
              ["key", "Active sessions", "See your signed-in devices and sign out of any of them."],
            ]}
          />
        </div>
      </section>
      <section className="wrap band">
        <Head title="Limits, in plain numbers">So you can plan before you record.</Head>
        <Table
          head={["What", "Limit today"]}
          rows={[
            ["Photo post", "Up to 2 photos, 50 MB each"],
            ["Video post", "1 video, up to 3 minutes and 500 MB"],
            ["Audio post", "1 audio file, up to 5 minutes and 50 MB"],
            ["Post expiry", "An hour, a day, a week, a month, or never"],
            ["Membership plans", "1 on a free account"],
            ["Products", "3 on a free account, with up to 3 photos each"],
            ["Linked social accounts", "3 on a free account"],
            ["Signed-in devices", "5 for a creator, 1 for a fan"],
          ]}
        />
      </section>
      <section className="wrap after">
        <Head title="What is ready and what is not" />
        <Status />
      </section>
      <div className="tint">
        <FaqSection title="Questions about features" faqs={FEATURES.flatMap((f) => f.faqs.slice(0, 1))} />
      </div>
      <Closing />
    </>
  );
}
