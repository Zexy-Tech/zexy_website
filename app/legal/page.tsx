import { Cards, FaqSection, Head, Link, LinkList, ListData, PageTop, Table } from "@/components/ui";
import { LEGAL_EXTRA } from "@/lib/extras";
import { LEGAL, meta } from "@/lib/site";

const TITLE = "Legal and policies";
const LEAD = "The rules, rights and promises that apply when you use Zexy, in plain language, each with a short summary.";
export const metadata = meta("/legal", TITLE, LEAD);

const GROUPS: [title: string, about: string, paths: string[]][] = [
  ["Using Zexy", "The agreements that apply to everyone, and to creators.", ["/terms-of-service", "/community-guidelines", "/creator-terms", "/refund-policy"]],
  ["Your data and account", "What we hold, how it is protected and how to leave.", ["/privacy-policy", "/cookie-policy", "/security", "/delete-account"]],
  ["Safety, complaints and access", "How to report a problem, and how we answer.", ["/child-safety", "/grievance-redressal", "/copyright-policy", "/accessibility"]],
];
const name = (path: string) => LEGAL.find((l) => l.path === path)!.name;

export default function Legal() {
  return (
    <>
      <PageTop title={TITLE} lead={LEAD} path="/legal" />
      <ListData name={TITLE} links={LEGAL} />
      {GROUPS.map(([title, about, paths]) => (
        <section key={title} className="wrap after">
          <Head title={title}>{about}</Head>
          <LinkList links={LEGAL.filter((l) => paths.includes(l.path))} />
        </section>
      ))}
      <section className="band tint">
        <div className="wrap">
          <Head title="Find the right page" />
          <Table
            head={["If you want to", "Read"]}
            rows={[
              ["Report abuse involving a child", "/child-safety"],
              ["Report private images or impersonation", "/grievance-redressal"],
              ["Have copied work taken down", "/copyright-policy"],
              ["See, correct or erase your data", "/privacy-policy"],
              ["Close your account", "/delete-account"],
              ["Know what you may post", "/community-guidelines"],
              ["Report a security weakness", "/security"],
            ].map(([want, path]) => [want, <Link key={path} href={path}>{name(path)}</Link>])}
          />
        </div>
      </section>
      <section className="wrap band">
        <Head title="Our promises in six lines">Each one is explained in the policy it links to.</Head>
        <Cards
          cards={[
            ["check", "Your work is yours", <>You keep ownership of what you post. <Link href="/terms-of-service">Terms</Link></>],
            ["eye", "We do not sell your data", <>And there is no advertising. <Link href="/privacy-policy">Privacy</Link></>],
            ["rupee", "No hidden charges", <>Nothing is charged unless you agree. <Link href="/refund-policy">Refunds</Link></>],
            ["flag", "People review reports", <>Not only software. <Link href="/terms-of-service">Terms</Link></>],
            ["clock", "Complaints have deadlines", <>We confirm them within 24 hours. <Link href="/grievance-redressal">Grievances</Link></>],
            ["trash", "Leaving is simple", <>Delete your account yourself. <Link href="/delete-account">How</Link></>],
          ]}
        />
      </section>
      <div className="tint">
        <FaqSection
          title="Common questions about our policies"
          faqs={["/terms-of-service", "/privacy-policy", "/community-guidelines", "/refund-policy"].map(
            (path) => LEGAL_EXTRA[path].faqs[0],
          )}
        />
      </div>
    </>
  );
}
