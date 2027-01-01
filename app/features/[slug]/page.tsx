import { Screen } from "@/components/Screens";
import {
  Blocks,
  Cards,
  Checklist,
  Closing,
  Facts,
  FaqSection,
  Head,
  Link,
  LinkList,
  PageTop,
  Steps,
} from "@/components/ui";
import { FEATURES, NICHES } from "@/lib/content";
import { FEATURE_EXTRA } from "@/lib/extras";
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
  const extra = FEATURE_EXTRA[f.slug];
  return (
    <>
      <PageTop title={f.title} lead={f.intro} path={`/features/${f.slug}`} trail={[["/features", "Features"]]}>
        <Link href="/download" className="btn light">
          Start as a creator
        </Link>
        <a href="#questions" className="btn line">
          Common questions
        </a>
      </PageTop>
      <section className="wrap after" aria-label="Key facts">
        <Facts facts={extra.facts} />
      </section>
      <div className="wrap after split start">
        <article className="prose">
          <Blocks blocks={f.blocks} />
        </article>
        <Screen art={f.art} />
      </div>
      <section className="band tint">
        <div className="wrap">
          <Head title="Ways to use it" />
          <Cards cards={extra.uses} />
        </div>
      </section>
      <section className="band navy">
        <div className="wrap">
          <Head title="How it works, step by step" />
          <Steps steps={extra.steps} />
        </div>
      </section>
      <section className="wrap band split start">
        <div>
          <Head title="Before you begin">Tick these off as you go. The ticks are not saved or sent anywhere.</Head>
          <p>
            New to this? Read <Link href="/guides/start-a-membership">how to start a membership</Link> or see{" "}
            <Link href="/how-it-works">how Zexy works</Link>.
          </p>
        </div>
        <Checklist items={extra.tips} />
      </section>
      <div id="questions" className="tint">
        <FaqSection title={`Questions about ${f.name.toLowerCase()}`} faqs={[...f.faqs, ...extra.faqs]} />
      </div>
      <section className="wrap band">
        <Head title="Who uses it">Ideas for your kind of work.</Head>
        <ul className="chips">
          {NICHES.map((n) => (
            <li key={n.slug}>
              <Link href={`/creators/${n.slug}`}>{n.name}</Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="wrap after">
        <Head title="Other features" />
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
