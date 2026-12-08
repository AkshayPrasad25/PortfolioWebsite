/** Recognition. Exact names, organisers and placements as Akshay gave them. */

/** Intel awards, as Akshay confirmed them. Counts are times received. */
export const intelAwards = {
  org: "Intel",
  awards: [
    { name: "Fearless Innovation", count: 2, for: "MES API integrations and OAuth modernisation" },
    { name: "Quality", count: 1, for: "Code quality, standards and security to Intel Foundry standards" },
    { name: "Results Driven", count: 1, for: "Cloud infrastructure migration of an entire application" },
  ],
} as const;

export type Hackathon = {
  event: string;
  host: string;
  date: string;
  result: string;
  project: string;
  field?: string;
};

/** Ordered by date, newest first. */
export const hackathons: Hackathon[] = [
  {
    event: "Aventus",
    host: "DSCE",
    date: "Jun 2023",
    result: "Grand prize",
    project: "AutoRasp",
    field: "24-hour national hackathon, 50+ teams",
  },
  {
    event: "Hack OverFlow",
    host: "RNSIT",
    date: "May 2023",
    result: "1st place, web development",
    project: "Howlr",
    field: "20+ teams",
  },
  {
    event: "Sentinel Hack 4.0",
    host: "KSIT",
    date: "May 2023",
    result: "Runners-up",
    project: "Piducky",
    field: "40+ teams",
  },
  {
    event: "IEEE Hackathon 5.0",
    host: "IEEE BNMIT",
    date: "Oct 2021",
    result: "3rd place",
    project: "Hi,Mind",
  },
];
