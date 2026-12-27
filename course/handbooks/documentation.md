---
title: Documentation and version control
shortTitle: Documentation
lead: Write down enough for someone else to repeat your work, and keep every version of it.
order: 1
handbook: "0.2"
---

**In:** your work, notes, photos and files. **Out:** a public page and a history of how it got there.

This handbook uses Git and a plain static site. The habits work with any tool that keeps versions.

## 1. Rules and safety

### Every time

- Write while you work, not at the end of the week. Take the photo before you take the setup apart.
- Name your sources: people, pages, files and [AI help](../topics/ai.md).
- Ask before you publish a picture of a person. Ask a parent or guardian for a child.
- Publish only what you may share. See [sharing your work](../topics/sharing.md).
- Report what failed as plainly as what worked.

### What not to publish

| Item | Why | Instead |
| --- | --- | --- |
| Passwords, keys, Wi-Fi names | Found by automated searches within minutes | A separate file that Git ignores |
| Private addresses, phone numbers | Yours and other people’s | A contact form or a no-reply address |
| Location inside photos | Phones store it in the file | Strip it on export |
| Other people’s files | You may not have the right | Link to them, with credit |

## 2. Critical hazards

### A secret gets out

> [!CAUTION]
> Pushing a password publishes it, even if you delete it a minute later. **Change the password first**, then clean up. The history keeps every version.

### Work is lost

> [!WARNING]
> A commit on one laptop is not a backup. Push at the end of every session. Before you run a command with `--force`, `--hard` or `clean` in it, read what it deletes, and copy the folder if you are not sure.

### The project grows too big

> [!WARNING]
> A large file stays in the history after you delete it (Figure 1). Check sizes **before** you commit.

![A line of commits: a video is added, then deleted, and is still in the history](figures/documentation/history.svg)

*Figure 1. Deleting a file only hides it from today’s version.*

If it is committed but **not** pushed, you can still fix it. Ask for help before you rewrite anything that others have copied.

## 3. Principles and technique

### Where a change lives

Git moves a change through four places (Figure 2). Until you push, mistakes are private and easy to repair.

![Working folder, staged, commit and remote, joined by add, commit and push](figures/documentation/flow.svg)

*Figure 2. Look at the staged change before you commit it.*

- **One commit, one idea.** “Widen the slots to 2.80 mm” is useful in a month. “Update” is not.
- **Commit what works**, then experiment.
- **Pull before you start** if several people share the project.

### A page someone can use

Someone who was not there should be able to repeat your work. Give them these six parts (Figure 3).

![Six page parts: what it is, how it was made, measurements, problems, files and sources](figures/documentation/page.svg)

*Figure 3. A page in the order a reader needs it.*

- Write settings as numbers with units: “2 passes at 20 mm/s”, not “slowly”.
- Show scale in photos. Put a ruler or a hand beside the object.
- Give every image a text description, so people who cannot see it can use the page.
- Link the file you **edit** (FreeCAD, KiCad, SVG) as well as the export (STL, Gerber, PDF).

### Small media

| Kind | Format | Aim for |
| --- | --- | --- |
| Photo | JPEG | 1600 px wide, under 300 KB |
| Screenshot, drawing | PNG or SVG | Only the part that matters |
| Video | MP4 (H.264) | Under a minute, under 10 MB |

The commands are in [week 1](../weeks/01-principles-cad.md#4-shrink-the-media).

### Reading the result

| You see | Likely cause | Try |
| --- | --- | --- |
| Push rejected | Someone else pushed first | Pull, join the changes, push again |
| “Conflict” in a file | Two people changed the same lines | Edit the file to what is right, remove the marks, commit |
| Image missing online | Wrong path, or capital letters differ | Match the file name exactly |
| Page works at home only | Links start from your own disk | Use links relative to the page |
| A file you ignored is still tracked | It was committed before you ignored it | `git rm --cached` the file, then commit |

## 4. Configuration

### Set up once

| Setting | Your value |
| --- | --- |
| Repository address | |
| Public page address | |
| Name and email shown in commits | |
| License for text and images | |
| License for code | |
| Largest file allowed | |
| Where backups go | |

### A starting `.gitignore`

```text
secrets.*
!secrets.example.*
*.FCStd1
*-backups/
.DS_Store
```

Check it with `git check-ignore -v secrets.h`.

### Test: can a stranger repeat it?

1. Open the page on a phone, signed out of everything.
2. Click every link and open every file.
3. Ask someone to follow the page without your help. Write down their first question.
4. Answer that question **on the page**.

### Record for each page

| Page | Files open? | Read by | Their first question | Fixed on |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |

## 5. Operating checklist

### While you work

- [ ] Photo of the setup before it changes
- [ ] Settings written as numbers with units
- [ ] Failure noted, with what you saw

### Before a commit

- [ ] `git status` shows only the files I expect
- [ ] `git diff --staged` contains no password or private detail
- [ ] No file is larger than our limit
- [ ] The message says what changed and why

### Before a push

- [ ] Photos are shrunk, and their location is removed
- [ ] People in the photos agreed
- [ ] Sources and AI help are named

### After a push

- [ ] The page opens on another device
- [ ] Every link and file opens
