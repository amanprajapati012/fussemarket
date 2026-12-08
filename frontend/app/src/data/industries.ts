import { BriefcaseBusiness, Building2, Clapperboard, Code2, Factory, Flag, GraduationCap, HeartPulse, Landmark, Plane, Scale, ShoppingBag, ShoppingCart, Truck, type LucideIcon } from "lucide-react";

export interface Industry {
  slug: string;
  name: string;
  short: string;
  href: string;
  /** Put the matching image in /public/sector/ */
  image: string;
  icon: LucideIcon;
}

export const industries: Industry[] = [
  { slug: "e-commerce-solution", name: "E-Commerce", short: "Storefronts, marketplaces and checkout flows built to convert and scale.", href: "/industries/e-commerce-solution", image: "/sector/retail & e-commerce.jpg", icon: ShoppingCart },
  { slug: "healthcare", name: "Healthcare", short: "Secure patient-centric platforms that connect care teams and patients.", href: "/industries/healthcare", image: "/sector/healthcare.jpg", icon: HeartPulse },
  { slug: "banking-finance", name: "Banking & Finance", short: "Secure, scalable fintech platforms built on trust and performance.", href: "/industries/banking-finance", image: "/sector/banking.jpg", icon: Landmark },
  { slug: "education", name: "Education", short: "Engaging learning platforms for institutions, educators and students.", href: "/industries/education", image: "/sector/education.jpg", icon: GraduationCap },
  { slug: "retail", name: "Retail", short: "Omnichannel retail and consumer-goods systems that connect stores and customers.", href: "/industries/retail", image: "/sector/retail & e-commerce.jpg", icon: ShoppingBag },
  { slug: "manufacturing", name: "Manufacturing", short: "Connected systems that improve visibility and efficiency across production.", href: "/industries/manufacturing", image: "/sector/Manufacturing.jpg", icon: Factory },
  { slug: "real-estate", name: "Real Estate", short: "Property platforms and CRM systems that simplify listing, leads and deals.", href: "/industries/real-estate", image: "/sector/Real-Estate.jpg", icon: Building2 },
  { slug: "logistics", name: "Logistics", short: "Tracking, fleet and warehouse systems for efficient, visible supply chains.", href: "/industries/logistics", image: "/sector/logistic.jpg", icon: Truck },
  { slug: "travel-tourism", name: "Travel & Tourism", short: "Booking engines and travel apps that make discovery and booking effortless.", href: "/industries/travel-tourism", image: "/sector/Travel & Hospitality.jpg", icon: Plane },
  { slug: "government", name: "Government", short: "Secure, accessible digital services for public institutions and citizens.", href: "/industries/government", image: "/sector/government.jpg", icon: Flag },
  { slug: "legal", name: "Legal", short: "Client portals and workflow tools for modern legal practices.", href: "/industries/legal", image: "/sector/legal.jpg", icon: Scale },
  { slug: "consulting", name: "Consulting", short: "Platforms that help consulting firms deliver expertise at scale.", href: "/industries/consulting", image: "/sector/consulting.jpg", icon: BriefcaseBusiness },
  { slug: "media-entertainment", name: "Media & Entertainment", short: "Content and audience platforms for publishers, studios and creators.", href: "/industries/media-entertainment", image: "/sector/Media.jpg", icon: Clapperboard },
  { slug: "it-saas", name: "IT & SaaS", short: "High-performance products and platforms for technology companies.", href: "/industries/it-saas", image: "/sector/It & Saas.jpg", icon: Code2 },
];

export function getRelatedIndustries(current: string, count = 4): Industry[] {
  const index = industries.findIndex((item) => item.slug === current);
  const start = index === -1 ? 0 : index + 1;
  return Array.from({ length: count }, (_, i) => industries[(start + i) % industries.length]);
}
