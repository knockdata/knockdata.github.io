---
title: My Journey with KCC (Kubernetes Config Connector)
date: 2025-10-18
summary: Using Kubernetes Config Connector under strict corporate policies, what kept failing and what finally worked.
image: /img/kcc-journey.png
old_paths:
  - /data/kcc-journey/
---

![](/img/kcc-journey.png)

Theoretically, most things in cloud infrastructure should just work — clean abstractions, declarative configurations, predictable outcomes. Like flipping a light switch, you expect it to turn on and off without surprises. But as systems grow more complex, and layers like VPNs, device policies, and corporate routing stack up, even simple setups become difficult to reason about or debug.

This is a first-hand account of my journey to use Kubernetes Config Connector (KCC) reliably under strict corporate policies — why I wanted it, what repeatedly failed, and what eventually worked.

## What KCC Is

KCC, or Kubernetes Config Connector, is a Google Cloud extension that allows you to manage GCP resources declaratively using Kubernetes manifests. It introduces Custom Resource Definitions (CRDs) for GCP services — such as Pub/Sub, IAM, and CloudSQL — so that `kubectl apply` can create or update cloud resources directly.

## Why Choose KCC

The main reason for choosing KCC is its continuous reconciliation model. Traditional tools like Terraform apply a plan once and then stop monitoring, which can lead to infrastructure drift over time. KCC, by contrast, continuously reconciles the desired and actual states of resources, automatically fixing drift as it appears.

This design ensures that what’s defined in YAML remains the single source of truth. Any manual change in GCP is automatically reconciled, keeping infrastructure consistent across environments. It’s declarative, self-healing, and ideal for organizations where compliance, traceability, and auditability matter.

## The Corporate Reality

Inside a large enterprise, the biggest challenge isn’t YAML — it’s policy. VPN enforcement, restricted key access, and device authorization layers can easily block local testing. Each control is justified for security, but together they create an environment where fast feedback becomes painfully slow.

My goal wasn’t to bypass policy, but to find a balance — to comply with all controls while still being able to develop efficiently, testing infrastructure definitions before pushing them into a long pull request review cycle.

## Attempt 1 — Minikube on MacBook

My first setup used Minikube. Installation was straightforward, and KCC deployed successfully. However, once connected to the corporate VPN, Minikube occasionally lost external network access — image pulls failed, and GCP API calls timed out. Restarting or toggling the VPN sometimes helped, but not consistently.

Changing drivers, DNS settings, or routes made little difference. The setup was theoretically sound but practically unreliable.

Minikube also proved heavy on resources, consuming significant CPU and battery power. My Intel-based MacBook’s fan would spin loudly during even moderate workloads.

## Attempt 2 — K3S on MacBook

Hoping for a lighter alternative, I switched to Colima with K3s. The setup was fast and elegant, and initially, it seemed to work. But soon, the same pattern appeared — VPN interference, broken network bridges, and unreachable ports.

On corporate Wi-Fi, the VPN blocked some traffic. On home Wi-Fi, behavior improved slightly, but issues persisted — KCC pods failed readiness checks, and image pulls stalled randomly.

In theory, Colima with K3s should have isolated these issues. In practice, the combination of macOS virtualization, corporate VPN routing, and internal DNS rules made the environment unpredictable and nearly impossible to reason about.

## Attempt 3 — K3S on a company VM

Next, I tried isolating everything inside a VM on GCP, hoping to eliminate VPN interference. However, creating service account keys was restricted, and direct login using my corporate account wasn’t allowed. The isolation helped technically but was blocked by policy.

## Attempt 4 — K3S on Raspberry Pi

As a side experiment, I tried running KCC on a Raspberry Pi 4 using K3S. The full K3S was running successfully. While KCC pods failed to start due to CPU incompatibility — the controller image wasn’t built for ARM. Even after forcing a multi-architecture build, runtime errors persisted.

Both setups should have worked in principle. But complex systems behave non-linearly, and small hidden assumptions — like CPU architecture or key attestation — often create barriers that theory doesn’t predict.

## Attempt 5 — K3S on a company VM with My Private GCP Account

Since creating service account keys was restricted, I used a personal GCP account as a testbed. I generated tokens for a service account to simulate production-like behavior within my own controlled environment.

Even after carefully limited exposure and planned to tear down the setup after testing. While this approach still introduced some security concerns. Few vulnerability alarm is introduced, like opened firewall, a public IP and ssh.

## The Setup That Worked — K3S on my private VM

This setup removed all the blockers — no VPN interference, no service account restrictions — and the security risk was manageable under full certificate-based authentication on a public IP.

It's basically create infrastructure on my own environment first. If it's able to create, then more likely it able run in the corporate setup.

This setup remind me times when working in bank. Always bring two laptops.

I had to cover some minimal cloud costs myself, but it was worth it for the regained productivity and enjoyment.

This approach respected corporate compliance boundaries while restoring the fast feedback loop developers need. I could safely test manifests in my own environment before submitting PRs, reducing review friction and catching issues early.

## Lessons Learned

In complex systems, every additional layer — VPN, authorization, virtualization — multiplies uncertainty. Each part behaves predictably in isolation, but when combined, they create unpredictable interactions.

KCC’s continuous reconciliation model is brilliant for preventing infrastructure drift, but running it locally under corporate constraints is not straightforward. A personal GCP sandbox offered the right balance between compliance and development velocity.

The final workflow respects policy, minimizes cost, and maximizes speed. It allows safe experimentation with KCC while maintaining the declarative, self-healing principles of infrastructure as code.

When theory meets reality, iteration becomes the key. Systems rarely behave as expected, but persistence — coupled with clean architectural boundaries — can eventually restore predictability.

## Bonus — K3s vs K0s

At first glance, you might infer from their names that both K3s and K0s are simplified versions of Kubernetes (K8s). One could assume K0s is lighter and simpler than K3s — but that’s not necessarily true.

I explored K0s as a lighter option. While minimal in design, it required more manual setup and lacked the turnkey simplicity of K3s. Despite being slightly heavier, K3s proved more stable and better integrated overall.
