import type { Metadata } from "next";

export const SITE = "https://zexy.live";
export const FAN_SITE = "https://fan.zexy.live";
/** The Zexy Creator app on Google Play. Empty it if the app is ever taken down; the download page follows it. */
export const PLAY_URL = "https://play.google.com/store/apps/details?id=com.adysunventures.zexy.creator";

export const COMPANY = "Adysun Ventures Pvt. Ltd.";
export const ADDRESS = "Workplex, S no 47, Near Bhapkar Petrol Pump, Pune, Maharashtra - 411009";
export const EMAIL = "hivirajkadam@gmail.com";
/** The IT Rules ask for the officer's name here. */
export const GRIEVANCE_OFFICER = "Viraj Kadam, Grievance Officer";

export const mailto = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

/** Home has its own picture; app/og draws the rest. */
export const ogImage = (path: string) => (path === "/" ? "/og.png" : `/og/${path.slice(1).replace("/", "-")}.png`);

export function meta(path: string, title: string, description: string): Metadata {
  const images = [{ url: ogImage(path), width: 1200, height: 630, alt: title || "Zexy" }];
  const shared = { title, description, images };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...shared, url: path, siteName: "Zexy", type: path.startsWith("/guides/") ? "article" : "website", locale: "en_IN" },
    twitter: { ...shared, card: "summary_large_image" },
  };
}

/** `glance` is the short summary at the top of each policy. Keep it in step with the page. */
export const LEGAL: { path: string; name: string; about: string; glance: string[] }[] = [
  {
    path: "/terms-of-service",
    name: "Terms of Service",
    about: "The agreement between you and Zexy.",
    glance: [
      "You must be 18 or over.",
      "You own what you post. You let us store and show it so Zexy works.",
      "No sexual content, abuse, or copying of creators' work.",
      "Zexy is free today. Nothing can be bought or sold on it yet.",
      "You can leave at any time.",
    ],
  },
  {
    path: "/privacy-policy",
    name: "Privacy Policy",
    about: "What personal data we collect, why, and your choices.",
    glance: [
      "We collect what you give us, what you do on Zexy, and basic device and login data.",
      "Creators can see the username, photo and activity of fans who join them, never their mobile number or email.",
      "No advertising, no analytics trackers, and we do not sell your data.",
      "Delete your account and your data is erased after 30 days. The law has us keep a few registration details until day 180.",
    ],
  },
  {
    path: "/community-guidelines",
    name: "Community Guidelines",
    about: "What is and isn't allowed on Zexy.",
    glance: [
      "No sexual content, including in subscriber posts and messages.",
      "Get consent from the people you show.",
      "Label realistic AI-made content.",
      "Report problems from the post, profile or messages.",
    ],
  },
  {
    path: "/creator-terms",
    name: "Creator Terms",
    about: "Extra terms for people who publish on Zexy.",
    glance: [
      "Your work stays yours, and you can post it anywhere else.",
      "You need the rights to, and consent for, everything you publish.",
      "Use fans' details only to run your membership.",
      "Creators cannot earn through Zexy yet.",
    ],
  },
  {
    path: "/refund-policy",
    name: "Refund and Cancellation Policy",
    about: "Payments, cancellations and delivery.",
    glance: [
      "Zexy takes no payments today, so there is nothing to refund.",
      "Memberships end by themselves and do not renew.",
      "Anyone asking for money in Zexy's name is not from Zexy.",
    ],
  },
  {
    path: "/copyright-policy",
    name: "Copyright Policy",
    about: "How to report copied work, and how to reply.",
    glance: [
      "Report copied work from the post, or by email.",
      "If your post was removed by mistake, you can ask us to look again.",
      "Accounts that keep infringing are closed.",
    ],
  },
  {
    path: "/child-safety",
    name: "Child Safety Standards",
    about: "Our rules against child sexual abuse and exploitation.",
    glance: [
      "Child sexual abuse and exploitation is banned in every form.",
      "Zexy is for adults only.",
      "Report it at once. If a child is in danger, call 112 or 1098 in India.",
    ],
  },
  {
    path: "/grievance-redressal",
    name: "Grievance Redressal",
    about: "How to complain and how quickly we act.",
    glance: [
      "We confirm complaints within 24 hours.",
      "We act on intimate images and impersonation within 2 hours, and resolve other complaints within 7 days.",
      "If you disagree with us, you can appeal to a government committee.",
    ],
  },
  {
    path: "/cookie-policy",
    name: "Cookie Policy",
    about: "What is stored in your browser.",
    glance: [
      "This website sets no cookies and runs no scripts.",
      "The fan website uses one sign-in cookie and some browser storage, only to work.",
      "No advertising or analytics cookies.",
    ],
  },
  {
    path: "/delete-account",
    name: "Delete Your Account",
    about: "How to delete your account and data.",
    glance: [
      "Delete it yourself in the app or on the fan website.",
      "It is hidden at once and cannot be undone.",
      "Your data is erased after 30 days, except a few registration details the law has us keep until day 180.",
    ],
  },
  {
    path: "/accessibility",
    name: "Accessibility",
    about: "How usable Zexy is today, and how to tell us about a barrier.",
    glance: [
      "This website works with a keyboard, a screen reader and enlarged text.",
      "Some creator content has no captions or descriptions.",
      "Tell us what blocks you and we will help.",
    ],
  },
  {
    path: "/security",
    name: "Security",
    about: "How we protect accounts, and how to report a weakness.",
    glance: [
      "You sign in with Google. Zexy has no password to steal.",
      "Connections are encrypted.",
      "Report weaknesses to us by email before telling anyone else.",
    ],
  },
];
