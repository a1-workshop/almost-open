---
title: Soldering
shortTitle: Soldering
lead: Join parts to a board with molten metal, then prove that each joint works.
order: 10
handbook: "0.2"
---

**In:** a bare board and its parts. **Out:** a tested assembly.

## 1. Rules and safety

- Use fume extraction. The smoke comes from the flux, and it irritates lungs.
- Wear eye protection. Hot solder spits, and clipped leads fly.
- No food or drink at the bench. Wash your hands afterward, above all after leaded solder.
- Work only on boards that are unplugged and discharged.
- Use lead-free solder unless your shop says otherwise. Keep leaded and lead-free tools and waste apart.
- Children and pregnant people should not work with leaded solder.

## 2. Critical hazards

### Burns

> [!WARNING]
> The tip is hotter than 300 °C, and hot air is hotter than it looks. Put the iron in its stand every time. If it falls, let it fall. Cool a burn under running water, and get help if it blisters.

Keep the cord behind the iron, so that nothing pulls it off the bench. Keep paper and flux cleaner away: some cleaners are very flammable.

### Batteries and stored charge

> [!WARNING]
> Never solder on or near a lithium cell unless you have been trained to. Heat can make it burn.

> [!CAUTION]
> Never work on equipment that plugs into the mains, or on its power supply. Its capacitors can kill after it is unplugged.

## 3. Principles and technique

### Heat both, then feed

Solder flows toward heat. If only the iron is hot, it stays on the iron (Figure 1).

![An iron touching pad and lead together while solder is fed from the other side](figures/soldering/technique.svg)

*Figure 1. Iron on one side, solder on the other.*

1. Clean and tin the tip. It should look shiny.
2. Touch the pad and the lead **together** for a second or two.
3. Feed solder into the joint, not onto the tip.
4. Take away the solder, then the iron. Do not move the part until it sets.

Compare every joint with Figure 2.

![A concave good joint, a ball on top of a pad, and a lumpy cold joint](figures/soldering/joints.svg)

*Figure 2. A good joint has a smooth, hollow slope.*

| Looks like | Means |
| --- | --- |
| Smooth, concave, climbs both sides | Good |
| Ball on the pad | Not joined; add flux and heat both |
| Dull, lumpy, with sharp points | Cold joint; add flux and reheat |
| Bridge between pins | Add flux, then draw it off with the tip or wick |

### Surface-mount parts by iron

![Tin one pad, tack the part while holding it with tweezers, then solder the rest](figures/soldering/smd.svg)

*Figure 3. The first joint only holds the part still. Redo it at the end.*

Tin one pad. Hold the part in tweezers and melt that pad to tack it. Straighten it. Solder the other pins, then redo the first (Figure 3).

For a chip with many pins: tack two opposite corners, add flux along the row, and draw a small ball of solder across the pins. Clear bridges with wick.

### Hot air and paste

Use it for parts with pads underneath. Put a little paste on the pads, place the part, and bring the air in slowly from a distance. The part pulls itself straight when the solder melts. Practice on a scrap board.

### Order

Low parts before tall ones, the middle before the edges, connectors last.

### Direction

Check chips, diodes, LEDs and polarized capacitors against the datasheet. Marks are not universal: a stripe is minus on many capacitors and plus on others.

### Taking parts off

Add flux and fresh solder first; it helps old solder melt. Heat both ends together, or use hot air, and lift only when everything is liquid. If you pull early, the pad comes with it.

### Bringing up a new board

Check in this order (Figure 4). Each step protects the next.

![Look, check for shorts, first power with limited current, voltage at the chip, programmer and blink](figures/soldering/bringup.svg)

*Figure 4. Bring-up order for any new board.*

## 4. Configuration

### The station

| Setting | Your shop’s value |
| --- | --- |
| Solder alloy and wire diameter | |
| Iron temperature for that alloy | |
| Tip shape (a small chisel suits most work) | |
| Hot-air temperature and flow | |
| Flux type, and how to clean it | |
| Where solder waste goes | |
| Person responsible | |

Start at the lowest temperature that melts the solder cleanly in one or two seconds. More heat does not replace a clean tip.

### Practice, before a real board

1. Ten through-hole joints on scrap. Compare them with Figure 2.
2. Five two-pad parts. Push each sideways with tweezers: none should move.
3. One many-pin chip. Check every neighboring pair for bridges.
4. Take one part off without lifting a pad.

### Record for each board

| Board and version | Rail to ground, unplugged | Voltage at chip | Current at idle | Faults and fixes | Date |
| --- | --- | --- | --- | --- | --- |
| | | | | | |
| | | | | | |
| | | | | | |

### Care of the tools

| When | What |
| --- | --- |
| During work | Wipe and re-tin the tip often |
| At the end | Leave solder on the tip; switch off |
| When the tip stays black | Tip cleaner, then fresh solder. Never a file |
| As your shop schedules | Extraction filter changed |

## 5. Operating checklist

**Prepare**

- [ ] Extraction on; eye protection on; stand and sponge ready
- [ ] Board inspected against a light
- [ ] Parts laid out on a printed copy
- [ ] Any ready-made module tested before it is soldered

**Solder**

- [ ] Direction checked before each polarized part
- [ ] Low to tall, middle to edge, connectors last

**Test, in this order**

- [ ] Every joint seen under magnification
- [ ] Unplugged: no short between any supply rail and ground
- [ ] First power with a current limit; nothing warm
- [ ] Right voltage at the chip’s pins
- [ ] Programmer finds the chip; blink runs

**Finish**

- [ ] Iron tinned and off
- [ ] Bench wiped; waste solder in its container; hands washed
