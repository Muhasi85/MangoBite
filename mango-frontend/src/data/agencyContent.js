// ============================================================================
// AGENCY CONTENT
// ----------------------------------------------------------------------------
// Content shape used by the /agency/:slug page (see src/pages/AgencyPage.jsx).
//
// Real-content agencies (sourced from their official websites):
//   • MSV Technology     — https://msvtechnologies.co.in/
//   • Vibesys            — https://vibesys.in/
//   • ZUSA Technologies  — https://www.zusatechnologies.in/
//   • Infotroz Solutions — https://infotrozsolutions.com/
//
// Investor Zone content pages (educational + sales pages, same template):
//   • SAP, Smart Class, AI Agent, ERP Software
//
// Each entry optionally has `parent` — used by the breadcrumb so /agency/sap
// reads "Home → Investor Zone → SAP" while /agency/vibesys reads
// "Home → Digital Marketing → Vibesys".
// ============================================================================

import msvLogo from "../assets/MSV.png";
import vibesysLogo from "../assets/Vibesys.png";
import zusaLogo from "../assets/Zusa.png";
import infotrozLogo from "../assets/Infotroz.png";

// ─── MSV Technology product images ───────────────────────────────────────────
import msvDmImage from "../assets/msv-technology/digital-marketing.png";
import msvSeoImage from "../assets/msv-technology/seo.png";
import msvContentImage from "../assets/msv-technology/content-strategy.png";
import msvEmailImage from "../assets/msv-technology/email-marketing.png";

// ─── MSV Technology — Digital Marketing gallery (5 sub-images) ──────────────
import msvDmGallery1 from "../assets/msv-technology/digital-marketing/1.png";
import msvDmGallery2 from "../assets/msv-technology/digital-marketing/2.png";
import msvDmGallery3 from "../assets/msv-technology/digital-marketing/3.png";
import msvDmGallery4 from "../assets/msv-technology/digital-marketing/4.png";
import msvDmGallery5 from "../assets/msv-technology/digital-marketing/5.png";

// ─── MSV Technology — SEO gallery (5 sub-images) ────────────────────────────
import msvSeoGallery1 from "../assets/msv-technology/seo/1.png";
import msvSeoGallery2 from "../assets/msv-technology/seo/2.png";
import msvSeoGallery3 from "../assets/msv-technology/seo/3.png";
import msvSeoGallery4 from "../assets/msv-technology/seo/4.png";
import msvSeoGallery5 from "../assets/msv-technology/seo/5.png";

// ─── MSV Technology — Content Strategy gallery (5 sub-images) ───────────────
import msvContentGallery1 from "../assets/msv-technology/content-strategy/1.png";
import msvContentGallery2 from "../assets/msv-technology/content-strategy/2.png";
import msvContentGallery3 from "../assets/msv-technology/content-strategy/3.png";
import msvContentGallery4 from "../assets/msv-technology/content-strategy/4.png";
import msvContentGallery5 from "../assets/msv-technology/content-strategy/5.png";

// ─── MSV Technology — Email Marketing gallery (5 sub-images) ────────────────
import msvEmailGallery1 from "../assets/msv-technology/email-marketing/1.png";
import msvEmailGallery2 from "../assets/msv-technology/email-marketing/2.png";
import msvEmailGallery3 from "../assets/msv-technology/email-marketing/3.png";
import msvEmailGallery4 from "../assets/msv-technology/email-marketing/4.png";
import msvEmailGallery5 from "../assets/msv-technology/email-marketing/5.png";

// ─── Vibesys product images ──────────────────────────────────────────────────
import vibesysDmImage from "../assets/vibesys/digital-marketing.png";
import vibesysSeoImage from "../assets/vibesys/seo.png";
import vibesysContentImage from "../assets/vibesys/content-marketing.png";
import vibesysSocialImage from "../assets/vibesys/social-media-marketing.png";

// ─── Vibesys — Digital Marketing gallery (5 sub-images) ─────────────────────
import vibesysDmGallery1 from "../assets/vibesys/digital-marketing/1.png";
import vibesysDmGallery2 from "../assets/vibesys/digital-marketing/2.png";
import vibesysDmGallery3 from "../assets/vibesys/digital-marketing/3.png";
import vibesysDmGallery4 from "../assets/vibesys/digital-marketing/4.png";
import vibesysDmGallery5 from "../assets/vibesys/digital-marketing/5.png";

// ─── Vibesys — SEO gallery (5 sub-images) ───────────────────────────────────
import vibesysSeoGallery1 from "../assets/vibesys/seo/1.png";
import vibesysSeoGallery2 from "../assets/vibesys/seo/2.png";
import vibesysSeoGallery3 from "../assets/vibesys/seo/3.png";
import vibesysSeoGallery4 from "../assets/vibesys/seo/4.png";
import vibesysSeoGallery5 from "../assets/vibesys/seo/5.png";

// ─── Vibesys — Content Marketing gallery (5 sub-images) ─────────────────────
import vibesysContentGallery1 from "../assets/vibesys/content-marketing/1.png";
import vibesysContentGallery2 from "../assets/vibesys/content-marketing/2.png";
import vibesysContentGallery3 from "../assets/vibesys/content-marketing/3.png";
import vibesysContentGallery4 from "../assets/vibesys/content-marketing/4.png";
import vibesysContentGallery5 from "../assets/vibesys/content-marketing/5.png";

// ─── Vibesys — Social Media Marketing gallery (5 sub-images) ────────────────
import vibesysSocialGallery1 from "../assets/vibesys/social-media-marketing/1.png";
import vibesysSocialGallery2 from "../assets/vibesys/social-media-marketing/2.png";
import vibesysSocialGallery3 from "../assets/vibesys/social-media-marketing/3.png";
import vibesysSocialGallery4 from "../assets/vibesys/social-media-marketing/4.png";
import vibesysSocialGallery5 from "../assets/vibesys/social-media-marketing/5.png";

