---
title: Board house
shortTitle: Board house
lead: Send files; receive finished boards with plated holes, solder mask and labels.
order: 9
handbook: "0.1"
---

**In:** Gerber and drill files. **Out:** finished boards, days or weeks later.

## 1. Rules and safety

- Ordering is safe. Before you use the boards, read [soldering](soldering.md).
- Touch grounded metal before you handle chips. Static can damage them without any sign.
- Check that you may publish or send the design, if others own part of it.

## 2. Critical hazards

> [!NOTE]
> The usual loss here is time and money. A mistake costs a full round of shipping, so spend an extra hour checking.

## 3. Principles and technique

### When to send a board out

- You need more than a few
- The parts have fine pins, or pads underneath
- You need two or more layers with plated holes
- You have the time

### What changes from milling

Traces and gaps of about 0.13 mm (5 mil) are usually standard. Finer ones cost more. You gain **solder mask**, which stops bridges, and **silkscreen**, which you should use: pin names, polarity, version, date.

### Prove it first

Mill a rough version, or build the risky part on a breakout board, before you order.

## 4. Configuration

| Choice | Usual default | Your order |
| --- | --- | --- |
| Layers | 2 | |
| Thickness | 1.6 mm | |
| Copper | 1 oz (0.035 mm) | |
| Smallest trace, gap and hole | From the maker’s page, typed into your design rules | |
| Finish | Lead-free | |
| Stencil | Yes, for many small parts | |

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
