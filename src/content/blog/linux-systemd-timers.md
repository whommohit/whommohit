---
title: "Stop Using Cron: A systemd Timers Primer"
description: "Why systemd timers are a better default than cron for anything you actually care about."
pubDate: 2026-03-22
category: "Linux"
tags: ["linux", "systemd"]
heroImage: "https://picsum.photos/seed/systemd-timers/1200/630"
---
<!-- DEMO DATA — replace with real content -->

Cron is fine until you need logging, retries, or dependency ordering. systemd
timers give you all three for free.

## A minimal example

```ini
[Unit]
Description=Nightly backup

[Timer]
OnCalendar=daily
Persistent=true

[Install]
WantedBy=timers.target
```
