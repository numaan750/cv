import Link from "next/link";

export const metadata = {
  title: "Terms & Conditions | Resume Builder",
  description:
    "Read the terms that govern your use of the Resume Builder website, app, templates, AI-assisted tools, and related services.",
};

export default function TermsAndConditionsPage() {
  return (
    <main className="w-full flex-1 py-10 sm:py-14 lg:py-20">
      <article className="mycontainer max-w-4xl text-neutral-800">
        <header className="border-b border-neutral-300 pb-8 sm:pb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#6B15C6]">
            Legal
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-neutral-950 sm:text-4xl lg:text-5xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-4 text-sm text-neutral-600 sm:text-base">
            Last updated: December 22, 2026
          </p>
          <p className="mt-5 max-w-full text-base leading-7 sm:text-lg sm:leading-8">
            These Terms &amp; Conditions govern your access to and use of the
            Resume Builder website, mobile application, resume templates,
            AI-assisted features, content, and related services. By accessing
            or using our services, you agree to these terms. If you do not
            agree, please do not use the services.
          </p>
        </header>

        <div className="mt-10 space-y-10 text-base leading-7 sm:mt-12 sm:text-lg sm:leading-8">
          <section>
            <h2 className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              1. About Resume Builder
            </h2>
            <p className="mt-4">
              Resume Builder provides tools designed to help users create,
              edit, organize, preview, download, and share professional resumes
              and CVs. Features may include ready-made templates, customizable
              sections, writing suggestions, AI-assisted content, document
              storage, PDF export, and career-related educational content.
              Availability may vary by device, platform, region, or app
              version.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              2. Eligibility and Account Responsibility
            </h2>
            <p className="mt-4">
              You must be legally capable of entering into a binding agreement
              in your location to use the services. If you use Resume Builder
              on behalf of an organization, you confirm that you have authority
              to accept these terms for that organization.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-6 marker:text-[#6B15C6]">
              <li>Provide accurate and current information where requested.</li>
              <li>Keep your login details confidential and secure.</li>
              <li>
                Accept responsibility for activity carried out through your
                account or device.
              </li>
              <li>
                Notify us promptly if you believe your account or information
                has been accessed without permission.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              3. Your Resume Content
            </h2>
            <p className="mt-4">
              You retain ownership of the information and materials you enter,
              upload, or create through Resume Builder, including your contact
              details, work history, education, skills, photographs, and resume
              text. You grant us a limited, non-exclusive permission to host,
              process, format, reproduce, and transmit that content only as
              needed to operate, secure, maintain, and improve the services or
              complete actions you request.
            </p>
            <p className="mt-4">
              You are responsible for reviewing your resume before downloading
              or sharing it. You must have the necessary rights and permissions
              for all content you submit, and your content must not violate any
              law, confidentiality obligation, intellectual property right, or
              third-party privacy right.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              4. AI-Assisted Features and Suggestions
            </h2>
            <p className="mt-4">
              Resume Builder may offer automated or AI-assisted suggestions for
              summaries, skills, job descriptions, formatting, or other resume
              content. These suggestions are provided as drafting assistance
              and may be incomplete, inaccurate, generic, or unsuitable for
              your circumstances. You must review, edit, and verify all output
              before using it.
            </p>
            <p className="mt-4">
              We do not guarantee that generated content will be unique, pass
              an applicant tracking system, meet an employer&apos;s requirements,
              or result in an interview, job offer, promotion, or any other
              employment outcome. Do not include sensitive information in an
              AI prompt unless it is necessary and you are comfortable
              providing it.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              5. Acceptable Use
            </h2>
            <p className="mt-4">You agree not to:</p>
            <ul className="mt-4 list-disc space-y-2 pl-6 marker:text-[#6B15C6]">
              <li>
                Use the services for fraud, impersonation, unlawful activity,
                harassment, or misrepresentation of qualifications.
              </li>
              <li>
                Upload malicious code or content that infringes another
                person&apos;s rights.
              </li>
              <li>
                Attempt to bypass security, access another user&apos;s data, probe
                our systems, or disrupt service availability.
              </li>
              <li>
                Scrape, copy, resell, sublicense, or commercially exploit the
                services or templates except where we expressly permit it.
              </li>
              <li>
                Reverse engineer or attempt to extract source code, models, or
                underlying technology except where applicable law permits it.
              </li>
              <li>
                Use automated systems in a way that places unreasonable demand
                on the services.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              6. Templates and Intellectual Property
            </h2>
            <p className="mt-4">
              Resume Builder and its licensors own the services, software,
              interface, branding, graphics, template designs, and original
              content, excluding content that you provide. Subject to these
              terms, we give you a limited, personal, revocable,
              non-transferable license to use the services and create resumes
              for yourself or for another person who has authorized you.
            </p>
            <p className="mt-4">
              Downloading a completed resume does not transfer ownership of the
              underlying template, application, or design system. Our name,
              logo, and other brand elements may not be used without prior
              written permission.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              7. Third-Party Services and Links
            </h2>
            <p className="mt-4">
              The services may link to an app store, external websites, social
              platforms, or other third-party services. Their terms and privacy
              practices apply when you use them. We do not control and are not
              responsible for third-party content, availability, security, or
              transactions. A link does not mean that we endorse the third
              party.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              8. Availability, Changes, and Updates
            </h2>
            <p className="mt-4">
              We may add, change, suspend, or discontinue features to maintain
              security, improve performance, comply with law, or update the
              product. We may also release app updates that are required for
              continued use. We do not guarantee uninterrupted or error-free
              operation, permanent storage of resume content, or compatibility
              with every browser, device, file reader, or applicant tracking
              system. Keep your own backup of important documents.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              9. Suspension and Termination
            </h2>
            <p className="mt-4">
              You may stop using the services at any time. We may restrict or
              terminate access if you materially violate these terms, create a
              security or legal risk, misuse the services, or if continued
              operation is no longer practical. Where appropriate, we will
              provide notice and a reasonable opportunity to resolve the issue.
              Terms that by their nature should continue after termination will
              remain effective, including ownership, disclaimers, liability,
              and dispute provisions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              10. Disclaimer of Warranties
            </h2>
            <p className="mt-4">
              To the maximum extent permitted by law, Resume Builder is
              provided on an &quot;as is&quot; and &quot;as available&quot; basis. We make no
              warranty that the services will meet every requirement, remain
              uninterrupted, or produce error-free, legally compliant, or
              employment-winning resumes. The services provide document and
              writing tools, not legal, recruitment, tax, or professional
              career advice.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              11. Limitation of Liability
            </h2>
            <p className="mt-4">
              To the maximum extent permitted by applicable law, Resume
              Builder, its operator, affiliates, and service providers will not
              be liable for indirect, incidental, special, consequential, or
              punitive loss, or for loss of data, income, opportunity,
              reputation, or employment prospects arising from your use of the
              services. Nothing in these terms excludes liability that cannot
              lawfully be excluded or limited.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              12. Indemnity
            </h2>
            <p className="mt-4">
              To the extent permitted by law, you agree to defend and indemnify
              Resume Builder and its operator against third-party claims,
              losses, or reasonable costs resulting from your unlawful use of
              the services, your content, or your material breach of these
              terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              13. Governing Law and Disputes
            </h2>
            <p className="mt-4">
              These terms are governed by the applicable laws of Pakistan,
              without regard to conflict-of-law rules. Before beginning formal
              proceedings, you agree to contact us and make a good-faith effort
              to resolve the issue informally. Courts with lawful jurisdiction
              in Pakistan will hear disputes, unless mandatory consumer law in
              your place of residence provides otherwise.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              14. Changes to These Terms
            </h2>
            <p className="mt-4">
              We may update these terms to reflect product, legal, or security
              changes. The revised version will be posted on this page with a
              new &quot;Last updated&quot; date. If a change is material, we may also
              provide an additional notice where reasonably practical. Your
              continued use after the effective date means you accept the
              revised terms.
            </p>
          </section>

          <section className="border-t border-neutral-300 pt-10">
            <h2 className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              15. Contact Us
            </h2>
            <p className="mt-4">
              Questions about these Terms &amp; Conditions can be sent to{" "}
              <a
                href="mailto:hello@devsrank.com"
                className="font-semibold text-[#6B15C6] underline underline-offset-4 hover:text-[#5412C3]"
              >
                hello@devsrank.com
              </a>
              . You can also use the contact form on our{" "}
              <Link
                href="/#contact"
                className="font-semibold text-[#6B15C6] underline underline-offset-4 hover:text-[#5412C3]"
              >
                home page
              </Link>
              .
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
