import { Link, PageTop } from "@/components/ui";
import { ADDRESS, COMPANY, EMAIL, mailto, meta } from "@/lib/site";

const TITLE = "Contact Zexy";
const LEAD = "Tell us what is going on. Choosing a topic helps the right message get seen first.";
export const metadata = meta(
  "/contact",
  TITLE,
  "Contact Zexy for help with your account, safety reports, copyright, privacy requests, press and partnerships.",
);

const TOPICS = [
  ["Help with my account", "Include the email address you use to sign in and what you expected to happen."],
  ["Urgent: safety report", "For private images, threats or anything involving a child. Include a link or username."],
  ["Copyright complaint", "Include a link to the copy and proof that the work is yours."],
  ["Privacy request", "To see, correct or erase your data. Write from your account's email address."],
  ["Press and partnerships", "Tell us who you are and when you need a reply."],
];

export default function Contact() {
  return (
    <>
      <PageTop title={TITLE} lead={LEAD} path="/contact" />
      <section className="wrap band">
        <ul className="links">
          {TOPICS.map(([topic, about]) => (
            <li key={topic}>
              <a href={mailto(topic)}>
                <strong>{topic}</strong>
                <span className="soft">{about}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="cols" style={{ marginTop: 56 }}>
          <div>
            <h3>Email</h3>
            <p>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
          </div>
          <div>
            <h3>Post</h3>
            <p>
              {COMPANY}
              <br />
              {ADDRESS}
            </p>
          </div>
          <div>
            <h3>Formal complaints</h3>
            <p>
              See <Link href="/grievance-redressal">grievance redressal</Link> for who handles them and how long it
              takes.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
