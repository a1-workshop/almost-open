---
title: Interfaces
shortTitle: Interfaces
lead: Let someone who has never seen your code use what you made.
order: 10
handbook: "0.2"
---

**In:** a device that works for you. **Out:** a device that works for other people.

An interface can be a knob, a light, a sound, a screen or a web page. The same rules apply.

## 1. Rules and safety

### Every time

- Start from what the person wants to do, not from what the device can do.
- Give anything that moves or heats a real stop button, not only one on a screen.
- Ask before you record people, even in a test. Keep no more than you need.
- Test with someone who did not build it.

### Can everyone use it?

| Check | Aim for |
| --- | --- |
| Color | Never the only sign. Add a word or a shape |
| Text size | Readable at the distance of use |
| Contrast | Dark on light, or light on dark. No gray on gray |
| Touch targets | At least about 10 mm across |
| Reach | Usable while seated, and with one hand |
| Sound | Also shown; light is also heard or felt where it matters |
| Web page | Works with a keyboard; images have descriptions |

## 2. Critical hazards

### The display lies

> [!CAUTION]
> “Off” on the screen while the heater is on can hurt someone. Show the state the device **reports**, and show clearly when no report arrives. Never leave the last value on the screen as if it were new.

### One touch too easy

> [!WARNING]
> Put dangerous actions away from common ones, and ask for a second step. Stopping must never need a second step.

### Flashing

> [!WARNING]
> Flashing between about 3 and 30 times a second can cause seizures in some people. Blink slowly, once a second or less.

## 3. Principles and technique

### The loop

A person acts, looks, and acts again (Figure 1). If any arrow is missing, they guess.

![A person, an interface and a device, with commands going one way and the real state coming back](figures/interfaces/loop.svg)

*Figure 1. The two lower arrows are the ones people forget to build.*

### States first

List the states the device can be in, and what moves it from one to another (Figure 2). Then decide what each state shows, and what can be done in it. Most confusing interfaces hide a state.

![Off, ready, running and fault, with the actions that join them](figures/interfaces/states.svg)

*Figure 2. Draw this before you draw a screen.*

### Put the important thing first

Show the state, then the progress, then the main action (Figure 3). Move the rest to a second page.

![A panel of equal buttons and codes, and one with state, progress, Start and Stop](figures/interfaces/layout.svg)

*Figure 3. The same device, described for the machine and for the person.*

- Label a control with what it **does**: “Start washing”, not “OK”.
- Use words people already use. Say “Too hot”, not “ERR 17”.
- Show units.
- An error message says what happened **and** what to do next.

### Answer quickly

People press again when nothing happens (Figure 4).

![A time line: 0.1 second feels immediate, 1 second is noticed, 10 seconds is too long](figures/interfaces/feedback.svg)

*Figure 4. If the work is slow, the answer must still be quick.*

### Screen or knob?

| Use | When |
| --- | --- |
| Light | One state, seen from far away |
| Button or switch | One frequent action, without looking |
| Knob | A value to adjust by feel |
| Small display | A number at the device |
| Phone or web page | Settings, history, distance |

A device should still do its main job when the phone is flat.

### Reading the result

| You see | Likely cause | Try |
| --- | --- | --- |
| They ask “is it on?” | No visible state | A light, or a word |
| They press twice | No quick answer | React at once, then work |
| They look in the wrong place | The control is far from what it changes | Move it there |
| They read the label and still guess | Your word, not theirs | Use the word they said |
| They are afraid to touch it | No way back | Undo, or a clear stop |
| They ignore a warning | Too many warnings | Keep only those that need action |

## 4. Configuration

### The people and the job

| Question | Answer |
| --- | --- |
| Who uses it, and where? | |
| What do they want to have done? | |
| How often? | |
| What must never happen? | |

### The states

| State | What it shows | What the person can do | What happens if the link is lost |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |
| | | | |

### Test with people

Three to five people find most of the large problems.

1. Give one task: “Make it warm the cup.” Do not explain the controls.
2. Ask them to think aloud. Then **say nothing**.
3. Write down where they stop, what they press first, and the words they use.
4. Fix the largest problem. Test with someone new.

| Person | Task done? | Time | First wrong move | Their words |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |

Do not write their names on the page you publish.

## 5. Operating checklist

### Before you draw

- [ ] The person, place and task are written down
- [ ] All states are listed, including faults and a lost link

### On paper

- [ ] State, progress and main action come first
- [ ] Controls say what they do, in the user’s words
- [ ] Someone has “used” the paper version

### Built

- [ ] Every action gets an answer at once
- [ ] The display shows the real state
- [ ] A lost link is shown clearly
- [ ] Stop works in one step, and also without the screen
- [ ] It can be read without color

### Tested

- [ ] At least three people tried it without help
- [ ] The largest problem is fixed and tested again
- [ ] The main task works without the phone or computer
