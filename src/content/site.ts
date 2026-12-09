/**
 * Single source of truth for identity, links and copy that appears in more
 * than one place. Every fact here was confirmed by Akshay; do not add to it
 * without his confirmation (see docs/PORTFOLIO_CONTENT.md).
 */

export const site = {
  name: "Akshay Prasad",
  role: "Software Application Developer",
  employer: "Intel",
  location: "Bengaluru, India",
  email: "akshayprasad510@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/akshay-prasad-1aa970247/",
    github: "https://github.com/AkshayPrasad25",
  },
  resume: {
    /**
     * Served from /public. Replace the file to update the resume, and bump the
     * ?v= tag (use the date) so browsers don't keep showing a cached old copy.
     */
    file: "/resume/akshay-prasad-resume.pdf?v=2026-12-09",
    downloadName: "Akshay-Prasad-Resume.pdf",
    page: "/resume",
  },
  /**
   * Canonical origin. No domain yet: set NEXT_PUBLIC_SITE_URL on Vercel once
   * one exists. The fallback keeps metadata valid in local builds.
   */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
} as const;

export const hero = {
  headline: "I turn ideas into real, working products.",
  intro:
    "I build software end to end, from cloud infrastructure and backend services to the screen people use. Lately I’m exploring what intelligent systems can add.",
  /** The four stages drawn by the hero trace. A real sequence, so it's ordered. */
  stages: ["Idea", "Architecture", "Code", "Deploy"],
} as const;

export const about = {
  lead: "I like owning a product from the first conversation to the last pixel.",
  beats: [
    {
      title: "Understand the problem",
      body: "At Intel I work directly with cross-functional teams and customers to pin down what an application has to do before I write any of it. The real requirement is rarely the first one on the table.",
    },
    {
      title: "Design the system",
      body: "Then I decide where the boundaries go. Which service owns what, where the secrets live, what has to be tested before anything ships, and how it scales when the load spikes.",
    },
    {
      title: "Sweat the pixels",
      body: "And I care how it feels at the end. A product that’s correct underneath but awkward on screen isn’t finished, so I build the interface with the same attention as the pipeline behind it.",
    },
  ],
  education: {
    degree: "B.E. Computer Science Engineering",
    school: "BNM Institute of Technology, Bengaluru",
    year: "2024",
    grade: "CGPA 8.4 / 10",
  },
} as const;

export const contact = {
  headline: "Have an interesting idea? Let’s build it.",
  body: "Email is the quickest way to reach me. I read everything and reply to anything about a role, a project or an idea worth building.",
} as const;
