---
title: Week 6 — Electronics production
shortTitle: Board making
week: 6
time: "~10–14 h, plus board-house shipping"
goal: Learn what your process can make; build your board; bring it up in a safe order.
---

This week turns the [week 5](05-electronics-design.md) layout into a working board. Expect to make it twice. Have a second blank and a second set of parts ready.

## What you need

- Week 5: a layout with clean checks
- Board mill training, or a board-house order
- FR1 blanks, sharp end mills, double-sided tape and eye protection
- Soldering station, thin solder, flux, tweezers, solder wick, magnifier and fume extraction
- Process pages: [board milling](../processes/pcb-milling.md), [board house](../processes/board-house.md), [soldering](../processes/soldering.md)
- Handbook: [debugging](../handbooks/debugging.md)

## Concepts

### Two ways to make a board

| | Milled in the lab | Board house |
| --- | --- | --- |
| Time | Hours | Days to weeks |
| Trace and gap | About 0.4 mm (15 mil) | About 0.13 mm (5 mil) |
| Holes | Bare; you connect the sides by hand | Plated |
| Solder mask and labels | None | Yes |
| Best for | A first version, a quick change | Fine-pitch parts, more than a few boards |

A mill does not draw traces. It cuts a gap around each one and leaves the rest of the copper. So the narrowest gap is the width of your tool. A 1/64 in end mill is 0.397 mm (15.6 mil) wide, and nothing narrower can be cut with it.

### Depth is everything

Copper on a common 1 oz board is about 0.035 mm thick. The tool must go through that and barely into the board. If the blank bows or rocks, one side is cut too deep and the other not at all. Flat, taped-down stock and a careful zero matter more than any other setting.

### A good joint

Heat the pad and the lead **together**, then feed solder into the joint and not onto the iron. A good joint is smooth and concave, and it climbs both surfaces. A ball sitting on a pad is not connected.

## Steps

### 1. Characterize the process (Group)

1. Mill a test pattern of traces and gaps from 0.1 to 1.0 mm.
2. Record the thinnest trace that survived and the narrowest gap that really separated. Add the tool, feed, speed, depth, and how the blank was held.
3. If week 5’s layout is tighter than that, change the layout.

### 2. Send a board out (Group)

Export Gerber and drill files, open them in a viewer, and get a quote. Order if you can. Otherwise, document every step up to the final button.

### 3. Mill your board

1. Export the copper and the outline. Measure a known part in the exported file to confirm the scale.
2. Make the toolpath with the **real** tool diameter. Zoom in on the preview: is there a path between every pair of pads?
3. Tape the blank flat. Zero the height on the **copper**, not on the bed.
4. Cut traces, then holes, then the outline. The outline goes last because it frees the board.
5. Deburr with a straight steel edge. Wash with soap and water, and dry.

### 4. Inspect it before you solder

Hold it up to a light and look through a magnifier. A thread of copper across a gap is a short. Check suspicious pairs with a meter, and clear them with a knife.

### 5. Solder

1. If you use a module, plug it in and program it **before** you solder it.
2. Lay the parts out on a printed copy of the board.
3. Work from the middle outward and from low parts to tall ones. Connectors go last.
4. Check the direction of every chip, diode, LED and round capacitor.
5. Tin one pad, tack one corner, straighten the part, solder the rest, then redo the first joint.

### 6. Bring it up in order

Do not skip ahead. Each step protects the next.

1. **Unplugged:** resistance from each supply rail to ground. Near zero means a short. Find it before you go on.
2. **First power:** use a supply with a current limit if you have one. Is anything warm?
3. **Voltage** at the chip’s own pins.
4. **Programmer:** does the computer see the chip?
5. **Blink.** Then the button, then serial.

## When it goes wrong

Ask in this order, and measure instead of guessing.

| Question | If not |
| --- | --- |
| Is the rail at the right voltage at the chip? | Regulator, joint, or a short pulling it down |
| Do all grounds connect, including the programmer’s? | Ground fill cut into islands; add a wire |
| Does the programmer see the chip? | Connector orientation, reset pin, cold joint |
| Does the pin toggle, measured at the pin? | Wrong pin number in the code |
| Pin toggles but the LED is dark? | LED backwards, or a wrong resistor |
| Is TX wired to the other side’s RX? | Swap them |

Three traps: pressing a probe on a loose pin can make it connect while you test. A board that restarts when a load turns on has a supply dip. And there may be more than one fault.

To repair a trace, bridge it with thin insulated wire, and glue the wire down so that a tug does not lift the pad. Then fix the design file too.

## Done when

- [ ] Process limits are published with tool, feed, speed, depth and fixturing
- [ ] A board-house order is placed, or documented up to the last step
- [ ] Your board is made, stuffed and photographed on both sides
- [ ] It passed the checks above, and runs a program you loaded
- [ ] Faults and fixes are written down, and the design file includes the fixes

## Go further

- Make the same board by a second process, such as etching, a laser or cut copper foil.
- Solder one part with paste and hot air.
- Mill a two-sided board, and explain how you lined up the sides.
