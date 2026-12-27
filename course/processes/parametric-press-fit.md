---
title: Parametric press-fit
shortTitle: Press-fit joints
lead: Joints that hold by squeezing, driven by numbers you measured.
order: 3
handbook: "0.1"
---

**In:** a measured thickness and a measured fit. **Out:** parts that lock together without glue or screws.

This is a design method. For the machines, see [laser cutting](laser-cutting.md) and [CNC routing](cnc-routing.md).

## 1. Rules and safety

- Follow the rules of the machine that cuts the parts.
- A press-fit joint can let go. Do not use one alone where failure would hurt someone.

## 2. Critical hazards

> [!WARNING]
> Parts under tension can snap and throw splinters, acrylic most of all. Wear eye protection when you force or test joints, and push away from your other hand.

## 3. Principles and technique

### Three numbers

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

### Details that matter

- **Relieve inside corners.** Sharp ones start cracks. A router needs a dogbone.
- **Chamfer tab ends**, so they find the slot.
- **Leave material around the slot:** at least as much as the slot is wide.
- **More joints need more clearance**, because small errors add up.
- **Clearance belongs to a feature.** A dovetail and a slot in the same sheet need different values.

## 4. Configuration

Put these in the CAD spreadsheet, and drive every joint from them.

| Alias | Laser example | Your value |
| --- | --- | --- |
| `thickness` | 3.00 mm | |
| `kerf` | 0.25 mm | |
| `slot` | 2.75 mm, then adjusted by test | |
| `chamfer` | 1 mm | |

**Check that it is parametric:** change `slot`. Every joint should change, and nothing else.

## 5. Operating checklist

- [ ] Thickness measured in several places on this sheet
- [ ] Kerf measured over a row of ten pieces
- [ ] Clearance ladder cut, with sizes engraved beside the slots
- [ ] Winner entered as `slot`
- [ ] One **real** joint cut and tested; it may grip in two places
- [ ] Whole kit cut
- [ ] Assembled, lifted and shaken
- [ ] Sheet, machine and all three numbers recorded together
