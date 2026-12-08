// Landing pages for the 4 service categories that the mega-menu links to.
// Titles / links come from navigation.ts, so only the copy lives here.

export interface ServiceCategory {
  slug: string;
  /** must match the group title in components/Header/navigation.ts */
  groupTitle: string;
  eyebrow: string;
  headline: string;
  accent: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
}

export const serviceCategories: ServiceCategory[] = [
  {
    slug: "software-product-development",
    groupTitle: "Software & Product Development",
    eyebrow: "Software & Product Development",
    headline: "Software and products",
    accent: "engineered to grow with you.",
    description:
      "From custom business software to market-ready digital products, our engineering teams design, build and scale applications that solve real problems.",
    metaTitle: "Software & Product Development Services",
    metaDescription:
      "Custom, enterprise, web, mobile and cloud application development plus end-to-end product engineering.",
  },
  {
    slug: "it-infrastructure-cloud",
    groupTitle: "IT Infrastructure & Cloud Services",
    eyebrow: "IT Infrastructure & Cloud",
    headline: "Infrastructure that is",
    accent: "reliable, secure and ready to scale.",
    description:
      "Plan, build, migrate and automate cloud, hybrid and on-premises environments with the right balance of cost, performance and control.",
    metaTitle: "IT Infrastructure & Cloud Services",
    metaDescription:
      "Cloud, hybrid and on-premises infrastructure, integration, migration and DevOps services.",
  },
  {
    slug: "testing-qa",
    groupTitle: "Testing & QA",
    eyebrow: "Testing & QA",
    headline: "Quality you can",
    accent: "release with confidence.",
    description:
      "Manual, automated and continuous testing that catches issues early, protects user experience and keeps your releases predictable.",
    metaTitle: "Testing & QA Services",
    metaDescription:
      "Manual testing, automation testing and continuous testing services for web, mobile and API products.",
  },
  {
    slug: "strategy-managed-support",
    groupTitle: "Strategy & Managed Support",
    eyebrow: "Strategy & Managed Support",
    headline: "Strategy and support that",
    accent: "keep your business moving.",
    description:
      "Technology consulting, digital transformation and managed support so your applications, infrastructure and customers are always taken care of.",
    metaTitle: "Strategy & Managed Support Services",
    metaDescription:
      "Digital transformation, business technology consulting, application, infrastructure and customer support.",
  },
];

// Short description for every service, keyed by its href.
export const serviceDescriptions: Record<string, string> = {
  "/services/custom-software-development": "Tailor-made software built around your workflows and goals.",
  "/services/enterprise-software-development": "Scalable, secure systems for complex enterprise operations.",
  "/services/product-development": "From idea and MVP to a market-ready, scalable product.",
  "/services/Web-Development": "Fast, modern web applications, portals and platforms.",
  "/services/App-Development": "Native and cross-platform apps for iOS and Android.",
  "/services/cloud-solution": "Cloud-native applications designed to scale on demand.",
  "/services/cloud-strategy-infrastructure-consulting": "Cloud strategy, architecture and managed infrastructure.",
  "/services/hybrid-infrastructure": "Connect cloud and on-premises systems into one environment.",
  "/services/on-premises-infrastructure": "Design, deploy and maintain data-centre infrastructure.",
  "/services/integration": "Connect applications and data across your business.",
  "/services/migration": "Move applications, data and workloads with minimal disruption.",
  "/services/DevOps": "CI/CD, automation and monitoring for faster, safer delivery.",
  "/services/manual-testing": "Exploratory and structured testing by experienced QA engineers.",
  "/services/automation-testing": "Automated suites that speed up regression and releases.",
  "/services/continuous-testing": "Testing built into your CI/CD pipeline on every change.",
  "/services/application-support-and-management": "Ongoing maintenance, monitoring and enhancement of applications.",
  "/services/it-infrastructure-support": "Proactive monitoring and support for your IT environment.",
  "/services/Customer-Support": "Responsive, well-trained customer support operations.",
  "/services/digital-transformation": "Modernise processes, tools and culture with a clear roadmap.",
  "/services/business-technology-consulting": "Technology advice aligned with your business goals.",
};
