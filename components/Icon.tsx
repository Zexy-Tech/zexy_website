const PATHS = {
  up: "M12 20V5M5 12l7-7 7 7",
  lock: "M6 11h12v10H6zM8 11V7a4 4 0 018 0v4",
  users: "M9 11a4 4 0 100-8 4 4 0 000 8zM2 21c0-4 3-7 7-7s7 3 7 7M16 3.5a4 4 0 010 7M18 14.5c2.5.9 4 3.4 4 6.5",
  user: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 3.5-6 8-6s8 2 8 6",
  video: "M3 6h12v12H3zM15 11l6-4v10l-6-4",
  image: "M3 4h18v16H3zM3 16l5-5 5 5 3-3 5 5M16 9h.01",
  mic: "M12 3a3 3 0 013 3v5a3 3 0 01-6 0V6a3 3 0 013-3zM5 11a7 7 0 0014 0M12 18v3",
  live: "M12 14a2 2 0 100-4 2 2 0 000 4zM7.8 16.2a6 6 0 010-8.4M16.2 7.8a6 6 0 010 8.4M5 19a10 10 0 010-14M19 5a10 10 0 010 14",
  message: "M4 4h16v12H9l-5 4z",
  bag: "M5 8h14l1 13H4zM8 8a4 4 0 018 0",
  chart: "M4 20V10M10 20V4M16 20v-7M21 20H3",
  shield: "M12 3l8 3v6c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V6zM9 12l2 2 4-4",
  bell: "M6 16V10a6 6 0 0112 0v6l2 2H4zM10 21h4",
  clock: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2",
  calendar: "M4 6h16v15H4zM4 11h16M8 3v4M16 3v4",
  link: "M10 14a4 4 0 005.7 0l3-3A4 4 0 0013 5.3l-1 1M14 10a4 4 0 00-5.7 0l-3 3A4 4 0 0011 18.7l1-1",
  globe: "M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  phone: "M7 2h10v20H7zM11 18h2",
  star: "M12 3l2.7 5.8 6.3.8-4.6 4.3 1.2 6.2L12 17l-5.6 3.1 1.2-6.2L3 9.6l6.3-.8z",
  heart: "M12 20s-8-5-8-11a4.5 4.5 0 018-2.5A4.5 4.5 0 0120 9c0 6-8 11-8 11z",
  check: "M4 12l5 5L20 6",
  file: "M6 2h8l5 5v15H6zM14 2v5h5M9 13h7M9 17h7",
  eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 100-6 3 3 0 000 6z",
  pin: "M12 21s7-6 7-11a7 7 0 00-14 0c0 5 7 11 7 11zM12 12a2 2 0 100-4 2 2 0 000 4z",
  flag: "M5 22V3h13l-3 5 3 5H5",
  key: "M8 20a5 5 0 100-10 5 5 0 000 10zM11.5 11.5L20 3M16 7l3 3",
  moon: "M20 14A8 8 0 1110 4a7 7 0 0010 10z",
  search: "M11 18a7 7 0 100-14 7 7 0 000 14zM16 16l5 5",
  home: "M3 11l9-8 9 8v10h-6v-6H9v6H3z",
  mail: "M3 5h18v14H3zM3 6l9 7 9-7",
  music: "M9 18V5l11-2v13M6 21a3 3 0 100-6 3 3 0 000 6zM17 19a3 3 0 100-6 3 3 0 000 6z",
  dumbbell: "M7 6v12M17 6v12M4 9v6M20 9v6M7 12h10",
  book: "M12 6c-2-2-5-2-9-2v15c4 0 7 0 9 2 2-2 5-2 9-2V4c-4 0-7 0-9 2zM12 6v15",
  smile: "M12 21a9 9 0 100-18 9 9 0 000 18zM8 14c2 3 6 3 8 0M9 9h.01M15 9h.01",
  brush: "M20 3L10 13l2 2L21 5zM9 14c-3 0-3 3-3 4s-1 2-3 2c2 2 8 2 9-3z",
  food: "M6 3v7a2 2 0 004 0V3M8 12v9M17 21v-7h-3c0-6 1-10 3-11z",
  bulb: "M9 18h6M10 21h4M12 3a6 6 0 00-4 10.5c1 1 1 1.5 1 2.5h6c0-1 0-1.5 1-2.5A6 6 0 0012 3z",
  refresh: "M20 11a8 8 0 00-14-5L3 9M3 4v5h5M4 13a8 8 0 0014 5l3-3M21 20v-5h-5",
  rupee: "M7 4h10M7 9h10M7 4h3a5 5 0 010 10H7l8 7",
  trash: "M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15",
  download: "M12 3v12M7 10l5 5 5-5M4 20h16",
  drop: "M12 3s7 7 7 11a7 7 0 01-14 0c0-4 7-11 7-11z",
  block: "M12 21a9 9 0 100-18 9 9 0 000 18zM6 6l12 12",
  settings: "M4 7h10M18 7h2M4 17h2M10 17h10M16 9a2 2 0 100-4 2 2 0 000 4zM8 19a2 2 0 100-4 2 2 0 000 4z",
};
export type IconName = keyof typeof PATHS;

export const Icon = ({ name }: { name: IconName }) => (
  <svg
    className="icon"
    viewBox="0 0 24 24"
    width={24}
    height={24}
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={PATHS[name]} />
  </svg>
);

/** Icon shown wherever a page is linked from a list. Pages not listed here get a document. */
const PAGE_ICONS: Record<string, IconName> = {
  "/features": "star",
  "/features/memberships": "users",
  "/features/exclusive-posts": "image",
  "/features/live-streaming": "live",
  "/features/messages": "message",
  "/features/products": "bag",
  "/features/audience-insights": "chart",
  "/features/creator-profile": "user",
  "/features/content-protection": "shield",
  "/creators": "star",
  "/creators/musicians": "music",
  "/creators/fitness-coaches": "dumbbell",
  "/creators/teachers": "book",
  "/creators/comedians": "mic",
  "/creators/artists": "brush",
  "/creators/food-creators": "food",
  "/fans": "heart",
  "/how-it-works": "bulb",
  "/pricing": "rupee",
  "/download": "phone",
  "/faq": "search",
  "/safety": "shield",
  "/about": "users",
  "/contact": "mail",
  "/guides": "book",
  "/guides/start-a-membership": "users",
  "/guides/first-live-stream": "live",
  "/guides/what-to-post-for-subscribers": "bulb",
  "/guides/protect-your-content": "lock",
  "/privacy-policy": "eye",
  "/community-guidelines": "heart",
  "/creator-terms": "star",
  "/refund-policy": "refresh",
  "/copyright-policy": "flag",
  "/child-safety": "shield",
  "/grievance-redressal": "mail",
  "/cookie-policy": "settings",
  "/delete-account": "trash",
  "/accessibility": "user",
  "/security": "key",
};
export const pageIcon = (path: string): IconName => PAGE_ICONS[path] ?? "file";
