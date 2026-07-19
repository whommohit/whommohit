---
title: "Pulseboard"
description: "Real-time infrastructure monitoring dashboard with anomaly detection, built for small platform teams."
techStack: ["React", "WebSockets", "Go", "TimescaleDB", "Grafana"]
features:
  - "Sub-second metric ingestion via a Go collector agent"
  - "Anomaly detection using rolling z-score thresholds"
  - "Slack + PagerDuty alerting integrations"
challenges: "Keeping the WebSocket fan-out cheap at 10k concurrent dashboard viewers required moving from per-client queries to a shared broadcast buffer."
githubUrl: "https://github.com/whommohit/pulseboard"
liveUrl: "https://pulseboard-demo.whommohit.com"
images: ["https://picsum.photos/seed/pulseboard-1/1200/700", "https://picsum.photos/seed/pulseboard-2/1200/700"]
tags: ["monitoring", "go", "react", "infrastructure"]
featured: true
order: 2
---
<!-- DEMO DATA — replace with real content -->

Pulseboard started as an internal tool for a three-person platform team that
couldn't justify a Datadog bill. It now ingests metrics from around forty
services and renders them with sub-second latency.

## Design goals

Cheap to run, easy to self-host, and legible at 2am during an incident.
