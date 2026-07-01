import type { Metadata } from "next";

import {
  LegalPageShell,
  type LegalSection,
} from "@/components/marketing/LegalPageShell";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms and conditions governing use of the CreatorOPS platform for creators and agencies.",
};

const sections: LegalSection[] = [
  {
    id: "agreement",
    title: "1. Agreement to Terms",
    content: (
      <>
        <p>
          These Terms of Service (&quot;Terms&quot;) constitute a binding agreement
          between you and CreatorOPS (&quot;Company,&quot; &quot;we,&quot; or
          &quot;us&quot;) governing your access to and use of the CreatorOPS website,
          application, APIs, and related services (the &quot;Service&quot;).
        </p>
        <p>
          By creating an account, connecting a platform integration, or otherwise using
          the Service, you agree to these Terms and our Privacy Policy. If you are
          using the Service on behalf of an organization, you represent that you have
          authority to bind that organization.
        </p>
      </>
    ),
  },
  {
    id: "service-description",
    title: "2. Service Description",
    content: (
      <>
        <p>
          CreatorOPS provides tools for digital creators and media agencies to manage
          sponsor relationships, production pipelines, cross-platform analytics, and
          asset distribution workflows. Features include sponsor CRM tracking,
          deliverable management, invoicing status monitoring, API-based analytics
          aggregation from connected platforms, and multi-platform content scheduling
          with approval workflows.
        </p>
        <p>
          We may add, modify, or discontinue features with reasonable notice. Beta or
          experimental features are provided &quot;as is&quot; and may be withdrawn
          without liability.
        </p>
      </>
    ),
  },
  {
    id: "account-registration",
    title: "3. Account Registration & Eligibility",
    content: (
      <>
        <p>To use the Service, you must:</p>
        <ul>
          <li>Be at least 16 years of age</li>
          <li>Provide accurate and complete registration information</li>
          <li>Maintain the security of your account credentials</li>
          <li>Promptly notify us of any unauthorized access</li>
        </ul>
        <p>
          You are responsible for all activity under your account. We reserve the right
          to suspend or terminate accounts with false information or that violate these
          Terms.
        </p>
      </>
    ),
  },
  {
    id: "content-ip",
    title: "4. User Responsibilities — Content & IP",
    content: (
      <>
        <p>
          You retain all ownership rights to content you upload, create, or manage
          through the Service, including videos, graphics, sponsor contracts, and
          business records (&quot;User Content&quot;).
        </p>
        <p>
          By using the Service, you grant CreatorOPS a limited, non-exclusive license
          to host, process, display, and transmit User Content solely to provide the
          Service to you and your authorized workspace members. This license terminates
          when you delete User Content or close your account, except for backup copies
          retained per our data retention policy.
        </p>
        <p>You represent and warrant that:</p>
        <ul>
          <li>You own or have the necessary rights to all User Content</li>
          <li>
            User Content does not infringe third-party intellectual property, privacy,
            or publicity rights
          </li>
          <li>
            Sponsor deal data and brand assets are shared only with authorized team
            members
          </li>
          <li>
            You will not upload malware, unlawful material, or content that violates
            platform partner policies
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "platform-compliance",
    title: "5. Platform API Compliance",
    content: (
      <>
        <p>
          When you connect third-party platforms (YouTube, Twitch, TikTok, or others),
          you agree to comply with each platform&apos;s terms and developer policies,
          including but not limited to:
        </p>
        <ul>
          <li>
            <a
              href="https://www.youtube.com/t/terms"
              target="_blank"
              rel="noopener noreferrer"
            >
              YouTube Terms of Service
            </a>{" "}
            and YouTube API Services Developer Policies
          </li>
          <li>
            <a
              href="https://www.twitch.tv/p/en/legal/terms-of-service/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Twitch Terms of Service
            </a>{" "}
            and Twitch Developer Agreement
          </li>
          <li>TikTok Developer Terms and Platform Guidelines (where applicable)</li>
        </ul>
        <p>
          You are solely responsible for ensuring your use of CreatorOPS integrations
          complies with platform rules, including rate limits, data usage restrictions,
          and disclosure requirements for sponsored content. CreatorOPS is not liable
          for platform enforcement actions taken against your accounts.
        </p>
      </>
    ),
  },
  {
    id: "acceptable-use",
    title: "6. Acceptable Use",
    content: (
      <>
        <p>You agree not to:</p>
        <ul>
          <li>Use the Service for unlawful purposes or to violate any applicable law</li>
          <li>Attempt to gain unauthorized access to other accounts or systems</li>
          <li>Reverse engineer, decompile, or scrape the Service beyond permitted API use</li>
          <li>Interfere with or disrupt the Service or connected platform APIs</li>
          <li>Resell or sublicense the Service without written authorization</li>
          <li>Use the Service to store or transmit malicious code</li>
          <li>Misrepresent analytics data exported from the Service</li>
        </ul>
        <p>
          Violation of acceptable use may result in immediate suspension or termination
          without refund.
        </p>
      </>
    ),
  },
  {
    id: "billing",
    title: "7. Subscription, Billing & Refunds",
    content: (
      <>
        <p>
          Paid subscriptions are billed in advance on a monthly or annual cycle through
          Stripe. Prices are listed on our website and may change with 30 days notice
          to existing subscribers.
        </p>
        <p>
          You authorize us to charge your payment method on file for recurring fees.
          Failed payments may result in service suspension after a grace period.
        </p>
        <p>
          Refunds are provided at our discretion for billing errors or service outages
          exceeding our SLA. Partial-month refunds are not issued for mid-cycle
          cancellations; access continues through the end of the paid period.
        </p>
        <p>
          Free trials convert to paid subscriptions unless cancelled before the trial
          ends. You may cancel at any time through account settings.
        </p>
      </>
    ),
  },
  {
    id: "availability",
    title: "8. Service Availability & Modifications",
    content: (
      <>
        <p>
          We target 99.9% uptime for the Service, excluding scheduled maintenance
          windows announced in advance. We do not guarantee uninterrupted access and
          are not liable for downtime caused by third-party platforms, network
          providers, or force majeure events.
        </p>
        <p>
          We may modify, suspend, or discontinue any part of the Service. Material
          changes affecting paid features will be communicated with reasonable advance
          notice.
        </p>
      </>
    ),
  },
  {
    id: "confidentiality",
    title: "9. Confidentiality",
    content: (
      <>
        <p>
          Sponsor deal terms, rate cards, unreleased content, and workspace data you
          store in CreatorOPS may constitute confidential business information. We
          treat such data as confidential and restrict internal access to personnel
          with a legitimate need.
        </p>
        <p>
          You agree to use reasonable measures to protect confidential information
          shared within your workspace, including limiting member access to
          need-to-know roles and revoking access for departed team members promptly.
        </p>
      </>
    ),
  },
  {
    id: "disclaimers",
    title: "10. Disclaimers",
    content: (
      <p>
        THE SERVICE IS PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; WITHOUT
        WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY, FITNESS
        FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT
        ANALYTICS DATA WILL BE ERROR-FREE, THAT PLATFORM APIS WILL REMAIN AVAILABLE, OR
        THAT THE SERVICE WILL MEET YOUR SPECIFIC BUSINESS REQUIREMENTS.
      </p>
    ),
  },
  {
    id: "liability",
    title: "11. Limitation of Liability",
    content: (
      <>
        <p>
          TO THE MAXIMUM EXTENT PERMITTED BY LAW, CREATOROPS SHALL NOT BE LIABLE FOR
          INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING
          LOST PROFITS, LOST SPONSOR REVENUE, OR DATA LOSS, ARISING FROM YOUR USE OF
          THE SERVICE.
        </p>
        <p>
          OUR TOTAL LIABILITY FOR ANY CLAIM ARISING FROM THESE TERMS OR THE SERVICE
          SHALL NOT EXCEED THE AMOUNT YOU PAID US IN THE TWELVE MONTHS PRECEDING THE
          CLAIM, OR ONE HUNDRED US DOLLARS ($100), WHICHEVER IS GREATER.
        </p>
      </>
    ),
  },
  {
    id: "indemnification",
    title: "12. Indemnification",
    content: (
      <p>
        You agree to indemnify and hold harmless CreatorOPS, its officers, directors,
        employees, and agents from any claims, damages, losses, or expenses (including
        reasonable legal fees) arising from your User Content, your violation of these
        Terms, your breach of platform API agreements, or your misuse of the Service.
      </p>
    ),
  },
  {
    id: "termination",
    title: "13. Termination",
    content: (
      <>
        <p>
          Either party may terminate the agreement at any time. You may close your
          account through settings or by contacting support. We may suspend or
          terminate your account for Terms violations, non-payment, or extended
          inactivity.
        </p>
        <p>
          Upon termination, your right to access the Service ceases. Provisions that by
          their nature should survive (intellectual property, confidentiality,
          disclaimers, limitation of liability, and indemnification) remain in effect.
        </p>
      </>
    ),
  },
  {
    id: "governing-law",
    title: "14. Governing Law",
    content: (
      <p>
        These Terms are governed by the laws of the State of Delaware, United States,
        without regard to conflict of law principles. Disputes shall be resolved in the
        state or federal courts located in Delaware, and you consent to personal
        jurisdiction in those courts.
      </p>
    ),
  },
  {
    id: "contact",
    title: "15. Contact",
    content: (
      <>
        <p>For questions about these Terms:</p>
        <ul>
          <li>
            Email: <a href="mailto:legal@creatorops.io">legal@creatorops.io</a>
          </li>
          <li>
            Support: <a href="mailto:support@creatorops.io">support@creatorops.io</a>
          </li>
        </ul>
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPageShell
      title="Terms of Service"
      lastUpdated="July 1, 2026"
      sections={sections}
    />
  );
}
