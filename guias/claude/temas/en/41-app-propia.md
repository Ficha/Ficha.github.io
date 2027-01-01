---
slug: app-propia
nivel: 6
nuevo: si
titulo: An app just for me
bajada: A private artifact with a database, which I open on my phone and Claude reads and writes from any session.
---

In [Pages to share](artefactos.html) I described artifacts as something to send to someone else. They can also store data. In December I built one I don't share with anyone: an app with my to-dos, an inbox and my [fronts](frentes.html).

## Why I left the files behind

My to-dos lived in `.md` files, spread across projects. They were convenient for Claude. For me, on the phone, they weren't. And each session wrote in its own, so the same task could be open in one and closed in another.

Now there's a single database, inside the artifact. The page displays it, and Claude reads and writes it from any session that has the artifact tools, with no keys involved. The `.md` files became snapshots: they get rebuilt once a week and nobody edits them.

## The rules

- **Only the owner reads and writes.** It's a rule in the database, not a sign on the page. We tested it by going in as someone else: nothing shows.
- **New things go into an inbox.** Claude can't add a to-do to my list. It leaves a line in the inbox and on Monday I decide whether it comes in, waits or goes.
- **Today shows three things at most.** The rest is one tap away, but it doesn't shout.
- **Passwords and account numbers, never.** A private page is still a page.
- **If the sums don't add up, it doesn't save.** When the page reads a document with numbers and the total is off, it says so and offers to copy the details for Claude.

## What it can't do

The page doesn't go out to the internet to fetch a figure: Claude has to bring it and write it into the database. And a session without the artifact tools can't reach the database, which is why the `.md` snapshots still make sense.

## What happened

We moved 49 to-dos and 14 fronts into the database, with tests. In the first five days I didn't close a single one. The app worked perfectly and nobody used it, which is an elegant way to describe many of the things I built this year.

Later we added a screen with what's due and the day's agenda. I still don't know whether it'll stick. Hassid has a rule I could have used earlier: don't take longer to build something than you spend using it.

```text
I want a private app, just for me, as an artifact with a database. It has to store [to-dos, readings, whatever] and look good on my phone. Rules: only I read and write, and check that by going in as someone else; whatever you add goes into an inbox and I decide what moves to the list; the main screen shows three things at most; no passwords or account numbers. Start with the smallest version I can use this week and don't add screens until I've used it for seven days. Write a separate file explaining how the database is read and written, for future sessions. Show me the plan before building and publish it as private.
```
