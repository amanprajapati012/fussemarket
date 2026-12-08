import { site } from "./site";

export interface Opening {
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

// Edit/add roles here. Remove an item when the position is filled.
export const openings: Opening[] = [
  {
    slug: "frontend-developer",
    title: "Frontend Developer (React / Next.js)",
    department: "Engineering",
    location: "Lucknow",
    type: "Full-time",
    experience: "1 - 3 years",
    summary: "Build fast, accessible interfaces for client web applications and our own products.",
    responsibilities: ["Build responsive UIs with React, Next.js and Tailwind CSS", "Turn designs into polished, reusable components", "Work with backend teams on API integration", "Review code and improve performance"],
    requirements: ["Strong JavaScript / TypeScript and React skills", "Understanding of responsive design and accessibility", "Experience with Git and REST APIs", "Good communication and a learning mindset"],
  },
  {
    slug: "backend-developer",
    title: "Backend Developer (Node.js)",
    department: "Engineering",
    location: "Lucknow",
    type: "Full-time",
    experience: "1 - 3 years",
    summary: "Design secure, scalable APIs and services that power client platforms.",
    responsibilities: ["Develop REST APIs with Node.js, Express and MongoDB", "Design data models and authentication flows", "Integrate third-party services and payment gateways", "Write tests and monitor production systems"],
    requirements: ["Solid Node.js and database fundamentals", "Knowledge of authentication and API security", "Experience with cloud deployment is a plus", "Ability to work independently in a team"],
  },
  {
    slug: "ui-ux-designer",
    title: "UI/UX Designer",
    department: "Design",
    location: "Greater Noida",
    type: "Full-time",
    experience: "1 - 3 years",
    summary: "Create clear, attractive user experiences for web and mobile products.",
    responsibilities: ["Research users and map journeys", "Create wireframes, prototypes and design systems", "Collaborate with developers during build", "Run usability checks and iterate"],
    requirements: ["Portfolio showing UX thinking and UI craft", "Proficiency in Figma", "Understanding of accessibility basics", "Clear presentation skills"],
  },
  {
    slug: "digital-marketing-executive",
    title: "Digital Marketing Executive",
    department: "Marketing",
    location: "Mohali",
    type: "Full-time",
    experience: "1 - 2 years",
    summary: "Plan and run SEO, content and paid campaigns for clients and our own brand.",
    responsibilities: ["Execute SEO, social and paid campaigns", "Create and schedule content", "Track performance and prepare reports", "Research keywords and competitors"],
    requirements: ["Hands-on knowledge of SEO and Google Ads", "Good writing skills", "Familiarity with analytics tools", "Creative and data-driven approach"],
  },
  {
    slug: "qa-engineer",
    title: "QA Engineer",
    department: "Quality",
    location: "Lucknow",
    type: "Full-time",
    experience: "1 - 3 years",
    summary: "Make sure every release meets quality standards across web, mobile and APIs.",
    responsibilities: ["Write and run test cases", "Report and track defects clearly", "Build basic automation suites", "Test APIs and performance"],
    requirements: ["Understanding of testing methods", "Experience with tools like Postman or Selenium", "Attention to detail", "Clear written communication"],
  },
  {
    slug: "business-development-executive",
    title: "Business Development Executive",
    department: "Sales",
    location: "Greater Noida",
    type: "Full-time",
    experience: "1 - 3 years",
    summary: "Build relationships with prospective clients and help them find the right technology solution.",
    responsibilities: ["Generate and qualify leads", "Understand client needs and prepare proposals", "Coordinate with delivery teams", "Maintain CRM records"],
    requirements: ["Strong communication and negotiation", "Interest in technology services", "Self-motivated and organised", "Experience in IT services sales is a plus"],
  },
];

export const careersEmail = site.email;
export function applyHref(role: Opening) {
  return `mailto:${careersEmail}?subject=${encodeURIComponent(`Application: ${role.title}`)}`;
}
