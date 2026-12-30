import { LegalPage, List, Mail, legalMeta } from "@/components/LegalPage";

import { ADDRESS, COMPANY } from "@/lib/site";

export const metadata = legalMeta("/copyright-policy");

export default function CopyrightPolicy() {
  return (
    <LegalPage
      path="/copyright-policy"
      sections={[
        [
          "1. Our position",
          <p key="p">
            Creators depend on owning their work. We remove content that infringes copyright, and we close accounts that
            keep doing it.
          </p>,
        ],
        [
          "2. Report copied work",
          <>
            <p>
              If your work is on Zexy without permission, use the report option on the post and choose copyright, or
              write to <Mail /> with the subject “Copyright complaint”. Please include:
            </p>
            <List
              items={[
                "a description of your work and a link to the original, if there is one;",
                "a link to the content on Zexy, or the username and the post's title;",
                "proof that you own it or act for the owner;",
                "your name, address, phone number and email address;",
                "a statement that you believe the use is not allowed by the owner, the law or an exception such as fair dealing;",
                "a statement that the information is accurate, and your signature. Typing your full name is enough.",
              ]}
            />
          </>,
        ],
        [
          "3. What we do",
          <p key="p">
            We check that the complaint is complete and may ask for more. If it looks valid, we remove or hide the
            content and tell the person who posted it. We may pass on your complaint, including your name, so they can
            answer it.
          </p>,
        ],
        [
          "4. If your post was removed",
          <p key="p">
            If you have permission, own the work or believe an exception applies, reply to our notice or write to{" "}
            <Mail /> with an explanation and any proof. We will look again and tell both sides what we decide. We may
            put the content back unless the person who complained gives us a court order or shows they have started a
            case.
          </p>,
        ],
        ["5. Repeat infringement", <p key="p">Accounts that are found to infringe repeatedly are closed.</p>],
        [
          "6. Please be accurate",
          <p key="p">
            False complaints harm other creators, and you may be legally responsible for them. If you are not sure
            whether something infringes your rights, speak to a lawyer first.
          </p>,
        ],
        [
          "7. Trademarks and other rights",
          <p key="p">Use the same steps to report misuse of your trademark, name or likeness.</p>,
        ],
        [
          "8. Post",
          <p key="p">
            {COMPANY}, {ADDRESS}
          </p>,
        ],
      ]}
    />
  );
}
