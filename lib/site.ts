import type { Metadata } from "next";

export const SITE = "https://zexy.live";
export const FAN_SITE = "https://fan.zexy.live";
/** Set this to the Google Play link once the Zexy Creator app is live; every download button follows it. */
export const PLAY_URL = "";

export const COMPANY = "Adysun Ventures Pvt. Ltd.";
export const ADDRESS = "Workplex, S no 47, Near Bhapkar Petrol Pump, Pune, Maharashtra - 411009";
export const EMAIL = "hivirajkadam@gmail.com";
/** The IT Rules ask for the officer's name here. */
export const GRIEVANCE_OFFICER = "Viraj Kadam, Grievance Officer";

export const mailto = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

export function meta(path: string, title: string, description: string): Metadata {
  const shared = { title, description, images: ["/og.png"] };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...shared, url: path, siteName: "Zexy", type: "website", locale: "en_IN" },
    twitter: { ...shared, card: "summary_large_image" },
  };
}

export const LEGAL = [
  { path: "/terms-of-service", name: "Terms of Service", about: "The agreement between you and Zexy." },
  { path: "/privacy-policy", name: "Privacy Policy", about: "What personal data we collect, why, and your choices." },
  { path: "/community-guidelines", name: "Community Guidelines", about: "What is and isn't allowed on Zexy." },
  { path: "/creator-terms", name: "Creator Terms", about: "Extra terms for people who publish on Zexy." },
  { path: "/refund-policy", name: "Refund and Cancellation Policy", about: "Payments, cancellations and delivery." },
  { path: "/copyright-policy", name: "Copyright Policy", about: "How to report copied work, and how to reply." },
  {
    path: "/child-safety",
    name: "Child Safety Standards",
    about: "Our rules against child sexual abuse and exploitation.",
  },
  { path: "/grievance-redressal", name: "Grievance Redressal", about: "How to complain and how quickly we act." },
  { path: "/cookie-policy", name: "Cookie Policy", about: "What is stored in your browser." },
  { path: "/delete-account", name: "Delete Your Account", about: "How to delete your account and data." },
];
