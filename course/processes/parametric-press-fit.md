---
title: Parametric press-fit
shortTitle: Press-fit joints
lead: Joints that hold by squeezing, driven by numbers you measured.
order: 3
handbook: "0.2"
---

**In:** a measured thickness and a measured fit. **Out:** parts that lock together without glue or screws.

This is a design method. For the machines, see [laser cutting](laser-cutting.md) and [CNC routing](cnc-routing.md).

## 1. Rules and safety

- Follow the rules of the machine that cuts the parts.
- Choose sheet that is flat and even. Measure it before you design, not after.
- A press-fit joint can let go. Do not use one alone where failure would hurt someone.

## 2. Critical hazards

> [!WARNING]
> Parts under tension can snap and throw splinters, acrylic most of all. Wear eye protection when you force or test joints, and push away from your other hand.

Test anything that carries a person low to the ground first, with a helper, and load it slowly.

## 3. Principles and technique

### Three numbers

Every joint depends on three measurements (Figure 1).

![Thickness from calipers, kerf from drawn minus measured size, slot from a test](figures/parametric-press-fit/numbers.svg)

*Figure 1. None of the three can be looked up. All belong to one sheet and one machine.*

| Name | How you get it |
| --- | --- |
| `thickness` | Calipers, at several places on **this** sheet |
| `kerf` | Drawn size minus measured size of a cut piece |
| `slot` | The drawn width that gives the grip you want |

A slot cut by a laser comes out one kerf wider than drawn. So the ladder is centered on `thickness - kerf`. With 3.00 mm sheet and a 0.25 mm kerf, draw slots from 2.65 to 2.85 mm.

`slot` already includes the kerf. Do not correct for it a second time in the job software.

On a router, the toolpath already allows for the tool’s width, so center the ladder on `thickness`. Runout and flexing then widen the slot a little, and the ladder shows how much.

### Joint types

| Joint | Good at | Weak at |
| --- | --- | --- |
| Slot (cross-lap) | Kits, ribs | Racking sideways |
| Finger | Box corners | Needs glue or a clamp to stay shut |
| Snap | Quick assembly | Small or brittle parts |
| Wedge | Strong, can be taken apart | One more part to make |
| Dovetail | Resists pulling | Needs its own clearance test |

### The slot joint

In the simplest joint, each part has a slot half as deep as the part is high, and the two slide together (Figure 2).

![Two parts with matching half-height slots, one from below and one from above](figures/parametric-press-fit/cross-lap.svg)

*Figure 2. Slot depths add up to the full height.*

### Details that matter

![A sharp inside corner that cracks, relieved corners, and a chamfered tab](figures/parametric-press-fit/details.svg)

*Figure 3. Two small changes that prevent most failures.*

- **Relieve inside corners.** Sharp ones start cracks (Figure 3). A router needs a dogbone.
- **Chamfer tab ends**, so they find the slot.
- **Leave material around the slot:** at least as much as the slot is wide.
- **More joints need more clearance**, because small errors add up (Figure 4).
- **Clearance belongs to a feature.** A dovetail and a slot in the same sheet need different values.

![Nine ribs meeting nine slots, with the last ones out of line](figures/parametric-press-fit/stackup.svg)

*Figure 4. An error of a tenth of a millimetre per joint is almost a millimetre after nine.*

### Which way the grain runs

Plywood and cardboard bend more easily one way. Put the stiff direction along the longest unsupported span, and cut mating parts from the same sheet in the same direction.

### Reading the result

| You feel or see | Likely cause | Change |
| --- | --- | --- |
| Falls apart | Slot too wide | Smaller `slot` |
| Needs a hammer | Slot too narrow | Larger `slot` |
| Fits by hand but wobbles | Slot too shallow, or one joint only | Deeper slots; brace it with a third part |
| Corner cracks | No relief, or brittle sheet | Relief; more material around the slot |
| Loosens after a day | Soft material has settled | Slightly tighter; or a wedge |
| Loose in dry weather, tight in damp | Wood moves | Design for it, or seal the wood |

## 4. Configuration

### The parameters

Put these in the CAD spreadsheet, and drive every joint from them.

| Alias | Laser example | Your value |
| --- | --- | --- |
| `thickness` | 3.00 mm | |
| `kerf` | 0.25 mm | |
| `slot` | 2.75 mm, then adjusted by test | |
| `chamfer` | 1 mm | |

**Check that it is parametric:** change `slot`. Every joint should change, and nothing else.

### The tests

1. **Kerf:** cut ten squares, measure them in a row, and divide the loss by ten. See [laser cutting](laser-cutting.md#test-2-kerf).
2. **Ladder:** cut slots in steps of 0.05 mm around the expected width, then in steps of 0.025 mm around the winner.
3. **Real joint:** cut one joint from the real design.
4. **Hold:** hang a weight from it, or shake it. Take it apart and refit it ten times.

### Record for each sheet

| Material and sheet | Machine | `thickness` | `kerf` | `slot` | Joint | Held? | Date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |
| | | | | | | | |
| | | | | | | | |

## 5. Operating checklist

- [ ] Thickness measured in several places on this sheet
- [ ] Kerf measured over a row of ten pieces
- [ ] Clearance ladder cut, with sizes engraved beside the slots
- [ ] Winner entered as `slot`
- [ ] One **real** joint cut and tested; it may grip in two places
- [ ] Whole kit cut
- [ ] Assembled, lifted and shaken
- [ ] Sheet, machine and all three numbers recorded together
