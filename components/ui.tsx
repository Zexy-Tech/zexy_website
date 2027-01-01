import type { ReactNode } from "react";
import { ADDRESS, COMPANY, FAN_SITE, LEGAL, PLAY_URL, SITE, mailto } from "@/lib/site";
import { FEATURES, GUIDES, NICHES, type Block, type Faq } from "@/lib/content";
import { NICHE_EXTRA } from "@/lib/extras";
import { Icon, pageIcon, type IconName } from "./Icon";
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

/** Google's own badge, unchanged as its rules ask. Without a store link it becomes a plain button to the download page. */
export const PlayButton = () =>
  PLAY_URL ? (
    <a href={PLAY_URL} className="store">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/google-play.webp" alt="Get the Zexy Creator app on Google Play" width={564} height={168} />
    </a>
  ) : (
    <Link href="/download" className="btn light">
      Get the creator app
    </Link>
  );

export const FanButton = () => (
  <a href={`${FAN_SITE}/creators`} className="store fan">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/logo.webp" alt="" width={30} height={30} />
    <span>
      <small>Open in your browser</small>
      Zexy fan app
    </span>
  </a>
);

/** Both apps side by side, each saying who it is for. */
export const GetApps = () => (
  <section className="wrap band">
    <Head title="Get Zexy">One app for people who create, one for people who follow. Both are free.</Head>
    <ul className="cards apps">
      <li>
        <Icon name="video" />
        <h3>I am a creator</h3>
        <p>Install Zexy Creator on your Android phone to post, go live and message your subscribers.</p>
        <PlayButton />
      </li>
      <li>
        <Icon name="heart" />
        <h3>I am a fan</h3>
        <p>Open the fan app in your phone’s browser. There is nothing to install.</p>
        <FanButton />
      </li>
    </ul>
  </section>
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
          <PlayButton />
          <FanButton />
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

/** Comes into view after a little scrolling. CSS only: the link sits below the first screen and sticks to the corner. */
export const ToTop = () => (
  <div className="to-top">
    <div>
      <a href="#top" aria-label="Back to top" title="Back to top">
        <Icon name="up" />
      </a>
    </div>
  </div>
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

/** Questions as a page section, with the structured data search engines read. One per page. */
export const FaqSection = ({ title, faqs }: { title: string; faqs: Faq[] }) => (
  <section className="wrap band">
    <FaqData faqs={faqs} />
    <Head title={title} />
    <Faqs faqs={faqs} />
    <p style={{ marginTop: 24 }}>
      <Link href="/faq" className="more">
        All questions and answers
      </Link>
    </p>
  </section>
);

export const FaqData = ({ faqs }: { faqs: Faq[] }) => (
  <JsonLd
    data={{
      "@type": "FAQPage",
      mainEntity: faqs.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    }}
  />
);

export const Head = ({ title, children }: { title: string; children?: ReactNode }) => (
  <div className="head">
    <h2>{title}</h2>
    {children && <p className="lead">{children}</p>}
  </div>
);

export const LinkList = ({ links }: { links: { path: string; name: string; about: string }[] }) => (
  <ul className="links">
    {links.map(({ path, name, about }) => (
      <li key={path}>
        <Link href={path}>
          <Icon name={pageIcon(path)} />
          <span>
            <strong>{name}</strong>
            <span className="soft">{about}</span>
          </span>
        </Link>
      </li>
    ))}
  </ul>
);

export type Card = [icon: IconName, title: string, text: ReactNode];

const CardBody = ({ card: [icon, title, text] }: { card: Card }) => (
  <>
    <Icon name={icon} />
    <h3>{title}</h3>
    <p>{text}</p>
  </>
);

export const Cards = ({ cards }: { cards: Card[] }) => (
  <ul className="cards">
    {cards.map((card) => (
      <li key={card[1]}>
        <CardBody card={card} />
      </li>
    ))}
  </ul>
);

export type Shot = { photo: string; alt: string };
export const Photo = ({ photo, alt }: Shot) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img className="photo" src={`/photos/${photo}`} alt={alt} width={960} height={640} loading="lazy" decoding="async" />
);

/** Creator types with photos. */
export const NicheGrid = () => (
  <ul className="photos">
    {NICHES.map((n) => (
      <li key={n.slug}>
        <Link href={`/creators/${n.slug}`} className="photo-card">
          <Photo photo={NICHE_EXTRA[n.slug].photo} alt="" />
          <span>
            <strong>{n.name}</strong>
            <span className="soft">{n.description}</span>
          </span>
        </Link>
      </li>
    ))}
  </ul>
);

export const Facts = ({ facts }: { facts: [value: string, label: string][] }) => (
  <dl className="facts">
    {facts.map(([value, label]) => (
      <div key={label}>
        <dt>{label}</dt>
        <dd className="display">{value}</dd>
      </div>
    ))}
  </dl>
);

export const Steps = ({ steps }: { steps: [title: string, text: ReactNode][] }) => (
  <ol className="cols steps">
    {steps.map(([title, text]) => (
      <li key={title}>
        <h3>{title}</h3>
        <p>{text}</p>
      </li>
    ))}
  </ol>
);

/** Tick boxes that work without scripts. Ticks last until the page is closed. */
export const Checklist = ({ items }: { items: string[] }) => (
  <ul className="checklist">
    {items.map((item) => (
      <li key={item}>
        <label>
          <input type="checkbox" />
          <span>{item}</span>
        </label>
      </li>
    ))}
  </ul>
);

/** Two or three tabs made from radio buttons, so they need no scripts. */
export const Tabs = ({ name, tabs }: { name: string; tabs: [title: string, body: ReactNode][] }) => (
  <div className="tabs">
    <div role="radiogroup" aria-label={name} className="tablist">
      {tabs.map(([title], i) => (
        <label key={title}>
          <input type="radio" name={anchor(name)} defaultChecked={i === 0} />
          <span>{title}</span>
        </label>
      ))}
    </div>
    <div className="tabpanels">
      {tabs.map(([title, body]) => (
        <section key={title} aria-label={title}>
          {body}
        </section>
      ))}
    </div>
  </div>
);

export const Table = ({ head, rows }: { head: string[]; rows: ReactNode[][] }) => (
  <div className="scroll">
    <table className={head.length > 2 ? "stack" : undefined}>
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h} scope="col">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i}>
            {row.map((cell, j) => (
              <td key={j} data-label={head[j]}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/** Tells search engines what a list page contains. */
export const ListData = ({ name, links }: { name: string; links: { path: string; name: string }[] }) => (
  <JsonLd
    data={{
      "@type": "ItemList",
      name,
      itemListElement: links.map((l, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: l.name,
        url: SITE + l.path,
      })),
    }}
  />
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
        <PlayButton />
        <FanButton />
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
