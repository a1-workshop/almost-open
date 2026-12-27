---
title: Week 14 — Project development
shortTitle: Development
week: 14
time: "All the hours you have"
goal: Decide what you will finish; have every material in hand; draft the slide and the video.
---

The rule for this week: **from here on you debug, you do not develop.** Every part you still need must be in your hands. Anything new goes on a list called “next version”.

## What you need

- Week 13: an object that works, even badly
- Your task list and schedule from the [second review](../assessment.md#second-review-week-11)
- A camera and a video editor, such as Kdenlive

## Concepts

### Triage

The last fifth of the work takes most of the time. Sort every open task into three lists:

| List | Rule |
| --- | --- |
| **Must** | It does not do its job, or is not safe, without this |
| **Should** | It is clearly better, and you know how to do it |
| **Next version** | Everything else |

Then start from the hours you have left, not from the tasks. Fill them with “must” items first, and keep a quarter free for what goes wrong.

### Spiral

Each pass ends with a working object. Make the same demonstration more reliable; do not add to it.

## Steps

### 1. Answer the tracking questions

Put these on your project page, dated:

1. What is finished?
2. What is left?
3. What works, and what does not?
4. What still has to be decided?
5. What will happen, and on which day?
6. What have you learned?

Check your page against all ten [planning questions](../final-project.md#planning-questions) too.

### 2. Freeze the design

Tag the version that works, so you can always go back:

```bash
git tag -a demo-1 -m "Works end to end"
git push origin demo-1
```

Collect spares for the parts most likely to fail: a sensor, a driver, a board, a servo.

### 3. Film it now

Record the object working today, even if it is ugly. If it breaks tomorrow, you still have the evidence.

### 4. Draft the slide

One image, 1920 × 1080 pixels: the project’s name, your name, one sentence and a large picture. If you can, add small pictures of the parts you made. No paragraphs.

```bash
magick presentation.png -format '%wx%h\n' info:      # should print 1920x1080
```

### 5. Draft the video

One minute. Show it **working first**, then how it was made.

| Seconds | Show |
| --- | --- |
| 0–15 | The object doing its job |
| 15–40 | The boards, the processes, the inside |
| 40–50 | A test, with its number visible |
| 50–60 | The object in use, by a person |

```bash
ffmpeg -i raw.mp4 -t 60 -vf scale=-2:1080 -c:v libx264 -crf 28 -pix_fmt yuv420p -c:a aac -b:a 96k presentation.mp4
```

`-t 60` cuts everything after a minute, so edit to length first. Aim for less than 25 MB. If it is larger, raise `-crf` toward 32.

Put both files on your site now, as drafts, and open the links in two browsers.

### 6. Decide how you will share it

Read [sharing your work](../topics/sharing.md). Choose a license before you publish, because it is hard to change later. If a patent might matter, get advice **before** anything goes online.

## When it goes wrong

- **You are behind.** Move items to “next version” until the plan fits the hours. Do it today.
- **The main part is broken.** Go back to the tagged version. Show that, and explain the other.
- **You are exhausted.** Sleep, then fix it. Late-night repairs cause new faults.

## Done when

- [ ] The tracking questions are answered and dated
- [ ] Every “must” task has a day, and all materials are in hand
- [ ] A working version is tagged
- [ ] The draft slide and video are on the site, and their links work
- [ ] A license is chosen, and the files are marked with it

## Go further

- Have someone build one part from your page, without your help. Fix the page where they stop.
- Write the “next version” list as if someone else will do it.
