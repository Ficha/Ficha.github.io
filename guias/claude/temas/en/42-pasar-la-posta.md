---
slug: pasar-la-posta
nivel: 3
nuevo: si
titulo: Passing the baton
bajada: Carrying on in another session, another account or from your phone without losing what was decided along the way.
---

On December 18 I had a long session with Claude Code about a video game I'm making. I ran out of tokens and carried on in the claude.ai chat, with another Claude. Both did good work. The problem is that nobody told them there were two of them.

The next day we had to put it all together. We found seven clashes between what one had decided and what the other had written, five branches with unpublished work and two different versions with the same number. The latest change on one of those branches was only on my computer.

## If it isn't in the repository, it didn't happen

Every session starts out knowing nothing about the others. All they share is what got written down somewhere both of them read, and for my projects that place is the repository. When starting, `git pull`. When finishing, commit and `git push`. If something was decided in conversation, it gets written down before closing.

With cloud sessions this becomes mandatory. They're the ones I use from my phone: Claude clones the repository on a borrowed machine, works and pushes a branch. A file left on my computer doesn't exist for that session.

## The handoff

To move a job from one session to another I built two skills: `/pasar` writes a handoff and `/recibir` reads it and carries on. It has the same shape as [each project's Status](estado-liviano.html): goal, next step, decided, done, ask me first and open. “Decided” also includes what was ruled out and why, so the new session doesn't enthusiastically propose it again.

At the end there's always a block addressed to whoever receives it:

1. Open the files that matter before acting.
2. Take the next step and then whatever is open and isn't waiting on me.
3. Don't reopen what's decided. If something contradicts it, say so.
4. Stop only for what's under “ask me first”.
5. Finish with what you did and what's next.

Two precautions. No keys or passwords, ever. And if the other account belongs to an organization, Claude first checks that nothing personal goes along.

## When the mess is already made

What worked for us was asking the first session to dump everything we'd discussed into a file, in three parts: what I had decided, what was a loose idea, and the clashes with what was already written. No Claude resolved the clashes. They flagged them and I decided.

```text
I'm going to continue this work in another session that knows nothing about this one. Write a handoff in a file in the repository with these sections: goal and how we'll know it's been met; next step, just one; decided, including what was ruled out and why; done, with the file paths; ask me first; open. Close with instructions for whoever receives it: open the files before acting, don't reopen what's decided and stop only for what's under “ask me first”. If something we discussed contradicts what's already written in the project, don't fix it: list it separately under “clashes”. No passwords or personal data. Also tell me what hasn't been pushed. Show it to me before committing.
```
