import type { ReactNode } from "react";
import { EMAIL, LEGAL, meta } from "@/lib/site";
import { anchor, OnThisPage, PageTop } from "./ui";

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

export function LegalPage({ path, sections }: { path: string; sections: [title: string, body: ReactNode][] }) {
  const { name, about } = find(path);
  return (
    <>
      <PageTop title={name} lead={about} path={path} trail={[["/legal", "Legal"]]} />
      <div className="wrap band aside">
        <article className="prose">
          <p className="soft">Effective 1 January 2027</p>
          {sections.map(([title, body]) => (
            <section key={title}>
              <h2 id={anchor(title)}>{title}</h2>
              {body}
            </section>
          ))}
        </article>
        <OnThisPage headings={sections.map(([title]) => title)} />
      </div>
    </>
  );
}
