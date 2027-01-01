import { LegalPage, List, Mail, legalMeta } from "@/components/LegalPage";

export const metadata = legalMeta("/accessibility");

export default function Accessibility() {
  return (
    <LegalPage
      path="/accessibility"
      sections={[
        [
          "Our aim",
          <>
<p>We want people with disabilities to be able to use Zexy. We use the Web Content Accessibility Guidelines (WCAG) 2.2, level AA, as our target. Zexy has not had an independent audit, so we do not claim full compliance.</p>
          </>,
        ],
        [
          "What works on this website",
          <>
<List items={["Every page can be used with a keyboard, and the focused item is clearly marked.", "Headings, lists, tables and navigation are labelled for screen readers.", "Text can be enlarged, and pages adapt to small screens.", "Nothing moves, flashes or plays by itself."]} />
          </>,
        ],
        [
          "On the fan website and in the app",
          <>
<List items={["You can choose a light or dark theme.", "The fan website lets you change the text size.", "The creator app is available in English, Hindi and Marathi."]} />
          </>,
        ],
        [
          "What we know is missing",
          <>
<List items={["Creators' photos, videos and live streams may not have descriptions or captions.", "The fan website does not open on a computer, which is a barrier if you rely on desktop tools."]} />
          </>,
        ],
        [
          "Tell us about a barrier",
          <>
<p>Write to <Mail /> with the page, what you were trying to do, and the device or assistive technology you use. If you cannot finish something on Zexy because of a barrier, such as deleting your account or sending a report, we will do it for you by email.</p>
          </>,
        ],
      ]}
    />
  );
}
