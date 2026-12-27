---
title: Board milling
shortTitle: Board milling
lead: A tiny end mill cuts gaps into copper, and what is left is your circuit.
order: 8
handbook: "0.1"
---

**In:** copper, hole and outline files. **Out:** a drilled, cut-out circuit board.

## 1. Rules and safety

- Complete your shop’s training for the mill.
- Wear eye protection. The tools are brittle and can fly.
- Mill only approved board material. **FR1** (paper and resin) is usual.

> [!WARNING]
> FR4 contains glass fiber. Its dust harms lungs and skin. Do not mill it unless your shop has extraction meant for it.

## 2. Critical hazards

> [!WARNING]
> Keep hands and hair away from the spindle. Stop it completely before you touch the board or a tool. Vacuum the dust; do not blow it.

## 3. Principles and technique

### Isolation milling

The mill cuts a gap around each trace. The gap cannot be narrower than the tool.

| Tool | Diameter | Use |
| --- | --- | --- |
| 1/64 in flat | 0.397 mm (15.6 mil) | Traces |
| 1/32 in flat | 0.794 mm | Holes and outline |
| V-bit | Depends on depth | Fine gaps, only on very flat stock |

Until you have test results, design for traces and gaps of 0.41 mm (16 mil), and 0.5 mm around a ground fill. Toolpath software silently skips a gap the tool does not fit, and the two sides stay joined.

### Flatness

Tape the whole underside, with no wrinkles or overlaps. Press the blank down on clean, flat underlay. A bowed board is cut too deep on one side and not at all on the other.

### Reading the result

- **Burrs or smeared copper:** the tool is dull.
- **Copper left in places:** not flat, or zero too high.
- **Traces lifting or very thin:** too deep, or the tool wobbles.

## 4. Configuration

| Setting | Your shop’s value |
| --- | --- |
| Trace tool, and its measured cut width | |
| Trace depth (copper is about 0.035 mm thick) | |
| Outline depth per pass, and total | |
| Feed, plunge and spindle speed | |
| Number of offsets around each trace | |
| Smallest trace and gap that worked | |

Tightening the collet can move the tool up or down. Set the zero **after** you tighten it.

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
