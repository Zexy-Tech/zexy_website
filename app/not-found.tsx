import { Link, LinkList, PageTop } from "@/components/ui";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <PageTop title="We can’t find that page" lead="The link may be old or mistyped." path="/">
        <Link href="/" className="btn light">
          Go to the home page
        </Link>
      </PageTop>
      <div className="wrap band">
        <LinkList
          links={[
            { path: "/features", name: "Features", about: "What you can do on Zexy." },
            { path: "/guides", name: "Guides", about: "Practical reading for creators." },
            { path: "/contact", name: "Contact", about: "Tell us what you were looking for." },
          ]}
        />
      </div>
    </>
  );
}
