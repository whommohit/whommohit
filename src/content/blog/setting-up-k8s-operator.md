---
title: "Building Your First Kubernetes Operator in Go"
description: "A practical walkthrough of building a CRD-backed operator, from scaffolding to reconcile loop."
pubDate: 2026-02-03
category: "Tutorials"
tags: ["kubernetes", "go"]
heroImage: "https://picsum.photos/seed/k8s-operator/1200/630"
---
<!-- DEMO DATA — replace with real content -->

Operators look intimidating until you've written a reconcile loop once. This
walks through scaffolding one with kubebuilder and wiring up a basic
controller.

## Scaffolding

```bash
kubebuilder init --domain example.com --repo github.com/example/operator
kubebuilder create api --group apps --version v1 --kind Widget
```

## The reconcile loop

The reconcile function is just a function from desired state to actions —
treat it like a pure function wherever you can.
