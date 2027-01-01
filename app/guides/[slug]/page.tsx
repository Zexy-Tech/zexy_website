import {
  anchor,
  Blocks,
  Checklist,
  Closing,
  FaqData,
  Faqs,
  Head,
  JsonLd,
  LinkList,
  OnThisPage,
  PageTop,
  Photo,
  Table,
} from "@/components/ui";
import { FEATURES, GUIDES } from "@/lib/content";
import { GUIDE_EXTRA } from "@/lib/extras";
import { COMPANY, SITE, meta, ogImage } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => GUIDES.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return GUIDES.find((g) => g.slug === slug)!;
};

export async function generateMetadata(props: Props) {
  const g = await find(props);
  return meta(`/guides/${g.slug}`, g.title, g.description);
}

export default async function Guide(props: Props) {
  const g = await find(props);
  const extra = GUIDE_EXTRA[g.slug];
  const more = ["Mistakes to avoid", "Your checklist", "Common questions"];
  return (
    <>
      <PageTop title={g.title} lead={g.intro} path={`/guides/${g.slug}`} trail={[["/guides", "Guides"]]} />
      <JsonLd
        data={{
          "@type": "Article",
          headline: g.title,
          description: g.description,
          datePublished: "2026-12-31",
          image: SITE + ogImage(`/guides/${g.slug}`),
          mainEntityOfPage: `${SITE}/guides/${g.slug}`,
          author: { "@type": "Organization", name: "Zexy", url: SITE },
          publisher: { "@type": "Organization", name: COMPANY },
        }}
      />
      <div className="wrap band aside">
        <article className="prose">
          <Photo photo={extra.photo} alt={extra.alt} />
          <p className="soft">{g.minutes} minute read, plus a checklist</p>
          <div className="glance">
            <strong>Key points</strong>
            <ul>
              {extra.takeaways.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <Blocks blocks={g.blocks} />
          <section>
            <h2 id={anchor(more[0])}>{more[0]}</h2>
            <Table head={["Instead of this", "Try this"]} rows={extra.mistakes} />
          </section>
          <section className="stack">
            <h2 id={anchor(more[1])}>{more[1]}</h2>
            <p className="soft">Tick things off as you go, or print the page. Ticks are not saved.</p>
            <Checklist items={extra.checklist} />
          </section>
          <section>
            <h2 id={anchor(more[2])}>{more[2]}</h2>
            <FaqData faqs={extra.faqs} />
            <Faqs faqs={extra.faqs} />
          </section>
        </article>
        <OnThisPage headings={[...g.blocks.map((b) => b.h), ...more]} />
      </div>
      <section className="band tint">
        <div className="wrap">
          <Head title="Features used in this guide" />
          <LinkList
            links={FEATURES.filter((f) => extra.related.includes(f.slug)).map((f) => ({
              path: `/features/${f.slug}`,
              name: f.name,
              about: f.intro,
            }))}
          />
        </div>
      </section>
      <section className="wrap band">
        <Head title="More guides" />
        <LinkList
          links={GUIDES.filter((o) => o !== g).map((o) => ({
            path: `/guides/${o.slug}`,
            name: o.name,
            about: o.description,
          }))}
        />
      </section>
      <Closing />
    </>
  );
}
