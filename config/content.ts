import type { Faq, NavItem, ProcessStep, Project, Service } from "@/types";

export const navigation: NavItem[] = [
  { label: "Home", href: "/#top", id: "top" },
  { label: "Services", href: "/#services", id: "services" },
  { label: "Our Approach", href: "/#approach", id: "approach" },
  { label: "Work", href: "/#work", id: "work" },
  { label: "About", href: "/#about", id: "about" },
];

export const contactHref = "/#contact";

export const hero = {
  label: "AI. Automation. Marketing.",
  headline: ["The future", "doesn't wait."],
  highlight: ["Neither", "should you."],
  body: "We combine artificial intelligence, intelligent automation, and creative marketing to build smarter businesses and unlock new opportunities for growth.",
  primaryCta: "Make the Shift",
  secondaryCta: "Explore Our Services",
};

export const manifesto = {
  headline: { lead: "The old way is not the", accent: "only way." },
  paragraphs: [
    "Businesses don't need more complexity. They need smarter systems, better decisions, and technology that works for them.",
    "At OUTSHIFT, we connect creativity with intelligence to transform how businesses operate, market, and grow.",
  ],
};

export const services: Service[] = [
  {
    id: "ai-solutions",
    number: "01",
    title: "AI Solutions",
    summary: "Build intelligent solutions that solve real business challenges.",
    items: ["Custom AI Agents", "AI Chatbots", "AI Assistants", "Knowledge Base Systems", "AI Integration"],
    variant: "cobalt",
  },
  {
    id: "business-automation",
    number: "02",
    title: "Business Automation",
    summary: "Eliminate repetitive tasks and create connected workflows.",
    items: ["Workflow Automation", "n8n Automation", "API Integrations", "CRM Automation", "Operations Automation"],
    variant: "outline",
  },
  {
    id: "ai-marketing",
    number: "03",
    title: "AI Marketing",
    summary: "Make better marketing decisions with intelligent systems.",
    items: [
      "Performance Marketing",
      "AI-Powered Campaigns",
      "Marketing Analytics",
      "Audience Segmentation",
      "Campaign Optimization",
    ],
    variant: "carbon",
  },
  {
    id: "ai-creative-studio",
    number: "04",
    title: "AI Creative Studio",
    summary: "Create compelling content through creativity and intelligent technology.",
    items: ["AI Video Production", "Creative Campaigns", "AI Image Production", "Social Media Content", "Brand Visuals"],
    variant: "ice",
  },
  {
    id: "web-digital-experiences",
    number: "05",
    title: "Web & Digital Experiences",
    summary: "Build digital experiences designed for performance and growth.",
    items: ["Website Development", "Landing Pages", "Web Applications", "UI/UX Design", "Intelligent Digital Platforms"],
    variant: "white",
  },
  {
    id: "sales-automation",
    number: "06",
    title: "Sales Automation",
    summary: "Build smarter systems that help businesses capture and convert opportunities.",
    items: [
      "Lead Generation Systems",
      "Automated Follow-ups",
      "CRM Integrations",
      "Lead Qualification",
      "Sales Pipeline Automation",
    ],
    variant: "wide",
  },
];

export const serviceOptions = [
  ...services.map((s) => ({ value: s.id, label: s.title })),
  { value: "not-sure", label: "Not sure yet — help me decide" },
] as const;

export const budgetOptions = [
  { value: "under-5k", label: "Under $5,000" },
  { value: "5k-15k", label: "$5,000 – $15,000" },
  { value: "15k-50k", label: "$15,000 – $50,000" },
  { value: "50k-plus", label: "$50,000+" },
  { value: "undecided", label: "Not defined yet" },
] as const;

export const process: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description: "We understand your business, identify bottlenecks, and uncover opportunities.",
  },
  { number: "02", title: "Design", description: "We create a strategy tailored to your business goals." },
  { number: "03", title: "Build", description: "We develop, integrate, and implement intelligent solutions." },
  {
    number: "04",
    title: "Optimize",
    description: "We measure performance, refine workflows, and improve results.",
  },
];

export const impact = {
  headline: { lead: "Less manual.", accent: "More impact." },
  outcomes: [
    { title: "Reduce repetitive work.", detail: "Hand routine tasks to systems that run reliably in the background." },
    { title: "Improve operational efficiency.", detail: "Connect tools and data so work moves without manual hand-offs." },
    { title: "Create better customer experiences.", detail: "Respond faster and more consistently at every touchpoint." },
    { title: "Build scalable growth systems.", detail: "Put foundations in place that grow with your business, not against it." },
  ],
};

