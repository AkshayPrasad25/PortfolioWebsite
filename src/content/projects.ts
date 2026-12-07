/**
 * Projects. Only the ones Akshay selected are featured. Wording rules:
 * - FinPilot is a rule-based finance app with ONE confidence-gated LLM step.
 *   Never call it "multi-agent". The agents were how it was BUILT.
 * - Team projects say so, and say what Akshay personally built.
 * - Nothing here is a metric he didn't give.
 */

export type ProjectLink = { label: string; href: string; note?: string };

export type Project = {
  slug: string;
  name: string;
  /** One line, plain: what it is. */
  tagline: string;
  kind: "Independent" | "Team project" | "Hackathon, team of 2";
  status: string;
  stack: string[];
  summary: string;
  problem: string;
  contribution: string[];
  /** Ordered stages, used to draw the system diagram on the case page. */
  flow: { label: string; detail: string; tone?: "signal" | "current" | "plain" }[];
  decisions: { title: string; body: string }[];
  links: ProjectLink[];
  recognition?: string;
  /** Short note shown where a repo link would be. */
  codeNote?: string;
};

export type FinPilotCaseStudy = Project & {
  buildStory: string[];
  pipelineNote: string;
  working: string[];
  notBuilt: string[];
  tests: string;
  demo: { href: string; login: string; password: string; note: string };
};

export const finpilot: FinPilotCaseStudy = {
  slug: "finpilot",
  name: "FinPilot",
  tagline: "Shows where your salary went, from your own bank statements.",
  kind: "Independent",
  status: "In development, not deployed",
  stack: [
    "React 19",
    "TypeScript",
    "Vite",
    "Tailwind 4",
    "TanStack Query",
    "Recharts",
    "Node 22",
    "Express 5",
    "zod",
    "Python",
    "FastAPI",
    "PostgreSQL 16",
    "GitHub Actions",
  ],
  summary:
    "Upload your bank statements as PDF (password-protected ones too) or CSV. FinPilot reads them, labels every transaction with a type and a category, and asks you about the ones it isn't sure of. Then it shows where your salary went for each pay cycle: income, spending, savings rate, investments, card payments, recurring payments and month-on-month trends.",
  problem:
    "Bank statements hold everything you need to understand your money, in a form that's hard to read. FinPilot turns them into answers, with one rule: every figure is calculated in code and traces back to the transactions behind it. Nothing is guessed by an AI.",
  contribution: [
    "Product owner and engineering lead: I set the scope, wrote the architecture and reviewed every change.",
    "Designed the TypeScript monorepo, the shared zod contracts and the database's row-level security.",
    "Specified the deterministic finance engine and the single, gated LLM step.",
  ],
  buildStory: [
    "FinPilot is my first serious project exploring AI, and most of that exploration is in how it was built rather than in the product.",
    "I ran it as a team of Claude Code agents. A lead architect agent coordinated specialists for the web app, the finance engine, the API and database, the LLM service and QA, each working in its own git worktree in parallel. A separate agent acted as a senior finance reviewer and wrote the domain rulings the code is tested against.",
    "My job was product owner and engineering lead. Every change went through CI and through my review before it merged.",
  ],
  pipelineNote:
    "Inside the product, the AI is one step. Everything before and after it is rules and arithmetic.",
  flow: [
    {
      label: "Import",
      detail: "PDF or CSV, password-protected PDFs included. Duplicates are detected.",
      tone: "plain",
    },
    {
      label: "Rebuild",
      detail: "PDF tables are rebuilt from text positions. A running-balance check on every row blocks any file that doesn't add up.",
      tone: "plain",
    },
    {
      label: "Rules",
      detail: "Your own rules label what they can, and always win.",
      tone: "plain",
    },
    {
      label: "LLM step",
      detail: "Masked descriptions only (digits become 9, names become NAME). Answers must come from a fixed category list with confidence of 0.80 or more.",
      tone: "current",
    },
    {
      label: "Review",
      detail: "Anything below the bar goes to you. Every decision can be undone.",
      tone: "plain",
    },
    {
      label: "Finance engine",
      detail: "Pure TypeScript, integer paise. Pay-cycle metrics, trends and recurring payments, each traceable to its transactions.",
      tone: "signal",
    },
  ],
  decisions: [
    {
      title: "The LLM never does maths",
      body: "Money is computed in integer paise by a pure TypeScript engine. The model only suggests a category, and only when it's confident. It can't move a number.",
    },
    {
      title: "The model never sees raw data",
      body: "Descriptions are masked before they leave the app, and the LLM service is a separate Python FastAPI process. It's off by default (ALLOW_EXTERNAL_LLM=false), so out of the box FinPilot runs on rules alone.",
    },
    {
      title: "The database enforces privacy",
      body: "PostgreSQL 16 row-level security means each user can only read their own rows, even if the application code has a bug.",
    },
    {
      title: "Bad input is refused, not guessed",
      body: "If a statement's running balance doesn't reconcile row by row, the import stops. A wrong total is worse than no total.",
    },
    {
      title: "One contract, both sides",
      body: "zod schemas are shared between the React front end and the Express API, so a change to the shape of data breaks the build rather than the screen.",
    },
  ],
  working: [
    "Sign-up and login",
    "PDF and CSV import, including password-protected PDFs, tested on a real SBI statement",
    "Duplicate detection, and the guard that blocks a file whose running balance doesn't add up",
    "Categorisation by rules and the LLM, a review queue, and undo",
    "Pay-cycle overview, spending trend, recurring payments and transactions",
  ],
  notBuilt: [
    "Insights and the AI assistant",
    "OCR for scanned PDFs, and credit card statements",
    "Goals and a portfolio view",
    "Hosting, plus the consent screen and privacy notice India's DPDP Act requires",
    "A real-world accuracy test of the LLM (the 159 test cases currently run offline against a fake provider)",
    "Professional sign-off on the finance rules from a CA and a lawyer",
  ],
  tests:
    "About 2,600 automated tests run in CI on GitHub Actions, plus end-to-end tests against a real Postgres.",
  demo: {
    href: "https://claude.ai/artifact/FestDiS66ZsiY4cTThJCsC",
    login: "demo@finpilot.dev",
    password: "finpilot-demo-2026",
    note: "Runs in your browser on synthetic data. No real statements are involved.",
  },
  links: [],
  codeNote: "The repository is private. Code is available on request.",
};

