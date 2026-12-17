// Single source of truth for projects (home page, portfolio page and case-study pages).
//
// Case-study fields left empty are simply not shown on the page. Fill them in as you
// collect notes, screenshots (put them in /public/work/<slug>/) and Loom links.
// Only write what really happened: no invented results or testimonials.

export type CaseStudy = {
  client?: string; // how to describe the client without naming them, unless you have permission
  problem?: string;
  built?: string[];
  role?: string;
  timeline?: string; // e.g. "7 weeks from kickoff to App Store"
  challenge?: string; // the hardest technical problem and how you solved it
  status?: string; // where it is now, stated honestly
  images?: { src: string; alt: string }[];
  loomUrl?: string;
  liveUrl?: string;
};

export type Project = {
  slug: string;
  title: string;
  type: string;
  tech: string;
  summary: string;
  details?: string;
  featured?: boolean; // shown on the home page (keep it to 3)
  caseStudy?: CaseStudy; // gets its own page at /work/<slug>
  published?: boolean; // false hides the project everywhere
};

export const projects: Project[] = [
  {
    slug: "dispatch-system",
    title: "Delivery Dispatch System",
    type: "Operations Platform",
    tech: "",
    summary: "A delivery dispatch system that's still running in production.",
    // Hidden until you confirm you're allowed to show it (check your client contract),
    // and add the details. Then set published: true and featured: true.
    published: false,
    caseStudy: {},
  },
  {
    slug: "courtena",
    title: "Courtena",
    type: "Booking Platform",
    tech: "React.js, React Native",
    summary:
      "A two-sided booking platform for padel venues: a mobile app for players and a web portal for venue owners.",
    details: "Online padel venue booking system with mobile app for customers and web portal for venue owners.",
    featured: true,
    caseStudy: {
      client: "A sports-venue business in Saudi Arabia",
      problem:
        "Players needed a quick way to find an open court and book it, and venue owners needed one place to manage their courts and bookings across several venues.",
      built: [
        "A React Native mobile app for players to find venues and book courts",
        "A React web portal for venue owners to manage courts, availability and bookings",
        "A SaaS setup, so several venues run on the same platform",
      ],
      role: "",
      timeline: "",
      challenge: "",
      status: "",
    },
  },
  {
    slug: "uru",
    title: "URU Retail App",
    type: "Retail / EPOS",
    tech: "React Native, AI",
    summary:
      "A retail mobile app for inventory, sales (EPOS) and analytics, with AI-powered receipt scanning.",
    details: "Retail store inventory management app with analytics and EPOS system for product sales.",
    featured: true,
    caseStudy: {
      client: "A UK retail business",
      problem:
        "The store needed to manage stock, sell products and see how sales were going from one mobile app.",
      built: [
        "Inventory management for store stock",
        "An EPOS flow for selling products from the app",
        "Sales analytics",
        "AI integration with a receipt-detection algorithm",
      ],
      role: "",
      timeline: "",
      challenge: "",
      status: "",
    },
  },
  {
    slug: "journaly",
    title: "Journaly",
    type: "AI Mobile App",
    tech: "React Native, OpenAI",
    summary: "An AI-powered journaling and mood-tracking mobile app.",
    details: "Created an AI-powered journaling and mood-tracking app using React Native and OpenAI APIs.",
    featured: true,
    caseStudy: {
      problem: "",
      built: [
        "Journaling and mood tracking in a cross-platform React Native app",
        "AI features built on OpenAI's API",
      ],
      role: "",
      timeline: "",
      challenge: "",
      status: "",
    },
  },
  {
    slug: "healthtracker",
    title: "HealthTracker.me",
    type: "Healthcare Platform",
    tech: "Next.js, Node.js, Mobile App, AI, Apple HealthKit",
    summary: "Healthcare platform for providers, plus a patient app with AI symptom logging.",
    details:
      "Built a provider portal to manage patients and onboarding. Patients can log symptoms via mobile app while speaking to an AI agent, with Apple HealthKit integration.",
  },
  {
    slug: "myconscent",
    title: "MyConscent",
    type: "SaaS Web App",
    tech: "Next.js, Node.js, AI",
    summary: "AI-powered legal document generator for real estate and agreements.",
    details:
      "Built a platform that generates legal documents using AI, including real estate consent forms, NDAs and other property-related templates.",
  },
  {
    slug: "digitvl",
    title: "Music Streaming Platform",
    type: "Web Platform",
    tech: "React.js, Next.js, Stripe",
    summary: "Streaming platform for independent music artists with user management and content delivery.",
    details: "Built Digitvl.com for independent artists. Integrated Stripe for subscriptions and one-time payouts.",
  },
  {
    slug: "thehomies",
    title: "TheHomies",
    type: "Community Platform",
    tech: "Next.js, Node.js, MongoDB",
    summary: "Community platform with social features, subscriptions and gifting.",
    details: "Developed a community platform with video posting, gifting, subscriptions and modern social features.",
  },
  {
    slug: "soclean",
    title: "Soclean",
    type: "Service Platform",
    tech: "Next.js, Node.js",
    summary: "Cloud laundry service platform for online pickup and delivery booking.",
    details: "Cloud laundry service platform for online laundry pickup and delivery booking.",
  },
  {
    slug: "hospital-management",
    title: "Hospital Management System",
    type: "Business System",
    tech: "MERN Stack",
    summary: "Internal hospital management platform for a Saudi client.",
    details:
      "Built a hospital management system for internal workflows including patient records, admin operations and staff processes.",
  },
  {
    slug: "property-platform",
    title: "Property Sales & Rental Platform",
    type: "Web Platform",
    tech: "MERN Stack",
    summary: "Platform for managing property sales, rentals and distribution workflows.",
    details: "Worked on a Saudi-based property platform focused on sales and rental workflows and distribution management.",
  },
  {
    slug: "saudia-lawyers-conference",
    title: "Saudia Lawyers Conference Website",
    type: "Website",
    tech: "Next.js",
    summary: "Event website built for a Saudi client.",
    details: "Built the Saudia Lawyers Conference website with a modern responsive UI and event-focused structure.",
  },
  {
    slug: "kids-sports-app",
    title: "Kids Sports Learning App",
    type: "Mobile App",
    tech: "Mobile App",
    summary: "Sports learning app for kids, built for a German client.",
    details: "Developed and deployed a kids' sports learning application for a German client.",
  },
  {
    slug: "vbc",
    title: "VBC by EC",
    type: "Mobile App",
    tech: "Android Native",
    summary: "Native Android e-learning app, similar to Udemy.",
    details: "Developed and maintained the e-learning platform's Android app. Managed app updates, version control and technical support.",
  },
];

export const publishedProjects = projects.filter((p) => p.published !== false);
export const featuredProjects = publishedProjects.filter((p) => p.featured);
export const caseStudyProjects = publishedProjects.filter((p) => p.caseStudy);
