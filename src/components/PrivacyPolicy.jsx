import React from "react";

function PrivacyPolicy() {
  return (
    <main className="privacy-policy">
      <div className="privacy-policy-container">
        <h1>Privacy Policy</h1>
        <p className="privacy-updated">Last updated: November 25, 2026</p>

        <p>
          GLO Handy Pro ("we", "our", or "us") respects your privacy.
          This Privacy Policy explains how we collect, use, store and
          protect information when you visit our website or use our services.
        </p>

        <section>
          <h2>1. Information We Collect</h2>

          <h3>Quote and Service Requests</h3>
          <p>
            When you submit a quote or service request, we may collect:
          </p>
          <ul>
            <li>Name</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>Requested service</li>
            <li>Preferred appointment date and time</li>
            <li>Message or description of your requirements</li>
          </ul>

        </section>

        <section>
          <h2>2. How We Use Your Information</h2>
          <p>We use collected information to:</p>
          <ul>
            <li>Respond to quote and service requests.</li>
            <li>Contact customers about requested services.</li>
            <li>Coordinate appointment availability and service details.</li>
            <li>Send transactional confirmation and service-related emails.</li>
            <li>Operate, maintain and improve our website and services.</li>
          </ul>
        </section>

        <section>
          <h2>3. How Information Is Stored and Shared</h2>
          <p>
            We use third-party service providers to operate our website and
            business systems. Depending on the information involved, these
            services include:
          </p>
          <ul>
            <li>
              <strong>Supabase:</strong> Stores customer quote and service
              request information.
            </li>
            <li>
              <strong>Resend:</strong> Processes transactional emails related
              to quote requests and customer communications.
            </li>
            <li>
              <strong>Render:</strong> Hosts our website and backend services.
            </li>
          </ul>
          <p>
            These providers process information as needed to provide their
            services. Their handling of information is also subject to their
            respective privacy policies.
          </p>
          <p>
            We do not sell customers' personal information.
          </p>
        </section>

        <section>
          <h2>4. Email Communications</h2>
          <p>
            When you submit a quote request, we may send an acknowledgement
            to the email address you provide and send the request details
            to our business email so we can respond to you.
          </p>
          <p>
            We may also send service-related communications, such as
            task-completion notifications. These are transactional
            communications, not promotional mailing lists.
          </p>
        </section>

        <section>
          <h2>5. Data Security and Retention</h2>
          <p>
            We use reasonable administrative and technical measures intended
            to protect information against unauthorized access, loss,
            misuse or disclosure. Access to internal business records is
            restricted to authorized users.
          </p>
          <p>
            We retain information for as long as reasonably necessary for
            the purposes described in this policy, including business
            operations, recordkeeping and applicable legal obligations.
          </p>
        </section>

        <section>
          <h2>6. Your Privacy Choices and Rights</h2>
          <p>
            You may contact us to request access to, correction of, or
            deletion of personal information we hold about you, subject to
            applicable legal and recordkeeping requirements.
          </p>
          <p>
            We may need to retain certain information where required for
            legitimate business or legal purposes.
          </p>
        </section>

        <section>
          <h2>7. Cookies and Website Usage</h2>
          <p>
            Our website and hosting infrastructure may use technical
            information necessary to operate, maintain and secure the
            website. This policy may be updated if we introduce additional
            analytics or cookie-based services.
          </p>
        </section>

        <section>
          <h2>8. Third-Party Websites</h2>
          <p>
            Our website may contain links to third-party websites or
            services. We are not responsible for the privacy practices
            or content of those external websites.
          </p>
        </section>

        <section>
          <h2>9. Changes to This Privacy Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Any changes
            will be published on this page with an updated revision date.
          </p>
        </section>

        <section>
          <h2>10. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy or how your
            information is handled, contact us:
          </p>
          <p>
            <strong>GLO Handy Pro</strong><br />
            Email: <a href="mailto:glohandypro@gmail.com">
              glohandypro@gmail.com
            </a><br />
            Website: <a href="https://glohandypro.ca">
              glohandypro.ca
            </a>
          </p>
        </section>
      </div>
    </main>
  );
}

export default PrivacyPolicy;