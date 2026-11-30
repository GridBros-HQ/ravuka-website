export type Service = {
  slug: string;
  group: "Websites" | "Software" | "Design" | "Training" | "Support";
  title: string;
  summary: string;
  items: string[];
  audience: string;
  cta: "Request a quote" | "Book a session";
};

export const services: Service[] = [
  {
    slug: "websites",
    group: "Websites",
    title: "Websites and E-commerce",
    summary:
      "Business sites and online stores that load fast and work on every phone.",
    items: [
      "Business and corporate websites",
      "Online stores with carts, payments and orders",
      "Content you can update yourself",
      "Mobile-friendly, search-ready pages",
    ],
    audience: "Businesses, organisations and shops",
    cta: "Request a quote",
  },
  {
    slug: "portfolio-websites",
    group: "Websites",
    title: "Portfolio Websites",
    summary: "Personal sites that show your work and get you noticed.",
    items: [
      "Project showcase",
      "About and contact pages",
      "Mobile-friendly design",
      "Simple updates",
    ],
    audience: "Students, freelancers, creatives and professionals",
    cta: "Request a quote",
  },
  {
    slug: "landing-pages",
    group: "Websites",
    title: "Landing Pages and Funnels",
    summary: "Focused pages that turn campaign visitors into enquiries.",
    items: [
      "Single-purpose page design",
      "Sign-up or enquiry forms",
      "Fast loading",
      "Ready for ads and social links",
    ],
    audience: "Campaigns, product launches and events",
    cta: "Request a quote",
  },
  {
    slug: "custom-software",
    group: "Software",
    title: "Custom Software",
    summary: "Software built around how your organisation works.",
    items: [
      "Business management systems",
      "Dashboards",
      "Workflow automation",
      "Database-driven applications",
    ],
    audience:
      "Organisations with processes that off-the-shelf tools do not fit",
    cta: "Request a quote",
  },
  {
    slug: "mobile-apps",
    group: "Software",
    title: "Mobile Apps",
    summary:
      "Android and iPhone apps for your customers, staff or members.",
    items: [
      "App planning and design",
      "Android and iOS development",
      "Connection to your systems and payments",
      "Testing and release support",
    ],
    audience: "Businesses and startups",
    cta: "Request a quote",
  },
  {
    slug: "ai-automation",
    group: "Software",
    title: "AI and Automation",
    summary: "AI-powered tools and automation for business processes and data.",
    items: [
      "AI integrations",
      "Business process automation",
      "Intelligent assistants",
      "AI-powered business tools",
      "Data analysis solutions",
    ],
    audience: "Businesses and organisations",
    cta: "Request a quote",
  },
  {
    slug: "data-dashboards",
    group: "Software",
    title: "Data Dashboards and Analytics",
    summary: "Turn your numbers into clear dashboards for better decisions.",
    items: [
      "Data cleaning and connection",
      "Live dashboards",
      "Reports your team can read",
      "Training on how to use them",
    ],
    audience: "Teams that track sales, operations or performance",
    cta: "Request a quote",
  },
  {
    slug: "design",
    group: "Design",
    title: "UI/UX and Brand Design",
    summary:
      "Logos, brand identity, and clear designs for apps and websites.",
    items: [
      "Logo and brand identity",
      "Website and app screen design",
      "Design systems",
      "Prototypes before development",
    ],
    audience: "Startups, businesses and new brands",
    cta: "Request a quote",
  },
  {
    slug: "training",
    group: "Training",
    title: "Tech Training and Mentorship",
    summary:
      "Hands-on training in web development, software, and AI for students, teams, and organisations.",
    items: [
      "Student mentorship, including final-year project guidance (you stay the author: we guide, you build and present)",
      "Bootcamps and short courses in web development, software, and AI and automation",
      "Corporate and team training",
    ],
    audience: "University students first, then teams and organisations",
    cta: "Book a session",
  },
  {
    slug: "care-plans",
    group: "Support",
    title: "Hosting, Maintenance and Care Plans",
    summary: "Monthly support to keep your website or system running well.",
    items: [
      "Hosting and backups",
      "Updates and fixes",
      "Monitoring",
      "Monthly support retainers",
    ],
    audience: "Clients with a live website or system",
    cta: "Request a quote",
  },
  {
    slug: "seo-marketing",
    group: "Support",
    title: "SEO and Digital Marketing",
    summary: "Help customers find you on Google and social media.",
    items: [
      "Search setup and optimisation",
      "Content and social media support",
      "Campaign pages",
      "Performance reports",
    ],
    audience: "Businesses that want more enquiries",
    cta: "Request a quote",
  },
  {
    slug: "cybersecurity",
    group: "Support",
    title: "Cybersecurity and Audits",
    summary: "Find and fix weak points before attackers do.",
    items: [
      "Website and system security reviews",
      "Vulnerability reports with fixes",
      "Secure setup guidance",
      "Staff awareness",
    ],
    audience: "Organisations that handle customer or business data",
    cta: "Request a quote",
  },
  {
    slug: "consulting",
    group: "Support",
    title: "Software Consulting and Technical Support",
    summary:
      "Guidance and ongoing support for your software and infrastructure.",
    items: [
      "Software architecture",
      "System improvements",
      "Deployment and hosting",
      "Maintenance and technical support",
    ],
    audience: "Organisations planning or running technology projects",
    cta: "Request a quote",
  },
];
