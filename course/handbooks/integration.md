---
title: System integration
shortTitle: Integration
lead: Put working parts into one object that survives being carried, used and repaired.
order: 11
handbook: "0.2"
---

**In:** parts that each work on the bench. **Out:** one object that works closed up, with a note on how to use it.

This handbook covers small, low-voltage projects.

## 1. Rules and safety

### Every time

- Disconnect the battery and the supply before you change the wiring.
- Add **one** thing, then test. Never connect everything at once.
- Keep the last version that worked, and the time to go back to it.
- Stop adding features before the end. Leave at least a quarter of your time for this stage.

### Agree before you build

If more than one person makes parts, write down what passes between them:

| Between | Agree on |
| --- | --- |
| Board and case | Outline, hole positions, height, connector openings |
| Board and board | Connector, pin order, voltage, message format |
| Board and motor | Current, wire size, connector |
| Program and person | States, controls, what a fault shows |

## 2. Critical hazards

### Batteries in boxes

> [!CAUTION]
> A lithium cell that is pierced, crushed, shorted or overheated can burn violently, and water may not stop it at once. Give it its own space with no screw tips or sharp edges, room to swell, and a protected circuit. Charge it with the right charger, on a surface that does not burn, while someone is there.

**If a cell swells, hisses, smells sweet or gets hot:** stop. Keep away from the fumes. Move it outside only if that is safe, away from anything that burns. If it is burning, leave, raise the alarm and call the fire service.

### Shorts in a closed case

> [!WARNING]
> A board that touches metal, or a wire trapped under a lid, can short where you cannot see it. Use standoffs, cover bare joints, and look inside with a light before you close it. Put a fuse near the battery.

### Heat

A closed box gets warmer than a bench. Measure inside at full load before you leave it running.

## 3. Principles and technique

### Inside the case

Everything has a place, and nothing hangs by its wires (Figure 1).

![A case in section with standoffs, board, battery behind a wall, cable tie, socket and light](figures/integration/enclosure.svg)

*Figure 1. Forces from outside go into the case, not into the board.*

- Fix sockets to the **case**. A plug pushes harder than solder can hold.
- Leave room for connectors **and** for the fingers that plug them in.
- Keep a radio’s antenna away from metal.
- Let warm air leave at the top.
- Make it possible to open. Put the part that will fail first where you can reach it.

### Wires

Leave some slack, then fix the wire before the joint (Figure 2).

![A wire that pulls straight on its solder joint, and one held by a tie with some slack](figures/integration/strain.svg)

*Figure 2. Most dead projects have one broken wire.*

Use stranded wire, connectors that fit only one way, and labels at both ends. Pick colors and keep to them: red for supply, black for ground.

### Ground

A motor’s current through a shared ground wire moves the sensor’s zero. Give each its own wire back to one meeting point (Figure 3).

![A sensor and a motor sharing one ground wire, and each with its own wire to the supply](figures/integration/ground.svg)

*Figure 3. Join the grounds once, at the supply.*

### Add one thing at a time

Build in stages, and test after each (Figure 4).

![Supply, controller, inputs, outputs, everything together, then closed up](figures/integration/stages.svg)

*Figure 4. Slower at every step, and faster overall.*

### Fits together, comes apart

- Add clearance for each real part, plus the thickness of paint and tape.
- Use one kind of screw if you can.
- Add pegs or corners so that parts go together only one way.
- Try the whole assembly in cardboard first.

### Reading the result

| You see | Likely cause | Try |
| --- | --- | --- |
| Works open, not closed | Pinched wire, short, antenna covered | Close it slowly while it runs |
| Fails when moved | Loose connector or joint | Wiggle one at a time |
| Restarts when a motor starts | Supply dip | See [outputs and power](output-devices.md) |
| Sensor changes when the motor runs | Shared ground | Separate wires to one point |
| Fails after ten minutes | Heat | Measure; vents; heat sink |
| Lid does not close | Wires were not in the model | Shorter wires; a taller case |

## 4. Configuration

### Connections

| From | To | Connector | Wire color | Voltage | Highest current |
| --- | --- | --- | --- | --- | --- |
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |

### Assembly order

| Step | Add | Test | Passed |
| --- | --- | --- | --- |
| 1 | Supply | Voltage at each connector | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |

### Tests on the finished object

Write a number, not “works”.

| Test | Target | Result | Date |
| --- | --- | --- | --- |
| Switched on and off | 20 of 20 | | |
| Longest run | Twice the time needed | | |
| Hottest point inside | Below each part’s limit | | |
| Turned over and shaken gently | Nothing moves | | |
| All outputs at once | No restart | | |
| Low battery | Stops safely | | |
| Used by someone else, from the note alone | Yes | | |

Remove the battery before a drop test, and put in something of the same weight.

### The operating note

Copy this, fill it in, and keep it with the object.

| Question | Answer |
| --- | --- |
| What is it for? | |
| How do I switch it on? | |
| What should I see? | |
| How do I stop it? | |
| How do I charge it? | |
| What do I check first if it fails? | |
| Who made it, and which version? | |

## 5. Operating checklist

### Before you assemble

- [ ] Every part works alone
- [ ] Real parts fit in the model or the cardboard version
- [ ] The assembly order is written down
- [ ] The last working version is saved

### At each step

- [ ] Power is off while I change wiring
- [ ] Only one thing was added
- [ ] It was tested before the next step

### Before you close it

- [ ] Every wire is fixed near both ends
- [ ] Bare joints are covered, and boards stand off the case
- [ ] The battery has its own space, and a fuse
- [ ] No loose screws or scraps inside

### Closed up

- [ ] It runs as long as it will need to
- [ ] It starts every time
- [ ] The tests are recorded with numbers
- [ ] The operating note is with it, and someone else has followed it
