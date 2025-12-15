// src/data/portfolioData.ts

export const projectsData = [
  // 1. AUTOMOTIVE
  {
    id: 1,
    slug: "automotive",
    category: "Automotive",
    title: "Exclusive Car Finance – Custom Next.js Website & Advanced Finance Calculator",
    subtitle: "High-performance digital platform with real-time logic",
    tags: "Next.js / Calculator Logic / CRM Integration",
    heroImage: "https://images.unsplash.com/photo-1617788138017-80ad40651399?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
    
    // For Portfolio Card
    logoText: "Exclusive",
    logoSub: "Cars",

    // For Detail Page
    summary: "Exclusive Car Finance needed a modern, high-performance digital platform to streamline customer acquisition. Their existing WordPress site couldn't support the advanced finance calculation logic required for accurate loan projections.",
    
    challenge: "The client needed a real-time car finance calculator that WordPress plugins couldn't offer. They also faced poor mobile performance and lacked automated lead capture workflows for their CRM.",
    solution: "Code Nest rebuilt the platform using Next.js for speed. We developed a fully custom JavaScript finance calculator tailored to their lending parameters and created custom workflows for quote requests and CRM integration.",

    userRoles: [
      { title: "Car Buyer", desc: "Adjusts deposit and term length to see real-time monthly payments." },
      { title: "Admin", desc: "Receives structured leads with pre-calculated financial data." }
    ],

    galleryImages: [
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1503376763036-066120622c74?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],

    features: [
      { title: "Custom Finance Calculator", desc: "Real-time monthly payment projections using bespoke JS logic." },
      { title: "Lead Automation", desc: "CRM integration for automated email responses and data organization." },
      { title: "High-Performance Next.js", desc: "Ultra-fast load speeds and secure architecture." },
      { title: "Conversion UI", desc: "Clean, frictionless forms optimized for maximum engagement." }
    ],

    outcomes: "Significant increase in inbound leads, faster application process reducing drop-offs, and improved performance scores across mobile and desktop.",
  },

  // 2. SAAS (Intuit)
  {
    id: 2,
    slug: "saas",
    category: "SaaS",
    title: "Intuit Interactive Album Platform – Feature Enhancements & System Upgrade",
    subtitle: "Internal interactive platform for Intuit employees",
    tags: "React / AI Generation / OIDC Auth",
    heroImage: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    
    logoText: "Intuit",
    logoSub: "Album",

    summary: "Enhancing an internal interactive album platform where employees create AI-generated album covers. The system allows users to browse galleries, like artwork, and view global rankings.",
    
    challenge: "The platform suffered from issues with the 'like' system, unreliable image generation, and lacked proper authentication, leading to unauthorized access.",
    solution: "We implemented OIDC authentication, redesigned the leaderboard logic for accuracy, and migrated from DALL·E to Replicate for more reliable AI image generation.",

    userRoles: [
      { title: "Employee", desc: "Generates AI art and competes on the global leaderboard." },
      { title: "System Admin", desc: "Manages user access via OpenID Connect." }
    ],

    galleryImages: [
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],

    features: [
      { title: "AI Generation", desc: "Seamless integration with Replicate API for album covers." },
      { title: "Smart Leaderboard", desc: "Real-time ranking logic highlighting top creators." },
      { title: "OIDC Security", desc: "Protected routes and secure login via OpenID Connect." },
      { title: "Persistent Likes", desc: "Rebuilt database tracking for accurate engagement metrics." }
    ],

    outcomes: "Accurate real-time leaderboard, stable like system, stronger security, and smoother image generation flow leading to higher user engagement.",
  },

  // 3. HEALTHCARE (TYAP)
  {
    id: 3,
    slug: "healthcare",
    category: "Healthcare",
    title: "Texas Young Autism Project – Full WordPress Redesign & Custom UX",
    subtitle: "Digital transformation for ABA therapy services",
    tags: "WordPress / UX/UI / Elementor",
    heroImage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    
    logoText: "TYAP",
    logoSub: "Autism Project",

    summary: "TYAP needed a complete digital transformation to better communicate their mission. We delivered a modern, accessible, and emotionally supportive user experience tailored to families seeking autism services.",
    
    challenge: "The old site had poor mobile usability, unclear service presentation, and low conversion rates for consultation requests. Parents found it hard to access critical information.",
    solution: "We designed a fully custom WordPress theme from scratch. We created a warm, trustworthy brand presence with structured information architecture and multi-step inquiry forms.",

    userRoles: [
      { title: "Parent", desc: "Easily finds service details and books consultations on mobile." },
      { title: "Staff", desc: "Showcases qualifications and success stories effectively." }
    ],

    galleryImages: [
      "https://images.unsplash.com/photo-1581056771107-24ca5f033842?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551076805-e1869033e561?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],

    features: [
      { title: "Service Directory", desc: "Illustrated icons and clear modules for each therapy offering." },
      { title: "Multi-step Form", desc: "Streamlined inquiry process with service selection dropdowns." },
      { title: "Mobile Optimization", desc: "Fully responsive layout ensuring accessibility for parents on phones." },
      { title: "Custom Animations", desc: "Subtle UI motion to create a friendly, welcoming experience." }
    ],

    outcomes: "Higher consultation inquiries, stronger brand credibility, better mobile navigation, and greater emotional connection through thoughtful visuals.",
  },

  // 4. FINANCE (Choice Alliance)
  {
    id: 4,
    slug: "finance",
    category: "Finance",
    title: "The Choice Alliance Group – Full Website Rebuild & Security Hardening",
    subtitle: "Secure financial advisory platform",
    tags: "FinTech / Security / Performance",
    heroImage: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    
    logoText: "Choice",
    logoSub: "Alliance",

    summary: "The Choice Alliance Group needed an urgent rebuild after a security breach. We developed a secure, conversion-focused website with complete service architecture and performance enhancements.",
    
    challenge: "The previous site was hacked and unrecoverable. The client needed to restore trust, organize complex financial services, and ensure long-term stability and security.",
    solution: "We built a new secure WordPress platform from the ground up, implementing backend hardening, a scalable blog module, and dynamic service pages tailored to the financial industry.",

    userRoles: [
      { title: "Client", desc: "Navigates retirement planning services with trust and ease." },
      { title: "Advisor", desc: "Publishes insights and articles via the new scalable blog module." }
    ],

    galleryImages: [
      "https://images.unsplash.com/photo-1565514020176-db8b5380d321?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],

    features: [
      { title: "Security Hardening", desc: "Advanced backend protection to prevent future breaches." },
      { title: "Dynamic Service Pages", desc: "Tailored layouts for UK Pensions, Swiss Planning, etc." },
      { title: "Blog Module", desc: "Scalable system for financial education and insights." },
      { title: "Performance Boost", desc: "Optimized build for faster load times and better SEO." }
    ],

    outcomes: "Increased traffic, higher blog engagement, better conversion on consultation requests, and a secure environment ensuring long-term stability.",
  },
];