import type { ReactNode } from "react";

/** TODO before publishing: fill these in. Indian IT Rules 2021 require a named grievance officer. */
export const COMPANY = "[LEGAL COMPANY NAME]";
export const ADDRESS = "[REGISTERED ADDRESS]";
export const GRIEVANCE_OFFICER = "[GRIEVANCE OFFICER NAME]";
export const EMAIL = "support@zexy.live";

export const Mail = () => (
  <a href={`mailto:${EMAIL}`} className="underline">
    {EMAIL}
  </a>
);

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-2xl font-semibold text-white">{title}</h2>
      {children}
    </section>
  );
}

export const List = ({ items }: { items: ReactNode[] }) => (
  <ul className="list-disc space-y-2 pl-6">
    {items.map((item, i) => (
      <li key={i}>{item}</li>
    ))}
  </ul>
);

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="min-h-screen bg-background text-on-background">
      <div className="mx-auto max-w-4xl px-6 py-16">
        <h1 className="mb-2 text-4xl font-bold">{title}</h1>
        <p className="mb-8 text-sm text-on-surface-variant">Effective 1 January 2027</p>
        <div className="space-y-8 text-on-surface-variant">{children}</div>
      </div>
    </main>
  );
}