export const featured: Project[] = [
  {
    slug: "aquaai",
    name: "AquaAI",
    tagline: "Waters and feeds plants based on what a camera sees.",
    kind: "Team project",
    status: "Hackathon build",
    stack: ["React", "Node.js", "Express", "Raspberry Pi", "Arduino", "Python"],
    summary:
      "Built in under two days at a hackathon. A model hosted on a Raspberry Pi reads a plant's growth stage from camera images, while NPK, temperature, humidity and soil sensors drive the water and fertiliser pumps.",
    problem:
      "Plants need different water and nutrients at different stages of growth, and checking by hand doesn't scale. We wanted the system to see the stage and adjust on its own.",
    contribution: [
      "Built the responsive React dashboard, with live charts of the sensor readings.",
      "Built the Express backend that orchestrates every hardware component, running commands on the Pi.",
      "Wrote the Arduino code that returns sensor readings to the UI over serial.",
    ],
    flow: [
      { label: "Camera", detail: "Plant images", tone: "plain" },
      { label: "Model on Pi", detail: "Reads growth stage", tone: "current" },
      { label: "Sensors", detail: "NPK, soil, temperature, humidity via Arduino", tone: "plain" },
      { label: "Express backend", detail: "Orchestrates hardware", tone: "signal" },
      { label: "Pumps", detail: "Water and fertiliser", tone: "plain" },
    ],
    decisions: [
      {
        title: "The Pi hosts everything",
        body: "The model, the backend and the dashboard all run on the Raspberry Pi, which serves its own Wi-Fi access point. You open the dashboard by connecting to it.",
      },
      {
        title: "Arduino for the sensors",
        body: "The Arduino reads the sensors and sends the values to the Pi over serial, where the backend passes them to the dashboard.",
      },
    ],
    links: [{ label: "Repository", href: "https://github.com/Cr4zySh4rk/AquaAI", note: "Team repo" }],
  },
  {
    slug: "autorasp",
    name: "AutoRasp",
    tagline: "Backs up a server's critical files the moment a fire sensor trips.",
    kind: "Hackathon, team of 2",
    status: "Hackathon build",
    stack: ["Raspberry Pi", "FTP", "Sensors", "Web dashboard"],
    summary:
      "A disaster-recovery device. When its fire or temperature sensor crosses a set threshold, it immediately backs up a server's critical files over FTP and to its own mounted storage.",
    problem:
      "When a server room overheats or catches fire, the last copy of important files can go with it. AutoRasp makes the backup automatic and immediate, triggered by the danger itself.",
    contribution: [
      "Built the entire frontend and backend.",
      "Worked on integrating the sensor hardware.",
    ],
    flow: [
      { label: "Sensor", detail: "Fire / temperature", tone: "plain" },
      { label: "Threshold", detail: "Crosses the set limit", tone: "current" },
      { label: "Backup", detail: "FTP + own mounted storage", tone: "signal" },
    ],
    decisions: [
      {
        title: "Two destinations",
        body: "Files go over FTP and onto the device's own storage, so one failed path doesn't lose the backup.",
      },
    ],
    links: [],
    recognition: "Grand prize, Aventus at DSCE, a 24-hour national hackathon with 50+ teams (June 2023).",
  },
  {
    slug: "daily-tracker",
    name: "Daily Tracker",
    tagline: "Daily targets, check-offs and streaks, on my own phone.",
    kind: "Independent",
    status: "Built and installed on Android and iPhone",
    stack: ["React Native"],
    summary:
      "A React Native app for setting daily targets, checking them off and keeping streaks. I built it for myself, packaged it as an APK and run it on both Android and iPhone.",
    problem:
      "A tracker built around my own daily routine, small enough to finish and use every day.",
    contribution: ["Designed and built the whole app, and shipped it to both platforms."],
    flow: [
      { label: "Set targets", detail: "For the day", tone: "plain" },
      { label: "Check off", detail: "As you go", tone: "current" },
      { label: "Streaks", detail: "Kept across days", tone: "signal" },
    ],
    decisions: [],
    links: [],
    codeNote: "No public repository.",
  },
];

export const otherBuilds: { name: string; note: string; href?: string }[] = [
  {
    name: "Arka Estates",
    note: "A real-estate showcase site.",
    href: "https://arka-estates-showcase.vercel.app/",
  },
  {
    name: "Resume screener",
    note: "A small experiment.",
  },
];

export const allCaseStudies = [finpilot, ...featured];
