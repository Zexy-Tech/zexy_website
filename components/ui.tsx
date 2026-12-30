import type { ReactNode } from "react";
import NextLink from "next/link";
import { ADDRESS, COMPANY, FAN_SITE, LEGAL, SITE, mailto } from "@/lib/site";
import { FEATURES, GUIDES, NICHES, type Block, type Faq } from "@/lib/content";
import Menu from "./Menu";

/** Pages are static and quick to open, so links don't download other pages in advance. */
export const Link = (props: { href: string; className?: string; children: ReactNode }) => (
  <NextLink prefetch={false} {...props} />
);

/** The Zexy mark, drawn from the logo's facets. */
export const Facets = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="99 104 791 508" aria-hidden="true">
    <path fill="#5fe9fb" d="M114 104h498L466 216z" />
    <path fill="#1f93ee" d="M114 104l352 112-76 60h-98z" />
    <path fill="#29b6f0" d="M668 104h206L374 485l128-251z" />
    <path fill="#12dcff" d="M502 234L374 485l-250 44z" />
    <path fill="#0a45b8" d="M124 529l250-44-82 64H99z" />
    <path fill="#0a2f8c" d="M574 391L357 546h104l146-54z" />
    <path fill="#6db2ff" d="M574 391l315 3-282 98z" />
    <path fill="#0a6cf5" d="M607 492l282-98-251 218z" />
    <path fill="#04218a" d="M461 546l146-54 31 120z" />
  </svg>
);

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
    <Facets />
    zexy
  </Link>
);

export const Header = () => (
  <header className="top">
    <div className="wrap">
      <Brand />
      <Menu />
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

/** Navy band at the top of every page but home. `trail` lists the parent pages. */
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
      <Facets className="facets" />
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
    <Facets className="facets" />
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
