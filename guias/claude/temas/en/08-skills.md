---
slug: skills
nivel: 2
titulo: From repeated process to skill
bajada: Instructions that Claude loads only when it needs them.
---

A skill is a folder with instructions (and, if needed, scripts) for a specific task. The difference from the [general file](contexto-general.html) is that it isn't always loaded: Claude reads it only when the request calls for it. If those instructions lived in the general file, I'd pay for them in every message.

My rule is simple: whatever I've done twice becomes a skill.

## The ones I use

- **Proofread a text.** Typographic and style correction of my texts, with my style sheet and the [voice manual](briefs.html). It returns the changes as “original → corrected” and never rewrites in a voice that isn't mine.
- **Prepare an exam.** From the folder with a course's readings, it organizes and renames the files, does the OCR on my computer (without spending quota), builds notes by topic with [subagents at low effort](modelos.html), a study plan, a mock exam and a printable booklet.
- **Writing log.** It logs new texts, tracks contests and builds submissions. It used to be three skills and I merged them into one.
- **Decisions.** It builds [the weekly page](decisiones.html) with whatever is waiting for an answer from me.
- **Pass and receive.** Two tiny skills to [take a job from one session to another](pasar-la-posta.html).
- **Gemini.** It [lends work to another AI](otra-ia.html) when that makes sense.
- **Local library.** It searches my own books, on my computer, and only the passage that answers the question reaches Claude, with its citation.

They all live in a repository, along with the [general file](contexto-general.html). If I switch computers they get installed from there, and every change is dated.

## How I build one

1. I write what it does, when it's used and what criteria it follows. The description matters: it's what Claude reads to decide whether to load it.
2. The step by step, with everything heavy in scripts that run on my computer: converting, renaming, counting, validating. What a script does doesn't spend tokens.
3. I test it with a real case and compare it with what we did by hand.
4. After each use, if something got stuck, I adjust it right then.

Personal skills go in `~/.claude/skills/` and work in every project; a project's own go in `.claude/skills/` inside its folder.

## Other people's

You can also install skills made by others, and some are very good: [grill me](grill-me.html) and [wayfinder](wayfinder.html) are by Matt Pocock, and the one on [design judgment](criterio-diseno.html) is by another author. But the first time, the installer offered me 38 from one repository, I said yes to all and ended up with 45 skills. I use about five. Every installed skill adds its description to what Claude reads to decide which one to load, so the surplus ones aren't free.

What I do now: I install one at a time, read its `SKILL.md` first and, if it's only useful for one project, I install it in that project and not in all of them. And I run the installer myself: Claude, with good judgment, doesn't run third-party code on its own that it downloads from the internet.

```text
We've already done this twice: [process]. Turn it into a skill. First write what it does, when it's used and what criteria it follows; then the step by step, with whatever scripts are needed so the heavy stuff runs on my computer and not in the conversation. If it launches subagents for batches, run them at low effort. Test it with a real case and compare it with what we did by hand.
```
