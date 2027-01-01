"use client";

import { usePathname } from "next/navigation";

const LINKS = [
  ["/features", "Features"],
  ["/creators", "For creators"],
  ["/fans", "For fans"],
  ["/pricing", "Pricing"],
  ["/guides", "Guides"],
];

/** Rendered at build time; "use client" is only here to read the current path. */
export default function Menu() {
  const path = usePathname();
  return (
    <nav aria-label="Main" className="menu">
      {LINKS.map(([href, name]) => (
        <a key={href} href={href} aria-current={path.startsWith(href) ? "page" : undefined}>
          {name}
        </a>
      ))}
    </nav>
  );
}
