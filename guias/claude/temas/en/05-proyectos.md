---
slug: proyectos
nivel: 2
titulo: One file per project
bajada: Rules, status, history and versions: so each session starts where the last one ended.
---

Besides the [general file](contexto-general.html), each project has its own: a `CLAUDE.md` in its folder or, on claude.ai, the instructions of a *Project*. It says what the project is, how you work there and its own rules. What changes from one session to the next goes separately, in a **Status**.

## Status and handoff

The Status has a date and, at the very least, three things: what I decided, what I did and what's next. When I close a session where I made progress, I ask Claude to update it. That's the handoff: the next conversation starts where this one left off, not from zero.

It doesn't look like much. It's what pays off the most in this whole guide. A project without a written status is expensive, because Claude has to reconstruct what happened by reading everything, file by file, like a detective with a lot of free time and my credit card.

I learned two things the hard way. The first is that statuses get old fast: if a file says “pending” and I actually finished it already, Claude is going to recommend I do something that's done, so it helps to have it cross-check against something more reliable, like the repository's change history. The second is that the status says what I believe, not what is. Mine claimed two computers were one hundred percent in sync. One of the two had nothing. Now whatever can be verified gets verified (more in [Quality without bureaucracy](calidad.html)).

## The old stuff, to another file

If the Status accumulates everything, the file grows and gets paid for in every session of the project. The one for my site reached almost 9 KB, with the detail of five versions nobody needed anymore (not even me). I fixed it with a `HISTORY.md` next to it, which doesn't get loaded: only the live pending items stay in the Status and the rest moves out.

It didn't last. In November, across all projects, the files weighed 133 KB, because every close added a new Status on top of the previous one. In December I took the Status out of the `CLAUDE.md`. Now it lives in a `STATUS.md` next to it, which gets rewritten in full at every close. What's inside it and how I moved it without losing anything is in [The Status that doesn't bloat](estado-liviano.html).

## Versions

Each project also carries a minimal `CHANGELOG.md`: version 1, 2, 3, with one to three lines on what changed, written for whoever uses it and not for whoever coded it. It goes up when something is delivered or published, not with every edit. It helps both of us (Claude and me) know what's ready. In projects with a repository, each version also gets a tag.

```text
We're done here. Rewrite this project's STATUS.md in full with today's date: the goal and how we'll know it's been met, a single next step, what's decided, what was done, what you have to ask me first and what's still open. Don't add a new status on top of the previous one: move the old one to HISTORY.md exactly as it was. Leave only rules that don't expire in the CLAUDE.md. If something was delivered or published, add a version to the CHANGELOG.md. Show me the diff before saving.
```
