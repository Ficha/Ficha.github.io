---
slug: equipos
nivel: 3
titulo: Claude on several computers
bajada: The laptop, the home PC and the phone, first with synced folders and then with something simpler.
---

I work on a laptop, I have a desktop PC at home and I live with my phone in my hand. For a while, each one had its own version of my projects, and I was the cable that tied them together (a rather distracted cable). I tried two ways of fixing it. I'm describing both, because the first one teaches something too.

## The first: syncing the folders

I used Syncthing, a free program that copies changes from one computer to another without going through the cloud. It does its job well. The problem was what I was asking of it. When two machines change the same file without syncing, it keeps both versions and marks one as a “conflict”. One day I found 43.

And around it everything else kept growing: one program for notifications, another for automations, a dashboard. Each one reasonable. Together they were a second job.

## The second: one repository per project

At the end of November I simplified it. Each project is a private repository. When starting, you pull the latest; when finishing, you push. Heavy stuff (videos, big PDFs) doesn't go in the repository, it goes in a cloud folder with the same structure. That's all.

That gave me things syncing didn't. If two sessions change the same thing, Git shows me the conflict instead of leaving me a duplicate file. Every change has a date and an explanation. And Claude can work from a machine in the cloud on the same files, with no computer switched on at home.

The cost is a habit: what isn't pushed doesn't exist for the others. That story is in [Passing the baton](pasar-la-posta.html).

## The settings travel too

The [general file](contexto-general.html), the [skills](skills.html) and Claude Code's memory lived loose on each computer, and each one knew different things. Now they're in a repository, and a script connects them on a new computer. Passwords don't travel there: they're entered by hand on each machine.

Claude Code's memory is tied to the folder's path. That's why it helps to use the same path everywhere.

## The phone

There are two ways. With *Remote Control* you drive, from the phone, a session running on your computer, with all your files, but the computer has to be on. With a cloud session you don't need any computer, but it only sees what's in the repository. For answering something quickly or reviewing a change, the second is enough for me.

## None of this is a backup

If I delete a file and sync, it gets deleted everywhere. Neatly. A real backup follows the 3-2-1 rule: three copies, on two different media, one off-site. A repository helps, because it keeps the history, but it counts as a single copy.

And check that it works. One of my files said two computers were 100% in sync. One of the two had nothing.

```text
I want my projects to work on [my devices] with as few programs as possible. First list what I use today to move files between devices and what could be removed. Then propose a plan in stages: one private repository per project, where the heavy stuff goes, how Claude Code's settings travel (general file, skills and memory, with the same path on every device), how I work from my phone and how I build a separate 3-2-1 backup. Before pushing anything, look for passwords and personal data in the files. Nothing automatic deletes files. Mark with “(verify)” anything you're not certain about and don't move anything until I approve it.
```
