// DEMO DATA — replace with real content
// This is the single source of truth for the site's identity. Editing this
// file updates the persona used across the entire site (nav, footer, SEO,
// resume, hero, contact links, etc.)

export const siteConfig = {
  name: "Mohit Sharma",
  handle: "whommohit",
  tagline: "Software Engineer building resilient systems & thoughtful interfaces",
  shortBio:
    "I'm a full-stack engineer and infrastructure tinkerer based in Bengaluru, India, focused on developer tooling, distributed systems, and calm, accessible interfaces.",
  longBio: `I'm Mohit — a software engineer who splits time between backend infrastructure and
frontend craft. Over the last seven years I've shipped everything from Kubernetes
operators to design systems, and I care most about the boring, load-bearing work
that makes products trustworthy: good defaults, fast feedback loops, and
documentation that doesn't lie.

Outside of work I mentor early-career engineers, contribute to a handful of
open-source CLI tools, and am slowly working through a self-imposed reading list
of systems-design classics. I grew up in Jaipur, studied Computer Science in
Pune, and have lived in Bengaluru for the past five years.`,
  role: "Senior Software Engineer",
  company: "Northwind Systems",
  location: "Bengaluru, India",
  email: "hello@whommohit.com",
  phone: "+91 98765 43210",
  avatar: "https://i.pravatar.cc/400?img=13",
  ogImage: "/og/default.png",
  founded: 2019,
  yearsExperience: 7,
  url: "https://whommohit.com",
  socials: {
    github: "https://github.com/whommohit",
    linkedin: "https://linkedin.com/in/whommohit",
    x: "https://x.com/whommohit",
    instagram: "https://instagram.com/whommohit",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Experience", href: "/experience" },
    { label: "Blog", href: "/blog" },
    { label: "Knowledge Base", href: "/kb" },
    { label: "Contact", href: "/contact" },
  ],
  footerLinks: [
    {
      heading: "Explore",
      links: [
        { label: "Resume", href: "/resume" },
        { label: "Skills", href: "/skills" },
        { label: "Timeline", href: "/timeline" },
        { label: "Achievements", href: "/achievements" },
      ],
    },
    {
      heading: "Writing",
      links: [
        { label: "Blog", href: "/blog" },
        { label: "Notes", href: "/notes" },
        { label: "Research", href: "/research" },
        { label: "Reading List", href: "/reading-list" },
      ],
    },
    {
      heading: "Site",
      links: [
        { label: "Now", href: "/now" },
        { label: "Uses", href: "/uses" },
        { label: "FAQ", href: "/faq" },
        { label: "Changelog", href: "/changelog" },
      ],
    },
  ],
  github: {
    username: "whommohit",
  },
  giscus: {
    repo: "whommohit/whommohit.com",
    repoId: "REPLACE_ME",
    category: "Blog Comments",
    categoryId: "REPLACE_ME",
  },
} as const;

export type SiteConfig = typeof siteConfig;
