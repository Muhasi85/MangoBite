// ─────────────────────────────────────────────────────────────────────────────
// Detailed "Know More" content for Investor Zone topics.
//
// Each key matches the slug used in agencyContent.js (sap, smart-class,
// ai-agent, erp-software) and powers the dedicated /agency/:slug/about page.
//
// Content researched from public sources (SAP.com, industry guides, EdTech
// providers, enterprise-AI reports). Edit freely — this is your source of truth
// for the long-form detail pages.
// ─────────────────────────────────────────────────────────────────────────────

export const agencyDetail = {
  // ───────────────────────────────────────────────────────────── SAP ─────────
  sap: {
    hero: {
      eyebrow: "Enterprise Resource Planning",
      title: "Everything You Need to Know About SAP",
      subtitle:
        "The world's leading ERP platform, trusted by Fortune 500 enterprises and growing SMEs to run finance, supply chain, HR, and operations on one real-time system.",
    },

    overview: {
      heading: "What exactly is SAP?",
      paragraphs: [
        "SAP stands for Systems, Applications, and Products in Data Processing. Founded in Germany in 1972 by five former IBM engineers, it has grown into the world's largest provider of enterprise resource planning (ERP) software — today serving more than 400,000 customers across over 180 countries. SAP integrates every core business function — finance, procurement, manufacturing, sales, and human resources — into a single unified platform so data flows seamlessly across the organisation.",
        "Today SAP's ecosystem is built around SAP S/4HANA, its flagship in-memory ERP suite launched in 2015. Running on the SAP HANA database, it delivers real-time analytics across millions of transactions, with AI, automation, and multi-cloud flexibility at its core. For smaller and growing businesses, SAP Business One offers the same modular philosophy at an accessible scale.",
        "Because each SAP module focuses on a specific area but shares one central data repository, businesses get a single source of truth. A sale recorded in one module instantly updates inventory, finance, and reporting everywhere else — eliminating the silos and manual reconciliation that slow traditional organisations down.",
      ],
    },

    sections: [
      {
        heading: "Core SAP Modules",
        items: [
          {
            title: "FI — Financial Accounting",
            desc: "General ledger, accounts payable and receivable, asset accounting, and statutory financial reporting in real time across multiple geographies and currencies.",
          },
          {
            title: "CO — Controlling",
            desc: "Cost-centre accounting, profitability analysis, and internal-order tracking that let finance teams measure operational performance with precision.",
          },
          {
            title: "MM — Materials Management",
            desc: "End-to-end procurement, inventory control, and warehouse operations, tightly integrated with finance and production planning.",
          },
          {
            title: "SD — Sales & Distribution",
            desc: "Order management, dynamic pricing, shipping, billing, and customer relationship handling across global sales channels.",
          },
          {
            title: "PP — Production Planning",
            desc: "Manufacturing schedules, bill-of-materials management, capacity planning, and shop-floor execution for discrete and process industries.",
          },
          {
            title: "HR / HCM — Human Capital",
            desc: "The full employee lifecycle — recruitment, onboarding, payroll, talent development, and performance management — in one suite.",
          },
        ],
      },
    ],

    benefits: {
      heading: "Why Businesses Choose SAP",
      items: [
        "Operational efficiency — automates core processes, cutting manual work and minimising errors.",
        "Real-time insight — in-memory HANA computing delivers instant analytics across the whole business.",
        "Total visibility — every department's data is accessible from one place for faster, better decisions.",
        "Global compliance — localisations for 180+ countries cover taxes, currencies, languages, and regulations.",
        "Scalability — the same modular architecture serves a 50-person SME and a 50,000-employee enterprise.",
        "Future-ready — continuous innovation through S/4HANA cloud, AI-powered analytics, and multi-cloud integration.",
      ],
    },

    useCases: {
      heading: "Who Uses SAP?",
      items: [
        { sector: "Manufacturing", detail: "Discrete & process production, supply chain, and shop-floor control." },
        { sector: "Retail", detail: "Omnichannel commerce, pricing, and inventory across stores and online." },
        { sector: "Healthcare", detail: "Patient and provider workflows with strict compliance requirements." },
        { sector: "Education", detail: "Campus ERP, student lifecycle, and institutional finance management." },
      ],
    },

    cta: {
      heading: "Ready to explore SAP for your business?",
      body: "Get an implementation brochure with a roadmap and cost estimate, or book a 1-on-1 consultation to plan module selection and migration.",
    },
  },

  // ──────────────────────────────────────────────────────── Smart Class ──────
  "smart-class": {
    hero: {
      eyebrow: "EdTech · Interactive Learning",
      title: "Everything You Need to Know About Smart Class",
      subtitle:
        "An integrated digital learning solution that brings interactive content, multimedia lessons, and real-time assessment into the modern classroom.",
    },

    overview: {
      heading: "What exactly is a Smart Class?",
      paragraphs: [
        "A Smart Class replaces the traditional chalk-and-board model with interactive digital boards, projectors, touchscreens, and curated educational content. Lessons come alive through high-definition video, 3D models, and interactive animations that help students grasp complex topics far more easily than static textbooks.",
        "Smart Class content is aligned to Indian curricula — CBSE, ICSE, and State Boards — and supports the goals of the National Education Policy (NEP) 2020, which emphasises skill-based and experiential learning. Multilingual support means students across different regions can learn complex ideas in the language they're most comfortable with.",
        "Beyond content delivery, Smart Class empowers teachers with ready-made lesson plans, instant question-paper generation, and real-time assessment tools. Teachers can grade tests immediately, track each student's progress, and offer personalised support exactly where it's needed.",
      ],
    },

    sections: [
      {
        heading: "Key Features",
        items: [
          {
            title: "Interactive Whiteboards",
            desc: "Touch-enabled boards that turn every lesson into an interactive experience — annotate, zoom, save, and replay any moment of the class.",
          },
          {
            title: "Digital Content Library",
            desc: "Thousands of video lessons, 3D animations, and interactive simulations mapped grade-by-grade to the curriculum.",
          },
          {
            title: "Live Assessments",
            desc: "Instant quizzes, polls, and graded tests with auto-evaluation and detailed performance reports for every student.",
          },
          {
            title: "Personalised Learning",
            desc: "Adaptive tools let every student learn at their own pace, while teachers receive real-time progress insights.",
          },
          {
            title: "Collaborative Tools",
            desc: "Shared documents, group quizzes, and virtual whiteboards build teamwork and communication skills.",
          },
          {
            title: "Multilingual Support",
            desc: "Curriculum content available in multiple languages so learners everywhere can study comfortably.",
          },
        ],
      },
    ],

    benefits: {
      heading: "Why Schools Adopt Smart Class",
      items: [
        "Higher engagement — visuals, animations, and interactivity make lessons memorable and fun.",
        "Better outcomes — visual learning improves comprehension and retention of difficult concepts.",
        "Teacher empowerment — pre-built lesson plans and instant grading free teachers to focus on mentorship.",
        "Real-time feedback — quizzes and polls give students instant insight into their strengths and gaps.",
        "Inclusive learning — supports visual, auditory, and kinesthetic styles for every kind of learner.",
        "NEP 2020 aligned — built around India's modern, skill-first education framework.",
      ],
    },

    useCases: {
      heading: "Who Benefits from Smart Class?",
      items: [
        { sector: "CBSE & ICSE Schools", detail: "Modernising classrooms with curriculum-aligned digital learning." },
        { sector: "State Board Schools", detail: "Affordable smart-class setups with regional-language content." },
        { sector: "Private Schools", detail: "Gaining a competitive edge through digital infrastructure." },
        { sector: "International Schools", detail: "Advanced smart-class and e-learning integration." },
      ],
    },

    cta: {
      heading: "Ready to bring Smart Class to your school?",
      body: "Request a setup brochure covering infrastructure, content, and training — or book a consultation to design a package for your school's size and budget.",
    },
  },

  // ───────────────────────────────────────────────────────────── AI Agent ────
  "ai-agent": {
    hero: {
      eyebrow: "Intelligent Automation",
      title: "Everything You Need to Know About AI Agents",
      subtitle:
        "Autonomous software systems that reason, decide, and act on your behalf — handling complex, multi-step work end-to-end so your team can focus on what matters.",
    },

    overview: {
      heading: "What exactly is an AI Agent?",
      paragraphs: [
        "An AI Agent is an autonomous software system that uses artificial intelligence to perform tasks, make decisions, and interact with users or other systems without constant human input. Unlike a simple chatbot that only responds to queries, an agent takes action — it processes purchase orders, qualifies leads, schedules meetings, and completes entire workflows.",
        "What separates agents from traditional automation is intelligence. Where rule-based bots follow rigid scripts, AI agents combine reasoning, memory, and real-time decision-making. They break complex tasks into sequential steps, adapt to changing conditions, handle exceptions, and connect to your existing tools — CRMs, ERPs, databases, and APIs — to execute work across systems.",
        "In 2025, AI agents have moved from experimental pilots into production. Enterprises now deploy them for invoice processing, employee onboarding, loan management, IT helpdesk support, and more — anywhere there is repetitive, data-heavy, multi-step work to be done reliably and at scale.",
      ],
    },

    sections: [
      {
        heading: "What AI Agents Can Do",
        items: [
          {
            title: "Conversational AI",
            desc: "Natural-language chatbots and voice agents that handle customer queries with human-like understanding, around the clock.",
          },
          {
            title: "Document Processing",
            desc: "Extract, classify, and route information from invoices, contracts, emails, and forms automatically.",
          },
          {
            title: "Workflow Automation",
            desc: "Orchestrate multi-step business processes — approvals, escalations, scheduling — without human intervention.",
          },
          {
            title: "Autonomous Decision-Making",
            desc: "Evaluate context and choose appropriate actions based on real business logic, not fixed rules.",
          },
          {
            title: "Tool & API Orchestration",
            desc: "Connect to CRMs, ERPs, databases, and external services to execute complete workflows across systems.",
          },
          {
            title: "Multi-Step Reasoning",
            desc: "Break down complex goals into steps and adapt the plan based on intermediate results.",
          },
        ],
      },
    ],

    benefits: {
      heading: "Why Businesses Deploy AI Agents",
      items: [
        "24/7 availability — agents don't sleep, get overloaded, or miss a message; processes keep moving around the clock.",
        "Cost reduction — automating repetitive, data-heavy work significantly lowers operational costs.",
        "Consistent accuracy — agents complete tasks the same way every time, removing costly manual errors.",
        "Scalability — a single agent can handle hundreds of tasks simultaneously as demand grows.",
        "Faster operations — multi-step workflows that took days can be completed in hours.",
        "Higher-value focus — teams are freed from routine work to focus on strategy and creative problem-solving.",
      ],
    },

    useCases: {
      heading: "Where AI Agents Are Used",
      items: [
        { sector: "Customer Support", detail: "Resolving queries and tickets with human-like understanding." },
        { sector: "Finance", detail: "Invoice processing, fraud detection, and touchless operations." },
        { sector: "Human Resources", detail: "Employee onboarding and answering internal HR questions." },
        { sector: "Operations", detail: "Inventory monitoring, logistics routing, and procurement." },
      ],
    },

    cta: {
      heading: "Ready to put AI Agents to work?",
      body: "Get a brochure outlining agent capabilities and integration options, or book a consultation to map the right automation for your workflows.",
    },
  },

  // ──────────────────────────────────────────────────────── ERP Software ─────
  "erp-software": {
    hero: {
      eyebrow: "End-to-End ERP",
      title: "Everything You Need to Know About ERP Software",
      subtitle:
        "One unified system that integrates accounting, inventory, sales, HR, and procurement — with real-time data and automated workflows at any scale.",
    },

    overview: {
      heading: "What exactly is ERP Software?",
      paragraphs: [
        "Enterprise Resource Planning (ERP) software integrates every core business function — accounting, inventory, sales, human resources, and procurement — into a single unified system. Instead of running disconnected tools that each hold their own data, ERP gives the whole organisation one shared, real-time view of operations.",
        "The result is automated workflows and centralised reporting that let a business operate efficiently at any scale, from a 50-person SME to a 50,000-employee enterprise. When a transaction happens anywhere in the system, every related module updates instantly — so finance, inventory, and management always work from the same accurate numbers.",
        "Modern ERP is increasingly cloud-based and intelligent. AI now automates routine tasks like data entry and inventory management, predictive analytics forecast trends, and IoT integration feeds real-time data from connected devices — especially valuable in manufacturing and logistics.",
      ],
    },

    sections: [
      {
        heading: "Core ERP Capabilities",
        items: [
          {
            title: "Financial Management",
            desc: "General ledger, AP/AR, fixed assets, tax compliance, and consolidated reporting across multi-entity operations.",
          },
          {
            title: "Inventory & Supply Chain",
            desc: "Real-time stock visibility, demand forecasting, supplier management, and warehouse optimisation.",
          },
          {
            title: "Sales & CRM",
            desc: "A lead-to-cash pipeline with quotes, orders, billing, and customer service tightly integrated.",
          },
          {
            title: "Human Resources",
            desc: "Payroll, recruitment, attendance, and performance management for the full employee lifecycle.",
          },
          {
            title: "Procurement",
            desc: "Purchase requisitions, approvals, vendor management, and spend control in one place.",
          },
          {
            title: "Analytics & Reporting",
            desc: "Real-time dashboards and predictive insights that turn data into faster, smarter decisions.",
          },
        ],
      },
    ],

    benefits: {
      heading: "Why Businesses Implement ERP",
      items: [
        "Streamlined operations — integrated functions ensure smooth, consistent workflows across departments.",
        "Better decisions — real-time, centralised data supports fast and informed decision-making.",
        "Cost efficiency — automation and a single data source reduce operational and IT costs.",
        "Total visibility — leaders get full access to every important process across the business.",
        "Scalability — the system grows with the business, adapting to increasing complexity.",
        "Compliance & control — standardised processes help enforce financial and legal controls.",
      ],
    },

    useCases: {
      heading: "Who Uses ERP Software?",
      items: [
        { sector: "Manufacturing", detail: "Production planning, BOM, and supply-chain coordination." },
        { sector: "Retail & Distribution", detail: "Inventory, omnichannel sales, and order fulfilment." },
        { sector: "Construction", detail: "Project timelines, budgets, and resource management." },
        { sector: "SMEs to Enterprises", detail: "Scalable operations from small teams to global organisations." },
      ],
    },

    cta: {
      heading: "Ready to unify your business with ERP?",
      body: "Get an implementation brochure with a roadmap and cost estimate, or book a consultation to plan the right modules and rollout for your business.",
    },
  },
}
