---
title: Reinventing on Principle
date: 2025-09-26
summary: "Recreate the vision Bret Victor demoed during in his talk, \u3010 inventing on principle \u3011. Connect the code with the outcome without any friction. In this way, ideas flow freely, without hinder due to limitation of tools."
image: /img/reinventing-on-principle.png
old_paths:
  - /data/reinventing-on-principle/
---

## Recreating the Blossom TreeData from Bret Victor's **Inventing on Principle**

Ten years ago, I was blown away by Bret Victor’s talk, *Inventing on Principle.* Since then, his ideas have shaped much of my work. The concept of shortening the feedback loop has always been my driving force.

> **Note:** A recorded live demo is on YouTube as well at this link&nbsp;<a href="https://youtu.be/mEzb5WdFW5Y" target="_blank">https://youtu.be/mEzb5WdFW5Y</a>. This article is a written version of that recorded demo—just in case you prefer watching over reading.

Yet, for years, Victor’s vision has been treated as a kind of pure magic—an inspiring ideal, but not something you could actually implement. No existing tool fully realizes this magic either.

I had been trying to decode all the magic for years but couldn’t grasp it—until yesterday evening.

Finally, I connected all the dots to implement the blossom tree—the first use case of reinventing the principle. I’ll share my journey of connecting these four dots, one by one.

## The Sad Reality

Here’s a story of how coding still works today, even a decade after Victor illustrated its flaws:

You write a bunch of code in an editor—VSCode, IntelliJ, whatever—trying hard to imagine in your head what each line will do. Then, you compile and run, hoping for the best.

For example, let’s say I’m writing JavaScript canvas code to draw a cherry blossom tree. If something is off, I tweak the code, rerun it, and repeat the process—hundreds of times. Most of my time is spent working blindly, with no immediate connection between the code and the outcome.

Before you argue that some tools like CodePen already solve this, bear with me for a moment. Yes, CodePen addresses the first issue, but it falls short if you care about perfection, want to see effect end to end. And there are three more dots left unconnected by existing tools I could find in the market.

## Dot One - Code and Outcome Side by Side

Writing code in isolation, disconnected from its output, is fundamentally against Victor’s principle. The first step is placing our code and its outcome side by side. It largely reducing context switching, between the code and the outcome. We can spend much less time spent change context, which leads to faster iteration.

Mimicking the physical world can provide valuable intuition. A good example is an open book placed side by side. Recreating the open book effect is the first dot. The design, credited to Erin E. Sullivan on CodePen, beautifully mimics the effect of an open book with pages and a hardcover behind it.

Now, I can edit the code on one side and see the fully synchronized outcome on the other—instantly. There’s no compile step needed. No need to even click a run button. No friction.

Say I want to add a sun to the sky. I just add one line to the <code>drawSky</code> function:

```
ctx.fillCircle(380, 99, 67);
```

As the code and the outcome is always synchronized, we will notice immediately that nothing appears. We can start asking why immediately, without needing wait from compile and running? We can quite soon realize it is because of&nbsp;<code contenteditable="false">fillCircle</code> is using the previous <code>fillStyle</code>, which is the sky color. To fix it, we can add one more line to set the fillStyle.

```
ctx.fillStyle = 'yellow';
ctx.fillCircle(380, 99, 67);
```

And just like that—voilà! The effect appears immediately. A tiny improvement in speed may seem trivial, but over time, these milliseconds add up.

![](/img/reinventing-on-principle-type-code-connect-outcome.gif)

Putting code and outcome side by side is for sure a great start, but it’s not enough, right? While unfortunately, most tools like CodePen, this is where progress stops.

Let’s give a try to remove even more friction.

## Dot Two - Live Value Adjustments with Sliders

Typing is an essential way to write code, but when tweaking values—especially numbers—typing isn’t the most natural method. Our minds are hindered by the mechanics of pressing keys.

What if we could just select a number, hold down the _Alt_ key, and have a slider appear automatically? Then we can dragging the slider, the value would be updated in real time, allowing for seamless experimentation. No more guessing what number is perfect. We can just drag and see if it has good effect or not.&nbsp;

![](/img/reinventing-on-principle-drag-change-number-connect-outcome.gif)

But there’s still a problem here. How can we know from the code to know what it is really doing?

> **Note:** Bret held Ctrl to enable the slider in his presentation.
> I decided to use the Alt key to avoid changing the browser’s default behavior.

## Dot Three - Connecting the Code to the Outcome

Right now, I have code on one side and an output on the other, but my brain still has to do extra work. I have to _remember_ which line corresponds to which part of the drawing.

What if I could just click a line of code, and the relevant part of the drawing would highlight? Instantly, I’d know exactly what that line is doing. My brain would be freed from unnecessary bookkeeping, allowing me to focus on creativity instead of mental gymnastics.

![](/img/reinventing-on-principle-code-to-outcome.gif)

There’s one more problem here. How can we know on the outcome, is created by which line?

> **Note:** Bret held down the Option key in his presentation to enable the highlight function.
> I decided to use a mouse click to remove the extra step of holding the Option key.

## Dot Four - Connecting the Outcome to the Code

But what if I approach the problem from the other direction?

Let’s say I want to know _which_ line of code is responsible for a particular shape in the drawing. Why should I manually search for it? The tool should do that for me. I should be able to _click on the drawing_, and the corresponding code should highlight automatically, even navigating me directly to the relevant line.

![](/img/reinventing-on-principle-outcome-to-code.gif)

> **Note:** Again, Bret held down the Option key in his presentation to enable the highlight function.
> I decided to use a mouse click to remove the extra step of holding the Option key.

## Recap

I’m beyond excited—I’ve managed to fully recreate what Bret Victor demonstrated in _Inventing on Principle_. Though just for the first blossom tree case.

The magic was never magic. It was just a matter of connecting the dots.

## What shall be the Next?

The next case showed by Bret is also super interesting. A game of jumping on turtle. The key is to able track the trace, rewind and replay. What do you think?

![](/img/reinventing-on-principle-jump-on-turtle.png)
