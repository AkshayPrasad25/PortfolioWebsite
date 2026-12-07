/**
 * Intel experience. Public-safe wording only: no internal system names beyond
 * "MES", no architecture detail, no cloud provider. Numbers are Akshay's own.
 */

export type ExperienceItem = {
  company: string;
  team: string;
  role: string;
  start: string;
  end: string;
  summary: string;
  /** Grouped so the section reads as areas of ownership, not a job description. */
  groups: { title: string; points: string[] }[];
};

export const experience: ExperienceItem[] = [
  {
    company: "Intel Corporation",
    team: "Intel Foundry",
    role: "Software Application Developer",
    start: "July 2024",
    end: "Present",
    summary:
      "I build and migrate the applications that factory-floor automation in Intel Foundry runs on, across the backend services, the Angular front end and the Kubernetes clusters underneath.",
    groups: [
      {
        title: "Migration",
        points: [
          "Moved a legacy .NET WCF/WPF monolith to .NET Core microservices with an Angular UI on Kubernetes, and kept it steady under peak load with HPA, load balancers and resource monitoring.",
          "Took the switch from the legacy adapter to the new MES adapter to production, configuring 30+ MES API integrations.",
          "Delivered 10+ REST APIs in the middle-tier migration layer using clean architecture, working directly with cross-functional teams and customers.",
          "Moved the applications onto new, more secure cloud infrastructure.",
        ],
      },
      {
        title: "Delivery and security",
        points: [
          "Built CI/CD pipelines with GitHub Actions, Docker and Helm for 10+ microservices, replacing manual release steps.",
          "Own the team's HashiCorp Vault integration, which replaced hardcoded credentials across 3 applications.",
          "Built a GitHub Copilot skill that generates the Helm files and Vault secrets for each new factory scenario.",
        ],
      },
      {
        title: "Testing",
        points: [
          "Built and own the unified TestSuite (multithreaded load, interval and normal modes, with generated reports), now the team's default testing framework.",
          "Built a testing adapter that multiple teams now use to cut their testing time.",
        ],
      },
    ],
  },
];

/** Also co-owns these, stated without detail. */
export const experienceFootnote =
  "I also co-own three other mission-critical foundry applications, including their Angular front ends.";
