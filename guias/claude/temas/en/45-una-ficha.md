---
slug: una-ficha
nivel: 4
nuevo: si
titulo: One sheet at a time
bajada: How three AIs work on the same video game without stepping on each other, with a test that fails if two things are in progress.
---

I'm making a video game. I'm not a programmer, so we do it as a group: one Claude with Opus, in the chat, designs; another with Sonnet, in Claude Code, programs; Gemini draws; and I decide, play and get overexcited.

The excitement was the problem. In a single branch we ended up with a magic portal, fewer signs, a new forest, redrawn portraits and interface changes, all mixed together and nothing finished.

## The sheet

Now every new thing has a sheet, a short file with four parts:

- **What it is:** what the player can do that they couldn't before.
- **Why:** what problem it solves, with a link to where it was discussed.
- **Done when:** something you can check by playing and something an automatic test checks.
- **Left out:** what looks related but belongs on another sheet.

The last one works the hardest. Whatever comes up along the way goes to a list of ideas and the sheet stays as it is. If it doesn't fit in one or two sessions, it gets split in two.

## The rule that enforces itself

There can only be one sheet in progress. That rule doesn't depend on anyone remembering: the roadmap is a data file and there's a test that fails if it finds two. The same test checks that the version number matches in the three places where it's written.

Something similar happens with the roles. Whoever programs doesn't settle design questions. If the sheet isn't enough, it writes the question right there and carries on with the rest, or stops.

## Art, with the handbrake on

Playable first, pretty later. A sheet ships with whatever drawings exist or with something temporary, and the new ones get done all together in a separate pass, only for what's already been tried. I asked Claude to remind me when I propose redrawing something nobody has played yet. It's a rule written to slow me down.

## What happened

From December 19 to 22, the game went from version 0.6.7 to 0.46.2. Each version does one thing and you can tell which.

On the 20th, in the middle of that sprint, I told Claude the game still didn't feel fun. It started without saying what to do and the valley seemed empty. The method is good for finishing things and has no idea which ones are worth it. That had to be asked separately, and the answer gave us another order for the sheets, by how much more fun they make the game.

```text
I want to work on this project one thing at a time. Make a sheet template with: what it is, why, done when (something you can see by using it and something a test checks) and what's left out. Also make a roadmap in a data file, with the states idea, next, in progress and done, and a test that fails if more than one is in progress or if one in progress has no sheet. Whatever comes up along the way goes to ideas, not to the sheet. If a sheet leaves a decision open, write the question and don't settle it yourself. Start by listing what's already half done and ask me which one I finish first. Don't change anything in the project until I approve the first sheet.
```