// ─── Infotroz — Advertisement gallery (1.png = card image + 5 sub-images) ───
import infotrozAdGallery1 from "../assets/infotroz/ad/1.png";
import infotrozAdGallery2 from "../assets/infotroz/ad/2.png";
import infotrozAdGallery3 from "../assets/infotroz/ad/3.png";
import infotrozAdGallery4 from "../assets/infotroz/ad/4.png";
import infotrozAdGallery5 from "../assets/infotroz/ad/5.png";

// ─── Infotroz — SEO gallery ─────────────────────────────────────────────────
import infotrozSeoGallery1 from "../assets/infotroz/seo/1.png";
import infotrozSeoGallery2 from "../assets/infotroz/seo/2.png";
import infotrozSeoGallery3 from "../assets/infotroz/seo/3.png";
import infotrozSeoGallery4 from "../assets/infotroz/seo/4.png";
import infotrozSeoGallery5 from "../assets/infotroz/seo/5.png";

// ─── Infotroz — Email Marketing gallery ─────────────────────────────────────
import infotrozEmailGallery1 from "../assets/infotroz/email/1.png";
import infotrozEmailGallery2 from "../assets/infotroz/email/2.png";
import infotrozEmailGallery3 from "../assets/infotroz/email/3.png";
import infotrozEmailGallery4 from "../assets/infotroz/email/4.png";
import infotrozEmailGallery5 from "../assets/infotroz/email/5.png";

// ─── Infotroz — Social Media Marketing gallery ──────────────────────────────
import infotrozSmmGallery1 from "../assets/infotroz/smm/1.png";
import infotrozSmmGallery2 from "../assets/infotroz/smm/2.png";
import infotrozSmmGallery3 from "../assets/infotroz/smm/3.png";
import infotrozSmmGallery4 from "../assets/infotroz/smm/4.png";
import infotrozSmmGallery5 from "../assets/infotroz/smm/5.png";

