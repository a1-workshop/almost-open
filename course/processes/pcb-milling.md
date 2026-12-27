---
title: Board milling
shortTitle: Board milling
lead: A tiny end mill cuts gaps into copper, and what is left is your circuit.
order: 8
handbook: "0.2"
---

**In:** copper, hole and outline files. **Out:** a drilled, cut-out circuit board.

## 1. Rules and safety

- Complete your shop’s training for the mill.
- Know where the stop button is. If the machine has a door or cover, keep it shut while it cuts.
- Wear eye protection. The tools are brittle and can fly.
- Mill only approved board material. **FR1** (paper and resin) is usual.

> [!WARNING]
> FR4 contains glass fiber. Its dust harms lungs and skin. Do not mill it unless your shop has extraction meant for it.

## 2. Critical hazards

### The tool

> [!WARNING]
> Keep hands and hair away from the spindle. Stop it completely before you touch the board or a tool. Vacuum the dust; do not blow it.

A tool as thin as a pencil lead breaks without warning. Keep your face back, and wear eye protection even for a short cut. Put broken tools in a sharps container.

### Dust

> [!WARNING]
> Fine board dust harms lungs. Use extraction or vacuum as you cut, and wash your hands before you eat.

## 3. Principles and technique

### Isolation milling

The mill cuts a gap around each trace and leaves the rest of the copper (Figure 1). The gap cannot be narrower than the tool.

![Cross-section of a milled board, with traces standing between milled gaps](figures/pcb-milling/isolation.svg)

*Figure 1. A trace is the copper between two gaps.*

| Tool | Diameter | Use |
| --- | --- | --- |
| 1/64 in flat | 0.397 mm (15.6 mil) | Traces |
| 1/32 in flat | 0.794 mm | Holes and outline |
| V-bit | Depends on depth | Fine gaps, only on very flat stock |

Until you have test results, design for traces and gaps of 0.41 mm (16 mil), and 0.5 mm around a ground fill. Toolpath software silently skips a gap the tool does not fit, and the two sides stay joined.

### Depth

The tool has to go through the copper and just into the board (Figure 2). Check the first cut before you let the job continue.

![Three cuts: one that leaves copper, one just into the board, and one far too deep](figures/pcb-milling/depth.svg)

*Figure 2. A few hundredths of a millimetre decide the result.*

### Flatness

Tape the whole underside, with no wrinkles or overlaps. Press the blank down on clean, flat underlay. A blank that bows is cut too deep in one place and not at all in another (Figure 3).

![A blank taped over its whole area, and one taped only at the ends whose middle lifts](figures/pcb-milling/tape.svg)

*Figure 3. Tape all of the underside, not only the ends.*

### Reading the result

- **Burrs or smeared copper:** the tool is dull.
- **Copper left in places:** not flat, or zero too high.
- **Traces lifting or very thin:** too deep, or the tool wobbles.
- **Slow, squealing cut:** dull tool, or chips packed in the gap.
- **Holes or outline shifted from the traces:** the zero moved, or the blank slipped.

Before you solder, hold the board up to a light and look through a magnifier (Figure 4). Confirm with a meter.

![A lamp behind a milled board shows a thread of copper still crossing a gap](figures/pcb-milling/light.svg)

*Figure 4. Light shines through a clean gap. A thread of copper shows as a dark bridge.*

### Two-sided boards

Put two alignment pins, or two holes, on the line you flip the board about. Mill one side, flip it on the pins, and mill the other. A mill does not plate holes, so solder a wire or rivet into every via.

## 4. Configuration

### The machine

| Setting | Your shop’s value |
| --- | --- |
| Trace tool, and its measured cut width | |
| Trace depth (copper is about 0.035 mm thick) | |
| Outline depth per pass, and total | |
| Feed, plunge and spindle speed | |
| Number of offsets around each trace | |
| Smallest trace and gap that worked | |

Tightening the collet can move the tool up or down. Set the zero **after** you tighten it.

### Test: smallest trace and gap

1. Draw pairs of lines with gaps of 0.30, 0.35, 0.40, 0.45, 0.50 and 0.60 mm. Beside them, draw single traces of the same widths.
2. Mill it with the tool and settings of a real board.
3. Check each gap with a meter, and each trace under a magnifier.
4. Enter the smallest gap and trace that worked **every** time as your design rules.

### Record for each tool

| Tool | Feed, rpm | Depth | Smallest gap | Smallest trace | Boards cut | Date |
| --- | --- | --- | --- | --- | --- | --- |
| | | | | | | |
| | | | | | | |
| | | | | | | |

### Care of the machine

| When | What |
| --- | --- |
| After every job | Vacuum; remove tape and scraps |
| At every tool change | Wipe the collet; look at the tool’s tip under a magnifier |
| As your shop schedules | Underlay resurfaced or replaced; rails cleaned |

## 5. Operating checklist

**Prepare**

- [ ] Design rules match the tool
- [ ] Preview: a path between every pair of pads; image not inverted
- [ ] Scale checked against a known part
- [ ] Hole file is the one that contains the holes

**Set up**

- [ ] Eye protection on
- [ ] Underlay flat; blank taped over its whole area
- [ ] Right tool, sharp; collet tight
- [ ] X, Y set; Z zero set on the **copper**

**Cut**

- [ ] Traces, then holes, then outline
- [ ] Tool changed and Z zeroed again between them
- [ ] First cuts watched

**Finish**

- [ ] Vacuumed; board lifted gently
- [ ] Deburred, washed and dried
- [ ] Held to the light, magnified; shorts checked with a meter
- [ ] Tool wear and settings recorded
