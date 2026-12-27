---
title: FDM printing
shortTitle: FDM printing
lead: A hot nozzle draws a part in plastic, one layer at a time.
order: 5
handbook: "0.1"
---

**In:** a mesh from CAD. **Out:** a layered plastic part.

## 1. Rules and safety

- Get your shop’s introduction, and book long prints.
- Use only filaments approved for that printer and room.
- Follow your shop’s rule on unattended prints.
- Ventilate. All filaments give off fine particles, and some give off irritating vapors. ABS and nylon are worse than PLA.

## 2. Critical hazards

> [!WARNING]
> The nozzle is hotter than 200 °C, and the bed can burn skin. Let both cool before you touch them. Pull a stuck part off with a scraper that points **away** from your hand.

> [!WARNING]
> Keep hands out of a moving printer. Do not leave a printer running if it smells of burning, or if its wiring looks damaged.

## 3. Principles and technique

### Materials

| Filament | Softens near | Character |
| --- | --- | --- |
| PLA | 60 °C | Easy, stiff, brittle; not for a hot car |
| PETG | 80 °C | Tougher, strings a little |
| ABS / ASA | 100 °C | Tough; warps without an enclosure; fumes |
| TPU | Flexible | Print slowly |

Damp filament pops, strings and prints weakly. Dry it, and store it sealed.

### Design rules

- Slopes shallower than about 30 to 40° above horizontal need support.
- Holes print small. Enlarge them or drill them.
- Start clearance tests between moving parts at about 0.4 mm.
- Make walls at least two lines wide.
- Turn the part so the load runs **along** the layers.
- Chamfer the bottom edge, to cancel the bulge of the first layer.
- Make parts thicker than the supports that touch them.

### The first layer

It should be slightly squashed, with lines that touch. If it is round and loose, the nozzle is too high. If it is thin and scraped, too low.

### Tricks

- Pause to insert nuts or magnets, with height left above them.
- Print large flat boxes as separate panels; it is quicker, and they warp less.
- More walls strengthen a part more than more infill does.

## 4. Configuration

| Setting | What it does | Your shop’s value |
| --- | --- | --- |
| Nozzle and bed temperature | Layer bonding, adhesion | |
| Layer height | About a quarter to three quarters of the nozzle’s diameter | |
| Walls | Strength | |
| Infill | Stiffness, time | |
| Support | Angle and gap | |
| Brim | Holds small or tall parts down | |

**Test prints:** overhang, bridge, clearance, thin wall, hole. Record the last one that worked.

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
