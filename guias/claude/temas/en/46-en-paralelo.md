---
slug: en-paralelo
nivel: 5
nuevo: si
titulo: Six sessions at once
bajada: Seven new tools in two days, each in its own copy of the project. What can be split up and what ends up in a queue.
---

The card [One sheet at a time](una-ficha.html) says not to start two things together. This one is about the day I started six.

On December 9 there was a list of small tools for [Galera](https://galera.com.ar), my app for Publishing students: splitting words into syllables, validating an ISBN, building an APA citation, hyphenating words at the end of a line, checking typographic conventions, finding out whether a work is in the public domain, scanning verse. I read it and told Claude to build them all.

## Why it was possible

They were seven pieces that looked the same from the outside and were separate on the inside. None needed another to be ready. That's what to look at before splitting up: if two tasks are going to fight over the same file, they go in a queue.

There was also a mold. The app already had other tools like these, with the shape settled: where each file goes, what tests it has and how it loads. All seven copied that shape.

## How it was split

- **One session per tool**, six in parallel, each in its own worktree: a working copy of the same repository, with its own branch. None sees the other's half-finished changes. Claude Code creates them with [`claude --worktree`](https://code.claude.com/docs/en/worktrees).
- **One pull request per tool**, with its tests and a review by another Claude, with Opus.
- **One session that integrates**, which also built the seventh. It merges them one at a time, resolves the conflicts in the few files they all touch and tests the whole.
- **I approve publishing**, with a button, at the end.

All seven were published between December 9 and 10.

## What ends up in a queue

What couldn't be split up was me. The posts announcing each tool came out as drafts and are waiting for me to write them in my voice. The reviews left a list of minor details unfixed. The working copies were left there, not cleaned up. And Galera was [in maintenance](frentes.html), so all of this was an exception to a rule that was two days old.

Six sessions also spend like six. I'd do it again for small, similar pieces with tests. For one big thing, no: what's missing there is thinking, and [more hands don't speed that up](wayfinder.html).

```text
I have this list of pieces: [list]. Before building, tell me which ones are truly independent: what files each would touch and which files two or more would touch. Do a single one first, complete and with tests, to serve as a mold, and show it to me. Once I approve it, propose how to split the rest into parallel sessions, each in its own worktree and branch, with a closed brief saying what to copy from the mold, which files not to touch and when it's done. At the end, integrate one at a time, running all the tests each time. Don't publish anything: I approve that. Close with a list of what's still pending and what needs me to read or write it.
```
