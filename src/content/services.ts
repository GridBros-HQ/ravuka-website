export type Service = {
  slug: string;
  title: string;
  summary: string;
  items: string[];
};

export const services: Service[] = [
  {
    slug: "websites",
    title: "Website Development",
    summary: "Professional websites for businesses and organisations.",
    items: [
      "Business websites",
      "Corporate websites",
      "Portfolio websites",
      "Landing pages",
    ],
  },
  {
    slug: "ecommerce",
    title: "E-commerce Solutions",
    summary: "Online stores that manage products, carts, payments and orders.",
    items: [
      "Online stores",
      "Product management",
      "Shopping carts",
      "Online payments",
      "Order management",
    ],
  },
  {
    slug: "custom-software",
    title: "Custom Software Development",
    summary: "Software built around how your organisation works.",
    items: [
      "Business management systems",
      "Management dashboards",
      "Workflow automation",
      "Organisation-specific systems",
      "Database-driven applications",
    ],
  },
  {
    slug: "ai-automation",
    title: "AI and Automation",
    summary: "AI-powered tools and automation for business processes and data.",
    items: [
      "AI integrations",
      "Business process automation",
      "Intelligent assistants",
      "AI-powered business tools",
      "Data analysis solutions",
    ],
  },
  {
    slug: "consulting",
    title: "Software Consulting and Technical Support",
    summary:
      "Guidance and ongoing support for your software and infrastructure.",
    items: [
      "Software architecture",
      "System improvements",
      "Deployment and hosting",
      "Maintenance and technical support",
    ],
  },
];
