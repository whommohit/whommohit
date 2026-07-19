---
title: "QuietQueue"
description: "A minimal, durable job queue for Node.js with zero external dependencies beyond SQLite."
techStack: ["Node.js", "SQLite", "TypeScript"]
features:
  - "At-least-once delivery with configurable retry backoff"
  - "Single-file embedded storage, no Redis required"
  - "Built-in dashboard for inspecting stuck jobs"
githubUrl: "https://github.com/whommohit/quietqueue"
images: ["https://picsum.photos/seed/quietqueue-1/1200/700"]
tags: ["backend", "node", "queues"]
featured: false
order: 5
---
<!-- DEMO DATA — replace with real content -->

Most projects don't need Redis just to run background jobs. QuietQueue proves
SQLite is enough for the 90% case.
