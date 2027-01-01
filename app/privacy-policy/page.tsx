import { LegalPage, List, Mail, Table, legalMeta } from "@/components/LegalPage";
import { Link } from "@/components/ui";
import { ADDRESS, COMPANY } from "@/lib/site";

export const metadata = legalMeta("/privacy-policy");

export default function PrivacyPolicy() {
  return (
    <LegalPage
      path="/privacy-policy"
      sections={[
        [
          "1. Who we are",
          <>
<p>{COMPANY} (“Zexy”, “we”) runs zexy.live, the Zexy fan website at fan.zexy.live and the Zexy Creator app, and decides how your personal data is used there. This policy covers all three.</p>
          </>,
        ],
        [
          "2. What we collect and why",
          <>
<Table head={["Data", "Why we use it"]} rows={[
["Google account details when you sign in: name, email address, Google account ID and profile photo. We never see your Google password.", "To create your account and sign you in."],
["Details you must give: name, mobile number, city, date of birth and gender.", "To complete your profile, check that you are 18 or over, and give creators a summary of their audience."],
["Optional details: username, photo, state, country, introduction, category and social media links.", "To show your profile and help fans find creators."],
["What you create: posts, photos, videos, audio, products and messages.", "To store it and show it to the people you choose."],
["What you do: memberships, likes, saved items, posts you open, live streams you join, when you sign in and out, and changes to your account, settings and posts. For messages, this history records that you sent, edited or deleted one and to whom, never the text.", "To give you access, show creators how their fans take part, and keep a history of activity."],
["Device and login data: IP address, device and browser type, login times and notification tokens.", "To keep accounts secure, show your active sessions and send notifications."],
["Public follower counts and profile details from social accounts you link.", "To show them on your creator profile."],
["Reports and complaints, sent by you or about you, and messages to our support team.", "To review them, prevent abuse and reply. When an urgent report arrives, our team gets an alert that says only how many are waiting."],
]} /><p>If you do not give the required details, we cannot complete your account. Please do not put sensitive information, such as identity documents or health details, in posts or messages.</p>
          </>,
        ],
        [
          "3. Live streams",
          <>
<p>Live video, sound and comments pass through our live video provider, LiveKit, to the people watching. Zexy does not record them. We keep a record of when a stream ran and who joined it. Viewers can still capture their own screen.</p>
          </>,
        ],
        [
          "4. This website",
          <>
<p>zexy.live has no advertising, analytics, scripts or sign-up forms. Our hosting provider processes your IP address to deliver the pages. The <Link href="/cookie-policy">Cookie Policy</Link> covers what the fan website stores in your browser.</p>
          </>,
        ],
        [
          "5. App permissions",
          <>
<p>The Zexy Creator app asks for the camera and microphone when you record or go live, and for notifications. It uses the photos and files you pick. You can turn permissions off in your phone settings.</p>
          </>,
        ],
        [
          "6. Our legal basis",
          <>
<p>We use your data with your consent, which you give when you create your account, or where the law allows or requires it. You can withdraw consent, as section 11 explains. We do not sell your personal data, use it for advertising, or use it to make automated decisions about you.</p>
          </>,
        ],
        [
          "7. What other people on Zexy can see",
          <>
<List items={["Anyone can see creator profiles and public posts. Subscriber posts are for subscribers, or for the plans the creator picked.", "Creators can see details of fans who join them: username, photo, membership dates and plan, and activity such as messages sent, posts opened and how recently the fan signed in. Creators never receive a fan's mobile number, email address or date of birth, and cannot search for fans by them.", "Creators also see totals for their audience, such as age groups, gender split, places and active hours.", "If a creator turns on the watermark, your Zexy name and the date appear over their content on your screen. They will be in any screenshot you share.", "Messages can be seen by the two people in them, and by our team only where needed to look into a report or meet a legal duty. They are not end-to-end encrypted.", "Reports are seen by our team. We do not tell the other person who reported them."]} />
          </>,
        ],
        [
          "8. Companies that process data for us",
          <>
<Table head={["Company", "What for"]} rows={[
["Google", "Sign-in, notifications, and a signal that tells the app new messages are waiting. That signal does not contain the message."],
["Akamai (Linode)", "Our main servers and database, in Mumbai."],
["Netlify", "Hosting for our websites."],
["LiveKit", "Live video, sound and comments."],
["Expo", "Updates and some notifications for the creator app."],
["Apify", "Reading public statistics of social accounts that creators link."],
["A cloud storage provider", "Private storage of our backups."],
]} /><p>Some of these companies may process data outside India. We also share data with authorities when the law requires it, and would pass it to a new owner if Zexy were sold, under this policy.</p>
          </>,
        ],
        [
          "9. How long we keep it",
          <>
<Table head={["Data", "How long"]} rows={[
["Your account, profile, posts and messages", "Until you delete your account, plus 30 days."],
["Registration details of a deleted account: name, username, email address, mobile number, sign-up date, and the time and IP address of the last login", "180 days from the day you deleted the account, then erased. India's Information Technology Rules, 2021 require this. We store them apart from everything else and use them only to answer lawful requests."],
["Posts you delete, and posts that expire", "Files are deleted when you delete the post, or about a day after it expires. The title and description stay hidden in our records until your account is erased."],
["Messages you delete", "Hidden from both people at once. Erased when either person's account is erased."],
["Login sessions, including IP address", "About 90 days after the session ends."],
["Backups", "About 30 days. Erased data disappears from them as they expire."],
["Reports about an account", "Kept after the account is gone, as a record of our decisions."],
["Payment records, once payments exist", "As long as tax and accounting law requires."],
]} /><p>See <Link href="/delete-account">how to delete your account</Link>. We may keep specific data longer if the law or a legal claim requires it.</p>
          </>,
        ],
        [
          "10. Security",
          <>
<p>Connections to Zexy are encrypted, sign-in tokens expire, and access to personal data is limited to people who need it. No system is completely secure. If a breach affects your data, we will tell you and the authorities as the law requires. Our <Link href="/security">security page</Link> says more.</p>
          </>,
        ],
        [
          "11. Your rights",
          <>
<p>You can see and correct your details in the app or on the fan website, and delete your account at any time. You can also write to <Mail /> to:</p><List items={["get a copy of your data and learn who it has been shared with;", "have it corrected, completed or erased;", "withdraw your consent. We then stop using the data, which usually means closing your account;", "name someone to use these rights if you die or cannot act for yourself;", "complain to our Grievance Officer."]} /><p>Write from your account’s email address so we can be sure it is you. It is free, and we answer within 7 days. If our answer does not settle it, you can go to the Data Protection Board of India once that route is open to you by law. If you live elsewhere, your local law may give you more rights, and we will respect them.</p>
          </>,
        ],
        [
          "12. Adults only",
          <>
<p>Zexy is only for people aged 18 or over, and we refuse a date of birth below that. If you believe a minor is using Zexy, report the account or write to <Mail />. We close such accounts and erase their data, except what the law requires us to keep.</p>
          </>,
        ],
        [
          "13. Changes and contact",
          <>
<p>We will post changes here and update the date above. If a change affects you in an important way, we will tell you before it applies, and ask for consent where the law requires it.</p><p>{COMPANY}, {ADDRESS}. Email: <Mail />. Complaints are handled by the officer named in <Link href="/grievance-redressal">Grievance Redressal</Link>.</p>
          </>,
        ],
      ]}
    />
  );
}
