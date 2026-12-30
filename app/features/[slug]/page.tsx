import { Screen } from "@/components/Screens";
import { Blocks, Closing, Faqs, Link, LinkList, PageTop } from "@/components/ui";
import { FEATURES } from "@/lib/content";
import { meta } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => FEATURES.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return FEATURES.find((f) => f.slug === slug)!;
};

export async function generateMetadata(props: Props) {
  const f = await find(props);
  return meta(`/features/${f.slug}`, f.title, f.description);
}

export default async function Feature(props: Props) {
  const f = await find(props);
  return (
    <>
      <PageTop title={f.title} lead={f.intro} path={`/features/${f.slug}`} trail={[["/features", "Features"]]}>
        <Link href="/download" className="btn light">
          Start as a creator
        </Link>
      </PageTop>
      <div className="wrap band split" style={{ alignItems: "start" }}>
        <article className="prose">
          <Blocks blocks={f.blocks} />
        </article>
        <Screen art={f.art} />
      </div>
      <section className="wrap">
        <div className="head">
          <h2>Questions about {f.name.toLowerCase()}</h2>
        </div>
        <Faqs faqs={f.faqs} />
      </section>
      <section className="wrap band">
        <div className="head">
          <h2>Other features</h2>
        </div>
        <LinkList
          links={FEATURES.filter((o) => o !== f).map((o) => ({
            path: `/features/${o.slug}`,
            name: o.name,
            about: o.intro,
          }))}
        />
      </section>
      <Closing />
    </>
  );
}
