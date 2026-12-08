---
title: GitOps considered harmful for MVP
date: 2025-09-26
summary: Why good ideas feel bad when you move too fast
image: /img/gitops-considered-harmful.png
old_paths:
  - /data/gitops-considered-harmful/
---

*Why good ideas feel bad when you move too fast*

## GitOps Considered Harmful for MVP

![](/img/gitops-considered-harmful.png)

I often see that employees are not happy. and a large portion of the reason comes down to collaboration and the way of working. Less often the technology itself.

Tools like GitOps reshape the collaboration. It is harmful for development of version 1.

I have been in infra, see others suffer.

I have been in devs. I do not enjoy.

I have even been in a role to lubricate for infra and dev team. Managed bring a bit more happiness.

## What GitOps Actually Is

At its core, GitOps is simple. You write down how you want the system to look `in code` and a bot makes the world match that. Your infrastructure lives in Git. You deploy by committing. You roll back by reverting. The robots take it from there.

This is not new. It’s just the natural evolution of configuration management and CI/CD. But calling it GitOps made it click for a lot of people. It gave infrastructure teams a way to be proud of not clicking around in UIs at 3AM. It also gave orgs a clear model for control: if it's not in Git, it doesn't exist.

It sounds clean. Controlled. Safe. All good right? While not so true. Let look at the other side of the coin.

## Version One Moves Fast

Here’s the reality of building V1: everything is broken all the time, and that’s fine.

V1 is the solution search phase in a jungle. We are not scaling yet. We are not standardizing yet. We are not proving robustness yet. We are just trying to get something in front of users that doesn’t suck. Infrastructure at this stage should be built like a startup. Look solid from the front. It is totally fine mess behind.

What we need is speed, visibility, and reversibility. What GitOps gives you is safety, process, and alignment. These are good things. Just not yet at V1

## Audit, Security, and the Ghosts of Future Risk

This is the part where someone from security shows up.

We often here questions like: “Who deployed this?” “When?” “Was it approved?”

And of course, the answers are bad in the beginning. Or worse to some, not well documented.

So GitOps gets pulled in early — not for technical reasons, but for audit. For compliance. To keep some future security auditor happy. To prove that we’re “doing things properly, from the beginning.”

This is how we end up with a four-person startup writing admission controllers and enforcing signed commits… before you have any users, internal or external. Lots of features could be scrapped. And will be scrapped.

Here’s the uncomfortable truth: a lot of early-stage “security” work is about avoiding hypothetical embarrassment. We build audit trails not because anything bad happened, but because someone might ask us later if it could have.

And so we slow down the only thing that matters in V1: learning.

We build sandbag walls around a house we haven’t finished framing.

## The Real Collision

This is where the human stuff kicks in. The infra team wants GitOps. The devs just want to deploy and test something new. The security person wants “provable controls.” Other stakeholders most likely want features live by last Friday.

The devs are squeezed into the middle of a sandwich.

And the dev —usually the one closest to the user—has the least control. They’re told to follow the process. Open a PR. Wait for review. Wait for the controller to reconcile. Hope it worked. Maybe wait again.

Everyone says they want to “move fast and not break things.” But in practice, infra owns the system, security owns the fear, and devs are just hoping nothing breaks before demo day.

## The Slowness of Slow Down

There’s a kind of slowness that feels righteous. GitOps can give you that. You're doing things correctly, with approvals, syncs, version control, signed artifacts. Everything feels safe.

But while you’re feeling safe, someone else is getting lapped, slapped. They’re shipping features while you’re debugging webhook policies. They’re learning from real users while you’re reviewing RBAC diffs.

You get the audit logs. They get traction.

And no one audits a product that never shipped.

## Power Imbalance

In theory, GitOps is neutral. A robot pulls from Git and makes reality match. Everyone gets to review, and every change is versioned. Feels fair. Right?

But in practice, GitOps introduces a very specific kind of power dynamic: the gatekeeper pattern.

Most of the time, it’s the infra or platform team that sets up GitOps. They define the rules—how environments are structured, how approvals work, which tools are allowed. And once that system is live, every change has to go through them.

It sounds like collaboration. In reality, it’s almost always a one-way review.

A backend developer wants to change a config file. They need a review from someone on the platform team. A frontend dev wants to bump a service version. They open a PR. They wait. A product engineer wants to expose a new route for testing. Same story. PR. Wait. Fix a nit. Wait again.

But it doesn’t go the other way. It almost never goes the other direction.

Infra changes things, merges to main, the bot deploys it. No one outside the infra team is reviewing their changes. No one’s stopping their PRs with a comment. They own the system, and everyone else is a guest.

That’s not collaboration. That’s control.

And worse: it’s invisible control. To the rest of the team, it just feels slow. It feels like asking for permission. It feels like trying to move fast inside someone else's ruleset.

Eventually, people stop trying. They ship less. They give up ownership. They lose interest.

Not because they’re lazy. Because the joy is gone.

The moment you need to ask permission to test your own change, your momentum dies. The feedback loop stretches. The feeling of “my code is running in production” turns into “someone else owns production, I just file requests.”

And with that shift, something else goes away: passion.

When people feel powerless, they stop caring. And when people stop caring, quality dies long before the system does.

## So When?

The answer isn’t “never use GitOps.” It’s “don’t let audit compliance design your MVP.”

Introduce GitOps when it serves you — but not before. Use it when you have real users, real data, real environments to keep aligned. Use it when mistakes are expensive, not when exploration is the goal.

Use the absolute least amount of process that still lets you sleep at night. And no more.

## The Truth

GitOps, audit, and security are all tools to reduce chaos. But in V1, chaos is the fuel.

Just paint "Fearless" on a mug would let people be fearless.

The goal shall be make the solution safely fast. But not keep each step safe and formal. It will inevitably slow down and reduce innovation, if we need care not fall down when we walk for each step.

## The Fix 1: Everyone deserves a Sandbox Environment

If the problem is power imbalance, the solution is autonomy. And autonomy shall starts with a sandbox. A sandbox people will be safe.

Not the kind you pitch in an enterprise security deck. I mean a real, working, production-like environment that every developer owns.

No gatekeepers. No mandatory reviews. No approvals to deploy. Just: “Here’s your own system. Try stuff. Break things. Learn fast.”

This is how you restore energy to a dev team. You give people control. You turn them from requesters into owners. You reduce the friction between “I have an idea” and “it’s live somewhere real.”

### Make the Sandbox Safe

Of course, a sandbox isn’t the Wild West. You still need some guardrails. But they should be about bounds, not permissions.

Let people: deploy whatever they want. Reconfigure services. Run experiments. Own the result.

But block: cost explosions (resource quotas). Stupid stuff (delete production databases). Security nightmares (no public exposure unless intended).

The rules in the sandbox should exist to protect the company, not to protect infra from its own developers.

## The Fix 2: Review the Final Result, Not the Dev Steps

Instead of enforcing process at every step, shift the review to the point of publication.

Let developers work in their sandbox without waiting. Let them iterate fast. Then, when they want to promote something to shared environments—that’s where GitOps and review kick in.

By that point, the thing is tested. Proven. Reviewed by the person who able to see the details, considering from all the perspectives.

## Experiment Without Permission

The dirty secret of most high-performing teams is that the best work comes from people who didn’t ask for permission first.

If you want passionate engineers, give them space to create without asking someone else to say yes. If you want ownership, give them environments they can actually own. And if you want real velocity, stop reviewing experiments.

Review outcomes.

Enjoy, be happy.
