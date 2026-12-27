---
title: Laser cutting
shortTitle: Laser cutting
lead: A focused beam burns a narrow path through sheet material. Measure that path before you trust a joint.
order: 2
handbook: "0.2"
---

**In:** vector paths, and optional images to engrave. **Out:** flat parts, cut or engraved.

This handbook covers enclosed laser cutters for sheet material. It is general: your machine’s manual and your shop’s rules come first.

![An enclosed laser cutter with its lid, gantry, head, bed, exhaust, controls and emergency stop labeled](figures/laser-cutting/anatomy.svg)

*Figure 1. The parts of an enclosed laser cutter. Find each one on your machine before you use it.*

## 1. Rules and safety

### Who may use it

- Complete your shop’s laser training first.
- Stay beside the machine, facing it, for the whole job. If you must leave, stop the job.
- Never bypass a lid switch or any other interlock.
- Do not run it tired, distracted or in a hurry.

### Every time

- Run the exhaust before, during and after the cut.
- Know where the emergency stop is (Figure 1), and where the fire blanket or extinguisher and the exit are.
- Keep the bed, and the space around the machine, clear of scraps.

### Materials

If you cannot name a material, do not cut it. Ask for its safety data sheet. This table is a guide; your shop’s approved list decides.

| Material | Usually | Watch for |
| --- | --- | --- |
| Paper, card, corrugated cardboard | Allowed | Catches fire easily; corrugated is the worst |
| Untreated solid wood, laser-grade plywood | Allowed | Glue pockets in plywood that do not cut through |
| MDF | Ask | Heavy, irritating smoke |
| Cast acrylic | Allowed | Burns with a flame that is hard to see; strong smell |
| Cotton, felt, vegetable-tanned leather | Ask | Smoldering edges |

> [!WARNING]
> Never cut these:
>
> - **PVC**, most vinyl and many imitation leathers: toxic, corrosive gas
> - **PTFE** (Teflon) and other fluoroplastics: toxic gas
> - **Polycarbonate and ABS:** they burn, melt and smoke instead of cutting
> - **Fiberglass, circuit board and carbon fiber:** harmful fumes and dust
> - **Polystyrene and polyethylene foam:** they catch fire quickly
> - Chrome-tanned leather, treated wood, and anything with an unknown coating or glue

## 2. Critical hazards

### Fire

> [!CAUTION]
> Fire is the main danger, and it can start in seconds. Never leave a running laser. A stopped head with the beam still on can set the sheet alight.

A small flame that follows the beam and dies at once is a warning: the settings, the air assist or the material are wrong. Stop and correct them.

**If the flame stays:**

1. Press the emergency stop. Keep the lid shut, because opening it feeds the fire air.
2. Raise the alarm, and follow your shop’s fire plan.
3. Fight it only if you are trained, it is small, and your way out is behind you.
4. If it does not go out at once, or the machine itself burns, leave and call the fire service.
5. Afterward, do not use the machine until the person responsible has checked it.

### Fumes

> [!WARNING]
> Smoke building up inside, or a smell in the room, means that the exhaust has failed. Stop the job, keep the lid shut and air the room.

### The beam

> [!CAUTION]
> The beam can blind and burn, and it may be invisible. Use an enclosed machine with working interlocks. An open one needs a controlled room and eye protection rated for its wavelength.

Shiny metal can reflect the beam. Do not put it in the machine unless your shop has approved the job.

### Electricity

> [!CAUTION]
> The power supply inside a laser can kill, even after it is unplugged. Never open the machine’s panels. Leave repairs to trained people.

## 3. Principles and technique

### Focus

A lens narrows the beam to its smallest spot at one height. There it is strongest and cuts the narrowest path. Above or below that height, the same power spreads out: it chars more and cuts less (Figure 2).

![Three beams through a lens: the sheet too high, at the focal point, and too low](figures/laser-cutting/focus.svg)

*Figure 2. Only a sheet at the focal point gets a narrow, strong spot. A bent sheet is in focus in some places and out of focus in others.*

Set the focus again for every new thickness.

### Wavelength and material

| Laser | Cuts well | Does not cut |
| --- | --- | --- |
| CO₂ (10.6 µm) | Wood, card, acrylic, many fabrics | Bare metal |
| Diode (blue) | Thin wood, card, dark acrylic | Clear acrylic: the beam goes through |
| Fiber (about 1 µm) | Metals | Most clear plastics and wood |

### Power, speed and rate

What matters is how much energy lands on each millimetre. More power or less speed means more energy.

- **Too little:** it does not cut through.
- **Too much:** wide kerf, charred edges, more flame.
- **Rate**, or frequency, is how closely the pulses follow each other. A high rate melts acrylic edges smooth; a low one chars wood less.

Use the **fastest** speed that cuts through reliably. For thick or smoky material, two light passes often char less than one heavy pass.

### Kerf

The beam burns away a strip, the **kerf**. A typical width is 0.25 mm. If the beam follows the drawn line, half is lost on each side. So slots come out wider than drawn, and parts come out narrower (Figure 3).

![A slotted part as drawn, and as cut with a wider slot and a narrower body](figures/laser-cutting/kerf.svg)

*Figure 3. One drawn line, two effects. The kerf is shown much wider than it is.*

Correct for kerf in **one** place only: the drawing, the job software or the driver. This course does it in the drawing.

### Drawing for the laser

