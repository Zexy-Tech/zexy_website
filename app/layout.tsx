import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer, Header, ToTop } from "@/components/ui";
import { SITE, meta } from "@/lib/site";
import "./globals.css";

// Outfit at weight 600 with only the characters English pages use (8 KB)
const outfit = localFont({ src: "./outfit-600.woff2", weight: "600", variable: "--display" });

// Chromium browsers open a page in the background when a link is hovered or touched
const SPECULATION = JSON.stringify({ prerender: [{ where: { href_matches: "/*" }, eagerness: "moderate" }] });

export const viewport: Viewport = { themeColor: "#ffffff" };

export const metadata: Metadata = {
  ...meta(
    "/",
    "",
    "Zexy is a membership platform for creators in India. Share subscriber-only posts, go live and message the fans who care most. Free to start.",
  ),
  metadataBase: new URL(SITE),
  applicationName: "Zexy",
  robots: { index: true, follow: true, "max-image-preview": "large" },
  formatDetection: { telephone: false },
  title: { default: "Zexy: memberships for creators and their fans", template: "%s | Zexy" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" id="top" className={outfit.variable}>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ToTop />
        <script type="speculationrules" dangerouslySetInnerHTML={{ __html: SPECULATION }} />
      </body>
    </html>
  );
}
