---
title: Week 4 — 3D printing and scanning
shortTitle: Print & scan
week: 4
time: "~8–12 h, plus print time"
goal: Learn your printer’s limits; print something no cutter could make; 3D-scan an object.
---

A cutter removes material from the outside. It cannot leave a closed cavity, or a loose part trapped inside another. A printer can do both in one job. This week you find out what your printer can really do, then make something that needs it.

## What you need

- Week 1: solid modeling
- Printer training and a common filament, such as PLA
- Calipers
- A 3D scanner, or a camera and photogrammetry software
- Process pages: [FDM printing](../processes/fdm-printing.md), [resin printing](../processes/resin-printing.md), [3D scanning](../processes/3d-scanning.md)

## Concepts

### When to print

| Print when | Use another process when |
| --- | --- |
| The shape is complex, hollow or nested | The part is flat: cut it |
| You need one, or each one is different | You need many: mold them |
| Waste matters | Strength in every direction matters |
| Nobody can reach the inside with a tool | You need a fine finish or a tight tolerance |

### Design rules

Each of these is a way that prints fail. Know the number for **your** printer.

- **Overhang.** Each layer needs something under it. Slopes shallower than about 30 to 40° above horizontal usually droop.
- **Bridge.** A flat span between two supports sags past some length.
- **Clearance.** Two parts printed together need a gap or they fuse.
- **Wall thickness.** A wall thinner than about two extruded lines may not fill.
- **Holes** come out slightly small. Enlarge them, or drill them.
- **Direction.** Layers separate more easily than they break across. Turn the part so the load runs along the layers.
- **First layer.** Most prints that fail halfway failed here.

### Scans

A scanner matches points seen from several angles, builds a cloud of points, then joins them into triangles. The result is a mesh. It has no dimensions you can edit, and it knows nothing about surfaces it could not see. Shiny, transparent, black and hidden surfaces fail.

## Steps

### 1. Measure the printer (Group)

Print test pieces for overhang angle, bridge length, clearance (0.1 to 1.0 mm), thinnest wall, and hole size. Record the last value that worked, beside a photo. Include the printer, material, nozzle and layer height, because the numbers belong to that combination.

### 2. Design something that needs printing

Write one sentence on why it could not be cut or milled. If you cannot, change the design. Keep it to a few cubic centimetres.

If you have no idea yet, print a ball trapped in a cage. This OpenSCAD file describes all of it. Set `gap` to the clearance you measured.

```scad
gap = 0.4;                       // your measured clearance
ball_d = 8;
cage_t = 1.6;
opening = ball_d * 0.72;         // smaller than the ball, so it stays in
floor_z = -(ball_d / 2 + gap);   // flat base on the bed
$fn = 64;

// cage
difference() {
    sphere(d = ball_d + 2 * gap + 2 * cage_t);
    sphere(d = ball_d + 2 * gap);
    for (a = [0, 90]) rotate([0, a, 0])
        cylinder(d = opening, h = 40, center = true);
    translate([-50, -50, floor_z - 100]) cube(100);
}

// ball, on a small foot so it does not start in mid air
sphere(d = ball_d);
translate([0, 0, floor_z]) cylinder(d = 3, h = gap + 0.3);
```

To make it bigger, change `ball_d`. Scaling it in the slicer would scale the gap as well.

### 3. Slice and print

1. Turn the part so it needs as little support as possible and the load runs along the layers.
2. Slice. Step through the **preview** layer by layer: does each region start on something solid?
3. Watch the whole first layer. If it is not flat and stuck down, stop and fix it.
4. Snap the ball free. If it fused, increase `gap` and print again. Show both.

### 4. Scan something

1. Choose an object with a matte, detailed surface. Ask before you scan a person.
2. Scan it, or take 40 to 80 overlapping photos in even light and build a mesh in Meshroom.
3. In MeshLab, delete loose pieces and close small holes.
4. Measure one real length with calipers and scale the mesh to match.
5. Write down what failed to scan, and why.

Printing the scan is optional. Reduce the number of triangles first if the slicer struggles.

## When it goes wrong

| Symptom | Likely cause |
| --- | --- |
| Corners lift | Poor adhesion or cooling drafts; clean the bed, add a brim |
| Popping sounds, pits, weak layers | Damp filament; dry it |
| Supports will not come off | The model’s bars are thinner than its supports; make them thicker or print larger |
| Moving parts stiff at the base | First layer squashed outward, or brim left in the gap |
| Thin parts missing in the preview | Wall is thinner than one extruded line |
| Scan has a hole on top | That surface was never seen. Scan again; editing cannot recover it |

## Done when

- [ ] Printer limits are published as a table, with photos and settings
- [ ] A small object is designed and printed, and the page says why it could not be cut
- [ ] The native design file is linked, with material, nozzle, layer height and infill
- [ ] A scan is posted, with its method, one checked dimension and its flaws

## Go further

- Pause a print to drop in a nut or magnet. Leave height above it, so the nozzle does not hit it.
- Print the same clip in two orientations and break both.
- Print a hinge that works straight off the bed.
