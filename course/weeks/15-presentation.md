---
title: Week 15 — Presentation
shortTitle: Presentation
week: 15
time: "~6–10 h"
goal: Show the project working, answer honest questions about it, and leave it so others can build on it.
---

You present two things: the object, and the page that lets someone else make it. The page will outlast the object.

## What you need

- The project, its operating note and its spares
- The slide and the video from [week 14](14-development.md)
- An audience: a lab, a makerspace night, a class, friends, or a video call

## Concepts

### Evidence

“It works” is a claim. “It sorted 47 of 50 beans correctly” is evidence. The best answer to “how was it evaluated?” is a number from a test you ran, next to the number you hoped for. Falling short is normal, and saying so earns trust.

### The four-minute talk

Plan for about four minutes, including changing over. Show the slide, play the one-minute video and talk over it, run the object, then answer questions. Say what it does in the first sentence, not how you got the idea.

## Steps

### 1. Answer the questions

Write one sentence for each that you could say out loud. Put the long answers on the page.

1. What does it do?
2. Who has done something like it before?
3. What sources did you use?
4. What did you design?
5. Which materials and components did you use, from where, and at what cost?
6. Which parts and systems did you make?
7. Which tools and processes did you use?
8. Which questions did you settle?
9. What worked, and what did not?
10. How did you evaluate it?
11. What follows from it? Who could use it, or build on it?

### 2. Finish the project page

- [ ] One good photo at the top, and the one-sentence description
- [ ] The slide and the video
- [ ] The system diagram and the full parts list
- [ ] Every original file: CAD, board, code. Not only exports
- [ ] Assembly steps, and the operating note
- [ ] Test results, and known faults
- [ ] License and credits, including AI help
- [ ] Links to each week that fed into it

### 3. Check it as a stranger

1. Open the page on a computer you have never used, signed out of everything.
2. Download one CAD file, the board and the code. Do they open?
3. Search the pages for passwords, addresses and other private details. Ask everyone who is recognizable in a photo.

### 4. Rehearse with the real object

1. Set it up from its case, on a different table, on its own power.
2. Give the talk twice, with a clock.
3. Decide what you will do if it fails: restart once, then play the video and say what broke.

### 5. Present

Bring the spares, the tools to fit them and a printed operating note. Change nothing on the day.

### 6. Hand it over

1. Update the page with what you learned from the questions.
2. Publish the license and a release:

   ```bash
   git tag -a v1.0 -m "As presented"
   git push origin v1.0
   ```

3. Send the link to one person who might build it.
4. Give the lab something back: clean up, return parts, and add your settings to its records.

## When it goes wrong

| On the day | Do this |
| --- | --- |
| It will not start | Follow your operating note. Then play the video |
| The network is down | Use local copies of the slide and the video, and let the board make its own network |
| You are asked something you do not know | Say so, and say how you would find out |

## Done when

- [ ] You presented the project to other people, and it ran, or you showed the video and explained why not
- [ ] The page has everything in step 2
- [ ] The evaluation includes at least one measured number
- [ ] Your [sharing plan](../topics/sharing.md) is published
- [ ] Every week is green, or says plainly what is missing

## Go further

- Teach one week of this course to someone else.
- Improve this course: fix a page that confused you, or add your measured settings to a [process page](../processes/index.md).
