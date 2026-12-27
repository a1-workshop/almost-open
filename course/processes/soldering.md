---
title: Soldering
shortTitle: Soldering
lead: Join parts to a board with molten metal, then prove that each joint works.
order: 10
handbook: "0.1"
---

**In:** a bare board and its parts. **Out:** a tested assembly.

## 1. Rules and safety

- Use fume extraction. The smoke comes from the flux, and it irritates lungs.
- Wear eye protection. Hot solder spits, and clipped leads fly.
- No food or drink at the bench. Wash your hands afterward, above all after leaded solder.
- Work only on boards that are unplugged and discharged.

## 2. Critical hazards

> [!WARNING]
> The tip is hotter than 300 °C, and hot air is hotter than it looks. Put the iron in its stand every time. If it falls, let it fall. Cool a burn under running water, and get help if it blisters.

> [!WARNING]
> Never solder on or near a lithium cell unless you have been trained to. Heat can make it burn.

## 3. Principles and technique

### Heat both, then feed

1. Clean and tin the tip. It should look shiny.
2. Touch the pad and the lead **together** for a second or two.
3. Feed solder into the joint, not onto the tip.
4. Take away the solder, then the iron. Do not move the part until it sets.

| Looks like | Means |
| --- | --- |
| Smooth, concave, climbs both sides | Good |
| Ball on the pad | Not joined; add flux and heat both |
| Dull, lumpy, with sharp points | Cold joint; add flux and reheat |
| Bridge between pins | Add flux, then draw it off with the tip or wick |

### Surface-mount parts by iron

Tin one pad. Hold the part in tweezers and melt that pad to tack it. Straighten it. Solder the other pins, then redo the first.

### Hot air and paste

Use it for parts with pads underneath. Put a little paste on the pads, place the part, and bring the air in slowly from a distance. The part pulls itself straight when the solder melts. Practice on a scrap board.

### Order

Low parts before tall ones, the middle before the edges, connectors last.

### Direction

Check chips, diodes, LEDs and polarized capacitors against the datasheet. Marks are not universal: a stripe is minus on many capacitors and plus on others.

## 4. Configuration

| Setting | Your shop’s value |
| --- | --- |
| Solder alloy and wire diameter | |
| Iron temperature for that alloy | |
| Tip shape (a small chisel suits most work) | |
| Hot-air temperature and flow | |
| Flux type, and how to clean it | |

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
