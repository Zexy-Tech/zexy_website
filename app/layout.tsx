import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import { Footer, Header } from "@/components/ui";
import { SITE, meta } from "@/lib/site";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--display" });

export const viewport: Viewport = { themeColor: "#ffffff" };

export const metadata: Metadata = {
  ...meta(
    "/",
    "",
    "Zexy is a membership platform for creators in India. Share subscriber-only posts, go live and message the fans who care most. Free to start.",
  ),
  metadataBase: new URL(SITE),
  title: { default: "Zexy: memberships for creators and their fans", template: "%s | Zexy" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={outfit.variable} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