export const projects: Project[] = [
  {
    slug: "intelligent-sales-pipeline",
    index: "01",
    title: "Intelligent Sales Pipeline",
    label: "Concept Project",
    summary:
      "A connected pipeline that captures inbound leads from every channel, qualifies them with AI, and routes the right opportunities to the right people.",
    challenge:
      "Leads arrive through forms, messaging apps, and email, then wait in inboxes. Qualification is manual and inconsistent, follow-ups are forgotten, and nobody has a single view of the pipeline.",
    solution:
      "A unified intake layer feeds every lead into one workflow. An AI agent enriches and scores each enquiry against your ideal-customer criteria, writes it to the CRM, triggers a personalised follow-up sequence, and alerts the sales team when a lead is ready for a conversation.",
    highlights: [
      "Single intake for web, WhatsApp, and email leads",
      "AI qualification against your own criteria",
      "Automatic CRM records and task assignment",
      "Follow-up sequences that stop when a lead replies",
    ],
    technologies: ["n8n", "OpenAI API", "CRM API", "WhatsApp Business API", "Webhooks"],
    visual: "pipeline",
  },
  {
    slug: "ai-customer-support-system",
    index: "02",
    title: "AI Customer Support System",
    label: "Solution Demonstration",
    summary:
      "An AI assistant grounded in your own knowledge base that answers common questions instantly and hands complex conversations to your team with full context.",
    challenge:
      "Support teams repeat the same answers every day, response times grow with volume, and customers who reach out after hours wait until the next morning.",
    solution:
      "A retrieval-based assistant answers from approved documentation only, across website chat and messaging channels. When confidence is low or a customer asks for a person, the conversation is escalated to a human agent with a summary attached.",
    highlights: [
      "Answers grounded in approved company knowledge",
      "Available around the clock on web and messaging",
      "Human hand-off with conversation summary",
      "Insights on recurring questions to improve documentation",
    ],
    technologies: ["Vector Database", "LLM API", "Helpdesk Integration", "Next.js", "n8n"],
    visual: "support",
  },
  {
    slug: "automated-marketing-engine",
    index: "03",
    title: "Automated Marketing Engine",
    label: "Concept Project",
    summary:
      "A marketing system that turns audience data into segmented campaigns, produces on-brand creative variations, and reports performance in one place.",
    challenge:
      "Campaign data lives in separate ad platforms and spreadsheets. Reporting takes days, creative production is slow, and decisions are made on instinct rather than evidence.",
    solution:
      "Audience and campaign data is consolidated into a single reporting layer. AI-assisted segmentation informs targeting, a creative workflow produces brand-consistent variations for testing, and automated reports surface what to scale and what to stop.",
    highlights: [
      "Consolidated cross-channel reporting",
      "AI-assisted audience segmentation",
      "Brand-consistent creative variations for testing",
      "Scheduled insight reports for decision-makers",
    ],
    technologies: ["Ads Platform APIs", "Analytics Warehouse", "Generative Image Models", "Looker Studio", "n8n"],
    visual: "engine",
  },
];

export const about = {
  headline: { lead: "Not just another", accent: "agency." },
  paragraphs: [
    "OUTSHIFT is a creative technology agency built for businesses ready to move beyond traditional ways of working.",
    "We bring together marketing, artificial intelligence, automation, and digital experiences to create solutions that are not only creative but genuinely useful.",
  ],
  mission: "Our mission is simple: make technology work harder so businesses can grow smarter.",
  disciplines: ["Marketing", "Artificial Intelligence", "Automation", "Digital Experiences"],
};

export const faqs: Faq[] = [
  {
    question: "What does OUTSHIFT do?",
    answer:
      "OUTSHIFT is an AI and automation marketing agency. We design and build AI solutions, business and sales automation, AI-driven marketing, creative content, and high-performance websites — connected so they work as one system.",
  },
  {
    question: "How can AI help my business?",
    answer:
      "AI can answer customer questions instantly, qualify leads, summarise information, support better marketing decisions, and take repetitive work off your team. We start with your goals and only recommend AI where it adds real value.",
  },
  {
    question: "What business processes can you automate?",
    answer:
      "Common examples include lead capture and follow-up, CRM updates, customer support, appointment booking, reporting, data entry between tools, onboarding, and internal notifications. If a task is repetitive and rule-based, it is usually a strong candidate.",
  },
  {
    question: "Do I need technical knowledge to use your solutions?",
    answer:
      "No. We handle the technical design, build, and integration. You receive systems that fit how your team already works, along with documentation and a walkthrough so everyone is comfortable from day one.",
  },
  {
    question: "Can you integrate with my existing tools?",
    answer:
      "In most cases, yes. We connect CRMs, email platforms, messaging apps, spreadsheets, payment tools, and custom software through native integrations, APIs, and webhooks. We review your current stack during discovery.",
  },
  {
    question: "Do you offer customized solutions?",
    answer:
      "Yes. Every engagement is shaped around your business, processes, and goals. We don't sell one-size-fits-all packages — we design what you actually need.",
  },
  {
    question: "How do we get started?",
    answer:
      "Send us a message through the consultation form. We'll review your details, arrange a discovery conversation, and outline the opportunities and next steps we see for your business.",
  },
];

export const contact = {
  headline: { lead: "Ready to", accent: "make the shift?" },
  body: "Tell us where you want to go. We'll help you build a smarter way to get there.",
};
