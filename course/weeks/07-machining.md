---
title: Week 7 — CNC machining
shortTitle: CNC
week: 7
time: "~12–18 h, plus machine booking"
goal: Test a large router; design, mill and assemble something about a meter in size.
---

At this size new problems appear. Sheets flex. Small errors at each joint add up until the object is out of square. A part that comes loose can break the tool. The model shows none of this.

Machine time is the limit this week. Aim for a day of design and a day of training and tests, and keep the rest for cutting, sanding and assembly.

> [!CAUTION]
> A large router can maim, and it can start a fire. Complete your shop’s training. Never run it alone, tired, or with loose hair, sleeves, jewelry or gloves.

## What you need

- Week 2: parametric joints
- Router training, a second person and a booked slot
- Sheet stock such as plywood or OSB, and screws or another approved hold-down
- Eye, ear and dust protection
- Process pages: [CNC routing](../processes/cnc-routing.md), [press-fit](../processes/parametric-press-fit.md)

## Concepts

### Speeds and feeds

Two numbers come from the toolmaker’s table for your tool and material: the **cutting speed** and the **chip load** (how much each tooth bites). The rest is arithmetic.

```text
spindle speed (rpm)  = 12 × cutting speed (ft/min) / (π × tool diameter (in))
feed rate (in/min)   = spindle speed × number of flutes × chip load (in)

example: 12,000 rpm × 2 flutes × 0.005 in = 120 in/min (about 3,000 mm/min)
```

A usual range for chip load is 0.001 to 0.010 in. Start with a depth per pass of about one tool diameter, and a step-over of about half. Moving too slowly is not safe: the tool rubs instead of cutting, and rubbing makes heat.

### Choosing a bit

| Bit | Clean face | Watch for |
| --- | --- | --- |
| Up-cut | Bottom | Splinters the top; pulls the sheet up |
| Down-cut | Top | Packs chips into the slot, which heats them |
| Compression | Both, when cutting full depth | Also traps chips |

### Round tools and square corners

A round tool leaves a radius in every inside corner, so a square tab cannot seat. Cut a **dogbone**, a small round relief, at each inside corner that receives a tab.

### Holding on

The part is most dangerous in the last second, when it comes free. **Tabs**, small bridges of uncut material, keep it in the sheet until you cut them by hand.

## Steps

### 1. Test the machine (Group)

- [ ] **Runout:** how far the tool wobbles. It widens every slot
- [ ] **Alignment:** cut a large rectangle and compare its diagonals
- [ ] **Fixturing:** does the sheet stay flat across the whole bed?
- [ ] **Speeds and feeds:** cut test lines; look for burning, chatter and fuzzy edges
- [ ] **Joint ladder:** slots around the measured thickness. Mark each with drilled dots, so you can tell them apart

### 2. Design

1. Measure your sheet’s thickness in several places. Sheets sold at one size vary by more than a joint allows.
2. In FreeCAD, set up `thickness`, `tool_diameter` and `fit`, where `fit` is the slot width that won your ladder.
3. Design a stool, shelf, crate or frame that is about a meter in one direction and holds itself together.
4. Add dogbones. Where many pieces meet in one joint, allow more clearance than the ladder suggests, because errors add up.
5. Make a cardboard model at 1:10 on the laser. It finds assembly mistakes cheaply.
6. Nest the parts on the sheet. Leave room between them for the tool and the hold-downs.

### 3. Make the toolpath

1. Define the stock as the sheet you **measured**.
2. Set the origin. Write down whether Z zero is the top of the sheet or the bed.
3. Order the cuts: pockets, inside cuts, then outlines with tabs.
4. Draw the screws and clamps into the file, and keep every path clear of them.
5. Simulate. Look for fast moves (rapids) through material, and for missing dogbones.

### 4. Cut

Follow the [operating checklist](../processes/cnc-routing.md#5-operating-checklist). Cut one test joint from the real file first. Then stay with the machine, with a hand near the stop.

### 5. Assemble

Cut the tabs, sand and fit. If a joint needs heavy hammering, or falls apart, correct `fit` and recut one joint, not the whole object. Photograph the result beside a tape measure or a person.

## When it goes wrong

| Symptom | Likely cause |
| --- | --- |
| Cuts into the bed | Z zero differs between file and machine, or the sheet is thinner than modeled |
| Loud vibration (chatter) | Change the spindle speed, shorten the tool, or cut less deep |
| Burnt edges or smoke | Dull tool, feed too slow, packed chips. Stop, then **check the dust collector for embers** |
| Dogbones missing in the preview | The tool’s lead-in curve is too long for the slot |
| Passes the ladder, too tight in the object | Many joints meet, or the sheet is warped |
| Edges split when screwed | No pilot hole, or the screw is too near the edge |

## Done when

- [ ] Training is done, and machine tests are published with settings
- [ ] Something about a meter in size is designed, milled and assembled
- [ ] The page shows the fixturing, the toolpath, the test joint and the finished object with its scale
- [ ] Speed, feed, depth per pass, tool and material are listed
- [ ] The parametric source file is linked

## Go further

- Use no fasteners and no glue.
- Cut a curved surface with a ball-nose tool.
- Finish the wood properly. Lay oily rags flat to dry outdoors: rags wet with drying oils can catch fire by themselves.
