import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | Resume Builder",
  description:
    "Learn how Resume Builder collects, uses, protects, and shares information when you use the website, app, resume tools, and contact features.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="w-full flex-1 py-10 sm:py-14 lg:py-20">
      <article className="mycontainer max-w-4xl text-neutral-800">
        <header className="border-b border-neutral-300 pb-8 sm:pb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#6B15C6]">
            Legal
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-neutral-950 sm:text-4xl lg:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-neutral-600 sm:text-base">
            Last updated: December 22, 2026
          </p>
          <p className="mt-5 max-w-full text-base leading-7 sm:text-lg sm:leading-8">
            This Privacy Policy explains how Resume Builder collects, uses,
            stores, and shares information when you visit our website, use our
            mobile application, create or manage a resume, read our blog, or
            contact us. It also describes the choices and rights available to
            you.
          </p>
        </header>

        <div className="mt-10 space-y-10 text-base leading-7 sm:mt-12 sm:text-lg sm:leading-8">
          <section>
            <h2 className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              1. Scope of This Policy
            </h2>
            <p className="mt-4">
              This policy applies to the Resume Builder website, mobile app,
              resume and CV creation tools, templates, AI-assisted features,
              blog, contact form, and related services that link to this page.
              It does not govern an external website, app store, employer,
              recruiter, or other third party that operates under its own
              privacy policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              2. Information We Collect
            </h2>

            <h3 className="mt-5 text-xl font-semibold text-neutral-950 sm:text-2xl">
              Information you provide
            </h3>
            <ul className="mt-3 list-disc space-y-2 pl-6 marker:text-[#6B15C6]">
              <li>
                <strong>Account information:</strong> such as your name, email
                address, login credentials, and account preferences when an
                account feature is available.
              </li>
              <li>
                <strong>Resume information:</strong> details you enter or
                upload, including contact information, profile summaries, work
                history, education, skills, certifications, projects,
                achievements, links, photographs, and other CV content.
              </li>
              <li>
                <strong>Uploaded documents:</strong> resume or CV files you
                choose to upload for editing, formatting, review, or other
                requested features.
              </li>
              <li>
                <strong>Communications:</strong> your name, email address,
                subject, message, feedback, support details, and CAPTCHA
                response when you contact us.
              </li>
              <li>
                <strong>AI inputs:</strong> prompts, instructions, and resume
                details submitted to generate or improve content.
              </li>
            </ul>

            <h3 className="mt-6 text-xl font-semibold text-neutral-950 sm:text-2xl">
              Information collected automatically
            </h3>
            <p className="mt-3">
              When you use the services, we or our service providers may
              collect technical and usage information such as IP address,
              browser and device type, operating system, app version, language,
              approximate location derived from IP, referring pages, pages or
              features used, timestamps, crash data, and diagnostic logs. We
              may use cookies, local storage, or similar technologies where
              needed for security, preferences, performance, and analytics.
            </p>

            <h3 className="mt-6 text-xl font-semibold text-neutral-950 sm:text-2xl">
              Information from third parties
            </h3>
            <p className="mt-3">
              If you access the mobile app through an app store or connect a
              third-party service, we may receive limited information such as
              installation status, subscription or transaction confirmation,
              device identifiers, or authentication details. The third party
              decides what it shares according to its settings and privacy
              policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              3. How We Use Information
            </h2>
            <p className="mt-4">We may use information to:</p>
            <ul className="mt-4 list-disc space-y-2 pl-6 marker:text-[#6B15C6]">
              <li>
                Create, edit, format, save, download, and share resumes at your
                direction.
              </li>
              <li>
                Provide templates, writing suggestions, AI-assisted features,
                and personalized settings.
              </li>
              <li>
                Authenticate users, maintain accounts, and synchronize content
                where those features are available.
              </li>
              <li>
                Respond to support requests, feedback, and contact-form
                messages.
              </li>
              <li>
                Operate, troubleshoot, analyze, secure, and improve the website
                and app.
              </li>
              <li>
                Detect spam, fraud, abuse, security incidents, and violations
                of our terms.
              </li>
              <li>
                Comply with legal obligations, enforce agreements, and protect
                users, our business, and others.
              </li>
              <li>
                Send service-related notices and, where permitted and with any
                required consent, product or marketing communications.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              4. Legal Bases for Processing
            </h2>
            <p className="mt-4">
              Where applicable law requires a legal basis, we process personal
              information to perform a contract with you, respond to your
              request, pursue legitimate interests such as maintaining and
              securing the services, comply with legal duties, or based on your
              consent. You may withdraw consent at any time, although this does
              not affect processing already completed or processing supported
              by another lawful basis.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              5. AI Processing
            </h2>
            <p className="mt-4">
              When you request an AI-assisted feature, the relevant prompt and
              resume content may be processed by us and by technology providers
              that help deliver the feature. We use this information to return
              the requested output, prevent misuse, and maintain service
              quality. Avoid submitting government identification numbers,
              financial account details, health information, or other highly
              sensitive data unless the feature clearly requires it.
            </p>
            <p className="mt-4">
              AI output is automated and should be reviewed for accuracy. We do
              not use an automated resume suggestion by itself to make an
              employment, credit, or other legally significant decision about
              you.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              6. How We Share Information
            </h2>
            <p className="mt-4">
              We do not sell your resume or personal information. We may share
              information in these limited circumstances:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-6 marker:text-[#6B15C6]">
              <li>
                <strong>Service providers:</strong> hosting, storage, email,
                security, analytics, customer support, document processing, and
                AI technology providers working for us under appropriate
                obligations.
              </li>
              <li>
                <strong>At your direction:</strong> when you download, share,
                publish, email, or otherwise send a resume to another person or
                service.
              </li>
              <li>
                <strong>Legal and safety reasons:</strong> when reasonably
                necessary to comply with law or legal process, enforce our
                terms, investigate fraud or abuse, or protect rights, safety,
                and security.
              </li>
              <li>
                <strong>Business changes:</strong> in connection with a merger,
                financing, reorganization, acquisition, or sale of business
                assets, subject to suitable confidentiality protections.
              </li>
              <li>
                <strong>With consent:</strong> for another purpose that we
                clearly explain and you authorize.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              7. Cookies and Similar Technologies
            </h2>
            <p className="mt-4">
              Cookies and similar technologies may remember preferences,
              maintain sessions, measure performance, understand feature use,
              and protect forms and accounts. You can adjust browser controls
              to block or remove cookies, but some functions may not work
              correctly afterward. Where required, we will request consent
              before using non-essential cookies.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              8. Data Retention
            </h2>
            <p className="mt-4">
              We keep information only for as long as reasonably necessary to
              provide the services, maintain your account, fulfill the purpose
              for which it was collected, resolve disputes, enforce agreements,
              prevent abuse, and meet legal or accounting requirements.
              Retention periods depend on the type of information and the
              feature used. Deleted information may remain temporarily in
              backups or security logs before being securely removed or
              anonymized.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              9. Data Security
            </h2>
            <p className="mt-4">
              We use reasonable administrative, technical, and organizational
              safeguards designed to protect information from unauthorized
              access, alteration, disclosure, or loss. However, no internet
              transmission or storage system is completely secure. Use a strong
              password, protect your device, avoid sharing account credentials,
              and keep a separate copy of important resumes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              10. International Data Transfers
            </h2>
            <p className="mt-4">
              Resume Builder and its service providers may process information
              in countries other than the country where you live. Those
              countries may have different privacy laws. Where required, we use
              appropriate safeguards for international transfers and continue
              to protect information as described in this policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              11. Your Privacy Choices and Rights
            </h2>
            <p className="mt-4">
              Depending on your location, you may have the right to request
              access to, correction of, deletion of, or a copy of your personal
              information. You may also have rights to object to or restrict
              certain processing, withdraw consent, or lodge a complaint with a
              data protection authority.
            </p>
            <p className="mt-4">
              You can manage certain information directly through available
              account or document controls. For other requests, contact us
              using the details below. We may need to verify your identity and
              may retain information where an exception or legal obligation
              applies. You may unsubscribe from marketing emails through the
              link in the message, while still receiving essential service
              communications.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              12. Children&apos;s Privacy
            </h2>
            <p className="mt-4">
              Resume Builder is not directed to children who are below the
              minimum age required to consent to online data processing in
              their country. We do not knowingly collect personal information
              from a child without appropriate authorization. If you believe a
              child has provided personal information improperly, contact us so
              we can review and take appropriate action.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              13. External Links and App Stores
            </h2>
            <p className="mt-4">
              Our website may link to an app store, external articles, or other
              third-party services. We do not control their data practices.
              Review their privacy policies before providing information. Your
              app-store provider may independently process downloads,
              purchases, subscriptions, and device data under its own terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              14. Changes to This Policy
            </h2>
            <p className="mt-4">
              We may update this Privacy Policy as our services, technology, or
              legal obligations change. We will post the revised policy here
              and change the &quot;Last updated&quot; date. If a change materially affects
              how we use personal information, we may provide an additional
              notice where reasonably practical or legally required.
            </p>
          </section>

          <section className="border-t border-neutral-300 pt-10">
            <h2 className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              15. Contact Us
            </h2>
            <p className="mt-4">
              To ask a privacy question or submit a privacy request, email{" "}
              <a
                href="mailto:hello@devsrank.com"
                className="font-semibold text-[#6B15C6] underline underline-offset-4 hover:text-[#5412C3]"
              >
                hello@devsrank.com
              </a>
              . You can also reach us through the contact form on our{" "}
              <Link
                href="/#contact"
                className="font-semibold text-[#6B15C6] underline underline-offset-4 hover:text-[#5412C3]"
              >
                home page
              </Link>
              . Please describe your request clearly and include the email
              address associated with your account, if applicable.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
