export interface ProjectFeature {
  name: string;
  description: string;
}

export interface FeatureCategory {
  category: string;
  items: ProjectFeature[];
}

export interface TechCategory {
  category: string;
  skills: string[];
}

export interface ChallengeItem {
  challenge: string;
  solution: string;
  impact: string;
}

export interface UseCaseItem {
  title: string;
  desc: string;
}

export interface ArchitectureDecision {
  title: string;
  explanation: string;
}

export interface ProjectDetails {
  overview: string;
  problemStatement: string;
  solution: string;
  targetAudience: string[];
  useCases: UseCaseItem[];
  architecture: {
    summary: string;
    keyDecisions: ArchitectureDecision[];
  };
  features: FeatureCategory[];
  categorizedTech: TechCategory[];
  challengesAndLearnings: ChallengeItem[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  domain: string;
  tagline: string;
  description: string;
  image: string;
  highlights: string[];
  tech: string[];
  role: string;
  timeline: string;
  status: string;
  links: {
    github?: string;
    live?: string;
    demo?: string;
  };
  details: ProjectDetails;
}

export const projects: { heading: string; items: ProjectItem[] } = {
  heading: "Featured Projects",
  items: [
    {
      slug: "tdds",
      title: "The Design Dude Studio (TDDS) — Creative Agency Platform",
      domain: "Creative Agency / Web Platform",
      tagline: "High-conversion creative studio platform with interactive Bento service drawers, case study showcase, and WhatsApp lead routing.",
      description:
        "Production web platform for Ahmedabad-based creative studio The Design Dude Studio (TDDS), engineered with React 19, Vite 8, TypeScript, and Tailwind CSS for sub-1.2s LCP and zero layout shift.",
      image: "/projects/tdds.png",
      role: "Lead Frontend Engineer & Web Architect",
      timeline: "2026",
      status: "Live in Production",
      highlights: [
        "Lazy-loaded interactive drawers & modals (Lead Capture, Deliverables, Client Roster, Video Lightbox)",
        "Conversion engine with bot honeypot protection and pre-formatted WhatsApp deep-link routing",
        "Hardened Vercel deployment with strict CSP, HSTS, X-Frame-Options, and Schema.org JSON-LD SEO",
        "Hardware-accelerated CSS marquee, preloaded Clash Display typography, and optimized WebP media pipeline",
      ],
      tech: [
        "React 19",
        "TypeScript",
        "Vite 8",
        "Tailwind CSS",
        "Lucide React",
        "Vercel",
        "JSON-LD SEO",
      ],
      links: {
        live: "https://www.thedesigndudestudio.com/",
      },
      details: {
        overview:
          "The Design Dude Studio (TDDS) is a live production web platform built for an Ahmedabad-based multidisciplinary creative agency specializing in content & video production, CGI ads, web development, social media management, performance advertising, and brand design. Engineered with an editorial alternating Ivory/Obsidian design system, it puts the studio's visual work front and center while converting visitors through frictionless interactive drawers.",
        problemStatement:
          "Creative agency websites frequently suffer from bloated media payloads, sluggish heavy animation libraries, high Cumulative Layout Shift (CLS), and fragmented enquiry flows that lose mobile leads before a conversation starts.",
        solution:
          "Architected a lightweight React 19 + Vite 8 application with zero heavy animation library overhead, React.lazy code-splitting for all interactive overlays, aspect-ratio-locked WebP assets, and a dual-route lead capture drawer that validates briefs and routes directly to WhatsApp Business with pre-filled UTF-8 encoded project context.",
        targetAudience: [
          "Retail, fashion, and luxury brands seeking high-retention commercial reels and brand identity",
          "D2C founders scaling performance creative and Meta/Google advertising funnels",
          "Event and hospitality companies looking for cinematic storytelling and web presence",
        ],
        useCases: [
          {
            title: "Interactive Service Exploration",
            desc: "Browse 5 core creative pillars in an Obsidian Bento grid and inspect granular deliverables inside a slide-over drawer.",
          },
          {
            title: "Editorial Work & Client Proof",
            desc: "Explore commercial case studies (SWAG, SÚN, Bluekrit, Loyal Greens) alongside an infinite hardware-accelerated client brand marquee and client roster drawer.",
          },
          {
            title: "Instant WhatsApp Lead Conversion",
            desc: "Submit service needs and project briefs through a honeypot-protected Lead Capture Drawer that generates a structured WhatsApp enquiry deep-link.",
          },
        ],
        architecture: {
          summary:
            "Built on React 19, TypeScript, Vite 8, and Tailwind CSS with a schema-driven content dictionary (`siteContent.ts`), on-demand `React.lazy` overlay bundles, and security-hardened Vercel edge headers.",
          keyDecisions: [
            {
              title: "On-Demand Lazy Overlay Architecture",
              explanation:
                "Deferred LeadCaptureDrawer, DeliverablesDrawer, ClientRosterDrawer, VideoLightboxModal, and LegalModal via `React.lazy` and `Suspense`, keeping form and legal payloads out of the critical initial bundle.",
            },
            {
              title: "Production Security & SEO Hardening",
              explanation:
                "Configured strict Vercel security headers (CSP, HSTS preload, X-Frame-Options DENY, Permissions-Policy), added a bot honeypot trap on lead forms, and embedded Schema.org `ProfessionalService` JSON-LD plus `llms.txt`.",
            },
            {
              title: "Zero-CLS Media & Font Pipeline",
              explanation:
                "Pruned ~9.7MB of unused assets, standardized on WebP imagery with strict aspect ratios, and preloaded local `ClashDisplay` WOFF2 fonts with non-blocking Google Font stylesheets for sub-1.2s LCP.",
            },
          ],
        },
        features: [
          {
            category: "Interactive Studio Experience",
            items: [
              {
                name: "Bento Services Grid & Deliverables Drawer",
                description: "Interactive Obsidian bento cards that open slide-over deliverable breakdowns with direct service pre-selection into the enquiry drawer.",
              },
              {
                name: "Featured Work & Client Roster",
                description: "Editorial case study showcase paired with a hardware-accelerated infinite client marquee and expandable client roster drawer.",
              },
              {
                name: "7-Step Process Strip & FAQ Accordion",
                description: "Transparent breakdown of the studio's agile creative workflow, ownership rights, timelines, and engagement models.",
              },
            ],
          },
          {
            category: "Conversion, Security & Performance",
            items: [
              {
                name: "WhatsApp Deep-Link Lead Router",
                description: "Structured enquiry drawer with bot honeypot protection that encodes client briefs directly into WhatsApp Business messages.",
              },
              {
                name: "Strict Edge Security Headers",
                description: "CSP, HSTS, X-Content-Type-Options, Referrer-Policy, and frame-ancestors protection enforced at the Vercel edge.",
              },
              {
                name: "SEO & AI Discovery Ready",
                description: "Full OpenGraph metadata, Schema.org LocalBusiness/ProfessionalService JSON-LD graph, sitemap.xml, and llms.txt.",
              },
            ],
          },
        ],
        categorizedTech: [
          {
            category: "Frontend & Styling",
            skills: ["React 19", "TypeScript", "Vite 8", "Tailwind CSS", "Lucide React", "CSS Design Tokens"],
          },
          {
            category: "Performance, SEO & Deployment",
            skills: ["Vercel Edge Hosting", "CSP & HSTS Security Headers", "Schema.org JSON-LD", "WebP Media Pipeline", "Oxlint"],
          },
        ],
        challengesAndLearnings: [
          {
            challenge: "Delivering rich visual agency aesthetics and multiple interactive drawers without hurting Core Web Vitals on mobile.",
            solution: "Replaced heavy animation dependencies with CSS hardware transforms, pruned 9.68MB of unused assets, preloaded hero WebP & WOFF2 fonts, and lazy-loaded all 5 interactive drawers/modals.",
            impact: "Achieved crisp sub-1.2s LCP, zero layout shift, and a lean production bundle deployed live at thedesigndudestudio.com.",
          },
        ],
      },
    },
    {
      slug: "dincharya",
      title: "Dincharya — AI Routine & Reflective Journal",
      domain: "AI Engineering / Full-Stack",
      tagline: "Voice-first daily routine tracking and real-time AI journal synthesis with Groq & Gemini.",
      description:
        "A modern, full-stack daily routine tracker and reflective journal powered by Next.js, Supabase, Groq Whisper, and Gemini AI with real-time streaming insights.",
      image: "/projects/dincharya.jpg",
      role: "AI Product Engineer & Full-Stack Developer",
      timeline: "2026",
      status: "Production Ready",
      highlights: [
        "Groq Whisper v3 voice reflections with few-shot Hinglish transliteration engine",
        "Real-time NDJSON streaming journal synthesis powered by Groq Llama 3.3 & Gemini",
        "Parallelized dashboard loading with Supabase PostgreSQL and Row-Level Security (RLS)",
        "SHA-256 hash-based cache invalidation and conversational semantic journal search",
      ],
      tech: [
        "Next.js",
        "React",
        "Supabase",
        "Groq Whisper",
        "Llama 3.3",
        "Gemini AI",
        "Tailwind CSS",
        "Zod",
      ],
      links: {
        live: "https://dincharya-seven.vercel.app/",
      },
      details: {
        overview:
          "Dincharya (दिनचर्या) is an intelligent routine tracker and reflective journaling platform built to eliminate the friction of traditional daily reviews. By combining voice-first audio capture with Groq Whisper and streaming LLM synthesis, users can speak naturally in mixed English/Hindi and receive structured, stoic daily summaries and behavioral insights instantly.",
        problemStatement:
          "Traditional habit trackers and journaling apps require tedious manual typing at the end of exhausting workdays, leading to user drop-off within weeks. Furthermore, voice notes in non-English or hybrid languages (like Hinglish) are poorly supported by standard speech-to-text tools.",
        solution:
          "Dincharya pairs low-latency audio capture with Groq Whisper v3 and a custom Llama 3.3 few-shot prompt engine to seamlessly transliterate spoken Devanagari/Hinglish audio into clean Romanized text, while real-time NDJSON streaming delivers structured reflections and actionable insights in milliseconds.",
        targetAudience: [
          "Busy developers and engineers who want frictionless daily logs",
          "Bilingual speakers communicating in mixed English/Hinglish",
          "Habit builders tracking consistency and seeking AI-driven behavioral trends",
        ],
        useCases: [
          {
            title: "Voice-Driven Task Reflections",
            desc: "Record 15-second audio snippets directly alongside checklist items while on the go.",
          },
          {
            title: "Automated Daily Synthesis",
            desc: "Synthesize disparate daily notes into a coherent, structured evening journal entry.",
          },
          {
            title: "Conversational History Search",
            desc: "Query months of past journals using natural language semantic search (e.g. 'What was my workout consistency in June?').",
          },
        ],
        architecture: {
          summary:
            "Architected on Next.js App Router with Server Components and edge-friendly API route handlers, integrated with Supabase PostgreSQL for persistent multi-tenant data with Row-Level Security (RLS).",
          keyDecisions: [
            {
              title: "SHA-256 Hash Cache Invalidation",
              explanation:
                "Computes cryptographic SHA-256 hashes of daily completion data and reflection notes to bypass redundant LLM generation calls when data is unchanged, slashing API costs by over 70%.",
            },
            {
              title: "NDJSON HTTP Response Streaming",
              explanation:
                "Streams synthesized journal text word-by-word via NDJSON chunks directly from Groq Llama 3.3 to the client UI for perceived zero-latency response times.",
            },
            {
              title: "Strict Zod Schema Enforcement",
              explanation:
                "Validates all structured AI extraction payloads at runtime to guarantee typed integrity before writing to the database.",
            },
          ],
        },
        features: [
          {
            category: "AI & Voice Intelligence",
            items: [
              {
                name: "Groq Whisper v3 Transcription",
                description: "Sub-second speech-to-text processing for voice notes attached to checklist tasks.",
              },
              {
                name: "Few-Shot Hinglish Transliteration",
                description: "Llama 3.3 script correction converting mixed Devanagari and Urdu phonetics to Romanized Hinglish.",
              },
              {
                name: "Real-Time Streaming Synthesis",
                description: "Live token streaming of stoic journal entries and behavioral trend summaries.",
              },
              {
                name: "Conversational Semantic Search",
                description: "Natural language questioning across all historical journal entries.",
              },
            ],
          },
          {
            category: "Productivity & UX",
            items: [
              {
                name: "Parallelized Dashboard",
                description: "Concurrent data loading with Promise.all accelerating dashboard initialization by ~50%.",
              },
              {
                name: "Debounced Autosave",
                description: "Auto-saves reflection notes 1000ms after typing stops and on field blur.",
              },
              {
                name: "Glassmorphic Dark Theme",
                description: "Tailwind CSS dark mode with backdrop blurs and subtle luminous accents.",
              },
            ],
          },
        ],
        categorizedTech: [
          {
            category: "AI & LLM Services",
            skills: ["Groq Whisper v3", "Groq Llama 3.3", "Google Gemini API", "Hinglish Prompt Engine"],
          },
          {
            category: "Frontend & UI",
            skills: ["Next.js (App Router)", "React", "Tailwind CSS", "Web Audio API", "Lucide React"],
          },
          {
            category: "Backend & Database",
            skills: ["Supabase PostgreSQL", "Row-Level Security (RLS)", "Next.js Route Handlers", "Zod Validation"],
          },
        ],
        challengesAndLearnings: [
          {
            challenge: "High latency and token costs on repeated journal viewing.",
            solution: "Implemented content hashing (SHA-256) on daily task inputs to check against existing cached entries before making new LLM invocations.",
            impact: "Cut API consumption and reduced repeated page load times to under 150ms.",
          },
          {
            challenge: "Accurately transcribing spoken Hindi/Hinglish words mixed with English technical terms.",
            solution: "Designed a multi-stage prompt pipeline feeding raw Whisper transcripts into a specialized Llama 3.3 transliteration model.",
            impact: "Achieved over 95% phonetic accuracy on bilingual audio notes.",
          },
        ],
      },
    },
    {
      slug: "styleadda",
      title: "StyleAdda — Fast-Fashion Storefront",
      domain: "E-Commerce / Frontend Architecture",
      tagline: "High-performance men's fast-fashion e-commerce platform built with Next.js 16 and React 19.",
      description:
        "High-performance men's fast-fashion storefront built with Next.js 16 and React 19, featuring faceted category filters, flash-sale pricing engine, and typeahead search.",
      image: "/projects/styleadda.jpg",
      role: "Frontend Architect",
      timeline: "2026",
      status: "Production Ready",
      highlights: [
        "URL-synced faceted filtering system for sizes, colors, and categories with typeahead search",
        "Dynamic offers engine with coupon validation, live flash sale countdowns, and savings meters",
        "Optimized checkout flow with pincode delivery ETA checker and visual shipment timeline",
        "Comprehensive JSON-LD structured data and CSS variable design token system",
      ],
      tech: [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "Tailwind CSS v4",
        "Zustand v5",
        "Lucide React",
      ],
      links: {
        live: "https://styleadda.vercel.app/",
      },
      details: {
        overview:
          "StyleAdda is a bleeding-edge fast-fashion e-commerce storefront engineered for the Indian streetwear and casual menswear market. Built with Next.js 16 App Router and React 19, it delivers lightning-fast catalog navigation, faceted filtering, flash-sale countdown mechanics, and a frictionless mobile-first checkout flow.",
        problemStatement:
          "E-commerce websites frequently suffer from slow category page navigation, clunky mobile drawer interactions, and layout shifts during flash sales and filter changes.",
        solution:
          "Engineered a high-performance React 19 architecture with URL-synced faceted filters, CSS tokenized dark mode, lightweight Zustand stores, and debounced typeahead search overlay for immediate product discovery.",
        targetAudience: [
          "Young fashion-conscious shoppers seeking fast-fashion drops and streetwear",
          "Mobile-first e-commerce consumers expecting app-like speed and bottom navigation bars",
        ],
        useCases: [
          {
            title: "Faceted Apparel Discovery",
            desc: "Filter oversized hoodies, cargos, and tees by size, color, price range, and drop date with URL state preservation.",
          },
          {
            title: "Flash Sale & Offer Stacking",
            desc: "Real-time countdown rails with coupon code validation and automated savings meters.",
          },
          {
            title: "Serviceability & Order Tracking",
            desc: "Check pincode delivery ETA instantly on product detail pages and track active shipments via a vertical milestone timeline.",
          },
        ],
        architecture: {
          summary:
            "Built on Next.js 16 with React Server Components for instant catalog rendering and client-side micro-interactions powered by Tailwind CSS v4 and custom design tokens (`tokens.css`).",
          keyDecisions: [
            {
              title: "Decoupled Mock API Layer for Future Medusa.js Swap",
              explanation:
                "Structured all catalog and order endpoints in `lib/api/` to match Medusa.js shapes, enabling plug-and-play backend migration with zero UI modifications.",
            },
            {
              title: "CSS Token Design Architecture",
              explanation:
                "Centralized semantic color roles and spacing variables in CSS tokens with `[data-theme='dark']` overrides for flicker-free theme switching.",
            },
            {
              title: "Rich SEO & JSON-LD Schemas",
              explanation:
                "Implemented automatic JSON-LD generators for Product, Organization, and WebSite schemas for optimal Google Search rich snippet indexing.",
            },
          ],
        },
        features: [
          {
            category: "Storefront & Discovery",
            items: [
              {
                name: "Faceted Category Filtering",
                description: "Drawer and sidebar filter system synced with URL search params.",
              },
              {
                name: "Typeahead Search Overlay",
                description: "Fullscreen debounced instant search with keyboard shortcuts and category pills.",
              },
              {
                name: "Flash Sale Countdown Rails",
                description: "Live countdown clocks for high-conversion limited-time drops.",
              },
              {
                name: "Product Detail Gallery & Pincode Checker",
                description: "High-resolution image gallery, variant selectors, and live delivery ETA estimation.",
              },
            ],
          },
          {
            category: "Conversion & Checkout",
            items: [
              {
                name: "Slide-In Cart Drawer & Full Cart",
                description: "Dynamic quantity stepper, applied coupons, and visual savings meter.",
              },
              {
                name: "Mobile App-Like Bottom Tab Bar",
                description: "Native-feeling navigation for mobile shoppers.",
              },
              {
                name: "Shipment Event Timeline",
                description: "Visual vertical progress tracker for placed orders.",
              },
            ],
          },
        ],
        categorizedTech: [
          {
            category: "Core Stack",
            skills: ["Next.js 16 (Turbopack)", "React 19", "TypeScript 5 (Strict)", "Tailwind CSS v4"],
          },
          {
            category: "State & Utilities",
            skills: ["Zustand v5", "Lucide React", "JSON-LD SEO Engine", "Design Tokens"],
          },
        ],
        challengesAndLearnings: [
          {
            challenge: "Preventing client-server hydration mismatch on persisted dark mode and cart drawers in React 19.",
            solution: "Implemented inline blocking script execution for theme initialization and mounted state guards in hydration-sensitive drawer components.",
            impact: "Zero theme flashing and 100% clean hydration across all routes.",
          },
        ],
      },
    },
    {
      slug: "telegram-autosave",
      title: "Telegram Auto-Save & Deduplication Engine",
      domain: "Systems / Distributed Pipelines",
      tagline: "High-throughput concurrent media mirroring and 3-tier deduplication engine in Python.",
      description:
        "Automated high-throughput Python system for concurrent multi-channel media mirroring, real-time message listening, and three-tier deduplication.",
      image: "/projects/telegram-autosave.jpg",
      role: "Backend & Systems Engineer",
      timeline: "2026",
      status: "Production Ready",
      highlights: [
        "Concurrent multi-channel backup pipeline with async worker queues and chunked transfers",
        "Three-tier deduplication engine (Message ID, Telethon Document ID, and SHA-256 hash)",
        "Zero disk residue streaming transfers with immediate post-upload cleanup",
        "High-performance SQLite database in WAL mode with O(1) in-memory duplicate lookups",
      ],
      tech: [
        "Python 3",
        "AsyncIO",
        "Telethon / MTProto",
        "SQLite (WAL)",
        "FastTelethon",
      ],
      links: {
        github: "https://github.com/the-kalki/autoBackup",
      },
      details: {
        overview:
          "Telegram Auto-Save is a high-performance Python daemon engineered to continuously mirror media streams across multiple Telegram channels into centralized archives. It features historical backfill sweeps, real-time MTProto event listening, multi-worker chunked transfers, and an intelligent three-tier deduplication engine.",
        problemStatement:
          "Mirroring high-volume media across multiple Telegram broadcast channels causes duplicate files, excessive disk usage, API rate limit bans (`FloodWaitError`), and memory exhaustion on server nodes.",
        solution:
          "Developed an asynchronous, pipelined transfer architecture using Telethon and `FastTelethonhelper`, backed by a 3-tier deduplication hierarchy and SQLite Write-Ahead Logging (WAL) with in-memory caching to eliminate redundant downloads entirely.",
        targetAudience: [
          "Archivists and researchers managing media streams across multiple channels",
          "Communities requiring automated multi-channel content aggregation and deduplication",
        ],
        useCases: [
          {
            title: "Multi-Source Channel Backup",
            desc: "Concurrently sweep and mirror videos and documents from dozens of source channels into a destination channel.",
          },
          {
            title: "Real-Time Event Forwarding",
            desc: "Listen for new channel posts in real-time and mirror verified media with sub-second latency.",
          },
          {
            title: "Channel Duplicate Sanitation",
            desc: "Run the standalone `clean_dupes.py` engine to scan and purge existing duplicates from destination channels.",
          },
        ],
        architecture: {
          summary:
            "Built with Python 3, `asyncio`, and MTProto via Telethon. Uses parallel worker queues where downloading the next file overlaps with uploading the current file, backed by a WAL-mode SQLite database.",
          keyDecisions: [
            {
              title: "Three-Tier Deduplication Hierarchy",
              explanation:
                "Tier 0 checks `(source_chat_id, message_id)`; Tier 1 inspects `telegram_document_id` + `(file_size, duration)` before downloading; Tier 2 performs SHA-256 content hashing after download. 98% of duplicates are rejected before downloading a single byte.",
            },
            {
              title: "SQLite WAL Mode & In-Memory O(1) Lookups",
              explanation:
                "Loads known hashes into in-memory Python `set` structures on boot and operates SQLite in WAL mode to allow non-blocking concurrent writes across async workers.",
            },
            {
              title: "Reactive Flood Control",
              explanation:
                "Eliminated fixed sleep intervals in favor of reactive backoff triggers that dynamically adapt to Telegram's `FloodWaitError` constraints.",
            },
          ],
        },
        features: [
          {
            category: "Engine & Performance",
            items: [
              {
                name: "Async Pipeline Transfers",
                description: "Overlaps network I/O so next downloads begin while previous uploads finish.",
              },
              {
                name: "Parallel Chunk Telethon Transfers",
                description: "Leverages `FastTelethonhelper` for multi-part chunked MTProto transfers.",
              },
              {
                name: "Zero Disk Residue",
                description: "Immediate temp file cleanup post-upload to maintain small disk footprint.",
              },
              {
                name: "Streaming Duplicate Cleaner",
                description: "Reverse chronologically scans target channels with minimal RAM usage.",
              },
            ],
          },
        ],
        categorizedTech: [
          {
            category: "Core Technologies",
            skills: ["Python 3.11+", "AsyncIO", "Telethon (MTProto)", "FastTelethonhelper"],
          },
          {
            category: "Database & Storage",
            skills: ["SQLite3 (WAL Mode)", "In-Memory Set Caching", "Threading Locks", "SHA-256 Hashing"],
          },
        ],
        challengesAndLearnings: [
          {
            challenge: "Handling Telegram API rate limits without slowing down overall transfer throughput.",
            solution: "Implemented adaptive reactive backoff per worker rather than global process sleeps, combined with pre-download metadata deduplication.",
            impact: "Achieved sustained high-speed mirroring with zero rate-limit bans across days of continuous execution.",
          },
        ],
      },
    },
    {
      slug: "vaasna-designs",
      title: "Vaasna Designs — Digital Art Storefront",
      domain: "Digital Art / FinTech / Web",
      tagline: "Minimalist digital art e-commerce storefront with seamless Razorpay payment gateway integration.",
      description:
        "Minimalist, luxury digital artwork e-commerce storefront with seamless Razorpay payment gateway integration and dynamic product showcase.",
      image: "/projects/vaasna-designs.jpg",
      role: "Frontend & FinTech Developer",
      timeline: "2026",
      status: "Production Ready",
      highlights: [
        "Curated luxury digital art showcase and gallery layout with responsive design",
        "Direct Razorpay payment gateway integration with real-time transaction handling",
        "Ultra-fast client-side routing and lightweight bundle footprint powered by Vite 7",
      ],
      tech: [
        "React 19",
        "Vite 7",
        "Tailwind CSS 4",
        "React Router 7",
        "Razorpay API",
      ],
      links: {
        live: "https://vaasna-designs.vercel.app/",
      },
      details: {
        overview:
          "Vaasna Designs is an aesthetic digital art storefront dedicated to curated contemporary prints, generative designs, and visual artworks. Built with React 19, Vite 7, and Tailwind CSS v4, it features a warm luxury studio aesthetic and direct Razorpay checkout.",
        problemStatement:
          "Digital artists need an elegant, high-converting storefront that doesn't overwhelm buyers with complicated navigation while securely collecting payments in Indian Rupees (INR).",
        solution:
          "Designed a minimalist, typography-led gallery interface with instantaneous modal checkouts powered by the official Razorpay JS SDK.",
        targetAudience: [
          "Digital art collectors and interior decor enthusiasts",
          "Creative professionals seeking instant digital print downloads",
        ],
        useCases: [
          {
            title: "Artwork Gallery Browsing",
            desc: "Explore curated digital collections with fluid hover zooms and high-fidelity art previews.",
          },
          {
            title: "Instant Digital Purchase",
            desc: "Purchase artworks directly via UPI, cards, and netbanking through Razorpay modal integration.",
          },
        ],
        architecture: {
          summary:
            "Developed with Vite 7 and React 19, emphasizing sub-50KB bundle sizes, atomic components, and decoupled Razorpay utility modules.",
          keyDecisions: [
            {
              title: "Decoupled Payment Utility Wrapper",
              explanation:
                "Abstracted Razorpay SDK invocation into a reusable utility (`src/utils/razorpay.js`) with comprehensive callback handlers for success and error handling.",
            },
            {
              title: "CSS Custom Property Color System",
              explanation:
                "Defined custom CSS tokens (`--color-primary`, `--color-accent`, `--color-bg`) for a cohesive luxury art brand palette.",
            },
          ],
        },
        features: [
          {
            category: "Storefront & FinTech",
            items: [
              {
                name: "Minimalist Art Gallery",
                description: "Responsive showcase grid featuring high-resolution artwork previews and pricing.",
              },
              {
                name: "Razorpay Checkout Integration",
                description: "Secure payment modal with automatic INR paise conversions and transaction status handling.",
              },
              {
                name: "Instant Client-Side Routing",
                description: "React Router DOM 7 for fluid page transitions without full page reloads.",
              },
            ],
          },
        ],
        categorizedTech: [
          {
            category: "Frontend & Tooling",
            skills: ["React 19", "Vite 7", "Tailwind CSS 4", "React Router DOM 7"],
          },
          {
            category: "Payment & Integration",
            skills: ["Razorpay Web SDK", "INR Currency Engine", "Error Boundary Handling"],
          },
        ],
        challengesAndLearnings: [
          {
            challenge: "Ensuring reliable Razorpay SDK script loading across various client network conditions.",
            solution: "Built an async script verification check before initializing transaction modals with fallback user error alerts.",
            impact: "Flawless payment gateway invocation and error resilience.",
          },
        ],
      },
    },
    {
      slug: "financeme",
      title: "FinanceMe — Cloud-Native Banking System",
      domain: "Banking / Cloud Infrastructure",
      tagline: "End-to-end cloud-native banking backend with Terraform IaC, Jenkins CI/CD, and Prometheus observability.",
      description:
        "End-to-end cloud-native banking backend with automated provisioning, CI/CD, and monitoring.",
      image: "/projects/financeme.png",
      role: "DevOps & Cloud Architect",
      timeline: "2025",
      status: "Production Ready",
      highlights: [
        "Spring Boot backend with AWS RDS (MySQL)",
        "Infrastructure provisioning using Terraform",
        "CI/CD using Jenkins, Docker & Ansible",
        "System monitoring via Prometheus & Grafana",
      ],
      tech: [
        "Java",
        "Spring Boot",
        "AWS RDS",
        "Terraform",
        "Docker",
        "Jenkins",
        "Prometheus",
        "Grafana",
      ],
      links: {
        github: "https://github.com/the-kalki/prabhaw-portfolio",
      },
      details: {
        overview:
          "FinanceMe is an enterprise-grade cloud-native banking microservices platform designed for high availability, security, and automated continuous delivery. Built with Spring Boot and deployed on AWS, the entire infrastructure is codified with Terraform and monitored via Prometheus and Grafana.",
        problemStatement:
          "Financial institutions need resilient, zero-downtime transactional systems with automated infrastructure lifecycle management, strict security isolation, and proactive performance monitoring.",
        solution:
          "Implemented Infrastructure as Code (IaC) with Terraform on AWS, automated multi-branch CI/CD pipelines via Jenkins, containerized deployments with Docker and Ansible, and real-time observability dashboards.",
        targetAudience: [
          "Enterprise financial systems engineers",
          "DevOps and Cloud infrastructure teams",
        ],
        useCases: [
          {
            title: "Automated Banking Operations",
            desc: "Secure REST APIs for account transactions, balances, and multi-tenant ledger management.",
          },
          {
            title: "Automated Infrastructure Provisioning",
            desc: "Spin up reproducible AWS RDS, VPC, and EC2 resources with single-command Terraform scripts.",
          },
          {
            title: "Production Observability",
            desc: "Monitor request rates, database latency, and system health via custom Prometheus & Grafana dashboards.",
          },
        ],
        architecture: {
          summary:
            "Spring Boot RESTful microservices connected to AWS RDS MySQL instances within private VPC subnets, deployed via Docker containers and automated Jenkins pipelines.",
          keyDecisions: [
            {
              title: "Terraform Infrastructure as Code",
              explanation:
                "Version-controlled infrastructure state ensuring identical staging and production environments.",
            },
            {
              title: "Prometheus & Grafana Observability",
              explanation:
                "Integrated Spring Boot Actuator with Prometheus metrics scraping to trigger instant alerts on SLA breaches.",
            },
          ],
        },
        features: [
          {
            category: "Cloud Infrastructure & DevOps",
            items: [
              {
                name: "Automated Terraform IaC",
                description: "Codified AWS VPC, security groups, EC2 instances, and RDS MySQL database.",
              },
              {
                name: "Jenkins CI/CD Pipeline",
                description: "Multi-stage automated build, test, Docker image packaging, and Ansible deployment.",
              },
              {
                name: "Observability Suite",
                description: "Prometheus metrics scraper paired with Grafana dashboard visualizations.",
              },
            ],
          },
        ],
        categorizedTech: [
          {
            category: "Backend & Frameworks",
            skills: ["Java", "Spring Boot", "REST APIs", "Spring Data JPA"],
          },
          {
            category: "Cloud & Infrastructure",
            skills: ["AWS (RDS, EC2, VPC)", "Terraform (IaC)", "Docker", "Ansible", "Jenkins"],
          },
          {
            category: "Observability",
            skills: ["Prometheus", "Grafana", "Spring Actuator", "Linux (Ubuntu)"],
          },
        ],
        challengesAndLearnings: [
          {
            challenge: "Ensuring zero-downtime deployments while managing database migrations on AWS RDS.",
            solution: "Configured rolling Docker container updates managed through Ansible playbooks with pre-flight database health checks.",
            impact: "Achieved seamless deployments without service interruption.",
          },
        ],
      },
    },
  ],
};