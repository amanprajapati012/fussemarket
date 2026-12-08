// Content for Blog, Case Studies, Press Releases and Web Stories.
// Everything here is sample content written to make the pages complete -
// replace or extend it with your own. Nothing needs a database; add an entry and the page appears.

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  /** ISO date, e.g. 2026-11-18 */
  date: string;
  readTime: string;
  author: string;
  /** optional image path in /public, e.g. /blog/tech-stack.jpg */
  image?: string;
  blocks: Block[];
}

export interface CaseStudy extends Article {
  industry: string;
  services: string[];
  results: string[];
}

export interface Story {
  slug: string;
  title: string;
  category: string;
  slides: { heading: string; text: string }[];
}

const author = "Fusse Market Team";

export const blogs: Article[] = [
  {
    slug: "choosing-the-right-tech-stack",
    title: "How to choose the right tech stack for your web application",
    excerpt: "A practical way to pick technologies based on your product, team and growth plans rather than trends.",
    category: "Engineering",
    date: "2026-11-24",
    readTime: "5 min read",
    author,
    image: "/blog/tech-stack.jpg",
    blocks: [
      { type: "p", text: "Few early decisions shape a product as much as its technology stack. The wrong choice rarely fails immediately, it quietly slows hiring, raises costs and makes every new feature harder." },
      { type: "h2", text: "Start with the product, not the tool" },
      { type: "p", text: "Write down what the application must do in its first year: expected users, data volume, integrations, security needs and how quickly features must ship. A content-heavy marketing site and a real-time operations dashboard need very different foundations." },
      { type: "h2", text: "Questions worth answering" },
      { type: "ul", items: ["Can we hire or train people for this technology in our city?", "Is the ecosystem mature, with libraries and long-term support?", "How easily can it scale if usage grows tenfold?", "Does it integrate with the systems we already use?", "What will maintenance cost in year three?"] },
      { type: "h2", text: "Prefer boring where it counts" },
      { type: "p", text: "Use proven technologies for the core of the system and experiment at the edges. A well-understood framework, a reliable database and a clean API boundary usually beat an exciting but fragile architecture." },
      { type: "p", text: "If you are unsure, a short architecture review with an experienced team can save months later. That is exactly the kind of discovery work we do at the start of every project." },
    ],
  },
  {
    slug: "why-you-need-a-cloud-migration-plan",
    title: "Why every growing business needs a cloud migration plan",
    excerpt: "Moving to the cloud is easy to start and easy to get wrong. Here is how to plan it properly.",
    category: "Cloud",
    date: "2026-11-10",
    readTime: "6 min read",
    author,
    image: "/blog/cloud-migration.jpg",
    blocks: [
      { type: "p", text: "Many businesses move workloads to the cloud for flexibility and cost savings, then find the bill higher and the system more complex than expected. A plan prevents most of these surprises." },
      { type: "h2", text: "Assess before you move" },
      { type: "p", text: "List every application, its dependencies, data size and compliance needs. Some systems are ready to move as they are, some need changes, and a few should stay where they are." },
      { type: "h2", text: "Choose the right migration approach" },
      { type: "ul", items: ["Rehost: move as-is for speed", "Replatform: small changes to use managed services", "Refactor: redesign to be cloud-native", "Retire: switch off what you no longer need"] },
      { type: "h2", text: "Plan for security and cost" },
      { type: "p", text: "Define access controls, backups and monitoring before go-live. Set budgets and alerts so costs stay visible from the first month." },
      { type: "p", text: "Migrate in stages, test each one, and keep a rollback path. A calm, phased move beats a risky weekend cutover." },
    ],
  },
  {
    slug: "core-web-vitals-practical-guide",
    title: "Core Web Vitals: a practical guide to a faster website",
    excerpt: "What the metrics mean and the fixes that usually make the biggest difference.",
    category: "Web Development",
    date: "2026-10-28",
    readTime: "5 min read",
    author,
    image: "/blog/web-vitals.jpg",
    blocks: [
      { type: "p", text: "Speed affects user experience, conversions and search visibility. Core Web Vitals give a common language for measuring it." },
      { type: "h2", text: "The three metrics" },
      { type: "ul", items: ["Largest Contentful Paint: how quickly the main content appears", "Interaction to Next Paint: how quickly the page responds to input", "Cumulative Layout Shift: how stable the layout is while loading"] },
      { type: "h2", text: "Fixes that usually help" },
      { type: "p", text: "Compress and properly size images, serve modern formats, and load only the JavaScript a page needs. Reserve space for images and ads so content does not jump." },
      { type: "p", text: "Use caching and a CDN, and measure on real mid-range phones rather than only on a fast laptop. Improvements are easiest to keep when performance checks are part of your release process." },
    ],
  },
  {
    slug: "building-a-ci-cd-pipeline-teams-trust",
    title: "DevOps basics: building a CI/CD pipeline that teams trust",
    excerpt: "Automation only helps if people trust it. Here is how to design pipelines that earn that trust.",
    category: "DevOps",
    date: "2026-10-14",
    readTime: "6 min read",
    author,
    image: "/blog/cicd.jpg",
    blocks: [
      { type: "p", text: "A pipeline that is slow, flaky or mysterious quickly gets bypassed. A good one makes shipping boring in the best way." },
      { type: "h2", text: "Keep feedback fast" },
      { type: "p", text: "Developers should know within minutes whether a change is safe. Run quick checks first and heavier suites later, and cache dependencies." },
      { type: "h2", text: "Build in the essentials" },
      { type: "ul", items: ["Automated tests on every pull request", "Static analysis and dependency scanning", "Repeatable builds from a clean environment", "One-click deployment with an easy rollback", "Monitoring and alerts after release"] },
      { type: "h2", text: "Treat flaky tests as bugs" },
      { type: "p", text: "Intermittent failures teach teams to ignore red builds. Fix or remove them quickly so a failing pipeline always means something." },
    ],
  },
  {
    slug: "digital-marketing-priorities-for-growing-businesses",
    title: "Digital marketing priorities for growing businesses",
    excerpt: "Where to put your first marketing budget when you cannot do everything.",
    category: "Digital Marketing",
    date: "2026-09-30",
    readTime: "4 min read",
    author,
    image: "/blog/marketing.jpg",
    blocks: [
      { type: "p", text: "Marketing options multiply every year, but budgets and time do not. Focus on channels that match how your customers actually buy." },
      { type: "h2", text: "Start with the basics" },
      { type: "ul", items: ["A fast website that explains what you do clearly", "Google Business Profile and local search visibility", "Helpful content that answers real customer questions", "Simple lead capture and follow-up"] },
      { type: "h2", text: "Add paid and social carefully" },
      { type: "p", text: "Paid campaigns work best once your website converts. Test small, measure cost per qualified lead, and scale what works." },
      { type: "p", text: "Review results monthly and keep a short list of experiments. Steady improvement beats chasing every new trend." },
    ],
  },
  {
    slug: "manual-vs-automation-testing",
    title: "Manual vs automation testing: finding the right balance",
    excerpt: "Both have a place. Here is how to decide what to automate and what to keep human.",
    category: "Testing & QA",
    date: "2026-09-16",
    readTime: "5 min read",
    author,
    image: "/blog/testing.jpg",
    blocks: [
      { type: "p", text: "Automation is powerful but not a replacement for human judgement. The best quality strategies combine both." },
      { type: "h2", text: "Good candidates for automation" },
      { type: "ul", items: ["Regression checks on stable features", "API and integration tests", "Smoke tests on every deployment", "Repetitive data-heavy scenarios"] },
      { type: "h2", text: "Where manual testing shines" },
      { type: "p", text: "Exploratory testing, usability, visual polish and brand-new features benefit from a curious person using the product like a customer would." },
      { type: "p", text: "Start by automating the checks that hurt most when they break, and let testers spend the freed time exploring. Review the balance each quarter as the product evolves." },
    ],
  },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: "multi-channel-commerce-platform",
    title: "A faster, unified commerce platform for a growing retail brand",
    excerpt: "Connecting storefront, inventory and shipping into one reliable system.",
    category: "Case Study",
    industry: "E-Commerce",
    services: ["Web Development", "Integration", "Cloud"],
    date: "2026-11-05",
    readTime: "4 min read",
    author,
    image: "/portfolio/commerce.jpg",
    results: ["Faster page loads across the storefront", "One real-time view of stock and orders", "Smoother checkout on mobile devices", "A foundation ready for new sales channels"],
    blocks: [
      { type: "h2", text: "The challenge" },
      { type: "p", text: "The client sold through a website and marketplaces but managed stock and orders in separate tools. Pages were slow during sales and the team spent hours reconciling data by hand." },
      { type: "h2", text: "Our approach" },
      { type: "p", text: "We rebuilt the storefront on a modern, performance-first stack, integrated payments and shipping partners, and connected inventory so every channel read from one source of truth." },
      { type: "h2", text: "The outcome" },
      { type: "p", text: "The team now manages catalogue, stock and orders from a single dashboard, and the storefront stays responsive during campaigns." },
    ],
  },
  {
    slug: "patient-engagement-portal",
    title: "A secure patient portal that simplifies appointments and records",
    excerpt: "Giving patients and clinicians one clear, secure place to connect.",
    category: "Case Study",
    industry: "Healthcare",
    services: ["Product Development", "UI/UX", "Security"],
    date: "2026-10-12",
    readTime: "4 min read",
    author,
    image: "/portfolio/healthcare.jpg",
    results: ["Online appointment booking and reminders", "Secure access to visit summaries", "Reduced phone-based scheduling effort", "Role-based access for staff"],
    blocks: [
      { type: "h2", text: "The challenge" },
      { type: "p", text: "Appointments were booked by phone and records were hard for patients to access, creating missed visits and extra work for front-desk staff." },
      { type: "h2", text: "Our approach" },
      { type: "p", text: "We designed a simple web and mobile experience with booking, reminders and secure messaging, and added role-based permissions, encryption and audit logs from the start." },
      { type: "h2", text: "The outcome" },
      { type: "p", text: "Patients manage visits themselves, and the clinic team spends less time on scheduling and more on care." },
    ],
  },
  {
    slug: "fleet-and-shipment-tracking",
    title: "Real-time tracking that cut 'where is my order' calls",
    excerpt: "Live shipment visibility for dispatchers and customers.",
    category: "Case Study",
    industry: "Logistics",
    services: ["Custom Software", "Integration", "Mobile Apps"],
    date: "2026-09-22",
    readTime: "4 min read",
    author,
    image: "/portfolio/logistics.jpg",
    results: ["Live status for every shipment", "Driver app with delivery confirmation", "Customer notifications at key milestones", "SLA and on-time performance reporting"],
    blocks: [
      { type: "h2", text: "The challenge" },
      { type: "p", text: "Dispatchers relied on phone calls and spreadsheets, and customers had little visibility into where their shipments were." },
      { type: "h2", text: "Our approach" },
      { type: "p", text: "We built a tracking platform with a dispatcher dashboard, a driver app and automated customer updates, integrated with the client's existing systems." },
      { type: "h2", text: "The outcome" },
      { type: "p", text: "Operations and customers now see the same live information, and support teams handle fewer status enquiries." },
    ],
  },
  {
    slug: "online-learning-platform",
    title: "An engaging online learning platform built to scale",
    excerpt: "Live classes, assessments and progress tracking in one branded experience.",
    category: "Case Study",
    industry: "Education",
    services: ["Web Development", "Cloud", "UI/UX"],
    date: "2026-08-30",
    readTime: "4 min read",
    author,
    image: "/portfolio/learning.jpg",
    results: ["Live and recorded classes in one place", "Auto-graded assessments with analytics", "Student and parent dashboards", "Infrastructure that scales for large cohorts"],
    blocks: [
      { type: "h2", text: "The challenge" },
      { type: "p", text: "The client's classes ran across several unconnected tools, making it hard to track student progress or grow batch sizes." },
      { type: "h2", text: "Our approach" },
      { type: "p", text: "We created a single platform with course management, live sessions, assessments and dashboards, hosted on scalable cloud infrastructure." },
      { type: "h2", text: "The outcome" },
      { type: "p", text: "Students get a smoother learning experience and educators get clear insight into progress." },
    ],
  },
];

