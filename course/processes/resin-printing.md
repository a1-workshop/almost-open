---
title: Resin printing
shortTitle: Resin printing
lead: Light hardens liquid resin, layer by layer, into small and detailed parts.
order: 6
handbook: "0.2"
---

**In:** a mesh with supports. **Out:** a washed and cured part.

![A resin printer with its cover, build plate, upside-down print, tank, clear film and light source labeled](figures/resin-printing/anatomy.svg)

*Figure 1. A common kind of resin printer. The part hangs from the plate, and each new layer is peeled off the film.*

A related process, laser sintering (SLS), melts powder and needs no supports. Powder has its own hazards. Use that machine’s procedure.

## 1. Rules and safety

- Get trained. Resin needs its own bench, gloves, eye protection and ventilation.
- Read the resin’s safety data sheet first.
- Treat liquid resin, used wash fluid and wet wipes as **hazardous waste**. None of it goes down the drain or into normal bins.
- Keep food, drinks and phones off the bench.
- Keep a clear line between the wet side and the clean side (Figure 2).

![Bench zones: print, wash, dry and cure on the wet side; finish on the clean side](figures/resin-printing/zones.svg)

*Figure 2. Gloves that have touched resin never cross to the clean side.*

## 2. Critical hazards

### Skin and eyes

> [!CAUTION]
> Liquid resin on skin can cause an allergy that lasts for life. Wear nitrile gloves, change them when they are splashed, and never touch your face or phone with them on.

**If resin gets on skin:** wipe it off with a dry towel, then wash with soap and plenty of water. Do not use alcohol, which helps it soak in. Keep that skin out of sunlight until it is clean, because light hardens resin and makes heat.

**If it gets in eyes:** rinse with water for at least 15 minutes and get medical help. Bring the safety data sheet.

### Fire

> [!CAUTION]
> Isopropyl alcohol catches fire easily, and so does its vapor. Keep it covered and away from heat and sparks. Ventilate.

### Light

> [!WARNING]
> Curing lamps give off ultraviolet light. Close the lid, or wear eye protection rated for UV.

## 3. Principles and technique

### Peeling decides the orientation

After every layer, the printer pulls the part off the clear film (Figure 1). The larger the layer, the harder the pull. **Tilt** large flat parts 30 to 45° (Figure 3).

![A flat part with one large layer, and the same part tilted with small layers](figures/resin-printing/tilt.svg)

*Figure 3. Tilting makes each layer smaller, so it lets go more easily.*

### Hollow parts

Hollowing saves resin, but liquid stays inside. Add two **drain holes**, one low and one high, so air can enter as resin leaves (Figure 4). Rinse the inside as well.

![A closed hollow part with trapped resin, and one with two holes that drains](figures/resin-printing/drain.svg)

*Figure 4. One hole is not enough: air has to get in.*

### Other rules

- **Supports** belong on faces nobody sees.
- A fresh print is soft. It reaches full strength only after the final cure.
- Clearances measured on an FDM printer do not apply here.
- Some resins stop silicone from curing. Test before you use a print as a [mold master](molding-casting.md).

### Reading the result

| You see | Likely cause | Try |
| --- | --- | --- |
| Nothing on the plate, a flat layer stuck to the film | First layers did not stick | Level the plate; longer bottom exposure |
| Part torn off its supports | Peeling force too high | Tilt; more or thicker supports |
| Soft, blurry detail | Too much exposure | Shorter exposure |
| Weak layers, missing detail | Too little exposure, or cold resin | Longer exposure; warmer room |
| Sticky surface after curing | Not washed or not dried enough | Wash in clean fluid; dry fully; cure again |
| White, chalky surface | Left too long in the wash, or cured while wet | Shorter wash; dry first |
| Cracks days later | Resin trapped inside | Drain holes |

## 4. Configuration

### The setup

| Setting | Your shop’s value |
| --- | --- |
| Resin and its exposure profile | |
| Layer height | |
| Wash fluid and time | |
| Cure time and temperature | |
| Glove type, and where they are kept | |
| Waste container location | |
| Person responsible | |

### Tests

1. **Exposure.** Print a small test piece with fine slots and pins at three exposure times. Choose the shortest that keeps every pin and leaves the slots open.
2. **Clearance.** Print pegs and holes with gaps from 0.05 to 0.40 mm. Wash and cure them before you judge the fit.
3. **Shrinkage.** Measure a 50 mm bar after the final cure. Scale the model if it matters.

### Record for each resin

| Resin | Layer height | Exposure | Wash | Cure | Clearance that fit | Date |
| --- | --- | --- | --- | --- | --- | --- |
| | | | | | | |
| | | | | | | |

### Care of the machine

| When | What |
| --- | --- |
| After a failed print | Drain and filter the tank; feel for solid pieces with a **plastic** tool |
| Weekly | Look at the film for clouding and dents; check the wash fluid |
| When not in use | Cover on; resin back in its bottle through a filter; tank clean |

## 5. Operating checklist

**Prepare**

- [ ] Gloves, eye protection, ventilation
- [ ] Data sheet read; right resin, in date, mixed as directed
- [ ] Part tilted, supported and drained

**Print and wash**

- [ ] Tank and build plate clean; nothing solid in the tank
- [ ] Print removed over a tray
- [ ] Washed in the listed fluid; rinsed in water only if the resin allows it
- [ ] Dried completely

**Finish**

- [ ] Supports removed; cured for the listed time
- [ ] Liquid and wipes in the hazardous-waste container
- [ ] Bench wiped; gloves off; hands washed
