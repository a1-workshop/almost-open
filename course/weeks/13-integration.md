---
title: Week 13 — Integration and packaging
shortTitle: Integration
week: 13
time: "~12–18 h"
goal: Turn a pile of working parts into one object that can be picked up, used and repaired.
---

Each part was allowed to sit on a bench. Now they share one enclosure, one supply and one ground. Many projects that fail do so here, when everything already works separately.

## What you need

- Week 12: a crude version that works from end to end
- Your [system diagram and parts list](../final-project.md#the-system-diagram)
- Connectors, stranded wire, cable ties, heat-shrink, standoffs and screws
- Handbook: [system integration](../handbooks/integration.md)

## Concepts

### Design for making

- **Fewer parts.** A printed clip can replace four screws.
- **Standard parts.** Use one screw size everywhere if you can.
- **Only one way to assemble it.** Pegs and keyed connectors make mistakes impossible.
- **Repairable.** Use screws rather than glue, and leave access to whatever fails first.

### Wiring

- Fix each wire near **both** ends, so a tug never reaches a solder joint. This is strain relief.
- Use stranded wire wherever anything moves. Solid wire snaps.
- Use connectors that fit only one way, and label them.
- Leave a little slack, and route wires away from edges, belts and heat.

### Ground and power

A motor’s current flowing through a shared ground wire shifts the voltage your sensor is measured against. Give the motor and the electronics separate ground wires, and join them at **one** point, at the supply.

### Quality

**Quality assurance** is the design choice that prevents a failure: the diode, the strain relief. **Quality control** is the test that shows the failure is absent. You need both, and a test you did not run is not a result.

## Steps

### 1. Draw the assembly

Model the enclosure with the **real** board outline (KiCad exports STEP), the battery, connectors, wires and screws. Check that a hand and a screwdriver fit. If you cannot model it all, build a cardboard mock-up at full size.

### 2. Plan the order

Write the assembly steps before you assemble. If step 9 blocks step 4, change the design.

### 3. Build in stages

After **each** step, power it up and run a short test. When something stops working, the cause is the last thing you did.

- [ ] Supply alone: voltage and polarity at every connector
- [ ] Add the controller: blink
- [ ] Add inputs, one at a time
- [ ] Add outputs, one at a time, with the supply’s current limit set
- [ ] Everything at once, under the worst load
- [ ] Closed up

### 4. Try to break it

Do these on purpose now, so that they do not happen in front of people.

| Test | Pass when |
| --- | --- |
| Shake it, and turn it upside down | Nothing rattles or disconnects |
| Switch it on and off twenty times | It starts the same way every time |
| Run it for as long as you will show it, twice over | Nothing is too hot to touch |
| Run every motor at once | The controller does not restart |
| Run it on a nearly flat battery | It stops safely |
| Unplug and replug every connector | None can go in backwards |
| Give it to someone else | They can use it from your note alone |

Count and record: “48 of 50 cycles” says more than “works well”.

> [!WARNING]
> Lithium batteries can catch fire if they are pierced, crushed, shorted or overcharged. Give the cell its own protected space, use a charger made for it, and leave out drop tests while it is fitted.

### 5. Finish it

Clean off burn marks, layer lines, glue and stray labels. Round the edges a hand touches. Add a power switch and a light that shows it is on.

### 6. Write the operating note

One page: how to switch it on, what should happen, how to stop it, how to charge it, and what to check first if it fails.

## When it goes wrong

| Symptom | Check |
| --- | --- |
| Worked on the bench, not in the box | The last step you did; then pinched wires and shorts to metal |
| Restarts at random | Supply voltage while motors run; add capacitors near the chip |
| Sensor jumps with the motor | Shared ground wire |
| Cracks at inside corners | Sharp corner; round it |
| Screws work loose | Lock nuts, or two nuts tightened against each other |
| Works for ten minutes | Heat. Find the hot part and give it air or a heat sink |

Keep one table of **symptom, cause, fix**. It becomes the best page on your site.

## Done when

- [ ] The assembly is drawn or mocked up with real part sizes
- [ ] Boards are mounted, wires have connectors and strain relief, and every part has a place
- [ ] The complete object works closed up, away from the bench
- [ ] At least three tests are recorded with numbers
- [ ] The [parts list](../final-project.md#the-parts-list) is complete, with sources and costs
- [ ] The operating note exists, and someone else has followed it

## Go further

- Plan how you would make ten. Which step would you change first?
- Weigh it, time its assembly, and cut one of the two by a quarter.
- Design it to come apart into materials that can be sorted.