// Replace with your real announcements. Add more objects to this array to publish more.
export const pressReleases: Article[] = [
  {
    slug: "fusse-market-launches-new-website",
    title: "Fusse Market launches new website and expanded service portfolio",
    excerpt: "The new site brings software, cloud, marketing and support services together with dedicated industry pages.",
    category: "Press Release",
    date: "2026-12-01",
    readTime: "2 min read",
    author,
    blocks: [
      { type: "p", text: "Lucknow, India - Fusse Market, a technology and digital solutions company, today announced the launch of its new website, designed to help businesses explore its services, industry expertise and ways of working." },
      { type: "p", text: "The site organises the company's offerings across software and product development, IT infrastructure and cloud, digital marketing, testing and managed support, with dedicated pages for the industries it serves." },
      { type: "h2", text: "About Fusse Market" },
      { type: "p", text: "Fusse Market helps businesses grow through software development, cloud services, digital marketing and managed support, with offices in Lucknow, Mohali and Greater Noida." },
      { type: "p", text: "Media contact: fusemarket.fm@gmail.com" },
    ],
  },
];

export const webStories: Story[] = [
  {
    slug: "signs-you-need-a-new-website",
    title: "5 signs you need a new website",
    category: "Web Development",
    slides: [
      { heading: "Is your website holding you back?", text: "Five signs it may be time for a rebuild." },
      { heading: "1. It is slow", text: "If pages take several seconds to load, visitors leave before they see your offer." },
      { heading: "2. It is not mobile friendly", text: "Most visitors browse on phones. Tiny text and broken layouts cost enquiries." },
      { heading: "3. It is hard to update", text: "If every small change needs a developer, content quickly goes stale." },
      { heading: "4. It does not generate leads", text: "A website should guide visitors to contact, book or buy." },
      { heading: "5. It looks outdated", text: "Design shapes trust. Let's talk about a fresh start." },
    ],
  },
  {
    slug: "cloud-migration-in-four-steps",
    title: "Cloud migration in 4 steps",
    category: "Cloud",
    slides: [
      { heading: "Moving to the cloud?", text: "A simple four-step view." },
      { heading: "Step 1: Assess", text: "Inventory your applications, data and dependencies." },
      { heading: "Step 2: Plan", text: "Choose the right approach and set budgets and security rules." },
      { heading: "Step 3: Migrate", text: "Move in stages, testing each one with a rollback path." },
      { heading: "Step 4: Optimise", text: "Monitor performance and cost, then keep improving." },
    ],
  },
  {
    slug: "why-qa-matters",
    title: "Why QA matters",
    category: "Testing & QA",
    slides: [
      { heading: "Why does QA matter?", text: "Quality is cheaper to build in than to fix later." },
      { heading: "Catch issues early", text: "Bugs found before release cost far less to resolve." },
      { heading: "Protect your reputation", text: "A smooth product builds trust with every user." },
      { heading: "Release with confidence", text: "Automation and good process make shipping predictable." },
    ],
  },
];

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
