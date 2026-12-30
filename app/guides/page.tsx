import { Closing, LinkList, PageTop } from "@/components/ui";
import { GUIDES, NICHES } from "@/lib/content";
import { meta } from "@/lib/site";

const TITLE = "Guides for creators";
const LEAD = "Short, practical reading on memberships, live streams, posting and protecting your work.";
export const metadata = meta("/guides", TITLE, LEAD);

export default function Guides() {
  return (
    <>
      <PageTop title={TITLE} lead={LEAD} path="/guides" />
      <div className="wrap band">
        <LinkList
          links={GUIDES.map((g) => ({
            path: `/guides/${g.slug}`,
            name: g.title,
            about: `${g.description} ${g.minutes} minute read.`,
          }))}
        />
      </div>
      <section className="wrap" style={{ paddingBottom: "clamp(56px, 8vw, 104px)" }}>
        <div className="head">
          <h2>By type of creator</h2>
        </div>
        <LinkList links={NICHES.map((n) => ({ path: `/creators/${n.slug}`, name: n.name, about: n.description }))} />
      </section>
      <Closing />
    </>
  );
}
