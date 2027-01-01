import type { ReactNode } from "react";
import { EMAIL, LEGAL, meta } from "@/lib/site";
import { anchor, LinkList, OnThisPage, PageTop } from "./ui";

const find = (path: string) => LEGAL.find((l) => l.path === path)!;

export const legalMeta = (path: string) =>
  meta(path, find(path).name, `${find(path).about} Read Zexy's ${find(path).name}.`);

export const Mail = () => <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;

export const List = ({ items }: { items: ReactNode[] }) => (
  <ul>
    {items.map((item, i) => (
      <li key={i}>{item}</li>
    ))}
  </ul>
);

export const Table = ({ head, rows }: { head: string[]; rows: ReactNode[][] }) => (
  <div className="scroll" tabIndex={0} role="region" aria-label={head.join(", ")}>
    <table>
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i}>
            {row.map((cell, j) => (
              <td key={j}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export function LegalPage({ path, sections }: { path: string; sections: [title: string, body: ReactNode][] }) {
  const { name, about, glance } = find(path);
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
        </article>
        <OnThisPage headings={sections.map(([title]) => title)} />
      </div>
      <section className="wrap after">
        <h2>Other policies</h2>
        <LinkList links={LEGAL.filter((l) => l.path !== path)} />
      </section>
    </>
  );
}
