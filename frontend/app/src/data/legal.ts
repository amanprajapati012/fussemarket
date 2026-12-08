import { site } from "./site";

export interface LegalSection {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface LegalDocument {
  eyebrow: string;
  title: string;
  description: string;
  updated: string;
  sections: LegalSection[];
}

const contactSection: LegalSection = {
  title: "Contact us",
  paragraphs: [
    `If you have any questions about this document, contact ${site.name} at ${site.email} or ${site.phone}. Our office is at ${site.hq}.`,
  ],
};

export const privacyPolicy: LegalDocument = {
  eyebrow: "Legal",
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects your information.`,
  updated: "December 2026",
  sections: [
    {
      title: "Information we collect",
      paragraphs: [
        "We collect information you give us directly, such as your name, email address, phone number and the details you include when you contact us, request a consultation or apply for a job.",
        "We also collect limited technical data automatically, such as browser type, device information, pages visited and approximate location, to keep the website secure and improve it.",
      ],
    },
    {
      title: "How we use your information",
      bullets: [
        "To respond to enquiries and provide the services you request",
        "To send proposals, project updates and service communications",
        "To improve our website, services and user experience",
        "To protect against fraud, abuse and security incidents",
        "To meet legal and contractual obligations",
      ],
    },
    {
      title: "Cookies and analytics",
      paragraphs: [
        "We may use cookies and similar technologies to remember preferences and understand how visitors use the site. You can control cookies through your browser settings; disabling them may affect some features.",
      ],
    },
    {
      title: "Sharing your information",
      paragraphs: [
        "We do not sell your personal information. We may share it with trusted service providers who help us operate the website and deliver services, and when required by law. These providers are expected to protect your data and use it only for the agreed purpose.",
      ],
    },
    {
      title: "Data retention and security",
      paragraphs: [
        "We keep personal information only as long as needed for the purposes described here or as required by law. We use reasonable technical and organisational measures to protect it, but no method of transmission or storage is completely secure.",
      ],
    },
    {
      title: "Your choices and rights",
      paragraphs: [
        "You may request access to, correction of or deletion of your personal information, and you may opt out of marketing messages at any time by contacting us.",
      ],
    },
    {
      title: "Changes to this policy",
      paragraphs: [
        "We may update this policy from time to time. The latest version will always be available on this page with the updated date.",
      ],
    },
    contactSection,
  ],
};

export const terms: LegalDocument = {
  eyebrow: "Legal",
  title: "Terms & Conditions",
  description: `The terms that apply when you use the ${site.name} website and services.`,
  updated: "December 2026",
  sections: [
    {
      title: "Acceptance of terms",
      paragraphs: [
        `By accessing this website or engaging ${site.name}, you agree to these terms. If you do not agree, please do not use the website.`,
      ],
    },
    {
      title: "Services",
      paragraphs: [
        "The scope, timeline, deliverables and fees for any project are defined in a written proposal, statement of work or agreement. In case of conflict, that signed document takes priority over these general terms.",
      ],
    },
    {
      title: "Payments",
      bullets: [
        "Fees and payment milestones are listed in the applicable proposal or invoice",
        "Invoices are payable within the period stated on the invoice",
        "Delayed payments may pause work until the balance is cleared",
      ],
    },
    {
      title: "Client responsibilities",
      paragraphs: [
        "Clients agree to provide timely feedback, content, access and approvals needed for the work. Delays on the client side may affect timelines and cost.",
      ],
    },
    {
      title: "Intellectual property",
      paragraphs: [
        "Unless the agreement says otherwise, ownership of final deliverables transfers to the client after full payment. We keep ownership of our pre-existing tools, frameworks and know-how, and may reuse general learnings that do not include client confidential information.",
      ],
    },
    {
      title: "Confidentiality",
      paragraphs: [
        "Both parties agree to keep each other's confidential information private and use it only for the project. We are happy to sign a separate non-disclosure agreement on request.",
      ],
    },
    {
      title: "Limitation of liability",
      paragraphs: [
        `To the extent permitted by law, ${site.name} is not liable for indirect or consequential losses, and total liability is limited to the fees paid for the service giving rise to the claim.`,
      ],
    },
    {
      title: "Website use",
      paragraphs: [
        "Website content is provided for general information. You agree not to misuse the site, attempt unauthorised access or interfere with its operation.",
      ],
    },
    {
      title: "Governing law",
      paragraphs: [
        "These terms are governed by the laws of India. Disputes will be subject to the jurisdiction of the courts in Lucknow, Uttar Pradesh.",
      ],
    },
    contactSection,
  ],
};

export const refundPolicy: LegalDocument = {
  eyebrow: "Legal",
  title: "Cancellation & Refund Policy",
  description: `How cancellations and refunds work for ${site.name} services.`,
  updated: "December 2026",
  sections: [
    {
      title: "Cancelling a project",
      paragraphs: [
        "You may cancel a project by writing to us. Work completed up to the cancellation date, and any non-recoverable third-party costs we have already paid on your behalf, will be billed.",
      ],
    },
    {
      title: "Refund eligibility",
      bullets: [
        "Advance payments for work that has not started are refundable, less any administrative or third-party costs",
        "Payments for completed milestones and delivered work are non-refundable",
        "Domain, hosting, licence and similar third-party purchases are non-refundable once purchased",
      ],
    },
    {
      title: "Recurring services",
      paragraphs: [
        "Managed support, maintenance and marketing retainers can be cancelled with the notice period stated in your agreement. Fees already billed for the current period are not refunded.",
      ],
    },
    {
      title: "Refund timeline",
      paragraphs: [
        "Approved refunds are processed to the original payment method within 7 to 10 working days.",
      ],
    },
    {
      title: "Disputes",
      paragraphs: [
        "If you are unhappy with a deliverable, tell us within 7 days of delivery and we will work with you to fix valid issues before any refund is considered.",
      ],
    },
    contactSection,
  ],
};
