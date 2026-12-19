// Work history, used by the Experience page and the PDF CV (/api/cv).
// Kept in line with LinkedIn. Newest first.

export type Role = { title: string; type?: string; period: string };

export type Job = {
  title: string;
  company: string;
  type?: string; // Contract, Part-time, Full-time, Self-employed
  period: string;
  location: string;
  description?: string;
  points: string[];
  roles?: Role[]; // several positions at the same company
};

export const experience: Job[] = [
  {
    title: "Technical Lead",
    company: "DASH",
    type: "Contract",
    period: "Jan 2025 – Present",
    location: "Saudi Arabia, remote",
    description: "Leading work on logistics, admin dashboards, APIs and scalable backend services for Saudi-based operations.",
    points: [
      "Built and maintained Node.js and MongoDB backend systems",
      "Worked on AdminJS dashboards and internal tooling",
      "Handled performance issues, database spikes and production debugging",
      "Integrated third-party services and tracking systems",
    ],
  },
  {
    title: "Senior Software Engineer",
    company: "Healthtracker.me",
    type: "Contract",
    period: "Sep 2024 – Dec 2025",
    location: "United States, remote",
    points: [
      "Built the provider portal for managing patients and onboarding",
      "Built AI symptom logging in the patient mobile app, where patients log symptoms by talking to an AI agent",
      "Integrated Apple HealthKit",
    ],
  },
  {
    title: "Software Engineer",
    company: "DIGITVL",
    type: "Part-time",
    period: "Jan 2021 – Sep 2024",
    location: "United States, remote",
    points: [
      "Built and maintained Digitvl.com, a music streaming platform for independent artists",
      "Integrated Stripe for subscriptions and one-time payouts",
    ],
  },
  {
    title: "Android Developer",
    company: "Extreme Commerce",
    type: "Contract",
    period: "Jan 2021 – Apr 2022",
    location: "Pakistan, remote",
    points: [
      "Developed and maintained the e-learning platform's Android app",
      "Managed app updates, version control and technical support",
      "Wrote technical documentation and handled client-side integration",
    ],
  },
  {
    title: "Software Engineer",
    company: "Independent IT Consultant / Developer",
    type: "Self-employed",
    period: "Mar 2020 – Present",
    location: "Remote",
    description: "Working with international clients to build web platforms, mobile apps and SaaS products.",
    points: [
      "Built a sports booking SaaS for multiple venues for a Saudi client",
      "Built a clinic booking platform for a Saudi client, with patient, clinic, doctor and admin apps",
      "Built a retail management mobile app for a UK-based client, with AI integration and a receipt-detection algorithm",
      "Worked on a property sales and rental distribution platform for a Saudi client",
      "Built the Saudia Lawyers Conference website for a Saudi client",
      "Developed thehomies.app, a community platform with video posting, gifting and subscriptions",
      "Created MyConscent, an AI-powered legal document generation platform",
      "Developed and deployed a kids' sports learning app for a German client",
      "Created flow diagrams, use cases and project architecture independently",
      "Built admin dashboards, CRMs and booking systems on the MERN stack",
    ],
  },
  {
    title: "Android Software Engineer",
    company: "Suave Solutions",
    period: "Sep 2019 – Mar 2020",
    location: "Lahore, Pakistan",
    roles: [
      { title: "Jr Android Software Engineer", type: "Full-time", period: "Dec 2019 – Mar 2020" },
      { title: "Android Software Engineer Intern", period: "Sep 2019 – Dec 2019" },
    ],
    points: [
      "Worked with MVVM, Dagger2, RxJava and Retrofit",
      "Built and maintained scalable Android applications",
      "Improved UI/UX, debugging and versioning workflows",
    ],
  },
  {
    title: "Freelance Programmer",
    company: "Self-employed",
    period: "Jun 2017 – Sep 2018",
    location: "Pakistan",
    points: [],
  },
];

export const education = {
  degree: "BSc Software Engineering",
  school: "University of Lahore",
  period: "2015 – 2019",
};
