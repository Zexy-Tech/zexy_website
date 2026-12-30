import { Blocks, Closing, JsonLd, LinkList, OnThisPage, PageTop } from "@/components/ui";
import { GUIDES } from "@/lib/content";
import { COMPANY, SITE, meta } from "@/lib/site";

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
  return (
    <>
      <PageTop title={g.title} lead={g.intro} path={`/guides/${g.slug}`} trail={[["/guides", "Guides"]]} />
      <JsonLd
        data={{
          "@type": "Article",
          headline: g.title,
          description: g.description,
          datePublished: "2026-12-31",
          image: `${SITE}/og.png`,
          mainEntityOfPage: `${SITE}/guides/${g.slug}`,
          author: { "@type": "Organization", name: "Zexy", url: SITE },
          publisher: { "@type": "Organization", name: COMPANY },
        }}
      />
      <div className="wrap band aside">
        <article className="prose">
          <p className="soft">{g.minutes} minute read</p>
          <Blocks blocks={g.blocks} />
        </article>
        <OnThisPage headings={g.blocks.map((b) => b.h)} />
      </div>
      <section className="wrap" style={{ paddingBottom: "clamp(56px, 8vw, 104px)" }}>
        <div className="head">
          <h2>More guides</h2>
        </div>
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
