---
title: Week 11 — Wildcard, molding and casting
shortTitle: Wildcard & molding
week: 11
time: "~10–16 h, plus cure time"
goal: Make something with a digital process you have never used; hold your second review.
---

You have learned how to learn a machine: read, train, test, make, document. This week you do it without a script, on a process no other week covers. If you have no preference, do **molding and casting**. It is worked through below, and it gives you a way to make many copies of a part.

## What you need

- A process your shop can run, and the training for it
- For molding: machinable wax or a smooth printed master, silicone, a casting material, their **safety data sheets**, gloves, eye protection, ventilation and a scale
- Process pages: [molding and casting](../processes/molding-casting.md), [composites](../processes/composites.md)

## Choosing a wildcard

It counts if it starts from a digital file and uses a process you have not used in this course. Prefer one your final project needs.

| Direction | Examples |
| --- | --- |
| Shaping | Molding and casting, vacuum forming, folding, hydroforming |
| Cutting | Waterjet, plasma, hot wire, wire EDM, 5-axis |
| Fiber | [Composites](../topics/composites.md), machine knitting, embroidery, circuits in cloth |
| Joining | Robotic or CNC welding (hand welding alone has no digital part) |
| Electronics | Pick-and-place, programmable logic (FPGA) |
| Behavior | Machine vision, soft robotics |
| Matter | Food printing, bioplastics, ceramics |

A second laser-cut box does not count. Neither does another ordinary print.

## Concepts for molding

### Match the mold to the cast

At least one of the two has to flex, or they lock together.

| Cast | Mold | How |
| --- | --- | --- |
| Hard (plaster, rigid resin) | Flexible (silicone) | Make a hard master, pour silicone over it, cast into the silicone |
| Soft (silicone, soft urethane) | Rigid (wax, print) | Cast straight into the machined or printed mold |

In the first route you make three shapes: the **master** is the same shape as the part, the silicone is its inverse, and the cast is the part again.

### Anatomy of a mold

- **Parting line:** where the halves separate.
- **Sprue and gate:** where material enters.
- **Vent:** where air leaves. Put one at the last place to fill.
- **Draft:** a slope of a few degrees, so the part slides out.
- **Registration:** pins and sockets that keep the halves lined up.
- **Undercut:** a feature that hooks into the mold. It needs a flexible mold, or more pieces.

### Finish

A cast copies its mold, scratches and layer lines included. Smooth the master before you pour.

## Steps

### 1. Write your own assignment

Say which process, why no other week covers it, what you will make, and what “done” means. List the hazards and the training you need.

### 2. Test first

Make the smallest useful coupon. For molding, mix a small cup of each material. Record the ratio, temperature, working time and cure time, and compare two casts or two kinds of mold.

### 3. Make it

For a two-part mold:

1. Model the part. Add draft, and choose the parting line.
2. Model the master with walls around it to hold the silicone. Add registration, a sprue and a vent.
3. Machine it: rough it, then finish with a small ball-nose tool. Start with a step-over of about 20% of the ball’s diameter, and go finer if you still see lines. Or print it and smooth it.
4. If the master is printed, test that the silicone cures against it. Some resins stop silicone from setting.
5. Follow the [operating checklist](../processes/molding-casting.md#5-operating-checklist) to mix, pour, cure and demold.
6. Cast at least two parts, and compare them.

> [!WARNING]
> Read the safety data sheet before you open the container. Mixed resin heats itself, and a full cup can get hot enough to smoke. Mix small batches and pour soon after mixing.

### 4. Hold the second review

Use the [second review checklist](../assessment.md#second-review-week-11). You need a system diagram, a task list and a dated schedule that ends with all materials in hand by week 14.

## When it goes wrong

| Symptom | Likely cause |
| --- | --- |
| Bubbles on the surface | Stirred too fast, or poured from low down in a thick stream |
| A corner did not fill | No vent there, or the mix was too thick |
| Mold leaks | Faces not flat, halves not clamped |
| Tacky, never sets | Wrong ratio, poor mixing, old stock, or a reaction with the mold |
| Mold will not open | One piece where two were needed, or no release agent |

## Done when

- [ ] The page names the process, and says why it is new to this course
- [ ] Safety data or training notes are linked
- [ ] Coupons are shown with settings
- [ ] The finished piece is shown with its design files and everything needed to repeat it
- [ ] The system diagram, task list and schedule are on the project page
- [ ] The second review is done

## Go further

- Make a mold with three or more pieces.
- Cast around an insert, such as a nut, a magnet or a circuit.
- Make your own casting material from a published recipe, and record the ratios.
