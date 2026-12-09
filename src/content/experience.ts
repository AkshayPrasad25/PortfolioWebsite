/**
 * Intel experience. Generalised at Akshay's request (his senior's advice,
 * 2026-12-09): no internal system or product names, no architecture or legacy
 * stack detail, no counts tied to internal systems, no security-posture detail.
 * Keep it that way unless Akshay clears a specific detail.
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
      "I build and modernise the software that factory automation in Intel Foundry depends on, across backend services, web front ends and the cloud platform they run on.",
    groups: [
      {
        title: "Ownership",
        points: [
          "Own multiple factory-critical scenarios end to end, with full ownership from design through to deployment.",
          "Co-own other mission-critical manufacturing applications.",
        ],
      },
      {
        title: "Modernisation",
        points: [
          "Migrated a business-critical legacy manufacturing application to cloud-native microservices with a modern web front end, and kept it steady under peak production load with autoscaling, load balancing and monitoring.",
          "Now part of the ongoing migration of that microservices platform to new factory execution systems.",
          "Took the cutover to a new manufacturing-systems integration layer to production, configuring dozens of system integrations.",
          "Designed and delivered a suite of REST APIs for the migration using clean architecture, working directly with cross-functional teams and customers.",
          "Moved the team’s applications onto a new cloud platform.",
        ],
      },
      {
        title: "Delivery and security",
        points: [
          "Built automated, containerised CI/CD pipelines for the team’s microservices, replacing manual release steps.",
          "Own the team’s centralised secrets management, rolled out across multiple production applications.",
          "Built an AI-assisted tool that automates deployment and security configuration for each new factory scenario.",
        ],
      },
      {
        title: "Testing",
        points: [
          "Built and own the team’s unified test automation framework (multithreaded load, interval and standard runs, with generated reports), now the team’s default for testing.",
          "Built a shared testing tool that multiple teams now use to cut their testing time.",
        ],
      },
    ],
  },
];
