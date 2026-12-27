---
title: CNC routing
shortTitle: CNC routing
lead: A spinning cutter carves large sheet material. The most dangerous machine in the course.
order: 4
handbook: "0.2"
---

**In:** a model, turned into toolpaths. **Out:** large flat or shaped parts.

This handbook covers gantry routers that cut wood sheet, plastics and foam.

![A gantry router with its gantry, spindle, collet, cutter, dust hood, sheet, spoilboard, bed and stop labeled](figures/cnc-routing/anatomy.svg)

*Figure 1. The parts of a gantry router. Find each one, and the emergency stop, before you use yours.*

## 1. Rules and safety

### Who may use it

- Complete your shop’s training, and book the machine.
- **Never work alone**, tired or in a hurry.
- Wear eye and ear protection and closed shoes. Wear a dust mask where dust escapes the extraction.
- Tie back hair. No gloves, loose sleeves, jewelry or lanyards near the spindle.
- Know where the emergency stop is, and test that you can reach it (Figure 1).

### Materials

| Material | Usually | Watch for |
| --- | --- | --- |
| Plywood, OSB | Allowed | Voids and splinters; thickness varies |
| MDF | Allowed with extraction | Very fine dust that harms lungs |
| Solid wood | Ask | Grain that tears; knots; hidden metal |
| Rigid foam | Ask | Light pieces fly; dust and static |
| Acrylic, polycarbonate, HDPE | Ask | Melts if the feed is slow; needs the right bit |
| Aluminum | Only if the machine is set up for it | Needs its own tools, settings and chip clearing |

Check reclaimed wood for nails and screws. One hidden screw can shatter a bit.

> [!WARNING]
> Cut only materials your shop has approved. Do not rout fiberglass, carbon fiber or circuit board without extraction and respirators meant for it. Never rout magnesium or an unknown metal.

## 2. Critical hazards

### Contact

> [!CAUTION]
> Never reach into the machine while the spindle turns or the axes are powered to move. The cutter does not stop for a hand.

### Fire

> [!CAUTION]
> Fire can start **after** the cut. Packed chips and dull tools make embers, and the dust collector sucks them into a bag of fine dust. If you see or smell smoke: stop the machine, stop the collector, check inside it, and keep watching it.

**If there is a flame:** press the emergency stop, switch off the dust collector so it stops feeding air, raise the alarm, and follow your shop’s fire plan. Leave if it does not go out at once.

### Thrown parts and broken tools

> [!WARNING]
> Loose parts become projectiles. A part that comes free mid-cut can be thrown, or can break the tool. Use tabs and enough hold-downs, and stand to the side.

### Noise and dust

Long cuts can damage hearing, and fine wood dust harms lungs over years. Wear protection for the whole job, and vacuum instead of sweeping or blowing.

## 3. Principles and technique

### Chip load

Each tooth should cut a real chip. Dust means it is rubbing, which heats the tool.

```text
rpm       = 12 × cutting speed (ft/min) / (π × tool diameter (in))
feed rate = rpm × flutes × chip load
```

Take cutting speed and chip load from the toolmaker’s table. A usual range for chip load is 0.001 to 0.010 in. Start with one tool diameter of depth per pass, and half a diameter of step-over.

Worked example: 12,000 rpm × 2 flutes × 0.005 in = 120 in/min, about 3,000 mm/min.

### Bits for sheet material

The spiral decides which way the bit pushes (Figure 2). Choose by the face that must stay clean.

![Up-cut, down-cut and compression bits, with the direction each one pushes](figures/cnc-routing/bits.svg)

*Figure 2. A bit splinters the face it pushes toward. A compression bit pushes both faces inward.*

- **Up-cut** clears chips well, but it also lifts the sheet.
- **Down-cut** presses the sheet down, but packs chips into the slot, which heats them.
- **Compression** works only when it cuts the full depth in one pass or nearly. Do not drill with it.
- Use the shortest and thickest bit that will do the job. A thin, long one bends.

### Climb and conventional

In **climb** cutting, each tooth starts with a thick chip and ends thin. The surface is cleaner, but the cutter can pull itself into the work. In **conventional** cutting it starts thin and pushes away. On a machine with play in its drives, take light cuts when climbing. For a clean edge, rough in one direction and finish with a light pass in the other.

### Holding the work

Use screws into the spoilboard, clamps, vacuum or tape, in whatever combination your shop approves. Mark every screw and clamp in the file, and keep toolpaths clear of them.

### Tabs

