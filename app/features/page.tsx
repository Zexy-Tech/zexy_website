import { Screen } from "@/components/Screens";
import { Closing, LinkList, PageTop } from "@/components/ui";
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
      <div className="wrap after">
        <LinkList links={FEATURES.map((f) => ({ path: `/features/${f.slug}`, name: f.name, about: f.intro }))} />
      </div>
      <div className="wrap after pair">
        <Screen art="plans" />
        <Screen art="insights" />
      </div>
      <Closing />
    </>
  );
}
