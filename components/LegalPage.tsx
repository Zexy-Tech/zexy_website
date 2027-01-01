import type { ReactNode } from "react";
import { EMAIL, LEGAL, mailto, meta } from "@/lib/site";
import { LEGAL_EXTRA } from "@/lib/extras";
import { anchor, Cards, FaqData, Faqs, Head, Link, LinkList, OnThisPage, PageTop, Table } from "./ui";

const find = (path: string) => LEGAL.find((l) => l.path === path)!;

export const legalMeta = (path: string) =>
  meta(path, find(path).name, `${find(path).about} Zexy's ${find(path).name}, with a short summary and answers to common questions.`);

export const Mail = () => <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;

export const List = ({ items }: { items: ReactNode[] }) => (
  <ul>
    {items.map((item, i) => (
      <li key={i}>{item}</li>
    ))}
  </ul>
);

export { Table };

export function LegalPage({ path, sections }: { path: string; sections: [title: string, body: ReactNode][] }) {
  const { name, about, glance } = find(path);
  const { words, faqs } = LEGAL_EXTRA[path];
  const headings = [...sections.map(([title]) => title), "Words used on this page", "Common questions"];
  return (
    <>
      <PageTop title={name} lead={about} path={path} trail={[["/legal", "Legal"]]} />
      <div className="wrap band aside">
        <article className="prose">
          <div className="glance">
            <strong>In short</strong>
            <List items={glance} />
            <p className="soft">Effective 1 January 2027. The full text below is what applies.</p>
          </div>
          {sections.map(([title, body]) => (
            <section key={title}>
              <h2 id={anchor(title)}>{title}</h2>
              {body}
            </section>
          ))}
          <section>
            <h2 id="words-used-on-this-page">Words used on this page</h2>
            <dl className="words">
              {words.map(([word, meaning]) => (
                <div key={word}>
                  <dt>{word}</dt>
                  <dd>{meaning}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section>
            <h2 id="common-questions">Common questions</h2>
            <p className="soft">These answers explain the policy. If they ever differ, the policy text applies.</p>
            <FaqData faqs={faqs} />
            <Faqs faqs={faqs} />
          </section>
        </article>
        <OnThisPage headings={headings} />
      </div>
      <section className="band tint">
        <div className="wrap">
          <Head title="Get something done" />
          <Cards
            cards={[
              ["flag", "Report a problem", <>Use Report in the post, profile or messages, or <a href={mailto("Urgent: safety report")}>email us</a> if it is urgent.</>],
              ["mail", "Make a formal complaint", <>The <Link href="/grievance-redressal">grievance page</Link> names the officer and the time limits.</>],
              ["eye", "Ask about your data", <><a href={mailto("Privacy request")}>Write to us</a> from your account’s email address to see, correct or erase it.</>],
              ["trash", "Leave Zexy", <>Follow the steps to <Link href="/delete-account">delete your account</Link>.</>],
            ]}
          />
        </div>
      </section>
      <section className="wrap band">
        <Head title="Other policies" />
        <LinkList links={LEGAL.filter((l) => l.path !== path)} />
      </section>
    </>
  );
}
