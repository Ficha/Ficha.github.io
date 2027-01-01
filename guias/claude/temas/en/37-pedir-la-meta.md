---
slug: pedir-la-meta
nivel: 4
nuevo: si
titulo: Ask for the goal, not the step
bajada: Saying up front what “done” means, and what Claude has to show me if it doesn't get there.
---

In November, Claude asked me whether it should diagnose a problem and I answered “Yes, diagnose it”. The session ran for 356 turns. The diagnosis slowly turned into the repair, in the same thread, and took 7.5% of that week's spend. Who had said where it ended? Nobody, starting with me.

## The closing line

I took it from [a piece by Ruben Hassid](https://ruben.substack.com/p/delusional), who writes a newsletter about using Claude without coding. According to him, we ask for steps when we should be asking for goals. I kept the ending of his requests:

> Done means: […]. If you don't get there, show me how far you got and what stopped you.

The first half gives the work an ending. It has to be something you can look at: “make it look nice” won't do; “the site builds without errors, there's a preview with a link that opens, and a table lists only the problems that need a decision from me” will.

I find the second half even more useful. It gives Claude an honest way out when it can't finish, and it gives me a place to pick up from.

Claude Code has a command for this, [`/goal`](https://code.claude.com/docs/en/goal): you write the condition and, after each turn, a model checks whether it's been met. If something is missing, Claude keeps going. With a vague condition it also keeps going, and that gets paid for.

## Deeper, not bigger

When I ask it to improve something, Claude adds. More sections, more options, more text. To stop that I have another line, also borrowed: “I want a deeper version, not a bigger one”. And four questions it has to answer before rewriting: what the best person in the trade would do that I'm not asking for, what material they'd start from, what method they'd use, and what, outside of it and me, would prove it's right.

## Have it ask with options

If the request is ambiguous, I ask it to ask me first, with four options per question: a cautious one, a neutral one, an ambitious one and a wild one, with its own pick listed first. The wild one is there to move the edge of what I was considering. It's the short version of [grill me](grill-me.html).

## When you don't need it

To fix a paragraph or rename a file, ask for the step and be done. And a well-written goal doesn't tell you whether it was worth it either: that question comes earlier, in [Build less](construir-menos.html) and in [Two fronts and one in maintenance](frentes.html).

```text
I want to get to this: [the goal, not the first step]. Done means: [two or three things that can be checked by looking]. Before starting, tell me whether that definition can be verified and propose a better one if it can't. If you need a decision from me, ask with four options (cautious, neutral, ambitious, wild), your pick first and marked. Don't add anything that isn't needed to get there: whatever comes up along the way goes on a separate list. If you don't get there, show me how far you got and what stopped you. Don't publish, send or delete anything until I approve it.
```
