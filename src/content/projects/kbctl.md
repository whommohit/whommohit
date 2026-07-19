---
title: "kbctl"
description: "A Kubernetes operator + CLI for auto-scaling stateful workloads based on custom business metrics."
techStack: ["Go", "Kubernetes", "Prometheus", "Helm"]
features:
  - "Custom Resource Definition for business-metric-driven scaling policies"
  - "Graceful stateful-set scale-down with connection draining"
  - "Helm chart for one-command install"
githubUrl: "https://github.com/whommohit/kbctl"
images: ["https://picsum.photos/seed/kbctl-1/1200/700"]
tags: ["kubernetes", "go", "infrastructure"]
featured: false
order: 7
---
<!-- DEMO DATA — replace with real content -->

Horizontal Pod Autoscaler falls short once workloads care about queue depth
or business-specific load. kbctl fills that gap with a small, auditable
operator.
