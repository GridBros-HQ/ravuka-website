// TODO: have a lawyer review all legal text before public launch.
export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  items?: string[];
};

export const legalLastUpdated = "25 November 2026";

export const privacyIntro =
  "This policy explains how GridBroz Technologies collects and uses personal information when you visit this website or send us a request.";

export const privacySections: LegalSection[] = [
  {
    heading: "Who we are",
    paragraphs: [
      'GridBroz Technologies ("GridBroz", "we", "us") is a software company based in Kenya. We are the data controller for the personal information described in this policy.',
    ],
  },
  {
    heading: "Information we collect",
    paragraphs: ["When you send a request through our contact form we collect:"],
    items: [
      "Your name",
      "Your email address",
      "Your phone number (optional)",
      "The service you are interested in",
      "The details of your message",
    ],
  },
  {
    heading: "Technical information",
    paragraphs: [
      "When you visit the site, our hosting provider may automatically record technical information such as your IP address, browser type and the pages requested. We also briefly use your IP address to limit repeated form submissions and prevent spam. We do not ask for payment details and the site has no user accounts.",
    ],
  },
  {
    heading: "How we use it",
    paragraphs: ["We use your information:"],
    items: [
      "To reply to your request and prepare a quotation",
      "To keep a record of our communication with you",
      "To protect the site against spam and misuse",
      "To meet our legal obligations",
    ],
  },
  {
    heading: "We do not sell your information",
    paragraphs: [
      "We do not sell your personal information and we do not use it for advertising.",
    ],
  },
  {
    heading: "Who we share it with",
    paragraphs: ["We use trusted service providers to run the site:"],
    items: [
      "Resend, which delivers contact form submissions to our email inbox",
      "Vercel, which hosts this website",
      "Our email service, where the requests we receive are stored",
    ],
  },
  {
    heading: "International processing",
    paragraphs: [
      "These providers may process information outside Kenya. We only share what is needed to provide their service, and we may disclose information if the law requires it.",
    ],
  },
  {
    heading: "How long we keep it",
    paragraphs: [
      "We keep contact form requests for up to 12 months after our last communication with you, unless we have entered into a project agreement with you, in which case we keep records for as long as needed for that agreement and our legal obligations. After that period we delete them.",
    ],
  },
  {
    heading: "Your rights",
    paragraphs: ["Under the Kenya Data Protection Act, 2019 you have the right to:"],
    items: [
      "Be informed about how your information is used",
      "Access the information we hold about you",
      "Object to the processing of your information",
      "Ask us to correct inaccurate information",
      "Ask us to delete your information",
    ],
  },
  {
    heading: "Using your rights",
    paragraphs: [
      "To use any of these rights, contact us using the details below. You also have the right to complain to the Office of the Data Protection Commissioner of Kenya.",
    ],
  },
  {
    heading: "Security",
    paragraphs: [
      "We use HTTPS and limit access to the requests we receive. No method of transmission over the internet is completely secure, so we cannot guarantee absolute security.",
    ],
  },
  {
    heading: "Cookies",
    paragraphs: [
      "Our Cookies page explains what the site stores in your browser.",
    ],
  },
  {
    heading: "Children",
    paragraphs: [
      "This website is intended for businesses and adults. We do not knowingly collect information from children under 18.",
    ],
  },
  {
    heading: "Changes to this policy",
    paragraphs: [
      "We may update this policy from time to time. The date at the top of this page shows when it was last updated.",
    ],
  },
];

export const termsIntro =
  "These terms apply to your use of the GridBroz Technologies website.";

export const termsSections: LegalSection[] = [
  {
    heading: "Using this website",
    paragraphs: [
      "By using this website you agree to these terms. If you do not agree, please do not use the site.",
    ],
  },
  {
    heading: "About our information",
    paragraphs: [
      "The website describes GridBroz Technologies and our products and services. GridBroz POS is currently in development, and the features shown are planned and may change. Nothing on this site is an offer that you can accept without a written agreement with us.",
    ],
  },
  {
    heading: "Quotation requests",
    paragraphs: [
      "Sending a request through the contact form does not create a contract. Any quotation, price or timeline is only binding once both parties have agreed to it in writing.",
    ],
  },
  {
    heading: "Acceptable use",
    paragraphs: ["When using this website you agree not to:"],
    items: [
      "Use the site unlawfully or to harm others",
      "Send spam, malicious code or false information through our forms",
      "Attempt to disrupt, probe or gain unauthorised access to the site or its systems",
      "Copy or scrape the site in a way that harms its operation",
    ],
  },
  {
    heading: "Intellectual property",
    paragraphs: [
      "The GridBroz name, logo, design and content on this site belong to GridBroz Technologies or are used with permission. You may not copy, reproduce or use them without our written permission, except for ordinary personal viewing and sharing of the link.",
    ],
  },
  {
    heading: "No guarantees",
    paragraphs: [
      "We work to keep the website accurate and available, but we provide it as is. We do not guarantee that it will always be available, error-free or complete.",
    ],
  },
  {
    heading: "Limitation of liability",
    paragraphs: [
      "To the extent allowed by Kenyan law, GridBroz Technologies is not liable for losses arising from your use of, or inability to use, this website. Nothing in these terms limits liability that cannot be limited by law.",
    ],
  },
  {
    heading: "Links to other sites",
    paragraphs: [
      "Links to other websites are provided for convenience. We are not responsible for their content or practices.",
    ],
  },
  {
    heading: "Governing law",
    paragraphs: [
      "These terms are governed by the laws of Kenya, and the courts of Kenya have jurisdiction over any dispute arising from them.",
    ],
  },
  {
    heading: "Changes to these terms",
    paragraphs: [
      "We may update these terms from time to time. Continued use of the site after an update means you accept the updated terms.",
    ],
  },
];

export const cookieIntro =
  "This page explains what this website stores in your browser.";

export const cookieSections: LegalSection[] = [
  {
    heading: "Our approach",
    paragraphs: [
      "GridBroz Technologies does not use cookies for advertising, tracking or analytics, and the site does not set cookies of its own.",
    ],
  },
  {
    heading: "What the site stores",
    paragraphs: [
      "To remember that you have already seen the welcome animation, the site saves a small flag in your browser's session storage. It stays on your device, is not sent to us, and is deleted when you close the tab or window.",
    ],
  },
  {
    heading: "Third parties",
    paragraphs: [
      "Fonts are served from our own website. Our hosting provider may record basic technical information when the site is requested, as described in our Privacy Policy.",
    ],
  },
  {
    heading: "If this changes",
    paragraphs: [
      "If we add analytics or other tools that use cookies, we will update this page and ask for your consent where the law requires it.",
    ],
  },
  {
    heading: "Managing storage",
    paragraphs: [
      "You can clear session storage and cookies at any time in your browser settings.",
    ],
  },
];
