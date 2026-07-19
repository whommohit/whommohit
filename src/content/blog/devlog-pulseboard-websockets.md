---
title: "Dev Log: Scaling Pulseboard to 10k WebSocket Clients"
description: "Notes from debugging a fan-out bottleneck in a real-time dashboard."
pubDate: 2026-02-20
category: "Dev Logs"
tags: ["go", "websockets", "performance"]
heroImage: "https://picsum.photos/seed/devlog-ws/1200/630"
---
<!-- DEMO DATA — replace with real content -->

Pulseboard's dashboard started dropping frames past a few thousand concurrent
viewers. Turned out to be per-client query duplication, not the WebSocket
layer itself.

## The fix

Moved to a shared ring buffer broadcast to all subscribers instead of
per-connection queries — CPU usage dropped by roughly 70%.