The last pass frees the part. **Tabs** are small bridges that hold it in the sheet until you cut them by hand (Figure 3). Put them on straight edges, not in corners. A tab about 25 mm long and 2.5 mm high suits plywood; test it.

![A part held in a sheet by two tabs, with screws placed clear of the path, and a side view of a tab](figures/cnc-routing/tabs.svg)

*Figure 3. Tabs hold the part. Screws hold the sheet, and stay clear of every path.*

### Dogbones

A round tool leaves a radius in every inside corner, so a square tab stops short. A **dogbone** cuts the corner out (Figure 4). Its radius is at least that of the tool.

![A square tab stopped by round corners, and seated in a slot with dogbones](figures/cnc-routing/dogbone.svg)

*Figure 4. The same tab and slot, without and with dogbones.*

### Chatter

A loud, regular vibration means that each tooth is hitting the ripples left by the last one. Change the spindle speed first. Then shorten the tool, cut less deep, or hold the sheet better.

### Reading the result

| You see or hear | Likely cause | Try |
| --- | --- | --- |
| Burnt edges, dust instead of chips | Feed too slow, or a dull bit | Faster feed or lower rpm; new bit |
| Splintered top | Up-cut bit | Down-cut or compression bit |
| Fuzzy edges | Dull bit, or damp material | New bit; dry stock |
| Slots wider than drawn | Runout, or the bit bends | Clean the collet; shorter bit; allow for it |
| Part out of square | Machine axes, or the sheet moved | Compare diagonals; report it |
| Cut depth changes across the sheet | Sheet not flat, or a worn spoilboard | Hold down the middle; have the board resurfaced |
| Bit slips out of the collet | Dirty, worn or loose collet | Stop; clean or replace it |

## 4. Configuration

### The machine and the job

| Setting | Your shop’s value |
| --- | --- |
| Tool: type, diameter, flutes, stick-out | |
| Spindle speed | |
| Feed rate, and plunge rate | |
| Depth per pass, and step-over | |
| Cut below the sheet, into the spoilboard | |
| Clearance height above clamps | |
| Measured runout | |
| **Z zero: top of sheet or bed** | |

### Z zero

The file and the machine must use the same reference (Figure 5).

![Z zero set at the top of the sheet, and set wrongly at the bed so that the cutter goes too deep](figures/cnc-routing/z-zero.svg)

*Figure 5. The same file, with Z set in two places.*

> [!WARNING]
> If the file expects Z zero at the top of the sheet and you set it on the bed, every cut is too deep by the thickness of the sheet. Say it aloud, and check it in both places.

### Tests before a real job

1. **Runout.** With the power off, turn the spindle by hand against a dial indicator on a smooth pin. Record the total movement.
2. **Squareness.** Cut a large rectangle and compare its two diagonals.
3. **Feed.** Cut short lines at rising feed rates. Listen, look at the chips and check the edges.
4. **Joint ladder.** Cut slots around the measured thickness, marked with one, two or three drilled dots. See [press-fit joints](parametric-press-fit.md).

### Record for each material

| Material and thickness | Bit | rpm | Feed | Depth per pass | Slot that fit | Date |
| --- | --- | --- | --- | --- | --- | --- |
| | | | | | | |
| | | | | | | |
| | | | | | | |

### Care of the machine

| When | What |
| --- | --- |
| After every job | Clear chips and screws; check the collector for heat |
| At every tool change | Wipe the collet and nut; look for chips and wear |
| As your shop schedules | Rails cleaned, spoilboard resurfaced, collets replaced, stop button tested |

## 5. Operating checklist

**Before you go to the machine**

- [ ] Stock measured; the file uses that thickness
- [ ] Inside cuts before outlines; tabs and dogbones present
- [ ] Hold-downs drawn, and clear of every path
- [ ] Simulated; no fast moves through material
- [ ] Second person present

**Set up**

- [ ] Eye and ear protection on; hair and sleeves secured
- [ ] Sheet flat and held down; bed clear
- [ ] Correct tool, sharp, tight, with little stick-out
- [ ] X, Y and Z zero set; Z reference matches the file
- [ ] Dust extraction on; collector empty enough
- [ ] Dry run above the sheet

**Cut**

- [ ] Hand near the stop for the first cuts
- [ ] Listening and smelling: any change means stop
- [ ] Never left alone

**Finish**

- [ ] Spindle fully stopped before you reach in
- [ ] Tabs cut; parts and screws removed
- [ ] Bed and floor cleaned; **dust collector checked for heat or smoke**
- [ ] Settings and test joint recorded
