import { defineCollection, z } from "astro:content";

const blog = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum([
      "Tutorials",
      "Opinions",
      "Dev Logs",
      "AI",
      "Linux",
      "Programming",
      "Career",
    ]),
    tags: z.array(z.string()).default([]),
    heroImage: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    techStack: z.array(z.string()),
    features: z.array(z.string()).default([]),
    challenges: z.string().optional(),
    githubUrl: z.string().url().optional(),
    liveUrl: z.string().url().optional(),
    docsUrl: z.string().url().optional(),
    images: z.array(z.string()).default([]),
    videos: z.array(z.string()).default([]),
    timeline: z.string().optional(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    order: z.number().default(0),
  }),
});

const experience = defineCollection({
  type: "content",
  schema: z.object({
    company: z.string(),
    role: z.string(),
    type: z.enum(["Full-time", "Freelance", "Internship", "Open Source", "NGO"]),
    startDate: z.coerce.date(),
    endDate: z.coerce.date().optional(),
    current: z.boolean().default(false),
    location: z.string(),
    description: z.string(),
    techUsed: z.array(z.string()).default([]),
    logo: z.string().optional(),
    order: z.number().default(0),
  }),
});

const education = defineCollection({
  type: "content",
  schema: z.object({
    institution: z.string(),
    credential: z.string(),
    field: z.string(),
    startDate: z.coerce.date(),
    endDate: z.coerce.date().optional(),
    description: z.string().optional(),
    logo: z.string().optional(),
    kind: z.enum(["Degree", "Certification", "Course", "Workshop", "Seminar"]),
  }),
});

const certifications = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    issuer: z.string(),
    issueDate: z.coerce.date(),
    expiryDate: z.coerce.date().optional(),
    credentialUrl: z.string().url().optional(),
    image: z.string().optional(),
  }),
});

const kb = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    section: z.enum([
      "Linux",
      "Networking",
      "Python",
      "AI",
      "Docker",
      "Git",
      "Cloud",
      "Security",
    ]),
    order: z.number().default(0),
    description: z.string().optional(),
  }),
});

const research = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    abstract: z.string(),
    date: z.coerce.date(),
    pdfUrl: z.string().optional(),
    externalUrl: z.string().url().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

const notes = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
  }),
});

const readingList = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    author: z.string(),
    status: z.enum(["reading", "completed", "wishlist"]),
    rating: z.number().min(0).max(5).optional(),
    review: z.string().optional(),
    cover: z.string().optional(),
    finishedDate: z.coerce.date().optional(),
  }),
});

const achievements = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    kind: z.enum(["Award", "Competition", "Hackathon", "Badge", "Milestone"]),
    description: z.string(),
    image: z.string().optional(),
    url: z.string().url().optional(),
  }),
});

const testimonials = defineCollection({
  type: "data",
  schema: z.object({
    name: z.string(),
    role: z.string(),
    relation: z.enum(["Client", "Friend", "Mentor", "Colleague"]),
    quote: z.string(),
    photo: z.string(),
    company: z.string().optional(),
  }),
});

const changelog = defineCollection({
  type: "content",
  schema: z.object({
    version: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
  }),
});

export const collections = {
  blog,
  projects,
  experience,
  education,
  certifications,
  kb,
  research,
  notes,
  "reading-list": readingList,
  achievements,
  testimonials,
  changelog,
};
