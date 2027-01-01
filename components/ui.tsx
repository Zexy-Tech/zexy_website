import type { ReactNode } from "react";
import { ADDRESS, COMPANY, FAN_SITE, LEGAL, SITE, mailto } from "@/lib/site";
import { FEATURES, GUIDES, NICHES, type Block, type Faq } from "@/lib/content";
import Menu from "./Menu";

/** A plain link: pages are static files, and the rules in layout.tsx open them ahead of the click. */
export const Link = (props: { href: string; className?: string; children: ReactNode }) => <a {...props} />;

export const JsonLd = ({ data }: { data: object }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c"),
    }}
  />
);

const Brand = () => (
  <Link href="/" className="brand">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/logo.webp" alt="" width={32} height={32} />
    zexy
  </Link>
);

export const Header = () => (
  <header className="top">
    <div className="wrap">
      <Brand />
      <Menu />
      <Link href="/download" className="btn">
        Get the app
      </Link>
    </div>
  </header>
);

const FooterList = ({ title, links }: { title: string; links: string[][] }) => (
  <div>
    <h2>{title}</h2>
    <ul>
      {links.map(([href, name]) => (
        <li key={href}>
          <Link href={href}>{name}</Link>
        </li>
      ))}
    </ul>
  </div>
);

export const Footer = () => (
  <footer className="foot">
    <div className="wrap">
      <div className="grid">
        <div>
          <Brand />
          <p>Memberships for creators and the fans who care most.</p>
        </div>
        <FooterList title="Features" links={FEATURES.map((f) => [`/features/${f.slug}`, f.name])} />
        <FooterList title="Made for" links={NICHES.map((n) => [`/creators/${n.slug}`, n.name])} />
        <FooterList
          title="Learn"
          links={[
            ["/how-it-works", "How it works"],
            ["/faq", "Questions"],
            ...GUIDES.map((g) => [`/guides/${g.slug}`, g.name]),
          ]}
        />
        <FooterList
          title="Zexy"
          links={[
            ["/about", "About"],
            ["/pricing", "Pricing"],
            ["/download", "Get the app"],
            ["/safety", "Safety"],
            ["/contact", "Contact"],
            [FAN_SITE, "Fan website"],
          ]}
        />
        <FooterList title="Legal" links={LEGAL.map((l) => [l.path, l.name])} />
      </div>
      <p className="end">
        © {new Date().getFullYear()} {COMPANY}, {ADDRESS}. For people aged 18 and over.
      </p>
    </div>
  </footer>
);

/** Heading at the top of every page but home. `trail` lists the parent pages. */
export function PageTop({
  title,
  lead,
  path,
  trail = [],
  children,
}: {
  title: string;
  lead: string;
  path: string;
  trail?: [path: string, name: string][];
  children?: ReactNode;
}) {
  const crumbs: [string, string][] = [["/", "Home"], ...trail, [path, title]];
  return (
    <div className="page-top">
      <div className="wrap">
        <nav aria-label="Breadcrumb">
          <ol className="crumbs">
            {crumbs.slice(0, -1).map(([href, name]) => (
              <li key={href}>
                <Link href={href}>{name}</Link>
              </li>
            ))}
          </ol>
        </nav>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        {children && <div className="btns">{children}</div>}
      </div>
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map(([href, name], i) => ({
            "@type": "ListItem",
            position: i + 1,
            name,
            item: SITE + href,
          })),
        }}
      />
    </div>
  );
}

export const anchor = (heading: string) =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const Blocks = ({ blocks }: { blocks: Block[] }) =>
  blocks.map(({ h, p, items }) => (
    <section key={h}>
      <h2 id={anchor(h)}>{h}</h2>
      {p?.map((text) => (
        <p key={text}>{text}</p>
      ))}
      {items && (
        <ul>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </section>
  ));

export const OnThisPage = ({ headings }: { headings: string[] }) => (
  <nav aria-label="On this page">
    <strong>On this page</strong>
    <ul>
      {headings.map((h) => (
        <li key={h}>
          <a href={`#${anchor(h)}`}>{h}</a>
        </li>
      ))}
    </ul>
  </nav>
);

export const Faqs = ({ faqs }: { faqs: Faq[] }) => (
  <div className="faq">
    {faqs.map(({ q, a }) => (
      <details key={q}>
        <summary>{q}</summary>
        <p>{a}</p>
      </details>
    ))}
  </div>
);

export const LinkList = ({ links }: { links: { path: string; name: string; about: string }[] }) => (
  <ul className="links">
    {links.map(({ path, name, about }) => (
      <li key={path}>
        <Link href={path}>
          <strong>{name}</strong>
          <span className="soft">{about}</span>
        </Link>
      </li>
    ))}
  </ul>
);

export const Closing = ({
  title = "Bring your people together",
  text = "Start with the Zexy Creator app, or find someone worth joining.",
}) => (
  <section className="closing band">
    <div className="wrap">
      <h2>{title}</h2>
      <p className="lead">{text}</p>
      <div className="btns">
        <Link href="/download" className="btn light">
          Start as a creator
        </Link>
        <a href={`${FAN_SITE}/creators`} className="btn line">
          Find creators
        </a>
      </div>
    </div>
  </section>
);

export const Status = () => (
  <div className="status">
    <div className="now">
      <h3>Available now, free</h3>
      <ul className="ticks">
        <li>Membership plans that fans join for free</li>
        <li>Photo, video and audio posts</li>
        <li>Live streams, open or for subscribers</li>
        <li>Messages with subscribers</li>
        <li>Product showcase and audience insights</li>
      </ul>
    </div>
    <div className="later">
      <h3>Not available yet</h3>
      <ul className="ticks">
        <li>Paid memberships and tips</li>
        <li>Buying products</li>
        <li>Creator earnings and payouts</li>
      </ul>
      <p style={{ marginTop: 18 }}>
        Prices, fees and payout terms will be published here before any payment starts.{" "}
        <a href={mailto("Tell me when payments start")}>Ask us to tell you</a>.
      </p>
    </div>
  </div>
);
