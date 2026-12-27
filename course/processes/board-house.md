---
title: Board house
shortTitle: Board house
lead: Send files; receive finished boards with plated holes, solder mask and labels.
order: 9
handbook: "0.2"
---

**In:** Gerber and drill files. **Out:** finished boards, days or weeks later.

## 1. Rules and safety

- Ordering is safe. Before you use the boards, read [soldering](soldering.md).
- Touch grounded metal before you handle chips. Static can damage them without any sign.
- Order from a maker that publishes its limits, and keep the page you relied on.
- Check that you may publish or send the design, if others own part of it.

## 2. Critical hazards

> [!NOTE]
> The usual loss here is time and money. A mistake costs a full round of shipping, so spend an extra hour checking.

The costly mistakes are few: a wrong footprint, a mirrored part, a missing hole file, a wrong scale and a missing outline. The checklist in part 5 looks for each one.

## 3. Principles and technique

### When to send a board out

- You need more than a few
- The parts have fine pins, or pads underneath
- You need two or more layers with plated holes
- You have the time

### What changes from milling

Traces and gaps of about 0.13 mm (5 mil) are usually standard. Finer ones cost more. You gain **solder mask**, which stops bridges, and **silkscreen**, the printed labels (Figure 1).

![Silkscreen, solder mask, copper, board, copper and solder mask, shown apart](figures/board-house/layers.svg)

*Figure 1. A common two-sided board.*

Holes are **plated**: copper lines them and joins the two sides (Figure 2). You no longer have to solder a wire into each via.

![A plated hole joining both sides, and a bare milled hole](figures/board-house/via.svg)

*Figure 2. The same via, made in two ways.*

### Labels worth printing

Silkscreen costs nothing extra. Use it (Figure 3).

![A board with pin 1, pin names, diode stripe, version and mounting holes marked](figures/board-house/marks.svg)

*Figure 3. Marks that save time during assembly and repair.*

### Files

A Gerber set is one file per layer, plus one or two drill files. The outline is a layer as well. Open the set in a viewer that did **not** make it, because the design program shows what you meant and the viewer shows what you sent.

### Panels and stencils

Many small boards can be made as one panel and snapped apart. A **stencil** is a thin sheet with a hole for each pad; you wipe solder paste through it. Order one when there are many small parts.

### Prove it first

Mill a rough version, or build the risky part on a breakout board, before you order. Figure 4 shows the order of work.

![Set limits, run checks, print at 1:1, export and view, then order](figures/board-house/flow.svg)

*Figure 4. Check, then export. Never the other way round.*

## 4. Configuration

### The order

| Choice | Usual default | Your order |
| --- | --- | --- |
| Layers | 2 | |
| Thickness | 1.6 mm | |
| Copper | 1 oz (0.035 mm) | |
| Smallest trace, gap and hole | From the maker’s page, typed into your design rules | |
| Finish | Lead-free | |
| Stencil | Yes, for many small parts | |
| Quantity | The smallest batch, plus spares | |

### The maker’s limits

Copy these from the maker’s page into your design rules, before you route.

| Limit | Maker’s value | In your rules? |
| --- | --- | --- |
| Smallest trace, and gap | | |
| Smallest hole, and ring around it | | |
| Copper to board edge | | |
| Smallest silkscreen line and text | | |
| Mask between neighboring pads | | |

### Record for each order

| Board and version | Maker | Ordered | Arrived | Cost | Faults found |
| --- | --- | --- | --- | --- | --- |
| | | | | | |
| | | | | | |

## 5. Operating checklist

- [ ] Design rules set to this maker’s limits; both checks clean
- [ ] Printed at 1:1, with real parts laid on it
- [ ] Pin 1, polarity, version and date on the silkscreen
- [ ] Mounting holes and outline present
- [ ] Gerber and drill files exported, then opened in a **separate** viewer
- [ ] Someone else has looked at them
- [ ] Price, tax and delivery date checked against your schedule
- [ ] Exact uploaded files saved in the repository, with the order number
- [ ] On arrival: power-to-ground checked on a bare board before you solder
