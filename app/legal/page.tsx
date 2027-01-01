import { LinkList, PageTop } from "@/components/ui";
import { LEGAL, meta } from "@/lib/site";

const TITLE = "Legal and policies";
const LEAD = "The rules, rights and promises that apply when you use Zexy, in plain language, each with a short summary.";
export const metadata = meta("/legal", TITLE, LEAD);

export default function Legal() {
  return (
    <>
      <PageTop title={TITLE} lead={LEAD} path="/legal" />
      <div className="wrap band">
        <LinkList links={LEGAL} />
      </div>
    </>
  );
}