- Work in millimetres, at full size.
- Use closed paths. Remove dimension lines and doubled outlines: the laser cuts whatever it finds.
- Put engraving, inside cuts and outlines on separate layers or colors.
- Round the inside corners that carry load.
- Leave space between parts, at least the thickness of the sheet.

**Vector** mode follows a line and is for cutting. **Raster** mode sweeps back and forth like a printer and is for engraving. A cut sent as raster takes far longer and usually fails.

### Order

Engrave first, then cut inside shapes, then outlines (Figure 4). Once its outline is cut, a part can drop or tilt, and anything cut after that lands in the wrong place.

![The same part at three stages: engraving, inside holes, then the outline](figures/laser-cutting/order.svg)

*Figure 4. The outline comes last, because it frees the part.*

### Joints

![Slot, finger, snap, wedge and dovetail joints](figures/laser-cutting/joints.svg)

*Figure 5. Common joints for sheet material. Each needs its own clearance test.*

Fit comes from testing, not from a table, and each joint in Figure 5 behaves differently. See [parametric press-fit](parametric-press-fit.md) for how to choose a joint and drive it from measured numbers.

### Reading the result

| You see | Likely cause | Try |
| --- | --- | --- |
| Not cut through anywhere | Too little energy, or out of focus | Focus first, then slower |
| Cut through on one side of the bed only | Bent sheet, or the beam is out of line | Flatten the sheet; if it stays, report it |
| Wide, black edges | Too much energy | Faster; check the air assist |
| Brown marks on the face | Smoke | Masking tape on the face; more air |
| Weaker than last week with the same settings | Dirty lens or mirror | Report it, or clean it if you are trained |
| Slanted edges | Out of focus, or beam not square to the bed | Focus; then report it |
| Wavy or shifted lines | Sheet moved, or a loose belt | Hold the sheet down; then report it |
| Acrylic edge cracks later | Stress from heat, then solvent or glue | Fewer passes; test glue on scrap |

If a part does not drop out, do not pry. Splinters fly, and the part breaks. Without moving the sheet, run the cut again.

## 4. Configuration

### The settings

Fill in one row for each material **and** thickness, at your machine. Percentages do not carry over to another laser.

| Material and thickness | Power | Speed | Rate | Passes | Kerf | Date |
| --- | --- | --- | --- | --- | --- | --- |
| | | | | | | |
| | | | | | | |
| | | | | | | |
| | | | | | | |

### The machine

| Item | Your shop’s value |
| --- | --- |
| Make, model and laser type | |
| Largest sheet, and greatest thickness | |
| How to set the focus | |
| Where the origin is | |
| How to turn on exhaust and air assist | |
| Wait before opening the lid | |
| Who cleans the lens, and how often | |
| Person responsible, and how to reach them | |

### Test 1: power and speed

1. Start from your shop’s setting for a similar material, or from the maker’s table.
2. Cut a row of 10 mm squares. Keep the power fixed, and make each one a little faster than the last.
3. Lift the sheet. Choose the fastest square that fell out by itself, then go one step slower for safety.

### Test 2: kerf

One kerf is too small to measure well with calipers. Ten together are easy (Figure 6).

![Ten cut squares pushed together in a row, with one measurement across all of them](figures/laser-cutting/kerf-row.svg)

*Figure 6. Each square has lost one kerf, so the row has lost ten.*

Example: the row measures 197.5 mm. The kerf is `(200 - 197.5) / 10 = 0.25 mm`.

### Test 3: clearance

1. Measure the sheet’s thickness in several places.
2. Draw slots centered on `thickness - kerf`, in steps of 0.05 mm. Engrave the size above each.
3. Cut a strip from the same sheet, and try it in every slot (Figure 7).
4. Repeat around the best one in steps of 0.025 mm.

![Five slots of increasing width with their sizes engraved above, from too tight to falling out](figures/laser-cutting/ladder.svg)

*Figure 7. A clearance ladder. The winning drawn width already includes the kerf, so do not correct it again.*

Repeat tests 2 and 3 for every new sheet: two sheets sold as 3 mm are rarely the same.

### Care of the machine

| When | What |
| --- | --- |
| After every job | Remove all scraps; check the bed for embers |
| Daily | Look at the lens and nozzle; empty the crumb tray, which is a fire risk |
| As your shop schedules | Lens and mirrors cleaned, exhaust filter checked, beam aligned, by trained people |

## 5. Operating checklist

**Prepare**

- [ ] Material identified, approved, flat and dry
- [ ] File in millimetres; closed paths; no doubled lines
- [ ] Order: engrave, inside cuts, outlines
- [ ] Bed and crumb tray clear; lens clean
- [ ] Emergency stop and fire blanket or extinguisher located

**Set up**

- [ ] Exhaust and air assist on, and working
- [ ] Sheet flat, held down at the edges, clear of the head
- [ ] Focus set on the top of **this** sheet
- [ ] Origin set; outline traced with the pointer stays on the sheet
- [ ] Settings match the material and thickness
- [ ] Test cut fell out by itself

**Cut**

- [ ] Lid shut; job started
- [ ] Watched until the head stops
- [ ] Stopped at any lasting flame, heavy smoke or strange noise

**Finish**

- [ ] Waited for the fumes to clear, at least a minute
- [ ] Sheet not moved until the parts are seen to be free
- [ ] Parts and all scraps removed; bed checked for embers
- [ ] Settings recorded; machine, air and exhaust off
