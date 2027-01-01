---
slug: decisiones
nivel: 5
nuevo: si
titulo: The bottleneck is me
bajada: Claude produces faster than I decide. One page a week with everything waiting on me, and what happened when I left it unanswered.
---

On December 8 I asked Claude to audit how I work by reading my repositories. This is what came back: in 30 days, my degree app had gained 172 commits and the project had 40 folders of proposals. At the other end there were nine decisions waiting for me, the oldest from October 28, and at least seven texts I had to rewrite myself.

Producing isn't the problem anymore. What's missing is someone to review, someone to decide and someone to write in my voice, and there's a single candidate for all three jobs.

## The Monday page

We built a skill that, once a week, gathers everything waiting on a decision from me into a single page. It has limits:

- Up to 15 items, to get through in about 20 minutes.
- Each one with three lines of context at most, “My pick” (Claude's, with its reason) and “Or” (the alternative, which has to be a real alternative).
- Each one with the date it first appeared. If it reaches its third Monday without an answer, Claude's pick becomes dropping it.

Before writing an item, Claude checks that it's still open. On the first page, three changes listed as pending had been published two days earlier.

## Me first

If I read Claude's recommendation before thinking, it's very easy to end up agreeing with it. So where my judgment matters (taste, voice or something only I know), the page asks first and leaves its pick folded, to be opened after I've written mine.

The other rule is that deciding doesn't execute anything. Answering “yes, send it” changes the item's status. Sending it is another step, with another permission.

## What happened

The December 8 page went unanswered. The one from the 14th inherited its items, with the original date next to them.

So I built a system for deciding and the system ended up waiting for me too. Something did come out of it: the queue is in one place and has dates, so I can see how long something has been waiting. And if the third-Monday rule holds, old things will drop off on their own.

```text
I want a weekly page with everything waiting on a decision from me. Go through my projects' status files and gather what's marked as pending on me. Before writing each thing down, check that it's still open (repository history, CHANGELOG, the file it cites). Up to 15 items, each with: context in three lines, your pick and why, the real alternative and the date it first appeared. Where my judgment matters, ask me first and show your pick afterward. Whatever reaches its third week without an answer, propose dropping it. Deciding isn't executing: don't send, publish or delete anything based on my answers without asking me. Show me the first page before turning this into a skill.
```
