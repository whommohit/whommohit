// DEMO DATA — replace with real content
export const resumeData = {
  summary:
    "Senior software engineer with 7 years of experience across backend infrastructure, developer tooling, and frontend systems. Comfortable owning a service from design through on-call.",
  skills: {
    Languages: ["TypeScript", "Go", "Python", "Rust (basic)"],
    Frameworks: ["React", "Astro", "Node.js", "Django"],
    "Cloud & DevOps": ["AWS", "GCP", "Kubernetes", "Terraform", "Docker"],
    Databases: ["PostgreSQL", "Redis", "SQLite", "TimescaleDB"],
  },
  experience: [
    {
      company: "Northwind Systems",
      role: "Senior Software Engineer",
      dates: "Jun 2023 — Present",
      bullets: [
        "Lead a 5-person platform team building internal developer tooling used by 40+ engineers",
        "Cut average deploy time from 18 minutes to under 4 by rebuilding the CI pipeline",
        "Designed the internal service catalog now used for every new service launch",
      ],
    },
    {
      company: "Cedarworks",
      role: "Software Engineer",
      dates: "Aug 2020 — May 2023",
      bullets: [
        "Owned the billing reconciliation pipeline processing ~2M transactions/month",
        "Reduced reconciliation errors to near-zero over an 18-month rebuild",
        "Mentored two junior engineers through their first year",
      ],
    },
    {
      company: "Independent",
      role: "Freelance Backend Consultant",
      dates: "Jan 2019 — Jul 2020",
      bullets: [
        "Delivered backend architecture and initial AWS setup for five early-stage startups",
        "Designed REST APIs still in production four years later",
      ],
    },
  ],
  education: [
    {
      institution: "College of Engineering Pune (COEP)",
      credential: "B.Tech, Computer Science",
      dates: "2015 — 2019",
    },
  ],
  certifications: [
    "Google Cloud Professional Cloud Architect (2022)",
    "Certified Kubernetes Administrator (2021)",
    "AWS Certified Solutions Architect – Associate (2020)",
  ],
};
