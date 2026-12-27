---
title: FDM printing
shortTitle: FDM printing
lead: A hot nozzle draws a part in plastic, one layer at a time.
order: 5
handbook: "0.2"
---

**In:** a mesh from CAD. **Out:** a layered plastic part.

![A filament printer with gantry, extruder, heater, nozzle, bed, part and filament labeled](figures/fdm-printing/anatomy.svg)

*Figure 1. A filament printer. Layouts differ: on some, the bed moves instead of the head.*

## 1. Rules and safety

- Find the parts in Figure 1, and the power switch, on your printer.
- Get your shop’s introduction, and book long prints.
- Use only filaments approved for that printer and room.
- Follow your shop’s rule on unattended prints.
- Ventilate. All filaments give off fine particles, and some give off irritating vapors. ABS and nylon are worse than PLA.

## 2. Critical hazards

### Burns and cuts

> [!WARNING]
> The nozzle is hotter than 200 °C, and the bed can burn skin. Let both cool before you touch them. Pull a stuck part off with a scraper that points **away** from your hand.

### Moving parts and fire

> [!WARNING]
> Keep hands out of a moving printer. Do not leave a printer running if it smells of burning, or if its wiring looks damaged. Keep paper, solvents and spare filament away from it.

If it smokes or burns, cut the power at the wall if you can do so safely, and follow your shop’s fire plan.

## 3. Principles and technique

### Materials

| Filament | Softens near | Character |
| --- | --- | --- |
| PLA | 60 °C | Easy, stiff, brittle; not for a hot car |
| PETG | 80 °C | Tougher, strings a little |
| ABS / ASA | 100 °C | Tough; warps without an enclosure; fumes |
| TPU | Flexible | Print slowly |

PLA prints are not food-safe or heat-safe by default: layers trap dirt, and hot water softens them.

Damp filament pops, strings and prints weakly. Dry it, and store it sealed.

### Overhangs and bridges

Each layer needs something under it (Figure 2). A steep slope holds itself up. A shallow one droops. A **bridge** between two supports works up to a length you have to measure.

![A steep slope that prints well, a shallow slope that droops, and a bridge that sags](figures/fdm-printing/overhang.svg)

*Figure 2. What holds itself up, and what does not.*

### Direction

Layers separate more easily than they break across (Figure 3). Turn the part so that the load runs **along** them, even if it then needs support.

![A part pulled along its layers, and one pulled apart between layers](figures/fdm-printing/strength.svg)

*Figure 3. The same shape can be strong or weak depending on how it lay on the bed.*

### Design rules

- Slopes shallower than about 30 to 40° above horizontal need support.
- Holes print small. Enlarge them or drill them.
- Start clearance tests between moving parts at about 0.4 mm.
- Make walls at least two lines wide.
- Chamfer the bottom edge, to cancel the bulge of the first layer.
- Make parts thicker than the supports that touch them.

### The first layer

It should be slightly squashed, with lines that touch. If it is round and loose, the nozzle is too high. If it is thin and scraped, too low (Figure 4).

![End view of first-layer lines: round and separate, slightly squashed, and scraped thin](figures/fdm-printing/first-layer.svg)

*Figure 4. The first layer decides most prints. Watch all of it.*

### Tricks

- Pause to insert nuts or magnets, with height left above them.
- Print large flat boxes as separate panels; it is quicker, and they warp less.
- More walls strengthen a part more than more infill does.

### Reading the result

| You see | Likely cause | Try |
| --- | --- | --- |
| Corners lift | Bed dirty or cool; drafts | Clean the bed; add a brim; enclose it |
| Strings between parts | Too hot, or damp filament | Dry it; lower the temperature a little |
| Layers split | Too cool, or too much fan | Hotter; less fan |
| Layers shifted sideways | Head hit the part, or a loose belt | Fix lifted corners; report it |
| Gaps in walls and top | Too little plastic | Clear the nozzle; check the filament setting |
| Bulge at the bottom edge | First layer squashed | Raise slightly; chamfer the edge |
| No plastic comes out | Clog, tangle or ground-down filament | Pause; unload; cut the end at an angle and reload hot |

## 4. Configuration

### The settings

| Setting | What it does | Your shop’s value |
| --- | --- | --- |
| Nozzle and bed temperature | Layer bonding, adhesion | |
| Layer height | About a quarter to three quarters of the nozzle’s diameter | |
| Walls | Strength | |
| Infill | Stiffness, time | |
| Support | Angle and gap | |
| Brim | Holds small or tall parts down | |

### Tests

Print these small pieces once for each printer and material. Record the last value that worked.

| Test | Range to print | Last one that worked |
| --- | --- | --- |
| Overhang, from horizontal | 60° down to 20° | |
| Bridge length | 5 to 50 mm | |
| Clearance between moving parts | 0.1 to 0.6 mm | |
| Thinnest wall | 0.4 to 2 mm | |
| Hole: drawn 5 mm, measured | | |
| Push fit: how much larger than the peg | 0.05 to 0.3 mm | |

### Record for each material

| Printer and filament | Nozzle, bed | Layer height | Notes | Date |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |

### Care of the machine

| When | What |
| --- | --- |
| Before every print | Wipe the bed; remove old plastic from the nozzle and bed |
| Weekly | Check belts, fans and wires; clear dust |
| As your shop schedules | Nozzle replaced, rails cleaned, filter changed |

## 5. Operating checklist

**Prepare**

- [ ] Units correct; mesh closed
- [ ] Oriented for strength and little support
- [ ] Right printer, nozzle and filament chosen in the slicer
- [ ] Preview checked layer by layer

**Print**

- [ ] Bed clean, and clear of the last print
- [ ] Enough dry filament loaded
- [ ] First layer watched to the end

**Finish**

- [ ] Bed cooled; part removed with the scraper pointing away
- [ ] Supports and scraps cleared
- [ ] Material, settings and failures recorded
