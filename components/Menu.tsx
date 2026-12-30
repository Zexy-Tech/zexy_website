"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

const LINKS = [
  ["/features", "Features"],
  ["/creators", "For creators"],
  ["/fans", "For fans"],
  ["/pricing", "Pricing"],
  ["/guides", "Guides"],
];

export default function Menu() {
  const path = usePathname();
  // The key closes the phone menu after every navigation
  return (
    <details className="menu" key={path}>
      <summary>Menu</summary>
      <nav aria-label="Main">
        {LINKS.map(([href, name]) => (
          <Link key={href} href={href} prefetch={false} aria-current={path.startsWith(href) ? "page" : undefined}>
            {name}
          </Link>
        ))}
        <Link href="/download" prefetch={false} className="btn">
          Get the app
        </Link>
      </nav>
    </details>
  );
}
