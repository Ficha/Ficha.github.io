---
slug: tareas
nivel: 3
titulo: Tasks that run on their own
bajada: Night work, drafts in the morning and permissions written in advance.
---

A scheduled task is a request that Claude carries out on its own, at a fixed time, without me watching. I use them for what repeats and for heavy stuff that can wait until night, while I sleep.

## The ones I had and the ones that stayed

- **The [continuous improvement newsletter](newsletter.html)**, once a week, the day before the reset. It came out until mid-November.
- **Thursday's listings**: it updated the cultural agenda of an app we shared at home. The app got archived and the task went with it.
- **[The decisions page](decisiones.html)**, on Mondays. It gathers what only I can do.
- **Conditional reminders**: a task that, on a given day, checks whether something can be done yet and tells me. It doesn't run anything: it only checks.
- **One-off jobs with a date**: a request I leave written today to run in January, when I have the data.

A scheduled task doesn't end on its own. Every so often it's worth looking at the list and switching off the ones nobody reads anymore.

## The golden rule

No task sends, publishes, deletes or merges anything. They produce drafts, and the only email they can send is to me. Each task says so in its instructions and so does my [general file](contexto-general.html). If a task has to touch something outside, like uploading the listings to the app, it says so explicitly and limits itself to that.

## Permissions written in advance

A task running at night can't ask me whether it can read a file. And if it's missing a permission? It stays stuck until I see it. That's why the permissions it needs are written into Claude Code's settings (`~/.claude/settings.json`): read my projects, edit only the newsletter folder, check the repositories' history, run two or three specific scripts. The minimum for it to do its job and nothing more.

Two details I learned when the task got stuck: commands with absolute paths (the task ran in a temporary folder and couldn't find anything), and permissions in the exact same form as the command it's going to run.

## What they don't tell you

Scheduled tasks in the desktop app run only with the app open and the computer on. The second edition of my newsletter reached me a day late, after the reset, with the quota I wanted to use already gone. Lovely. And if you move the script the task calls, it stops working without telling you: it happened to me with one that gathered metrics and we noticed almost two weeks later. The date of the latest result is the first thing to look at.

And another: if a task builds its summary by reading everything, it spends like a long session. What can be counted with a script (the week's commits, file sizes, statuses) goes to a script that hands the data over pre-chewed.

```text
Create a scheduled task that runs [day and time] and does [what]. Rules: it produces drafts; it doesn't send, publish, delete or merge anything; if a source fails, it leaves it out and says so. Use absolute paths. List the minimum permissions it needs and propose how to add them to settings.json, without adding anything extra. Before activating it, run a test and show me the result.
```
