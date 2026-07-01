import type { Metadata } from "next";

import {
  LegalPageShell,
  type LegalSection,
} from "@/components/marketing/LegalPageShell";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How CreatorOPS collects, uses, and protects your data including platform API integrations.",
};

const sections: LegalSection[] = [
  {
    id: "introduction",
    title: "1. Introduction & Scope",
    content: (
      <>
        <p>
          CreatorOPS (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) operates a
          software-as-a-service platform for digital creators and media agencies to
          manage sponsor relationships, production workflows, and cross-platform
          analytics. This Privacy Policy describes how we collect, use, disclose, and
          protect personal information when you access our website, application, or
          related services (collectively, the &quot;Service&quot;).
        </p>
        <p>
          By using the Service, you agree to the collection and use of information in
          accordance with this policy. If you do not agree, do not use the Service.
        </p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    title: "2. Information We Collect",
    content: (
      <>
        <p>We collect the following categories of information:</p>
        <h3>Account and profile data</h3>
        <p>
          Name, email address, organization name, role, password hash, profile
          preferences, and workspace configuration settings you provide during
          registration or account management.
        </p>
        <h3>Billing and subscription data</h3>
        <p>
          Subscription tier, billing history, and payment method metadata. Full payment
          card numbers are processed by Stripe and are not stored on our servers.
        </p>
        <h3>Creator and business content</h3>
        <p>
          Sponsor deal records, deliverable schedules, invoice statuses, uploaded
          assets, approval comments, and production pipeline data you enter or sync
          into the Service.
        </p>
        <h3>Usage and technical data</h3>
        <p>
          IP address, browser type, device identifiers, operating system, access
          timestamps, pages viewed, feature usage events, error logs, and diagnostic
          data collected automatically when you interact with the Service.
        </p>
        <h3>Communications</h3>
        <p>
          Support tickets, email correspondence, feedback submissions, and in-app
          messages you send to us or other workspace members.
        </p>
      </>
    ),
  },
  {
    id: "youtube-api",
    title: "3. YouTube API Services",
    content: (
      <>
        <p>
          When you connect a YouTube channel, CreatorOPS accesses data through Google
          YouTube API Services subject to the{" "}
          <a
            href="https://www.youtube.com/t/terms"
            target="_blank"
            rel="noopener noreferrer"
          >
            YouTube Terms of Service
          </a>{" "}
          and the{" "}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Privacy Policy
          </a>
          .
        </p>
        <p>Data we may access includes:</p>
        <ul>
          <li>Channel metadata (name, subscriber count, branding)</li>
          <li>Video and playlist statistics (views, watch time, engagement metrics)</li>
          <li>Revenue and monetization summaries where authorized by your Google account</li>
          <li>OAuth tokens required to maintain the integration</li>
        </ul>
        <p>
          We use this data solely to display normalized analytics in your CreatorOPS
          dashboard, track content performance against sponsor deliverables, and
          maintain the integration. We do not sell YouTube API data to third parties.
        </p>
        <p>
          You may revoke CreatorOPS access at any time through your{" "}
          <a
            href="https://myaccount.google.com/permissions"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Account permissions
          </a>{" "}
          page or by disconnecting the integration in your workspace settings. Upon
          revocation, we delete associated OAuth tokens within 30 days and cease
          fetching new data.
        </p>
      </>
    ),
  },
  {
    id: "twitch-integration",
    title: "4. Twitch Integration",
    content: (
      <>
        <p>
          When you authorize Twitch, we receive OAuth access and refresh tokens scoped
          to the permissions you grant during the authorization flow. Typical scopes
          include channel information, stream statistics, follower counts, and
          clip/video metadata needed for analytics aggregation.
        </p>
        <p>We use Twitch data to:</p>
        <ul>
          <li>Display live and VOD performance metrics in your unified dashboard</li>
          <li>Correlate stream activity with sponsor deliverable deadlines</li>
          <li>Generate cross-platform reports for your team or agency clients</li>
        </ul>
        <p>
          Twitch tokens are encrypted at rest and transmitted over TLS. You may revoke
          access through your{" "}
          <a
            href="https://www.twitch.tv/settings/connections"
            target="_blank"
            rel="noopener noreferrer"
          >
            Twitch Connections settings
          </a>{" "}
          or by disconnecting Twitch in CreatorOPS. Revoked tokens are invalidated
          immediately on our end.
        </p>
      </>
    ),
  },
  {
    id: "tiktok-apis",
    title: "5. TikTok & Other Platform APIs",
    content: (
      <>
        <p>
          TikTok and additional platform integrations (where available) follow the same
          principles: we access only the data scopes you authorize, normalize metrics
          into a consistent schema, and store the minimum data required to power
          dashboard features.
        </p>
        <p>Normalized analytics may include:</p>
        <ul>
          <li>View counts, engagement rates, and audience retention summaries</li>
          <li>Content publish dates and platform-specific identifiers</li>
          <li>Growth trends aggregated across connected accounts</li>
        </ul>
        <p>
          Raw API responses used for normalization are retained for up to 90 days for
          debugging and reconciliation, then deleted or aggregated into summary records.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-data",
    title: "6. How We Use Your Data",
    content: (
      <>
        <p>We use collected information to:</p>
        <ul>
          <li>Provide, operate, and maintain the Service</li>
          <li>Authenticate users and enforce workspace access controls</li>
          <li>Aggregate analytics across connected platforms into a single view</li>
          <li>Track sponsor deliverable status and invoicing workflows</li>
          <li>Process subscription payments and send billing notifications</li>
          <li>Respond to support requests and communicate product updates</li>
          <li>Detect, prevent, and address fraud, abuse, and security incidents</li>
          <li>Improve the Service through aggregated, de-identified usage analysis</li>
        </ul>
        <p>
          We do not use your content or platform data to train third-party machine
          learning models without your explicit consent.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "7. Cookies & Tracking Technologies",
    content: (
      <>
        <p>We use cookies and similar technologies for the following purposes:</p>
        <h3>Essential cookies</h3>
        <p>
          Session authentication, security tokens, and load-balancing. These are
          required for the Service to function and cannot be disabled.
        </p>
        <h3>Preference cookies</h3>
        <p>
          Store your theme, locale, and dashboard layout preferences across sessions.
        </p>
        <h3>Analytics cookies</h3>
        <p>
          Help us understand how users navigate the Service, which features are used
          most, and where errors occur. We use first-party analytics where possible
          and may use privacy-focused third-party tools with IP anonymization.
        </p>
        <p>
          You can control non-essential cookies through your browser settings. Disabling
          essential cookies may prevent you from logging in or using core features.
        </p>
      </>
    ),
  },
  {
    id: "stripe",
    title: "8. Payment Processing (Stripe)",
    content: (
      <>
        <p>
          Subscription payments are processed by Stripe, Inc. When you subscribe, you
          provide payment information directly to Stripe. CreatorOPS receives only:
        </p>
        <ul>
          <li>A Stripe customer identifier linked to your account</li>
          <li>Payment method type and last four digits of your card</li>
          <li>Subscription status, invoice amounts, and billing period dates</li>
        </ul>
        <p>
          Stripe&apos;s handling of your payment data is governed by the{" "}
          <a
            href="https://stripe.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Stripe Privacy Policy
          </a>
          . We do not store full credit card numbers, CVV codes, or bank account
          numbers on our infrastructure.
        </p>
      </>
    ),
  },
  {
    id: "data-sharing",
    title: "9. Data Sharing & Subprocessors",
    content: (
      <>
        <p>We may share information with:</p>
        <ul>
          <li>
            <strong>Service providers</strong> — cloud hosting, email delivery,
            customer support tools, and analytics providers bound by data processing
            agreements
          </li>
          <li>
            <strong>Platform APIs</strong> — only as required to maintain integrations
            you authorize
          </li>
          <li>
            <strong>Legal authorities</strong> — when required by law, court order, or
            to protect rights, safety, and security
          </li>
          <li>
            <strong>Business transfers</strong> — in connection with a merger,
            acquisition, or sale of assets, with notice to affected users
          </li>
        </ul>
        <p>
          We do not sell personal information. We do not share sponsor deal data or
          analytics with advertisers or data brokers.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "10. Data Retention & Deletion",
    content: (
      <>
        <p>
          We retain account data for as long as your subscription is active. After
          account closure, we delete or anonymize personal data within 90 days, except
          where retention is required for legal, tax, or fraud-prevention obligations.
        </p>
        <p>
          Platform OAuth tokens are deleted upon integration disconnect or account
          deletion. Aggregated analytics summaries may be retained in de-identified form
          for product improvement.
        </p>
        <p>
          You may request deletion of your account and associated data by contacting{" "}
          <a href="mailto:privacy@creatorops.io">privacy@creatorops.io</a>.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "11. Security Measures",
    content: (
      <>
        <p>
          We implement industry-standard safeguards including TLS encryption in transit,
          encryption at rest for sensitive fields, role-based access controls,
          multi-factor authentication options, and regular security assessments.
        </p>
        <p>
          No method of transmission or storage is 100% secure. If you believe your
          account has been compromised, contact us immediately at{" "}
          <a href="mailto:security@creatorops.io">security@creatorops.io</a>.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "12. Your Rights",
    content: (
      <>
        <p>Depending on your jurisdiction, you may have the right to:</p>
        <ul>
          <li>Access a copy of personal data we hold about you</li>
          <li>Correct inaccurate or incomplete data</li>
          <li>Delete your data, subject to legal retention requirements</li>
          <li>Export your workspace data in a portable format</li>
          <li>Object to or restrict certain processing activities</li>
          <li>Withdraw consent for optional data processing</li>
        </ul>
        <p>
          To exercise these rights, email{" "}
          <a href="mailto:privacy@creatorops.io">privacy@creatorops.io</a>. We respond
          within 30 days. EU/UK residents may lodge complaints with their local data
          protection authority.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "13. Children's Privacy",
    content: (
      <p>
        The Service is not directed to individuals under 16. We do not knowingly
        collect personal information from children. If you believe a child has provided
        us data, contact us and we will delete it promptly.
      </p>
    ),
  },
  {
    id: "international",
    title: "14. International Transfers",
    content: (
      <p>
        CreatorOPS is operated from the United States. If you access the Service from
        outside the US, your data may be transferred to and processed in the US or
        other countries where our subprocessors operate. We use standard contractual
        clauses and appropriate safeguards for cross-border transfers as required by
        applicable law.
      </p>
    ),
  },
  {
    id: "changes",
    title: "15. Changes to This Policy",
    content: (
      <p>
        We may update this Privacy Policy periodically. Material changes will be
        communicated via email or in-app notice at least 14 days before taking effect.
        Continued use after the effective date constitutes acceptance of the revised
        policy.
      </p>
    ),
  },
  {
    id: "contact",
    title: "16. Contact",
    content: (
      <>
        <p>For privacy-related inquiries:</p>
        <ul>
          <li>
            Email: <a href="mailto:privacy@creatorops.io">privacy@creatorops.io</a>
          </li>
          <li>
            Data protection requests:{" "}
            <a href="mailto:dpo@creatorops.io">dpo@creatorops.io</a>
          </li>
        </ul>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPageShell
      title="Privacy Policy"
      lastUpdated="July 1, 2026"
      sections={sections}
    />
  );
}
