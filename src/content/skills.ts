/**
 * Skills grouped by engineering domain. No proficiency levels or percentages.
 * "familiar" is Akshay's own qualifier and stays visible.
 */

export type Skill = { name: string; familiar?: boolean };
export type SkillGroup = { domain: string; note?: string; skills: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    domain: "Cloud and DevOps",
    skills: [
      { name: "Docker" },
      { name: "Kubernetes" },
      { name: "Helm" },
      { name: "Autoscaling" },
      { name: "Load balancing" },
      { name: "Monitoring" },
      { name: "GitHub Actions" },
      { name: "Secrets management" },
      { name: "Nginx", familiar: true },
    ],
  },
  {
    domain: "Backend",
    skills: [
      { name: ".NET Core (C#)" },
      { name: "Node.js" },
      { name: "Express" },
      { name: "REST APIs" },
      { name: "Python / FastAPI", familiar: true },
      { name: "PostgreSQL" },
      { name: "MySQL" },
    ],
  },
  {
    domain: "Frontend",
    skills: [
      { name: "Angular" },
      { name: "React" },
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
      { name: "React Native" },
    ],
  },
  {
    domain: "Engineering practice",
    skills: [
      { name: "Microservices" },
      { name: "Clean architecture" },
      { name: "Test automation" },
      { name: "Legacy migration" },
      { name: "Manufacturing systems integration" },
      { name: "Agile" },
    ],
  },
  {
    domain: "AI and emerging tech",
    note: "An area I’m exploring through my own projects.",
    skills: [
      { name: "LLM integration" },
      { name: "AI-assisted development" },
      { name: "GitHub Copilot" },
      { name: "Claude Code agents" },
    ],
  },
  {
    domain: "Hardware and IoT",
    skills: [{ name: "Raspberry Pi" }, { name: "Arduino" }, { name: "Sensor integration" }],
  },
];
