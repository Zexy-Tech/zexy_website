import { Screen } from "@/components/Screens";
import { Closing, Link, PageTop } from "@/components/ui";
import { FEATURES } from "@/lib/content";
import { meta } from "@/lib/site";

const TITLE = "Features for creators and fan communities";
const LEAD =
  "Memberships, exclusive posts, live streams, messages, a product showcase and audience insights, together in one app.";
export const metadata = meta("/features", TITLE, LEAD);

export default function Features() {
  return (
    <>
      <PageTop title={TITLE} lead={LEAD} path="/features" />
      <div className="wrap band">
        {FEATURES.map((f, i) => (
          <section key={f.slug} className={i % 2 ? "split flip" : "split"}>
            <Screen art={f.art} />
            <div className="stack">
              <h2>{f.name}</h2>
              <p className="lead soft">{f.description}</p>
              <Link href={`/features/${f.slug}`} className="more">{`More about ${f.name.toLowerCase()}`}</Link>
            </div>
          </section>
        ))}
      </div>
      <Closing />
    </>
  );
}
