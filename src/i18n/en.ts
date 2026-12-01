// All site text (the site is English only). It follows Juan's resume (public/Resume_Juan_Castelblanco.pdf).

export type ExperienceKind = "work" | "certification" | "internship" | "volunteer" | "education";

const en = {
  meta: {
    title: "Juan Castelblanco · Software Developer",
    description:
      "Juan David Rodriguez Castelblanco: software developer focused on React, TypeScript and Node.js, with a background in production support at OpenText.",
  },
  nav: {
    about: "About",
    projects: "Projects",
    skills: "Skills",
    experience: "Experience",
    contact: "Contact",
    resume: "Resume",
    menu: "Open menu",
    theme: "Toggle dark mode",
    mainLabel: "Main",
    mobileLabel: "Mobile menu",
    skip: "Skip to content",
  },
  hero: {
    status: "Open to Software Developer roles",
    hello: "Hi, I'm Juan.",
    role: "Software developer",
    lead: "Focused on React, TypeScript and Node.js, with a background in production support. I build useful web applications across the stack.",
    ctaProjects: "See projects",
    techLabel: "Technologies I work with",
    pauseMotion: "Pause animations",
    stats: [
      { value: "AWS", label: "Certified Cloud Practitioner" },
      { value: "OpenText", label: "Debugging enterprise SaaS in production" },
      { value: "Kasshy", label: "Personal finance app for newcomers in Canada" },
      { value: "GenAI · MCP", label: "Learning LLM APIs, agentic workflows and MCP" },
    ],
  },
  about: {
    eyebrow: "About",
    title: "A bit about me",
    paragraphs: [
      "Software developer focused on React, TypeScript and Node.js, with a background in production support. I'm looking for a software developer role where I can build useful web applications across the stack, contribute to a team and grow as an engineer.",
      "I started coding at 17, made the President's Honour List at Seneca and earned a Very Good rating during my internship at the Government of Ontario. At OpenText I've closed 228 enterprise support cases, so I know how real systems fail and what it takes to get customers back up and running.",
      "Outside of tech, you'll find me playing soccer, at the gym, playing drums or gaming with friends.",
    ],
  },
  projects: {
    eyebrow: "Projects",
    title: "Selected work",
    lead: "What I've built and what it does for the people who use it.",
    filters: { all: "All", web: "Web", backend: "Backend", aws: "AWS", extensions: "Extensions" },
    stackLabel: "Tech stack",
    whatTitle: "What it does",
    howTitle: "How it works",
    links: { site: "kasshy.com", api: "API code", ui: "UI code", code: "Code" },
    items: [
      {
        id: "kasshy",
        title: "Kasshy",
        summary: "Helps newcomers and young people in Canada see exactly what's left in their monthly budget.",
        bullets: [
          "Users import their bank transactions, categorize spending and see what's left in their monthly budget.",
          "Built the Next.js web app and the NestJS API that stores transactions and budgets in PostgreSQL.",
        ],
      },
      {
        id: "fragments",
        title: "Fragments",
        summary: "Lets signed-in users store text and images and get them back in the format they need.",
        bullets: [
          "Users sign in with Amazon Cognito and can retrieve a saved fragment in another format, such as Markdown to HTML.",
          "Every tagged release is tested in GitHub Actions and deployed to Amazon ECS automatically.",
        ],
      },
      {
        id: "timer",
        title: "Timer SaaS Team",
        summary: "A browser extension the OpenText SaaS support team uses to get back to Available after breaks.",
        bullets: [
          "After an agent saves a 15-minute break or 1-hour lunch, it counts down and sets the agent back to Available automatically.",
          "Countdown, downloadable JSON logs, and timer recovery after a page refresh or browser restart.",
        ],
      },
    ],
    // "How it works" diagrams (light pulses travel along each connection)
    diagrams: {
      kasshy: {
        alt: "Kasshy architecture: bank transactions are imported in the Next.js web app, which calls a NestJS API that stores transactions and budgets in PostgreSQL.",
        nodes: { bank: "Bank transactions", web: "Web app", api: "API", db: "PostgreSQL" },
        captions: { web: "Next.js", api: "NestJS", db: "Budgets" },
      },
      fragments: {
        alt: "Fragments architecture: the web UI calls the Express API, which runs in Docker on Amazon ECS, checks Cognito tokens (JWT), stores fragment data in S3 and metadata in DynamoDB.",
        nodes: { ui: "Web UI", api: "Express API", auth: "Cognito", data: "S3", meta: "DynamoDB" },
        captions: { api: "Docker · ECS" },
      },
    },
  },
  skills: {
    eyebrow: "Skills",
    title: "What I use, and what I'm learning",
    lead: "The skills on my resume, plus what I'm learning now. Learning is kept separate on purpose: these are in progress.",
    tabSkills: "Skills",
    tabLearning: "Learning now",
    spokenLabel: "Languages",
    spoken: "Spanish (native) · English (professional)",
    groups: {
      frontend: "Front end",
      backend: "Back end & data",
      cloud: "Cloud & testing",
      tools: "Tools & AI",
    },
    applyingLabel: "Applying it in",
    learning: {
      agentic: {
        title: "Agentic AI for coding",
        summary: "Working with AI coding agents that read, plan, edit and test code, while I review every change.",
        applying: "Kasshy: I plan the work and build with agents, reviewing each diff.",
      },
      integrations: {
        title: "Generative AI & MCP",
        summary: "Bringing LLMs into real apps: prompt engineering, structured output, tool calling and MCP, while keeping keys and costs under control.",
        applying: "",
      },
      java: {
        title: "Java & Spring Boot",
        summary: "Going from college Java to REST APIs with a database and tests.",
        applying: "",
      },
    },
  },
  experience: {
    eyebrow: "Experience",
    title: "Experience & education",
    lead: "What I delivered for customers, teams and the community.",
    more: "More details",
    highlightsLabel: "Highlights",
    highlights: [
      { value: "228 cases", label: "Closed at OpenText in six months" },
      { value: "Very Good", label: "Work-term rating, Government of Ontario" },
      { value: "Correo Canadiense", label: "Featured for my volunteer work" },
      { value: "Honour List", label: "Seneca, Summer and Fall 2023" },
    ],
    kinds: { work: "Work", certification: "Certification", internship: "Internship", volunteer: "Volunteer", education: "Education" },
    items: [
      {
        kind: "work" as ExperienceKind,
        when: "Sep 2025 — Present · Waterloo, ON",
        role: "Technical Support Specialist",
        org: "OpenText",
        bullets: [
          "Closed 228 enterprise support cases from December 2025 through May 2026.",
          "Troubleshoot SSO, OAuth and integration failures for global customers using LoadRunner and ALM, helping restore access to business-critical testing platforms.",
          "Share reproduction steps and diagnostics with Operations, Engineering and R&D on escalated cases, and keep customers informed through fixes and validation.",
          "Built Timer SaaS Team, a browser extension the support team uses to return to Available after breaks.",
        ],
      },
      {
        kind: "internship" as ExperienceKind,
        when: "Sep 2022 — Apr 2023 · Toronto, ON",
        role: "Application Developer",
        org: "Government of Ontario",
        bullets: [
          "Earned a \u201cVery Good\u201d first-term rating. My supervisor noted how quickly I applied new tools to prototypes.",
          "Worked with designers and developers in the Rapid Prototype Design Unit to add features and fix interface bugs on an internal React page.",
        ],
      },
      {
        kind: "volunteer" as ExperienceKind,
        when: "2022 — 2023 · Toronto, ON",
        role: "Technical Support Engineer",
        org: "Hispanotech",
        bullets: [
          "Organized workshops and networking events for Latin American tech professionals in Canada. Correo Canadiense featured my volunteer work.",
        ],
      },
      {
        kind: "certification" as ExperienceKind,
        when: "Amazon Web Services",
        role: "AWS Certified Cloud Practitioner",
        org: "AWS",
        bullets: ["Core AWS services, global infrastructure, security and the shared responsibility model, pricing and support."],
      },
      {
        kind: "education" as ExperienceKind,
        when: "May 2021 — Apr 2024 · Toronto, ON",
        role: "Computer Programming and Analysis (Advanced Diploma)",
        org: "Seneca Polytechnic",
        bullets: ["President's Honour List, Summer and Fall 2023."],
      },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's build something",
    highlight: "useful.",
    lead: "I'm looking for a software developer role where I can build web applications across the stack and grow with a team. The fastest way to reach me is email.",
    email: "Email me",
    offClock: "Off the clock: soccer ⚽ · gym 🏋️ · drums 🥁 · video games 🎮",
    footer: "Built with Astro, React, shadcn/ui and Motion",
  },
};

export default en;
export type Content = typeof en;
