export type MegaMenuItem = {
  title: string;
  href: string;
};

export type MegaMenuGroup = {
  title: string;
  href: string;
  items: MegaMenuItem[];
};

export type NavigationItem = {
  label: string;
  href: string;
  /** mega = left categories + right flyout, dropdown = simple list */
  layout?: "mega" | "dropdown";
  groups?: MegaMenuGroup[];
};

export const navigation: NavigationItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    layout: "mega",
    groups: [
      {
        title: "Software & Product Development",
        href: "/services/software-product-development",
        items: [
          { title: "Custom Software Development", href: "/services/custom-software-development" },
          { title: "Enterprise Software Development", href: "/services/enterprise-software-development" },
          { title: "Product Development", href: "/services/product-development" },
          { title: "Web Application Development", href: "/services/Web-Development" },
          { title: "Mobile Application Development", href: "/services/App-Development" },
          { title: "Cloud Application Development", href: "/services/cloud-solution" },
        ],
      },
      {
        title: "IT Infrastructure & Cloud Services",
        href: "/services/it-infrastructure-cloud",
        items: [
          { title: "Cloud Infrastructure", href: "/services/cloud-strategy-infrastructure-consulting" },
          { title: "Hybrid Infrastructure", href: "/services/hybrid-infrastructure" },
          { title: "On-Premises Infrastructure", href: "/services/on-premises-infrastructure" },
          { title: "Integration", href: "/services/integration" },
          { title: "Migration", href: "/services/migration" },
          { title: "DevOps", href: "/services/DevOps" },
        ],
      },
      {
        title: "Digital Marketing & Growth",
        href: "/services/marketing/digital-marketing",
        items: [
          { title: "Digital Marketing", href: "/services/marketing/digital-marketing" },
          { title: "Influencer Marketing", href: "/services/marketing/influencer-marketing" },
          { title: "Online Reputation Management", href: "/services/marketing/online-reputation-management" },
          { title: "Digital Consultation", href: "/services/marketing/digital-advisory-and-consultation" },
          { title: "Improved ROI", href: "/services/marketing/improved-roi" },
        ],
      },
      {
        title: "Testing & QA",
        href: "/services/testing-qa",
        items: [
          { title: "Manual Testing", href: "/services/manual-testing" },
          { title: "Automation Testing", href: "/services/automation-testing" },
          { title: "Continuous Testing", href: "/services/continuous-testing" },
        ],
      },
      {
        title: "Strategy & Managed Support",
        href: "/services/strategy-managed-support",
        items: [
          { title: "Application Support", href: "/services/application-support-and-management" },
          { title: "Infrastructure Support", href: "/services/it-infrastructure-support" },
          { title: "Customer Support", href: "/services/Customer-Support" },
          { title: "Digital Transformation", href: "/services/digital-transformation" },
          { title: "Business Technology Consulting", href: "/services/business-technology-consulting" },
        ],
      },
    ],
  },
  {
    label: "Solutions",
    href: "/solutions",
    layout: "dropdown",
    groups: [
      {
        title: "Solutions",
        href: "/solutions",
        items: [
          { title: "Workday", href: "/solutions/workday" },
          { title: "Salesforce", href: "/solutions/salesforce" },
          { title: "Zoho", href: "/solutions/zoho" },
          { title: "SAP", href: "/solutions/sap" },
          { title: "Data Solutions", href: "/solutions/data-solutions" },
          { title: "ERPNext", href: "/solutions/erpnext" },
          { title: "ServiceNow", href: "/solutions/servicenow" },
          { title: "AWS", href: "/solutions/aws-amazon-web-services" },
          { title: "Contract Consulting", href: "/solutions/contract-consulting" },
        ],
      },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    layout: "dropdown",
    groups: [
      {
        title: "Industries",
        href: "/industries",
        items: [
          { title: "E-Commerce", href: "/industries/e-commerce-solution" },
          { title: "Healthcare", href: "/industries/healthcare" },
          { title: "Banking & Finance", href: "/industries/banking-finance" },
          { title: "Education", href: "/industries/education" },
          { title: "Retail", href: "/industries/retail" },
          { title: "Manufacturing", href: "/industries/manufacturing" },
          { title: "Real Estate", href: "/industries/real-estate" },
          { title: "Logistics", href: "/industries/logistics" },
          { title: "Travel & Tourism", href: "/industries/travel-tourism" },
          { title: "Government", href: "/industries/government" },
        ],
      },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    layout: "dropdown",
    groups: [
      {
        title: "Resources",
        href: "/resources",
        items: [
          { title: "Blogs", href: "/blog" },
          { title: "Case Studies", href: "/case-study" },
          { title: "Web Stories", href: "/web-stories" },
          { title: "Press Release", href: "/press-release" },
        ],
      },
    ],
  },
  {
    label: "Company",
    href: "/company",
    layout: "dropdown",
    groups: [
      {
        title: "Company",
        href: "/company",
        items: [
          { title: "About Us", href: "/about" },
          { title: "Management Team", href: "/company/team/leadership" },
          { title: "Life at Fusse Market", href: "/company/life-at-fusse-market" },
          { title: "Clients & Portfolio", href: "/clients" },
          { title: "Careers", href: "/careers" },
          { title: "Brand Desk", href: "/company/brand-desk" },
        ],
      },
    ],
  },
];

// Techsaga ki tarah "Contact Us" last me alag link
export const standaloneNavigation = [
  { label: "Contact Us", href: "/contact" },
];

export default navigation;