---
title: CNC routing
shortTitle: CNC routing
lead: A spinning cutter carves large sheet material. The most dangerous machine in the course.
order: 4
handbook: "0.1"
---

**In:** a model, turned into toolpaths. **Out:** large flat or shaped parts.

## 1. Rules and safety

- Complete your shop’s training, and book the machine.
- **Never work alone**, tired or in a hurry.
- Wear eye and ear protection and closed shoes. Wear a dust mask where dust escapes the extraction.
- Tie back hair. No gloves, loose sleeves, jewelry or lanyards near the spindle.
- Know where the emergency stop is, and test that you can reach it.

> [!WARNING]
> Cut only materials your shop has approved. Fiberglass and similar laminates make harmful dust. Metal needs different tools, settings and usually another machine.

## 2. Critical hazards

> [!CAUTION]
> Never reach into the machine while the spindle turns or the axes are powered to move. The cutter does not stop for a hand.

> [!CAUTION]
> Fire can start **after** the cut. Packed chips and dull tools make embers, and the dust collector sucks them into a bag of fine dust. If you see or smell smoke: stop the machine, stop the collector, check inside it, and keep watching it.

> [!WARNING]
> Loose parts become projectiles. A part that comes free mid-cut can be thrown, or can break the tool. Use tabs and enough hold-downs.

## 3. Principles and technique

### Chip load

Each tooth should cut a real chip. Dust means it is rubbing, which heats the tool.

```text
rpm       = 12 × cutting speed (ft/min) / (π × tool diameter (in))
feed rate = rpm × flutes × chip load
```

Take cutting speed and chip load from the toolmaker’s table. A usual range for chip load is 0.001 to 0.010 in. Start with one tool diameter of depth per pass, and half a diameter of step-over.

### Climb and conventional

In **climb** cutting, each tooth starts with a thick chip and ends thin. The surface is cleaner, but the cutter can pull itself into the work. In **conventional** cutting it starts thin and pushes away. On a machine with play in its drives, take light cuts when climbing.

### Bits for sheet material

- **Up-cut:** clears chips, lifts the sheet, splinters the top.
- **Down-cut:** clean top, packs chips into the slot.
- **Compression:** clean on both faces in a full-depth cut, but traps chips. Do not drill with it.

### Holding the work

Use screws into the spoilboard, clamps, vacuum or tape, in whatever combination your shop approves. Mark every screw and clamp in the file, and keep toolpaths clear of them.

### Tabs and dogbones

Put tabs on straight edges, not in corners. A tab about 25 mm long and 2.5 mm high suits plywood; test it. Add a dogbone wherever a square tab enters an inside corner.

### Chatter

A loud, regular vibration means that each tooth is hitting the ripples left by the last one. Change the spindle speed first. Then shorten the tool, cut less deep, or hold the sheet better.

## 4. Configuration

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

> [!WARNING]
> If the file expects Z zero at the top of the sheet and you set it on the bed, every cut is too deep by the thickness of the sheet. Say it aloud, and check it in both places.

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
