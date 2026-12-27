---
title: Final project
lead: One object that uses what every week taught. Start it in week 1.
---

## The brief

Design and make something that works, and that you would want to use. It has to include:

- [ ] 2D and 3D design
- [ ] At least one additive process (such as printing or casting)
- [ ] At least one subtractive process (cutting or machining) that the project needs. Milling the circuit board does not count.
- [ ] A circuit board you designed and made
- [ ] A microcontroller you programmed, with an input and an output
- [ ] An interface that a person can use
- [ ] Packaging: boards mounted, wires routed, one enclosure or structure

Make parts rather than buy them where you can. You may work with others if each person can show every skill above and their own part runs without the others’.

## Choosing one

A good project is simple, has a clear purpose and is designed with care. The usual mistake is too many features.

Before you commit, check that:

- you can say what it does in one sentence
- it uses everything in the brief without forcing it
- you can finish it in the hours you have
- you want it to exist

Sketch where the board, the battery and the wires go, not only the outside. Decide how it runs away from a wall socket, if it should.

## Planning questions

Put the answers on your project page before you build. Update them as they change.

1. **What does it do?** Describe what someone sees when it runs.
2. **Who has done something like it?** Name two or three, and say how yours differs.
3. **What sources will you use?** People, pages, datasheets, code, AI tools.
4. **What will you design?** List the parts that do not exist yet.
5. **What materials and components does it need?** Start the parts list now.
6. **Where do they come from, and what do they cost?** Check what your lab stocks first, then delivery times.
7. **What will you make, and what will you buy?**
8. **Which processes will you use?**
9. **What are you least sure about?** Test that first.
10. **How will you know it works?** Pick a number you can measure.

## Milestones

| By the end of week | The project has |
| --- | --- |
| 1 | A sketch, a paragraph and a first model |
| 4 | One part made at real size, even in cardboard |
| 5 | Its own page on your site, ready for the [first review](assessment.md#first-review-week-5) |
| 6 | A board that runs |
| 9 | An input that causes an output |
| 11 | A system diagram, a task list and a dated schedule, for the [second review](assessment.md#second-review-week-11) |
| 12 | A crude version that works from end to end |
| 13 | Everything mounted in its package |
| 14 | All materials in hand. From here on you debug; you do not add features |
| 15 | A presentation, and files that others can use |

## The system diagram

Draw one box per part: power, microcontroller, each sensor, each actuator, structure, interface. Draw a line for everything that passes between them, and label it with what it carries: a voltage and current, a signal and its protocol, a force or a motion.

```text
USB-C 5 V ──► regulator 3.3 V ──► microcontroller ──I2C──► display
      │                              ▲        │
      │                              │        └─PWM──► driver ──► motor ──► arm
      │                        light sensor              ▲
      └──────────────── 5 V, up to 1 A ──────────────────┘
```

Every line is something that can fail, so every line is something to test.

## The parts list

Use these columns from the start. You will need all of them in week 13.

| Ref | Part | Value or part number | Qty | Source | Cost | Made or bought |
| --- | --- | --- | --- | --- | --- | --- |
| U1 | Microcontroller | | 1 | | | Bought |
| — | Enclosure, left | 3 mm plywood | 1 | | | Made |

## Projects for a community

If the project is for particular people, start with people who asked for it. Agree on who benefits and who decides, and get their consent before you publish anything about them. Then test it with the people who will use it, against what they use now.
