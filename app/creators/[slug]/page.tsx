import {
  Blocks,
  CardSlider,
  Closing,
  FaqSection,
  Head,
  Link,
  LinkList,
  OnThisPage,
  PageTop,
  Photo,
  Steps,
  Table,
} from "@/components/ui";
import { FEATURES, GUIDES, NICHES } from "@/lib/content";
import { NICHE_EXTRA } from "@/lib/extras";
import { meta } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => NICHES.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return NICHES.find((n) => n.slug === slug)!;
};

export async function generateMetadata(props: Props) {
  const n = await find(props);
  return meta(`/creators/${n.slug}`, n.title, n.description);
}

export default async function Niche(props: Props) {
  const n = await find(props);
  const extra = NICHE_EXTRA[n.slug];
  return (
    <>
      <PageTop title={n.title} lead={n.intro} path={`/creators/${n.slug}`} trail={[["/creators", "For creators"]]}>
        <Link href="/download" className="btn light">
          Get the creator app
        </Link>
        <Link href="/how-it-works" className="btn line">
          How it works
        </Link>
      </PageTop>
      <div className="wrap after aside">
        <article className="prose">
          <Photo photo={extra.photo} alt={extra.alt} />
          <section>
            <Blocks blocks={n.blocks} />
          </section>
        </article>
        <OnThisPage headings={n.blocks.map((b) => b.h)} />
      </div>
      <section className="band tint">
        <div className="wrap">
          <Head title="Six post ideas to start with">Each one fits Zexy’s formats and takes less than an hour.</Head>
          <CardSlider label="Post ideas" cards={extra.ideas} />
        </div>
      </section>
      <section className="wrap band">
        <Head title="Plans you could offer">
          Examples to adapt, not rules. Free accounts include one plan at the moment, so pick your favourite.
        </Head>
        <Table
          head={["Plan name", "Length", "What members get"]}
          rows={extra.plans.map(([name, days, promise]) => [name, days, promise])}
        />
      </section>
      <section className="band navy">
        <div className="wrap">
          <Head title="A week you can keep up" />
          <Steps steps={extra.week} />
        </div>
      </section>
      <section className="wrap band">
        <Head title="What you will use most" />
        <LinkList
          links={FEATURES.slice(0, 4).map((f) => ({ path: `/features/${f.slug}`, name: f.name, about: f.intro }))}
        />
      </section>
      <section className="wrap after split start">
        <Head title="Things to avoid">Small mistakes that cost creators members or trust.</Head>
        <div className="later">
          <ul className="ticks" style={{ marginTop: 0 }}>
            {extra.avoid.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </div>
      </section>
      <div className="tint">
        <FaqSection title={`Questions from ${n.name.toLowerCase()}`} faqs={extra.faqs} />
      </div>
      <section className="wrap band">
        <Head title="Read next" />
        <LinkList
          links={[
            ...GUIDES.map((g) => ({ path: `/guides/${g.slug}`, name: g.name, about: g.description })),
            ...NICHES.filter((o) => o !== n)
              .slice(0, 2)
              .map((o) => ({ path: `/creators/${o.slug}`, name: o.name, about: o.description })),
          ]}
        />
      </section>
      <Closing />
    </>
  );
}
