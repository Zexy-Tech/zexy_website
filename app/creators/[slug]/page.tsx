import { Blocks, Closing, Link, LinkList, OnThisPage, PageTop } from "@/components/ui";
import { FEATURES, GUIDES, NICHES } from "@/lib/content";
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
  return (
    <>
      <PageTop title={n.title} lead={n.intro} path={`/creators/${n.slug}`} trail={[["/creators", "For creators"]]}>
        <Link href="/download" className="btn light">
          Get the creator app
        </Link>
      </PageTop>
      <div className="wrap band aside">
        <article className="prose">
          <Blocks blocks={n.blocks} />
        </article>
        <OnThisPage headings={n.blocks.map((b) => b.h)} />
      </div>
      <section className="band navy">
        <div className="wrap">
          <div className="head">
            <h2>What you will use most</h2>
          </div>
          <ul className="cols">
            {FEATURES.slice(0, 4).map((f) => (
              <li key={f.slug}>
                <h3>
                  <Link href={`/features/${f.slug}`}>{f.name}</Link>
                </h3>
                <p>{f.intro}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap band">
        <div className="head">
          <h2>Read next</h2>
        </div>
        <LinkList links={GUIDES.map((g) => ({ path: `/guides/${g.slug}`, name: g.name, about: g.description }))} />
      </section>
      <Closing />
    </>
  );
}
