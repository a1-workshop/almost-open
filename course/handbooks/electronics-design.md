---
title: Electronics design
shortTitle: Electronics design
lead: Turn a list of things to connect into a board that can be made, tested and repaired.
order: 4
handbook: "0.2"
---

**In:** a block diagram and datasheets. **Out:** a schematic, a layout and files for the mill or the maker.

This handbook covers small, low-voltage boards. It uses KiCad’s words; other programs have the same steps.

## 1. Rules and safety

### Every time

- Stay on low voltage: USB, batteries, or a bench supply. Nothing in this course connects to the mains.
- Draw the schematic yourself, so that you can explain each part.
- Design with parts you **have** or can order today.
- Enter your process limits before you route: smallest trace, gap and hole.
- Bring out ground, supply and spare pins, so that you can measure and add things.

### Before you add a part, read these

| In its datasheet | Question |
| --- | --- |
| Supply range | Does it run from my rail? |
| Logic levels | Will it understand my chip, and survive it? |
| Typical application circuit | What must stand beside it? |
| Package drawing | Which one did I buy? Where is pin 1? |
| Unused pins | Must any be tied high or low? |

## 2. Critical hazards

### Batteries

> [!CAUTION]
> A lithium cell can catch fire if it is shorted, overcharged or fed backward. Use a protected cell, a ready-made charger and a connector that fits only one way. Add a fuse near the battery.

### Reversed and mixed voltages

> [!WARNING]
> Swapped supply wires destroy parts in an instant. A 5 V signal can destroy a 3.3 V chip. Mark plus on the board, and check every connector against the cable you will really use.

### Heat

Work out the heat in each regulator and switch: `P = voltage across it × current through it`. If a small part must lose more than about a quarter of a watt, check its datasheet, or choose a larger one.

## 3. Principles and technique

### The order of work

Work from meaning toward copper (Figure 1).

![Block diagram, schematic, footprints, layout and checks, in order](figures/electronics-design/flow.svg)

*Figure 1. A wrong footprint cannot be fixed by better routing.*

### Current and voltage

Around any loop, the voltages add up. In an LED circuit, what the LED does not use is left for the resistor, and that sets the current (Figure 2).

![A 3.3 volt pin feeding a 330 ohm resistor and an LED, with the voltage across each](figures/electronics-design/led.svg)

*Figure 2. The resistor decides the current.*

### Decoupling

A chip takes current in quick gulps. A 0.1 µF capacitor right at its supply pins provides them (Figure 3). One for **each** chip, and a larger one where power enters.

![A capacitor far from the chip on long traces, and one right beside its pins](figures/electronics-design/decoupling.svg)

*Figure 3. Distance matters more than the exact value.*

### Placement

Good placement makes routing easy. Place parts in this order (Figure 4), and turn them until the thin connection lines cross as little as possible.

![A board with holes, edge connectors, chip, capacitors, power and other parts numbered in placing order](figures/electronics-design/placement.svg)

*Figure 4. Fix what the outside world touches first.*

### Traces

- Make supply traces wider than signal traces.
- Keep the path back to ground short. A ground fill helps, if it is not cut into islands.
- Keep noisy lines (motors, switching supplies) away from sensors.
- Leave room for the iron, and for your fingers at every connector.

### Reading the result

| You see | Likely cause | Try |
| --- | --- | --- |
| Electrical check: “power input not driven” | The program does not know where power enters | Add a power flag where it does |
| Lines cross everywhere | Placement | Turn and move parts before you route |
| Design check: gap too small | Rules tighter than the parts allow | Smaller tool, another part, or a board house |
| Part does not fit its pads | Wrong package | Compare with the drawing; print at 1:1 |
| Connector is mirrored | Drawn from the wrong side | Check with the real cable on the paper print |

## 4. Configuration

### Limits of your process

| Limit | Milled here | Board house |
| --- | --- | --- |
| Smallest trace | | |
| Smallest gap | | |
| Smallest hole | | |
| Copper to edge | | |
| Sides | | |

### Power budget

| Part | Rail | Typical current | Highest current |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |
| **Total** | | | |

Choose a regulator and a supply above the **highest** total, not the typical one.

### Default values to start from

| Use | Common value | Yours |
| --- | --- | --- |
| Capacitor at each chip | 0.1 µF | |
| Pull-up for a button | 10 kΩ | |
| I2C pull-ups on 3.3 V | 4.7 kΩ | |
| LED resistor on 3.3 V | 330 Ω to 1 kΩ | |

### Record for each version

| Version | Changed | Faults found on the real board | Fixed in the file? |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |

## 5. Operating checklist

### Schematic

- [ ] Each chip has power, ground and its own capacitor
- [ ] Every connector shows pin names and which pin is plus
- [ ] Voltages match between connected parts
- [ ] There is an LED, a serial header and at least two spare pins
- [ ] The electrical check is clean, or each exception is explained

### Footprints

- [ ] Each one matches the datasheet of the part I have
- [ ] Pin 1 is right on every chip and connector

### Layout

- [ ] Process limits are entered
- [ ] Holes and connectors are placed first
- [ ] Capacitors sit beside their chips
- [ ] The design check is clean

### Before you make it

- [ ] A 1:1 print holds the real parts
- [ ] Someone else has read the schematic
- [ ] Name, version and pin labels are on the board
- [ ] The files are committed
