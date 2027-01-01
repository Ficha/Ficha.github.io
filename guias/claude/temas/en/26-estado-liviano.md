---
slug: estado-liviano
nivel: 2
titulo: The Status that doesn't bloat
bajada: One Status per project, in its own file, rewritten at every close. The old one goes to the history, word for word.
---

In [One file per project](proyectos.html) I said old stuff moves to a `HISTORY.md`. I followed that halfway. In November I added up the size of all my `CLAUDE.md` files: 133 KB, about 35,000 tokens loaded before I even said hello. The one for Galera alone weighed 51 KB. Every session started by reading a novel about itself.

The problem wasn't the rule, it was how I applied it. When closing a session, Claude added a new Status on top of the previous one. Nobody deleted the old one, just in case. And “just in case”, times twenty sessions, is a 51 KB file.

## The first rule

One Status per project, dated, 1.5 KB at most. It gets **replaced**, not appended. The previous one goes to `HISTORY.md` exactly as it was, unsummarized, because a summary loses precisely the detail you'll look for two months from now. `HISTORY.md` isn't loaded every session: you open it when you need it.

## With proof nothing got lost

Moving text between files by hand is the surest way to lose a line. So the handoff is done by a script, `peso_claude_md.py`, which uses no AI:

- `medir` reports how much each `CLAUDE.md` weighs.
- `respaldar` saves a copy before touching anything.
- `verificar` checks that every line of the original is in the new file or in the history.

Result: from 133 to 57 KB across all projects, from about 35,000 to about 15,000 tokens per session. Galera went from 51 to 5 KB.

## The Status moved out

So it wouldn't bloat again I wrote two automatic warnings, and in the previous version of this card I said I still had to install them. There was no need. In December I changed the structure, which is cheaper than policing it.

The `CLAUDE.md` mixed two things that age at different speeds: the rules, which last months, and the status, which lasts a day. Galera's said the app was on version 189. It was on 209. Now they're two files:

- **`CLAUDE.md`**: only rules that don't expire, 400 words at most. Galera's went from 1,002 to 550, so it's still over.
- **`STATUS.md`**: today's stuff. Claude reads it when starting and rewrites it in full when closing.

## What goes in `STATUS.md`

Always the same six parts, in the same order:

1. **Goal**, and how we'll know it's been met ([it has its own card](pedir-la-meta.html)).
2. **Next step.** Just one.
3. **Decided**, including what was ruled out and why.
4. **Done.**
5. **Ask me first**: what Claude can't do without me.
6. **Open.**

The third one matters the most to me. Without the ruled-out options in view, each new session can propose again what we already threw away. I migrated nine projects in a day. The template is in the [kit](kit.html).

```text
Measure how much each CLAUDE.md in my projects weighs and show me a table sorted from largest to smallest. Then split each one in three: CLAUDE.md, with rules that don't expire and 400 words at most; STATUS.md, with the template I'm attaching; and HISTORY.md, with the previous statuses, verbatim, without summarizing. Before accepting any fact in the status (a version, a pending item), check it against the repository. Before touching anything, make a backup copy. After moving, check with a script that no line of the original was lost. Show me the diff of each file and don't save anything until I approve it.
```
