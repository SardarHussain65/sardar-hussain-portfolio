export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServicePage {
  slug: string;
  shortLabel: string;
  eyebrow: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  serviceType: string;
  intro: string;
  keywords: readonly string[];
  capabilities: readonly {
    title: string;
    detail: string;
  }[];
  techStack: readonly string[];
  relatedProjectSlugs: readonly string[];
  faqs: readonly ServiceFaq[];
}

export const services: readonly ServicePage[] = [
  {
    slug: "react-native-mobile-developer",
    shortLabel: "React Native & Mobile",
    eyebrow: "Mobile App Development",
    title: "React Native & Mobile App Developer for iOS & Android",
    metaTitle: "React Native & Mobile App Developer (iOS & Android)",
    metaDescription:
      "Hire Sardar Hussain — React Native and mobile app developer building fast 60 FPS iOS & Android apps with Expo, Mapbox, Stripe, Socket.IO, and App Store publishing.",
    serviceType: "Mobile Application Development",
    intro:
      "I design and ship production iOS and Android applications using React Native, Expo, and TypeScript. From live GPS ride-hailing maps and on-demand marketplaces to offline-first audio apps rated 5.0 stars on Google Play, every build targets 60 FPS fluidity and clean store releases.",
    keywords: [
      "React Native Developer",
      "Mobile App Developer",
      "iOS and Android Developer",
      "Expo Developer",
      "React Native Freelancer",
      "Cross-Platform Mobile Engineer",
    ],
    capabilities: [
      {
        title: "60 FPS Cross-Platform iOS & Android Apps",
        detail:
          "Single TypeScript codebase with native-feel gestures via Reanimated, instant local storage with MMKV, and predictable state via Zustand or Redux Toolkit.",
      },
      {
        title: "Live Maps, GPS Tracking & Real-Time Sockets",
        detail:
          "Interactive Mapbox navigation, smooth vehicle tracking along roads, background location updates, and sub-second Socket.IO dispatch.",
      },
      {
        title: "In-App Payments & Push Notifications",
        detail:
          "Native Stripe PaymentSheet checkout (Apple Pay, Google Pay, cards), secure JWT & OTP authentication, and reliable Expo Push notifications.",
      },
      {
        title: "End-to-End Store Publishing",
        detail:
          "Automated EAS Build pipelines, Android ProGuard/R8 optimization, code signing, and smooth approvals for Apple App Store and Google Play.",
      },
    ],
    techStack: [
      "React Native",
      "Expo SDK 52+",
      "TypeScript",
      "Reanimated",
      "MMKV",
      "Mapbox",
      "Socket.IO",
      "Stripe PaymentSheet",
      "Zustand",
      "Redux Toolkit",
      "EAS Build",
    ],
    relatedProjectSlugs: ["apnaustad", "ayy", "hamdania", "qbox"],
    faqs: [
      {
        question: "Do you build for both iOS and Android from one codebase?",
        answer:
          "Yes. Using React Native and Expo with TypeScript, I ship native-feeling apps for both iOS and Android while keeping platform-specific polish for gestures, permissions, and payments.",
      },
      {
        question: "Can you integrate live GPS tracking and Stripe payments?",
        answer:
          "Yes. I have shipped production ride-hailing (Ayy Ride) and home-service booking apps (ApnaUstad) featuring live Mapbox tracking, Socket.IO updates, and Stripe PaymentSheet.",
      },
      {
        question: "Do you handle App Store and Google Play submission?",
        answer:
          "Yes. I manage cloud builds with EAS Build, ProGuard/R8 keep rules, signing certificates, and store review submissions through launch.",
      },
    ],
  },
  {
    slug: "smart-tv-app-developer",
    shortLabel: "Smart TV Apps",
    eyebrow: "Connected TV & Streaming",
    title: "Smart TV App Developer — Roku, Android TV, Samsung Tizen & LG webOS",
    metaTitle: "Smart TV App Developer (Roku, Android TV, Tizen, webOS)",
    metaDescription:
      "Experienced Smart TV app maker building fast video streaming & IPTV apps for Roku BrightScript, Android TV, Samsung Tizen, and LG webOS with smooth D-pad navigation.",
    serviceType: "Smart TV Application Development",
    intro:
      "Smart TVs have tight memory limits, slower CPUs, and require effortless remote-control (D-pad) navigation from the couch. I build dedicated streaming and IPTV applications across Roku (BrightScript), Android TV, Samsung Tizen, and LG webOS with fast HLS playback and responsive focus handling.",
    keywords: [
      "Smart TV App Developer",
      "TV App Maker",
      "Roku BrightScript Developer",
      "Android TV Developer",
      "Samsung Tizen TV Developer",
      "LG webOS App Developer",
      "IPTV & HLS Streaming Developer",
    ],
    capabilities: [
      {
        title: "Native Roku Channels in BrightScript",
        detail:
          "Custom SceneGraph UI, fast channel guides (EPG), instant remote-control responsiveness, and memory-safe poster caching for Roku sticks and TVs.",
      },
      {
        title: "Android TV, Samsung Tizen & LG webOS",
        detail:
          "Dedicated connected-TV apps engineered for spatial focus navigation, 10-foot UI readability, and low-RAM Smart TV hardware.",
      },
      {
        title: "Buffer-Free HLS & Adaptive Video Playback",
        detail:
          "Hardware-accelerated live TV and VOD streaming with adaptive bitrate switching, multi-language audio tracks, and closed captions.",
      },
      {
        title: "Live EPG Guides & Fast Disk Caching",
        detail:
          "Instant channel switching and smooth scrolling across thousands of live channels, movies, and series without frame drops.",
      },
    ],
    techStack: [
      "Roku BrightScript",
      "Android TV",
      "Samsung Tizen",
      "LG webOS",
      "HLS Video",
      "expo-video",
      "Spatial Navigation",
      "IPTV / EPG",
    ],
    relatedProjectSlugs: ["duplex"],
    faqs: [
      {
        question: "Which Smart TV platforms do you build apps for?",
        answer:
          "I build production TV apps for Roku (native BrightScript), Android TV / Google TV, Samsung Tizen, and LG webOS.",
      },
      {
        question: "Can you build a custom video streaming or IPTV app?",
        answer:
          "Yes. I engineered Duplex TV across all major Smart TV operating systems, including Live TV EPG guides, Movies & Series hubs, adaptive HLS playback, and multi-track audio/subtitles.",
      },
      {
        question: "How do you ensure smooth remote-control navigation on older TVs?",
        answer:
          "I use deterministic spatial focus management, lightweight rendering trees, and local disk/memory caching so D-pad movement stays instant even on low-memory TV hardware.",
      },
    ],
  },
  {
    slug: "react-nextjs-developer",
    shortLabel: "React & Next.js Web",
    eyebrow: "Full-Stack Web Engineering",
    title: "React & Next.js Full-Stack Web Developer",
    metaTitle: "React & Next.js Full-Stack Developer — Fast Web Apps",
    metaDescription:
      "React and Next.js developer building fast, SEO-ready web apps, admin dashboards, and Node.js / PostgreSQL backends with TypeScript and Tailwind CSS.",
    serviceType: "Web Application Development",
    intro:
      "I build modern React and Next.js web applications paired with reliable Node.js and PostgreSQL backends. Whether you need a high-converting marketing site, a real-time admin portal for your mobile product, or a complete full-stack platform, I deliver clean TypeScript architecture and 100 Lighthouse SEO.",
    keywords: [
      "React Developer",
      "Next.js Developer",
      "Full-Stack TypeScript Developer",
      "React Admin Dashboard Developer",
      "Node.js PostgreSQL Developer",
      "Frontend Engineer",
    ],
    capabilities: [
      {
        title: "Next.js App Router & Technical SEO",
        detail:
          "Static & server-rendered pages with structured data (JSON-LD), fast Core Web Vitals, semantic HTML, and crisp Open Graph previews.",
      },
      {
        title: "Admin Dashboards & Operations Portals",
        detail:
          "Real-time React dashboards for managing bookings, users, payouts, and live service operations — built alongside mobile apps.",
      },
      {
        title: "Node.js, Express, FastAPI & PostgreSQL",
        detail:
          "Relational database schemas, REST APIs, Redis caching, Socket.IO real-time events, and secure token-based authentication.",
      },
      {
        title: "Responsive Design Systems with Tailwind CSS",
        detail:
          "Mobile-first layouts, dark/light theming, interactive graphics, and accessible UI components that work seamlessly across devices.",
      },
    ],
    techStack: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Sequelize",
      "Redis",
      "Socket.IO",
    ],
    relatedProjectSlugs: ["apnaustad", "ayy"],
    faqs: [
      {
        question: "Can you build both the mobile app and the web backend/admin portal?",
        answer:
          "Yes. For ApnaUstad, I built the entire ecosystem solo: the React Native customer & worker app, the Node.js + PostgreSQL API, Socket.IO live tracking, and the React web admin dashboard.",
      },
      {
        question: "Do you optimize React and Next.js sites for Google SEO?",
        answer:
          "Yes. I use static prerendering, semantic HTML headings, JSON-LD structured data, sitemaps, and performance tuning so pages index cleanly and load fast on mobile.",
      },
    ],
  },
  {
    slug: "ai-integration-developer",
    shortLabel: "AI Implementation",
    eyebrow: "AI Engineering & Automation",
    title: "AI Implementer & AI Integration Developer for Mobile & Web Apps",
    metaTitle: "AI Implementer & AI Integration Developer (LangChain, OpenAI)",
    metaDescription:
      "AI implementer integrating OpenAI, LangChain, LangGraph, and MCP workflows into real mobile and web apps — conversational assistants, triage chat, and automation.",
    serviceType: "AI Integration & Implementation",
    intro:
      "I help teams turn AI models into practical, reliable product features. From conversational healthcare assistants inside React Native apps to stateful multi-step agents built with LangChain, LangGraph, FastAPI, and the Model Context Protocol (MCP), I focus on fast responses, validated outputs, and real user value.",
    keywords: [
      "AI Implementer",
      "AI Integration Developer",
      "AI App Developer",
      "LangChain Developer",
      "LangGraph Developer",
      "OpenAI API Integration",
      "MCP Protocol Developer",
    ],
    capabilities: [
      {
        title: "AI Chat & Guided Assistants in Mobile & Web Apps",
        detail:
          "Natural conversational UX integrated directly into React Native and Next.js apps, such as symptom triage and clinic matching in Vena AI.",
      },
      {
        title: "Stateful Multi-Step Agents (LangChain & LangGraph)",
        detail:
          "Tool-calling workflows that retain context across turns, query your APIs or databases safely, and validate structured outputs.",
      },
      {
        title: "Model Context Protocol (MCP) & API Tooling",
        detail:
          "Connecting LLMs to internal services, search indexes, and external APIs using clean, standardized tool interfaces.",
      },
      {
        title: "FastAPI Microservices & Vector Search",
        detail:
          "Python FastAPI services with Redis caching, rate limits, and vector embeddings for accurate, low-latency retrieval.",
      },
    ],
    techStack: [
      "OpenAI API",
      "LangChain",
      "LangGraph",
      "MCP Protocol",
      "Vector Embeddings",
      "FastAPI",
      "Redis",
      "React Native",
      "Next.js",
    ],
    relatedProjectSlugs: ["vena", "apnaustad"],
    faqs: [
      {
        question: "Can you add AI features into an existing React Native or React app?",
        answer:
          "Yes. I integrate LLM chat, smart search, document/image analysis, and automated workflows into existing mobile and web products via clean server-side APIs.",
      },
      {
        question: "How do you keep AI responses reliable and fast in production?",
        answer:
          "I use structured schema validation (like Zod), context pruning, Redis caching for repeated queries, and server-side API keys so outputs stay predictable and secure.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServicePage | undefined {
  return services.find((service) => service.slug === slug);
}
