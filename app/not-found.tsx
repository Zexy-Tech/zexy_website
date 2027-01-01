import { Head, Link, LinkList, NicheSlider, PageTop } from "@/components/ui";

export const metadata = {
  title: "Page not found",
  description: "This page does not exist on zexy.live. Find features, guides, answers and help here.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <PageTop title="We can’t find that page" lead="The link may be old or mistyped. One of these may help." path="/">
        <Link href="/" className="btn light">
          Go to the home page
        </Link>
      </PageTop>
      <section className="wrap after">
        <Head title="Popular pages" />
        <LinkList
          links={[
            { path: "/features", name: "Features", about: "What you can do on Zexy." },
            { path: "/how-it-works", name: "How Zexy works", about: "For creators and for fans, step by step." },
            { path: "/guides", name: "Guides", about: "Practical reading for creators." },
            { path: "/faq", name: "Questions", about: "Short answers about accounts, safety and price." },
            { path: "/delete-account", name: "Delete your account", about: "How to do it and what is erased." },
            { path: "/contact", name: "Contact", about: "Tell us what you were looking for." },
          ]}
        />
      </section>
      <section className="wrap after">
        <Head title="Made for people who make things" />
        <NicheSlider />
      </section>
    </>
  );
}