export const agencyContent = {
  "msv-technology": {
    name: "MSV Technology",
    tagline: "Engineering Digital Resilience",
    badge: "Enterprise Systems & Infrastructure",
    logo: msvLogo,
    theme: {
      from: "#00C2D9",
      to: "#0099BB",
      accent: "#00F0FF",
      glow: "rgba(0, 240, 255, 0.4)",
    },

    // ─── PRODUCTS VARIANT ───────────────────────────────────────────
    // When variant === 'products', the AgencyPage hides the standard
    // content sections (intro/services/why/industries/contact) and
    // renders this products array as a clean grid under the hero.
    // Images live in src/assets/msv-technology/ (drop your files there
    // then update the `image` field below to import them).
    // ────────────────────────────────────────────────────────────────
    variant: "products",
    products: [
      {
        id: "msv-digital-marketing",
        title: "Digital Marketing Package",
        seller: "MSV Technology",
        price: 14999,
        originalPrice: 19999,
        rating: "4.8",
        reviews: 187,
        sales: 540,
        productType: "Digital Marketing",
        tags: ["SEO", "Social Media", "PPC", "Analytics"],
        theme: { from: "#00C2D9", to: "#0099BB" },
        image: msvDmImage,
        // Sub-image gallery shown on the Product detail page (5 screenshots).
        gallery: [
          msvDmGallery1,
          msvDmGallery2,
          msvDmGallery3,
          msvDmGallery4,
          msvDmGallery5,
        ],
        isBestseller: true,
        isPremium: false,
        isNew: false,
      },
      {
        id: "msv-seo",
        title: "SEO Optimization Pro",
        seller: "MSV Technology",
        price: 9999,
        originalPrice: 14999,
        rating: "4.9",
        reviews: 142,
        sales: 412,
        productType: "SEO",
        tags: ["On-Page", "Off-Page", "Technical SEO", "Audit"],
        theme: { from: "#00E676", to: "#00C853" },
        image: msvSeoImage,
        gallery: [
          msvSeoGallery1,
          msvSeoGallery2,
          msvSeoGallery3,
          msvSeoGallery4,
          msvSeoGallery5,
        ],
        isBestseller: false,
        isPremium: true,
        isNew: false,
      },
      {
        id: "msv-content-strategy",
        title: "Content Strategy & Planning",
        seller: "MSV Technology",
        price: 7999,
        originalPrice: 12999,
        rating: "4.7",
        reviews: 98,
        sales: 287,
        productType: "Content Strategy",
        tags: ["Editorial Calendar", "Brand Voice", "Storytelling"],
        theme: { from: "#B026FF", to: "#7B1ACC" },
        image: msvContentImage,
        gallery: [
          msvContentGallery1,
          msvContentGallery2,
          msvContentGallery3,
          msvContentGallery4,
          msvContentGallery5,
        ],
        isBestseller: false,
        isPremium: false,
        isNew: true,
      },
      {
        id: "msv-email-marketing",
        title: "Email Marketing Suite",
        seller: "MSV Technology",
        price: 5999,
        originalPrice: 9999,
        rating: "4.6",
        reviews: 156,
        sales: 423,
        productType: "Email Marketing",
        tags: ["Campaigns", "Automation", "A/B Testing"],
        theme: { from: "#FFD60A", to: "#FF8A00" },
        image: msvEmailImage,
        gallery: [
          msvEmailGallery1,
          msvEmailGallery2,
          msvEmailGallery3,
          msvEmailGallery4,
          msvEmailGallery5,
        ],
        isBestseller: true,
        isPremium: false,
        isNew: false,
      },
    ],

    // ─── Legacy content (unused while variant === 'products') ───────
    // Kept here so we can toggle variant back to undefined and the
    // original agency-content layout still works without code changes.
    intro: {
      heading: "How MSV TECHNOLOGY builds systems",
      body: "MSV TECHNOLOGY designs and builds enterprise software products and mission-critical IT systems — from ERP and CRM platforms to secure cloud, cyber, and offline-first solutions. We engineer high-availability, mission-critical infrastructure for the modern enterprise.",
    },

    stats: [
      { value: "99.9%", label: "Uptime" },
      { value: "ISO", label: "Compliant" },
      { value: "24/7", label: "Support" },
    ],

    services: [
      {
        title: "Enterprise ERP",
        desc: "Custom ERP frameworks designed to synchronize global value chains and automate complex industrial workflows with absolute precision.",
        icon: "Boxes",
      },
      {
        title: "CRM Platforms",
        desc: "High-performance CRM systems built for deep customization, focusing on relationship longevity and industrial-scale data management.",
        icon: "Users",
      },
      {
        title: "Accounting Systems",
        desc: "Secure, offline-first accounting solutions for enterprises requiring extreme data sovereignty and air-gapped financial management.",
        icon: "Calculator",
      },
      {
        title: "Cloud & Infrastructure",
        desc: "Resilient, auto-healing cloud-native architectures ensuring high availability and horizontal scalability for global operations.",
        icon: "Cloud",
      },
      {
        title: "Cybersecurity",
        desc: "Zero-trust security layers and advanced encryption protocols protecting critical enterprise assets against evolving global threats.",
        icon: "ShieldCheck",
      },
      {
        title: "Web & Mobile Dev",
        desc: "Bespoke enterprise applications built with industrial rigor, focusing on performance, security, and long-term maintainability.",
        icon: "Smartphone",
      },
    ],

    whyHeading: "Why MSV Technology",
    why: [
      {
        title: "Product Ownership",
        desc: "We build systems you own, with full transparency and source control.",
      },
      {
        title: "Customization Depth",
        desc: "Deep architectural tailoring to fit your specific industrial workflows.",
      },
      {
        title: "Security-First",
        desc: "Security is integrated into the core architecture, not added as an afterthought.",
      },
      {
        title: "Long-term Support",
        desc: "Decade-scale commitment to system stability and progressive evolution.",
      },
    ],

    industries: [
      { name: "Education", detail: "Campus ERP & Management" },
      { name: "Manufacturing", detail: "Supply Chain & Inventory" },
      { name: "Logistics", detail: "Fleet & Resource Optimization" },
      { name: "SMEs", detail: "Scalable Enterprise Platforms" },
    ],

    contact: {
      email: "solutions@msvlabs.com",
      phone: "+91 84384 43477",
      address:
        "RMZ Millenia Business Park-II, MGR Main Rd, Perungudi, Chennai, TN 600096",
    },

    // CTA service offerings — clicking either adds an item to cart + → /checkout
    services_cta: {
      knowMore: {
        id: "msv-technology-know-more",
        title: "MSV Technology — Service Brochure",
        seller: "MSV Technology",
        price: 499,
        originalPrice: null,
        tags: ["Consultation", "Brochure", "Custom Quote"],
      },
      talkToUs: {
        id: "msv-technology-consult",
        title: "MSV Technology — 1-on-1 Consultation",
        seller: "MSV Technology",
        price: 999,
        originalPrice: 1999,
        tags: ["60-min Call", "Architecture Review", "Strategy"],
      },
    },
  },

  vibesys: {
    name: "Vibesys",
    tagline: "Architecting the Future of Enterprise with Intelligent Software",
    badge: "Intelligent Software · Digital Transformation",
    logo: vibesysLogo,
    theme: {
      from: "#00E676",
      to: "#00C853",
      accent: "#00E676",
      glow: "rgba(0, 230, 118, 0.4)",
    },

    // ─── PRODUCTS VARIANT ───────────────────────────────────────────
    // When variant === 'products', the AgencyPage hides the standard
    // content sections and renders this products array as a grid.
    // Images live in src/assets/vibesys/. Once images are uploaded,
    // uncomment the imports at the top of this file AND swap the
    // `image: null` fields below for the imported variables.
    // ────────────────────────────────────────────────────────────────
    variant: "products",
    products: [
      {
        id: "vibesys-digital-marketing",
        title: "Digital Marketing Suite",
        seller: "Vibesys",
        price: 13999,
        originalPrice: 18999,
        rating: "4.8",
        reviews: 164,
        sales: 478,
        productType: "Digital Marketing",
        tags: ["SEO", "PPC", "Analytics", "Strategy"],
        theme: { from: "#00E676", to: "#00C853" },
        image: vibesysDmImage,
        gallery: [
          vibesysDmGallery1,
          vibesysDmGallery2,
          vibesysDmGallery3,
          vibesysDmGallery4,
          vibesysDmGallery5,
        ],
        isBestseller: true,
        isPremium: false,
        isNew: false,
      },
      {
        id: "vibesys-seo",
        title: "SEO Excellence",
        seller: "Vibesys",
        price: 8999,
        originalPrice: 13999,
        rating: "4.9",
        reviews: 132,
        sales: 389,
        productType: "SEO",
        tags: ["Technical SEO", "Keyword Research", "Backlinks"],
        theme: { from: "#00F0FF", to: "#0099BB" },
        image: vibesysSeoImage,
        gallery: [
          vibesysSeoGallery1,
          vibesysSeoGallery2,
          vibesysSeoGallery3,
          vibesysSeoGallery4,
          vibesysSeoGallery5,
        ],
        isBestseller: false,
        isPremium: true,
        isNew: false,
      },
      {
        id: "vibesys-content-marketing",
        title: "Content Marketing Pro",
        seller: "Vibesys",
        price: 6999,
        originalPrice: 11999,
        rating: "4.7",
        reviews: 108,
        sales: 312,
        productType: "Content Marketing",
        tags: ["Blog Strategy", "Copywriting", "Distribution"],
        theme: { from: "#B026FF", to: "#7B1ACC" },
        image: vibesysContentImage,
        gallery: [
          vibesysContentGallery1,
          vibesysContentGallery2,
          vibesysContentGallery3,
          vibesysContentGallery4,
          vibesysContentGallery5,
        ],
        isBestseller: false,
        isPremium: false,
        isNew: true,
      },
      {
        id: "vibesys-social-media-marketing",
        title: "Social Media Marketing",
        seller: "Vibesys",
        price: 7999,
        originalPrice: 12999,
        rating: "4.6",
        reviews: 178,
        sales: 521,
        productType: "Social Media Marketing",
        tags: ["Instagram", "LinkedIn", "Engagement", "Ads"],
        theme: { from: "#FF3D71", to: "#B026FF" },
        image: vibesysSocialImage,
        gallery: [
          vibesysSocialGallery1,
          vibesysSocialGallery2,
          vibesysSocialGallery3,
          vibesysSocialGallery4,
          vibesysSocialGallery5,
        ],
        isBestseller: true,
        isPremium: false,
        isNew: false,
      },
    ],

    // ─── Legacy content (unused while variant === 'products') ───────
    // Kept so we can toggle variant back to undefined and the original
    // agency-content layout still works without code changes.
    intro: {
      heading: "Driving Digital Transformation",
      body: "VIBESYS is a cutting-edge technology partner dedicated to helping businesses navigate the digital landscape. We blend innovation with scalable engineering to deliver high-performance software that fuels growth and streamlines complex operations for enterprises worldwide.",
    },

    stats: [
      { value: "100+", label: "Projects" },
      { value: "50+", label: "Clients" },
      { value: "10+", label: "Industries" },
    ],

    services: [
      {
        title: "Enterprise Product Engineering",
        desc: "End-to-end product development built for massive scale, from complex backend architectures to intuitive interfaces.",
        icon: "Code2",
      },
      {
        title: "Workflow Automation",
        desc: "Custom engineering designed to eliminate manual bottlenecks and optimize real-world business workflows.",
        icon: "Zap",
      },
      {
        title: "Cloud Infrastructure",
        desc: "Highly available, secure cloud environments that provide the reliability your enterprise needs to grow without limits.",
        icon: "Cloud",
      },
      {
        title: "Cybersecurity Systems",
        desc: "Architecture-first security protocols that protect your intellectual property and sensitive enterprise data.",
        icon: "ShieldCheck",
      },
      {
        title: "Custom ERP / CRM",
        desc: "Intelligent, centralized platforms for resource management and deep-dive customer relationship analytics.",
        icon: "Boxes",
      },
      {
        title: "Strategic Consulting",
        desc: "Long-term technology roadmapping and strategic guidance to align your technical debt with future growth.",
        icon: "Compass",
      },
    ],

    whyHeading: "Strategic Differentiation",
    why: [
      {
        title: "Product-First Mindset",
        desc: "Every engagement is built around a long-lived product, not a short-term project.",
      },
      {
        title: "Scalable Architecture",
        desc: "Decoupled structures designed to support 10x growth without re-engineering.",
      },
      {
        title: "Security-First Approach",
        desc: "Security baked into every architectural layer — not bolted on at the end.",
      },
      {
        title: "Industry-Specific Design",
        desc: "Bespoke tech stacks and purpose-built platforms tailored to your sector.",
      },
    ],

    industries: [
      { name: "ERP System", detail: "Finance, HR, Inventory, Operations" },
      { name: "HRM Software", detail: "Payroll, Compliance, Talent" },
      { name: "Business Analytics", detail: "AI-Driven Dashboards & Insights" },
      { name: "Custom Portals", detail: "Industrial · Legal · Commercial" },
    ],

    contact: {
      email: "info@vibesys.in",
      phone: "+91 88702 63157",
      address:
        "RMZ Millenia Business Park-II, MGR Main Rd, Perungudi, Chennai 600096",
    },

    services_cta: {
      knowMore: {
        id: "vibesys-know-more",
        title: "Vibesys — Service Brochure",
        seller: "Vibesys",
        price: 499,
        originalPrice: null,
        tags: ["Consultation", "Brochure", "Custom Quote"],
      },
      talkToUs: {
        id: "vibesys-consult",
        title: "Vibesys — 1-on-1 Consultation",
        seller: "Vibesys",
        price: 999,
        originalPrice: 1999,
        tags: ["60-min Call", "Strategy Session", "Roadmap"],
      },
    },
  },

  "zusa-technologies": {
    name: "ZUSA Technologies",
    tagline: "Digital Innovation for Tomorrow's Business",
    badge: "Digital Marketing · Web · Software",
    logo: zusaLogo,
    logoBg: "#0A1628", // dark navy matches the Zusa logo's own background
    theme: {
      from: "#FFD60A",
      to: "#FF8A00",
      accent: "#F2B807",
      glow: "rgba(255, 214, 10, 0.4)",
    },

    intro: {
      heading: "Innovating Since 2015",
      body: "ZUSA Technologies has been at the forefront of digital innovation, helping businesses transform their operations and achieve remarkable growth through cutting-edge technology solutions. Our team blends technical expertise with creative thinking to deliver solutions that exceed client expectations across digital marketing, web development, and software engineering.",
    },

    stats: [
      { value: "150+", label: "Projects Completed" },
      { value: "95%", label: "Client Satisfaction" },
      { value: "8+", label: "Years Experience" },
    ],

    services: [
      {
        title: "Digital Marketing",
        desc: "Data-driven SEO, PPC, and social media campaigns that increase brand visibility, drive targeted traffic, and maximize ROI for your business.",
        icon: "Megaphone",
      },
      {
        title: "Web Development",
        desc: "Custom, responsive websites and web applications built with modern technologies to deliver exceptional user experiences and drive conversions.",
        icon: "Code2",
      },
      {
        title: "Software Development",
        desc: "Tailored software solutions that streamline operations, solve complex business challenges, and create lasting competitive advantages.",
        icon: "FileCode",
      },
      {
        title: "UI/UX Design",
        desc: "Thoughtful interface and experience design that combines aesthetics with usability to keep your users engaged from first visit to repeat use.",
        icon: "Palette",
      },
      {
        title: "SEO Optimization",
        desc: "Technical and content-led SEO strategies that lift your search rankings, drive organic traffic, and build long-term authority in your niche.",
        icon: "TrendingUp",
      },
      {
        title: "E-commerce Solutions",
        desc: "Custom online stores with advanced features, secure checkout, and integrated marketing tools designed to convert visitors into customers.",
        icon: "ShoppingBag",
      },
    ],

    whyHeading: "Why ZUSA Technologies",
    why: [
      {
        title: "Fast & Reliable",
        desc: "Quick turnaround on projects without sacrificing quality or stability.",
      },
      {
        title: "Secure & Scalable",
        desc: "Solutions built to grow with your business and stay secure at every step.",
      },
      {
        title: "24/7 Support",
        desc: "Round-the-clock assistance so your business never has to pause.",
      },
      {
        title: "Proven Track Record",
        desc: "8+ years and 150+ successful projects across diverse industries.",
      },
    ],

    industries: [
      { name: "E-commerce", detail: "Custom Stores & Marketplaces" },
      { name: "Marketing Analytics", detail: "Campaign Dashboards" },
      { name: "Enterprise Software", detail: "Operations & Management" },
      { name: "SEO & Growth", detail: "Organic Search Authority" },
    ],

    contact: {
      email: "info@zusatechnologies.com",
      phone: "+91 94450 74124",
      address:
        "No.28, Thiru Vi Ka Industrial Estate, SIDCO Industrial Estate, Ekkatuthangal, Chennai 600032",
    },

    services_cta: {
      knowMore: {
        id: "zusa-technologies-know-more",
        title: "ZUSA Technologies — Service Brochure",
        seller: "ZUSA Technologies",
        price: 499,
        originalPrice: null,
        tags: ["Consultation", "Brochure", "Custom Quote"],
      },
      talkToUs: {
        id: "zusa-technologies-consult",
        title: "ZUSA Technologies — 1-on-1 Consultation",
        seller: "ZUSA Technologies",
        price: 999,
        originalPrice: 1999,
        tags: ["60-min Call", "Growth Strategy", "Project Scoping"],
      },
    },
  },

  infotroz: {
    name: "Infotroz Solutions",
    tagline: "Innovative IT Solutions for Digital Transformation",
    badge: "Custom Software · Cloud · AI/ML",
    logo: infotrozLogo,
    theme: {
      from: "#B026FF",
      to: "#7B1ACC",
      accent: "#B026FF",
      glow: "rgba(176, 38, 255, 0.4)",
    },

    // ─── PRODUCTS VARIANT ───────────────────────────────────────────
    // Renders a clean product-card grid (like MSV Technology & Vibesys).
    // Each product's `image` is the card thumbnail (1.png of its folder)
    // and `gallery` is the 5-image set shown on the Product detail page.
    // Drop your files into src/assets/infotroz/<folder>/1.png … 5.png and
    // they appear automatically — no further code changes needed.
    // ────────────────────────────────────────────────────────────────
    variant: "products",
    products: [
      {
        id: "infotroz-advertisement",
        title: "Advertisement Services",
        seller: "Infotroz Solutions",
        price: 12999,
        originalPrice: 17999,
        rating: "4.7",
        reviews: 156,
        sales: 430,
        productType: "Advertisement",
        tags: ["PPC", "Display Ads", "Campaigns", "Branding"],
        theme: { from: "#B026FF", to: "#7B1ACC" },
        image: infotrozAdGallery1,
        gallery: [
          infotrozAdGallery1,
          infotrozAdGallery2,
          infotrozAdGallery3,
          infotrozAdGallery4,
          infotrozAdGallery5,
        ],
        isBestseller: true,
        isPremium: false,
        isNew: false,
      },
      {
        id: "infotroz-seo",
        title: "SEO Services",
        seller: "Infotroz Solutions",
        price: 9999,
        originalPrice: 14999,
        rating: "4.8",
        reviews: 134,
        sales: 380,
        productType: "SEO",
        tags: ["On-Page", "Off-Page", "Technical SEO", "Keywords"],
        theme: { from: "#00F0FF", to: "#0099BB" },
        image: infotrozSeoGallery1,
        gallery: [
          infotrozSeoGallery1,
          infotrozSeoGallery2,
          infotrozSeoGallery3,
          infotrozSeoGallery4,
          infotrozSeoGallery5,
        ],
        isBestseller: false,
        isPremium: true,
        isNew: false,
      },
      {
        id: "infotroz-email-marketing",
        title: "Email Marketing",
        seller: "Infotroz Solutions",
        price: 7999,
        originalPrice: 11999,
        rating: "4.6",
        reviews: 98,
        sales: 290,
        productType: "Email Marketing",
        tags: ["Campaigns", "Automation", "Newsletters", "Analytics"],
        theme: { from: "#FFD60A", to: "#F2B807" },
        image: infotrozEmailGallery1,
        gallery: [
          infotrozEmailGallery1,
          infotrozEmailGallery2,
          infotrozEmailGallery3,
          infotrozEmailGallery4,
          infotrozEmailGallery5,
        ],
        isBestseller: false,
        isPremium: false,
        isNew: true,
      },
      {
        id: "infotroz-social-media-marketing",
        title: "Social Media Marketing",
        seller: "Infotroz Solutions",
        price: 8999,
        originalPrice: 13999,
        rating: "4.7",
        reviews: 142,
        sales: 410,
        productType: "Social Media Marketing",
        tags: ["Instagram", "LinkedIn", "Engagement", "Content"],
        theme: { from: "#00E676", to: "#00C853" },
        image: infotrozSmmGallery1,
        gallery: [
          infotrozSmmGallery1,
          infotrozSmmGallery2,
          infotrozSmmGallery3,
          infotrozSmmGallery4,
          infotrozSmmGallery5,
        ],
        isBestseller: true,
        isPremium: false,
        isNew: false,
      },
    ],

    intro: {
      heading: "Engineering Intelligent Digital Solutions",
      body: "At Infotroz Solutions, we are driven by passion and purpose to engineer intelligent digital solutions that empower organizations to evolve, innovate, and succeed in a rapidly transforming world. From product design to cloud-native engineering, we craft solutions that scale with your ambitions and matter to your customers.",
    },

    stats: [
      { value: "100+", label: "Global Clients" },
      { value: "24/7", label: "Support Coverage" },
      { value: "AI", label: "Powered Solutions" },
    ],

    services: [
      {
        title: "Custom Software Development",
        desc: "Bespoke software solutions designed to enhance efficiency, automate workflows, and align tightly with your business goals.",
        icon: "Code2",
      },
      {
        title: "Cloud Solutions",
        desc: "Scalable cloud infrastructure and migration services that optimize operations and prepare your systems for sustained growth.",
        icon: "Cloud",
      },
      {
        title: "AI & Machine Learning",
        desc: "Leverage AI and ML to automate processes, predict trends, and gain competitive advantage through intelligent automation.",
        icon: "Brain",
      },
      {
        title: "Cybersecurity",
        desc: "Comprehensive security solutions to protect your digital assets, ensure compliance, and defend against evolving threats.",
        icon: "ShieldCheck",
      },
      {
        title: "IT Consulting",
        desc: "Strategic technology consulting and enterprise IT services that bridge business vision with technical execution.",
        icon: "Compass",
      },
      {
        title: "BPO Services",
        desc: "Voice and non-voice business process outsourcing for global client support, scaled to your needs.",
        icon: "Users",
      },
    ],

    whyHeading: "Why Infotroz Solutions",
    why: [
      {
        title: "Client-First Approach",
        desc: "Reliable technology, excellent communication, and partnerships that go beyond delivery.",
      },
      {
        title: "Global Reach",
        desc: "Trusted by global innovators and forward-thinking enterprises across industries.",
      },
      {
        title: "Innovation Driven",
        desc: "Cutting-edge technology blended with strategic thinking for transformative outcomes.",
      },
      {
        title: "Scalable Services",
        desc: "Flexible IT solutions that grow with your organization, from startup to enterprise.",
      },
    ],

    industries: [
      { name: "Enterprise Automation", detail: "AI-Powered Workflows" },
      { name: "Retail Intelligence", detail: "Sales & Inventory AI" },
      { name: "Data Analytics", detail: "Real-Time Visualization" },
      { name: "Cloud Migration", detail: "Infrastructure Modernization" },
    ],

    contact: {
      email: "hr@infotrozsolutions.com",
      phone: "+91 98765 43210",
      address:
        "RMZ Millenia Business Park II, 10th Floor, Perungudi, Chennai 600096",
    },

    services_cta: {
      knowMore: {
        id: "infotroz-know-more",
        title: "Infotroz Solutions — Service Brochure",
        seller: "Infotroz Solutions",
        price: 499,
        originalPrice: null,
        tags: ["Consultation", "Brochure", "Custom Quote"],
      },
      talkToUs: {
        id: "infotroz-consult",
        title: "Infotroz Solutions — 1-on-1 Consultation",
        seller: "Infotroz Solutions",
        price: 999,
        originalPrice: 1999,
        tags: ["60-min Call", "Digital Transformation", "Tech Roadmap"],
      },
    },
  },

  // ─────────────────────────────────────────────────────────────────
  // INVESTOR ZONE — informational + sales pages for our 4 offerings.
  // Same template as agency pages, but breadcrumb shows Investor Zone.
  // ─────────────────────────────────────────────────────────────────

  sap: {
    name: "SAP",
    tagline: "Enterprise Resource Planning at Scale",
    badge: "Enterprise Software · ERP",
    logo: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    parent: { label: "Investor Zone", slug: "investor" },
    theme: {
      from: "#00C2D9",
      to: "#0099BB",
      accent: "#00F0FF",
      glow: "rgba(0, 240, 255, 0.4)",
    },

    intro: {
      heading: "What is SAP?",
      body: "SAP (Systems, Applications, and Products in Data Processing) is the world's leading enterprise resource planning software. It helps businesses manage every part of their operations — finance, HR, supply chain, sales, and customer relationships — through one integrated, real-time system. Trusted by Fortune 500 companies and SMEs alike.",
    },

    stats: [
      { value: "400K+", label: "Companies Worldwide" },
      { value: "25+", label: "Industries Covered" },
      { value: "99.9%", label: "System Uptime" },
    ],

    services: [
      {
        title: "FI — Financial Accounting",
        desc: "General ledger, accounts payable/receivable, asset accounting, and statutory financial reporting in real time across geographies.",
        icon: "Calculator",
      },
      {
        title: "MM — Materials Management",
        desc: "End-to-end procurement, inventory management, and warehouse operations integrated with finance and production.",
        icon: "Boxes",
      },
      {
        title: "SD — Sales & Distribution",
        desc: "Order management, pricing, shipping, billing, and customer relationship handling across global sales channels.",
        icon: "ShoppingBag",
      },
      {
        title: "HR — Human Resources",
        desc: "Workforce management, payroll, talent acquisition, training, and performance — all in one HCM suite.",
        icon: "Users",
      },
      {
        title: "PP — Production Planning",
        desc: "Manufacturing planning, BOM management, capacity scheduling, and shop-floor execution for any industry.",
        icon: "Factory",
      },
      {
        title: "CO — Controlling",
        desc: "Cost center, profitability, and internal order analysis to track operational performance with precision.",
        icon: "BarChart3",
      },
    ],

    whyHeading: "Why SAP",
    why: [
      {
        title: "Industry Leader",
        desc: "50+ years of innovation. The gold standard for enterprise software worldwide.",
      },
      {
        title: "Real-Time Insights",
        desc: "In-memory HANA computing gives instant analytics across millions of transactions.",
      },
      {
        title: "Highly Customizable",
        desc: "ABAP programming and Fiori UX let you tailor every module to your business model.",
      },
      {
        title: "Global Compliance",
        desc: "Localizations for 180+ countries — taxes, regulations, languages, currencies handled.",
      },
    ],

    industries: [
      { name: "Manufacturing", detail: "Discrete & Process Industries" },
      { name: "Retail", detail: "Omnichannel Commerce" },
      { name: "Healthcare", detail: "Patient & Provider Workflows" },
      { name: "Education", detail: "Campus & Student Management" },
    ],

    contact: {
      email: "investors@mangobite.com",
      phone: "+91 98765 43210",
      address:
        "RMZ Millenia Business Park II, 10th Floor, Perungudi, Chennai 600096",
    },

    services_cta: {
      knowMore: {
        id: "sap-know-more",
        title: "SAP — Implementation Brochure",
        seller: "MangoBite Investor Zone",
        price: 499,
        originalPrice: null,
        tags: ["Brochure", "Implementation Roadmap", "Cost Estimate"],
      },
      talkToUs: {
        id: "sap-consult",
        title: "SAP — 1-on-1 Consultation",
        seller: "MangoBite Investor Zone",
        price: 999,
        originalPrice: 1999,
        tags: ["60-min Call", "Module Selection", "Migration Plan"],
      },
    },
  },

  "smart-class": {
    name: "Smart Class",
    tagline: "Transforming Education Through Technology",
    badge: "EdTech · Interactive Learning",
    logo: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80",
    parent: { label: "Investor Zone", slug: "investor" },
    theme: {
      from: "#FFD60A",
      to: "#FF8A00",
      accent: "#F2B807",
      glow: "rgba(255, 214, 10, 0.4)",
    },

    intro: {
      heading: "What is Smart Class?",
      body: "Smart Class is an integrated digital learning solution that brings interactive content, multimedia lessons, and real-time assessments into the classroom. It transforms traditional teaching with touchscreens, projectors, and curated educational content aligned to CBSE, ICSE, and State Board syllabi. Engaging for students, empowering for teachers.",
    },

    stats: [
      { value: "5,000+", label: "Schools Onboard" },
      { value: "2M+", label: "Students Reached" },
      { value: "All", label: "Boards Supported" },
    ],

    services: [
      {
        title: "Interactive Whiteboards",
        desc: "Touch-enabled boards that turn every lesson into an interactive experience — annotate, zoom, save, and replay.",
        icon: "Smartphone",
      },
      {
        title: "Digital Content Library",
        desc: "10,000+ video lessons, 3D animations, and interactive simulations mapped to grade-wise curriculum.",
        icon: "Database",
      },
      {
        title: "Live Assessments",
        desc: "Instant quizzes, polls, and graded tests with auto-evaluation and detailed performance reports.",
        icon: "BadgeCheck",
      },
      {
        title: "Teacher Training",
        desc: "Comprehensive onboarding programs and ongoing pedagogical support to maximize platform adoption.",
        icon: "GraduationCap",
      },
      {
        title: "Performance Analytics",
        desc: "Track student progress, identify learning gaps, and personalize teaching with data-driven insights.",
        icon: "BarChart3",
      },
      {
        title: "Mobile Learning",
        desc: "Students access lessons, homework, and assessments from any device — bridging classroom and home learning.",
        icon: "Smartphone",
      },
    ],

    whyHeading: "Why Smart Class",
    why: [
      {
        title: "Student Engagement",
        desc: "Visual + interactive content keeps students attentive and improves retention significantly.",
      },
      {
        title: "Curriculum Aligned",
        desc: "Content mapped chapter-by-chapter to CBSE, ICSE, IB, and major State Board syllabi.",
      },
      {
        title: "Teacher Empowerment",
        desc: "Pre-made lessons + customization tools save prep time and elevate teaching quality.",
      },
      {
        title: "Measurable Outcomes",
        desc: "Schools using Smart Class report measurable improvement in test scores within one academic year.",
      },
    ],

    industries: [
      { name: "K-12 Schools", detail: "Primary & Secondary" },
      { name: "Coaching Centers", detail: "JEE, NEET, Competitive Prep" },
      { name: "Colleges", detail: "UG & PG Programs" },
      { name: "Corporate Training", detail: "Employee Upskilling" },
    ],

    contact: {
      email: "investors@mangobite.com",
      phone: "+91 98765 43210",
      address:
        "RMZ Millenia Business Park II, 10th Floor, Perungudi, Chennai 600096",
    },

    services_cta: {
      knowMore: {
        id: "smart-class-know-more",
        title: "Smart Class — Information Brochure",
        seller: "MangoBite Investor Zone",
        price: 499,
        originalPrice: null,
        tags: ["Brochure", "Curriculum Map", "Pricing"],
      },
      talkToUs: {
        id: "smart-class-consult",
        title: "Smart Class — Demo & Consultation",
        seller: "MangoBite Investor Zone",
        price: 999,
        originalPrice: 1999,
        tags: ["Live Demo", "60-min Call", "Setup Plan"],
      },
    },
  },

  "ai-agent": {
    name: "AI Agent",
    tagline: "Intelligent Automation for Modern Business",
    badge: "AI · Automation · LLM",
    logo: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
    parent: { label: "Investor Zone", slug: "investor" },
    theme: {
      from: "#B026FF",
      to: "#7B1ACC",
      accent: "#B026FF",
      glow: "rgba(176, 38, 255, 0.4)",
    },

    intro: {
      heading: "What is an AI Agent?",
      body: "An AI Agent is an autonomous software system that uses artificial intelligence to perform tasks, make decisions, and interact with users or systems on your behalf. From customer support chatbots to complex workflow automation, AI agents handle routine work so your team can focus on strategy and creative problem-solving.",
    },

    stats: [
      { value: "70%", label: "Cost Reduction" },
      { value: "24/7", label: "Availability" },
      { value: "5x", label: "Productivity Boost" },
    ],

    services: [
      {
        title: "Conversational AI",
        desc: "Natural-language chatbots and voice agents that handle customer queries with human-like understanding.",
        icon: "Users",
      },
      {
        title: "Document Processing",
        desc: "Extract, classify, and route information from invoices, contracts, emails, and forms automatically.",
        icon: "FileText",
      },
      {
        title: "Workflow Automation",
        desc: "AI orchestrates multi-step business processes — approvals, escalations, scheduling — without human intervention.",
        icon: "Zap",
      },
      {
        title: "Sentiment Analysis",
        desc: "Real-time monitoring of customer feedback, social mentions, and reviews to surface what matters.",
        icon: "BarChart3",
      },
      {
        title: "Predictive Analytics",
        desc: "Forecast demand, churn, and opportunities using machine learning trained on your historical data.",
        icon: "TrendingUp",
      },
      {
        title: "Custom Integrations",
        desc: "Agents that talk to your existing systems — CRM, ERP, helpdesk, databases — via APIs and webhooks.",
        icon: "Code2",
      },
    ],

    whyHeading: "Why AI Agents",
    why: [
      {
        title: "Always-On",
        desc: "Work 24/7 without breaks, weekends, or holidays — customers get instant responses any time.",
      },
      {
        title: "Scales Instantly",
        desc: "Handle 10 or 10,000 conversations simultaneously — no hiring, no training, no overhead.",
      },
      {
        title: "Learns & Adapts",
        desc: "Continuous learning from interactions improves accuracy and capability over time.",
      },
      {
        title: "Reduces Errors",
        desc: "Consistent execution of rules and processes eliminates human mistakes in repetitive tasks.",
      },
    ],

    industries: [
      { name: "Customer Support", detail: "Helpdesk & Live Chat" },
      { name: "Sales Outreach", detail: "Lead Qualification" },
      { name: "Data Entry", detail: "Form & Document Automation" },
      { name: "Research & Analysis", detail: "Market Intelligence" },
    ],

    contact: {
      email: "investors@mangobite.com",
      phone: "+91 98765 43210",
      address:
        "RMZ Millenia Business Park II, 10th Floor, Perungudi, Chennai 600096",
    },

    services_cta: {
      knowMore: {
        id: "ai-agent-know-more",
        title: "AI Agent — Capability Deck",
        seller: "MangoBite Investor Zone",
        price: 499,
        originalPrice: null,
        tags: ["Brochure", "Use Cases", "Pricing"],
      },
      talkToUs: {
        id: "ai-agent-consult",
        title: "AI Agent — Strategy Session",
        seller: "MangoBite Investor Zone",
        price: 999,
        originalPrice: 1999,
        tags: ["60-min Call", "Custom Build", "POC Scoping"],
      },
    },
  },

  "erp-software": {
    name: "ERP Software",
    tagline: "Run Your Entire Business From One Platform",
    badge: "ERP · Business Operations",
    logo: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
    parent: { label: "Investor Zone", slug: "investor" },
    theme: {
      from: "#00E676",
      to: "#00C853",
      accent: "#00E676",
      glow: "rgba(0, 230, 118, 0.4)",
    },

    intro: {
      heading: "What is ERP Software?",
      body: "Enterprise Resource Planning (ERP) software integrates every business function — accounting, inventory, sales, HR, procurement — into a single unified system. Real-time data, automated workflows, and centralized reporting let you operate efficiently at any scale, from a 50-person SME to a 50,000-employee enterprise.",
    },

    stats: [
      { value: "50%", label: "Faster Reporting" },
      { value: "30%", label: "Cost Savings" },
      { value: "100%", label: "Data Visibility" },
    ],

    services: [
      {
        title: "Financial Management",
        desc: "GL, AP/AR, fixed assets, tax compliance, and consolidated reporting across multi-entity operations.",
        icon: "Calculator",
      },
      {
        title: "Inventory & Supply Chain",
        desc: "Real-time stock visibility, demand forecasting, supplier management, and warehouse optimization.",
        icon: "Boxes",
      },
      {
        title: "Sales & CRM",
        desc: "Lead-to-cash pipeline with quotes, orders, billing, and customer service tightly integrated.",
        icon: "ShoppingBag",
      },
      {
        title: "HR & Payroll",
        desc: "Employee lifecycle management — hiring, payroll, attendance, performance, exit — in one place.",
        icon: "Users",
      },
      {
        title: "Procurement",
        desc: "Purchase requisitions, vendor management, RFQs, and approval workflows with audit trails.",
        icon: "Truck",
      },
      {
        title: "Reporting & BI",
        desc: "Pre-built dashboards plus custom reports — your entire business performance in real time.",
        icon: "BarChart3",
      },
    ],

    whyHeading: "Why ERP",
    why: [
      {
        title: "Single Source of Truth",
        desc: "One database, one version of the data — no spreadsheet chaos or reconciliation nightmares.",
      },
      {
        title: "Automated Workflows",
        desc: "Approvals, notifications, and processes run automatically — your team stops chasing emails.",
      },
      {
        title: "Real-Time Reporting",
        desc: "Live KPI dashboards mean decisions are made on today's data, not last month's spreadsheet.",
      },
      {
        title: "Scales With You",
        desc: "Start with core modules, add more as you grow — no painful re-platforming when you 10x.",
      },
    ],

    industries: [
      { name: "Manufacturing", detail: "Discrete & Process" },
      { name: "Distribution", detail: "Wholesale & Logistics" },
      { name: "Retail", detail: "Multi-Store Operations" },
      { name: "Services", detail: "Professional & Consulting" },
    ],

    contact: {
      email: "investors@mangobite.com",
      phone: "+91 98765 43210",
      address:
        "RMZ Millenia Business Park II, 10th Floor, Perungudi, Chennai 600096",
    },

    services_cta: {
      knowMore: {
        id: "erp-software-know-more",
        title: "ERP Software — Implementation Brochure",
        seller: "MangoBite Investor Zone",
        price: 499,
        originalPrice: null,
        tags: ["Brochure", "Module Map", "Pricing"],
      },
      talkToUs: {
        id: "erp-software-consult",
        title: "ERP Software — Implementation Roadmap",
        seller: "MangoBite Investor Zone",
        price: 999,
        originalPrice: 1999,
        tags: ["60-min Call", "Module Scoping", "Migration Plan"],
      },
    },
  },
};
