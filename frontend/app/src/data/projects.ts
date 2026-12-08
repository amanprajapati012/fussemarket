// Placeholder portfolio entries - REPLACE with your real projects (client names, outcomes, images).
// `industry` should match a name used by the filter tabs on /portfolio.

export interface Project {
  slug: string;
  title: string;
  industry: string;
  service: string;
  summary: string;
  image?: string;
  tags: string[];
}

export const projects: Project[] = [
  { slug: "retail-commerce-platform", title: "Multi-channel commerce platform", industry: "E-Commerce", service: "Web Development", summary: "A fast storefront with unified inventory, payments and shipping integrations for a growing retail brand.", image: "/portfolio/commerce.jpg", tags: ["Next.js", "Payments", "Inventory"] },
  { slug: "patient-portal", title: "Patient engagement portal", industry: "Healthcare", service: "Product Development", summary: "Appointment booking, records access and secure messaging in one patient-friendly experience.", image: "/portfolio/healthcare.jpg", tags: ["Portal", "Security", "Mobile"] },
  { slug: "learning-platform", title: "Online learning platform", industry: "Education", service: "Web Development", summary: "Live classes, assessments and progress tracking for an education brand.", image: "/portfolio/learning.jpg", tags: ["LMS", "Streaming", "Analytics"] },
  { slug: "fleet-tracking", title: "Fleet and shipment tracking", industry: "Logistics", service: "Custom Software", summary: "Real-time visibility for dispatchers and customers with delivery confirmation.", image: "/portfolio/logistics.jpg", tags: ["Tracking", "Dashboards", "APIs"] },
  { slug: "property-portal", title: "Property listing portal", industry: "Real Estate", service: "Web Development", summary: "Map-based search, lead capture and CRM integration for a property business.", image: "/portfolio/property.jpg", tags: ["Search", "CRM", "Listings"] },
  { slug: "growth-marketing", title: "Search and social growth programme", industry: "Marketing", service: "Digital Marketing", summary: "Technical SEO, content and paid campaigns that improved qualified lead flow.", image: "/portfolio/marketing.jpg", tags: ["SEO", "Content", "Ads"] },
];
