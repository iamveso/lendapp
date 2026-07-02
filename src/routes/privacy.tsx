import { APP_CONFIG } from '../config/app';

export default function PrivacyPage() {
  return (
    <section className="page-section">
      <div className="container">
        <div className="page-header">
          <h1>Privacy Policy</h1>
          <p>Last updated: January 1, {APP_CONFIG.year}</p>
        </div>

        <div className="privacy-content">
          <section>
            <h2>1. Information We Collect</h2>
            <p>
              When you apply for a loan with {APP_CONFIG.name}, we collect personal information
              including your name, email address, phone number, employment details, income
              information, and banking details. This information is necessary to process your
              loan application.
            </p>
          </section>

          <section>
            <h2>2. How We Use Your Information</h2>
            <p>
              We use your personal information to process loan applications, verify your identity,
              assess your eligibility, communicate with you about your application status, and
              comply with legal requirements. We do not sell your personal information to third
              parties.
            </p>
          </section>

          <section>
            <h2>3. Data Security</h2>
            <p>
              {APP_CONFIG.name} implements bank-level security encryption to protect your personal
              information. We use industry-standard security measures including SSL encryption,
              firewalls, and secure servers to safeguard your data.
            </p>
          </section>

          <section>
            <h2>4. Data Retention</h2>
            <p>
              We retain your personal information for as long as necessary to fulfill the purposes
              outlined in this policy, or as required by law. When your information is no longer
              needed, we securely delete or anonymize it.
            </p>
          </section>

          <section>
            <h2>5. Your Rights</h2>
            <p>
              You have the right to access, correct, or delete your personal information. You may
              also request a copy of the data we hold about you. To exercise these rights, please
              contact us at {APP_CONFIG.email}.
            </p>
          </section>

          <section>
            <h2>6. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us at:
              <br />
              Email: {APP_CONFIG.email}
              <br />
              Phone: {APP_CONFIG.phone}
              <br />
              Address: {APP_CONFIG.address}
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
