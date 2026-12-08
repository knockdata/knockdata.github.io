---
title: 'CliOps: Returning to the Native Way of DevOps'
date: 2025-10-18
summary: Why CLI-Based DevOps is Superior to Terraform, Pulumi, and KCC
old_paths:
  - /data/cliops/
---

*Why CLI-Based DevOps is Superior to Terraform, Pulumi, and KCC*

Modern DevOps is filled with layers of abstraction. Tools like Terraform, Pulumi, and Kubernetes Configuration Controller (KCC) promise “infrastructure as code,” yet they often move us away from the most direct and native way of working with infrastructure — the Command Line Interface (CLI).

CliOps is a mindset and practice that re-centers DevOps around the CLI — the simplest, most universal, and most truthful interface between developers and infrastructure.

## The CLI Is the Most Native Way for Operations

Every infrastructure platform — whether cloud-based (AWS, GCP, Azure) or on-premise — exposes its real operational surface through a CLI. The CLI represents the actual control plane, the final truth that every SDK, GUI, or automation tool eventually depends on.

Working through the CLI is working at the atomic level of DevOps — no intermediate translations, no layers to debug when things go wrong. It’s the direct conversation between human intent and system action.

## There Are No Indirect Steps

In traditional IaC tools, you don’t execute operations directly — you describe a desired state, and the tool decides how to make it happen. This introduces indirection through Terraform plans, Pulumi runtimes, or KCC reconciliation loops.

CliOps eliminates those layers. When you execute a command like:

```
gcloud compute instances create my-server
```

You know exactly what is happening — immediately, and completely under your control. No hidden plan. No reconciliation queue. No opaque runtime logic.

## Development and Troubleshooting Are Always the Same

With CliOps, the tooling surface for development and troubleshooting is identical. The same command that provisions infrastructure also helps inspect, modify, and debug it.

In contrast, IaC tools create dual realities: a declarative world in code, and an operational world in the CLI. CliOps avoids that cognitive fracture, saving both time and mental energy.

## No Context Switching Between Tool Grammar and Infrastructure Logic

Terraform has HCL, Pulumi uses JavaScript/Python/Go, and KCC relies on YAML manifests. Each of these imposes an additional grammar layer that developers must mentally translate.

Infrastructure is already a language — expressed through CLI verbs, nouns, and flags. Using shell scripts or CLI commands directly aligns with the system’s language:

```
aws iam create-role --role-name appRole --assume-role-policy-document file://trust.json
```

## Command Line Is Also Code

One misconception about CLI-based operations is that they are “manual” or “impermanent.” But code is fundamentally a repeatable expression of intent — something executable, versionable, and shareable. CLI commands meet all of these criteria.

```
#!/usr/bin/env bash
gcloud compute instances create web-1 --zone=us-central1-a
gcloud compute firewall-rules create allow-web --allow=tcp:80
```

CLI pipelines can be tested, modularized, and composed using standard shell tools like jq, grep, and xargs. The CLI is not anti-code — it is the purest form of code for infrastructure.

## The Tool Shall Serve Us — Not the Other Way Around

Tools were created to serve the engineer — to simplify, automate, and accelerate. Over time, we began to serve the tools instead, spending hours learning DSLs or debugging state files rather than interacting with the system directly.

CliOps restores the original order: scripts are helpers, abstractions are optional, and engineers remain in command. Tools empower understanding, not replace it.

## Conclusion: CliOps as the First-Principles Path

Every abstraction should justify its cost in complexity, indirection, and maintenance. When abstractions obscure more than they simplify, returning to the CLI is progress, not regression.

CliOps is not about rejecting automation; it’s about building automation directly atop the native interface. Grounding DevOps in the CLI restores immediacy, clarity, and full control.
