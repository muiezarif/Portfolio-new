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
    slug: "padel-booking",
    title: "Padel Court Booking Marketplace",
    type: "Booking Platform",
    tech: "Node.js, Express, MongoDB, React, React Native, Moyasar payments, Twilio, DigitalOcean Spaces",
    summary:
      "A padel court booking marketplace: players book and pay in the app, venues manage courts and pricing, and the platform handles payouts.",
    details: "Padel court booking marketplace with a mobile app for players and web dashboards for venue owners and admins.",
    featured: true,
    caseStudy: {
      client: "A padel court booking startup in Saudi Arabia",
      problem:
        "Padel was growing fast in Saudi Arabia, but booking a court still meant calling the venue or messaging on WhatsApp. The founders wanted one marketplace where players find a court, pick a slot and pay on the spot, and where venue owners can run their courts without spreadsheets. They also needed a way to earn from it: a commission on bookings and a subscription for venues.",
      built: [
        "A REST API (Node.js, Express, MongoDB) serving three apps: a player mobile app, a venue-owner dashboard and an admin dashboard",
        "Online payments with Moyasar: card payments, saved cards and Apple Pay, plus cancellation (void) and refund flows",
        "A PDF invoice generated for every booking and stored in DigitalOcean Spaces",
        "Venue tools: courts, pricing, manual bookings for walk-ins and phone calls, and blocked time slots",
        "A settlement ledger that tracks what the platform owes each venue, per-venue commission rates and admin payouts",
        "Venue subscriptions with a scheduled job that checks payment dates and switches access on or off",
        "An approval workflow so new venues, new courts and edits to live listings go live only after an admin signs off",
        "Phone number verification for players by SMS code (Twilio)",
        "The venue-owner and admin dashboards in React",
      ],
      role:
        "Lead developer. I built the backend, the React Native player app, and the venue-owner and admin dashboards.",
      timeline: "",
      challenge:
        "Money moved in two directions. A player pays the platform, and the platform later pays the venue minus its commission. Every successful payment creates the booking, generates and stores its invoice, and adds the amount to that venue's settlement balance, so the admin always knows what is owed to whom. Cancellations go through the payment provider as a void, or as a refund once the payment has settled, so the booking status and the money never disagree. The second hard part was editing live listings. When a venue edits its details, the changes are held in a separate review record and applied only after an admin approves them, so players never see unapproved information.",
      status: "Delivered to the client. The client didn't take it to market.",
    },
  },
  {
    slug: "clinic-booking",
    title: "Clinic Booking Platform",
    type: "Healthcare Booking Platform",
    tech: "Node.js, Express, MongoDB, Next.js, React, Twilio",
    summary:
      "A clinic appointment platform: patients find clinics and doctors and book online, while clinics and doctors run their schedules from their own dashboards.",
    caseStudy: {
      client: "A healthcare startup in Saudi Arabia",
      problem:
        "Patients in Saudi Arabia usually book a clinic visit by phone, and clinics keep appointments in paper books or spreadsheets. The founders wanted one platform where patients can find a clinic or doctor, see their services and book a visit, and where clinics and doctors manage appointments and patients online.",
      built: [
        "A REST API (Node.js, Express, MongoDB) serving five apps with four separate logins: patients, clinics, doctors and admins",
        "A patient website in Next.js to browse clinics, doctors and services, read profiles and book an appointment",
        "A clinic dashboard to manage the clinic profile, its doctors, its patients and appointments",
        "A doctor dashboard with appointments, patients, reports and settlements",
        "An admin dashboard to manage clinics, doctors, patients and services, review approval requests and see reports",
        "Weekly availability for each doctor (open days and hours), shown on their profile so patients know when to book",
        "Search and paging on the doctor, patient and clinic lists in every dashboard",
        "Online bookings and appointments entered by clinic staff in one schedule, with patients matched by mobile number so their history stays in one record",
        "Phone number verification by SMS code (Twilio) and email-based password reset",
      ],
      role:
        "Lead developer. I designed and built the backend on my own and wrote most of the four frontends, working with one other developer.",
      timeline: "",
      challenge:
        "The same patient can arrive two ways: they book online, or they call and the clinic adds the appointment by hand. If each route created its own record, a clinic would end up with duplicate patients and a split history. Every appointment, from either route, looks up the patient by mobile number first and creates a new record only for a new number, so each clinic and doctor sees one patient with one history. Keeping five apps with four kinds of users on a single API was the other main design job: each role has its own login, its own set of endpoints and its own dashboard, built around what that person does every day.",
      status: "Delivered to the client. The client didn't take it to market.",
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
