---
title: Computer-aided design
shortTitle: CAD
lead: Describe a part so that it can be changed, checked and made.
order: 2
handbook: "0.2"
---

**In:** an idea and some measurements. **Out:** an editable model, and the file each machine wants.

The examples name FreeCAD, Inkscape and OpenSCAD. The ideas are the same in other programs.

## 1. Rules and safety

### Every time

- Set the units **before** you draw. This course uses millimetres.
- Keep the file you edit. An STL, DXF or PDF is a copy that has lost information.
- Measure the real part: the sheet, the screw, the motor. Do not trust the size on the label.
- Credit a model you downloaded, and check its license.

### Which kind of file

| Machine or person | Give them | Check |
| --- | --- | --- |
| Laser, vinyl cutter | DXF or SVG | Units, closed paths, no doubled lines |
| Router | DXF or STEP | Units, tool radius in inside corners |
| 3D printer | STL or 3MF | Units, closed surface |
| Another designer | The native file and a STEP copy | Opens without missing parts |
| A reader | PDF or SVG drawing | Dimensions and units are shown |

## 2. Critical hazards

### The model is wrong and looks right

> [!WARNING]
> A file at the wrong scale can crash a tool into the bed or waste a sheet. Measure one known length in the **exported** file, every time.

### The part fails in use

> [!CAUTION]
> A drawing or a simulation does not prove that a part is safe. Do not use course methods for anything that lifts people, holds pressure, plugs into the mains, or protects someone from injury. Those need a qualified engineer.

### Strain

Take a break every hour. Use a mouse rather than a trackpad, and set the screen at eye level.

## 3. Principles and technique

### Four kinds of drawing

Each kind stores something different (Figure 1). Going right to left loses information or needs handwork.

![The same shape as pixels, curves, a solid with sizes, and triangles](figures/cad/kinds.svg)

*Figure 1. Choose the kind that stores what you need to change.*

### Constraints

A sketch is a set of lines and **rules** about them. Add rules until nothing can move by accident (Figure 2).

![A loose four-sided shape, and a rectangle held by horizontal, vertical, size and origin rules](figures/cad/constraints.svg)

*Figure 2. Fully constrained means that only a value can change it.*

1. Fix one point to the origin.
2. Add the geometric rules: horizontal, vertical, equal, symmetric.
3. Add sizes last, by **name** and not as typed numbers.

### Build it so that it can change

A chain of features breaks when an early one changes. Attach features to base planes, and take sizes from one table (Figure 3).

![A chain in which a boss sits on a block’s face, and two features attached to the same base plane](figures/cad/tree.svg)

*Figure 3. Side by side is stronger than end to end.*

- Add fillets and chamfers last.
- Give features real names: `motor_mount`, not `Pad003`.
- In code, the same habit looks like this:

```text
thickness = 3.0;      // measured, this sheet
slot      = 2.80;     // won the clearance test
height    = 40;

difference() {
  cube([60, thickness, height]);
  translate([(60 - slot) / 2, -1, -1])
    cube([slot, thickness + 2, height / 2 + 1]);
}
```

### Strong enough

Most small parts fail by bending. Stiffness grows with the **cube** of the thickness (Figure 4).

![A thin arm that bends a lot and one twice as thick that hardly bends](figures/cad/beam.svg)

*Figure 4. Before you change the material, make it thicker or shorter.*

For an arm held at one end with a load at the other:

```text
deflection = F × L³ / (3 × E × I)      I = width × thickness³ / 12

F load in N    L length in mm    E stiffness of the material in N/mm²
```

Half the length bends one eighth as much. Real parts bend more than the sum says, because joints and printed layers give.

### Reading the result

| You see | Likely cause | Try |
| --- | --- | --- |
| Sketch jumps when a value changes | Not fully constrained | Add geometric rules, then sizes |
| Error far down the tree | A feature lost its face | Attach it to a plane |
| Part 25.4 times too big or small | Inches read as millimetres | Choose units on import; measure again |
| Slicer reports holes in the surface | Mesh not closed | Fix the solid and export again |
| Curves come out as flat sides | Coarse export | Finer export setting |
| Parts overlap when assembled | No clearance in the model | Add a named `clearance` |

## 4. Configuration

### Your template

| Setting | Your value |
| --- | --- |
| Units | |
| Program and version | |
| Names every model has | `thickness`, `slot`, `clearance` |
| Folder for native files | |
| Folder for exports | |
| Export settings for each machine | |

### Three tests for every model

1. **Change test.** Change `thickness` by 20%. Everything should follow, with no errors. Change it back.
2. **Scale test.** Open the export in another program, and measure one length you know.
3. **Fit test.** Print or cut one joint before the whole part.

### Record of measured values

| Value | Drawn | Measured | Machine and material | Date |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |

## 5. Operating checklist

### Before you draw

- [ ] Units are set
- [ ] Real parts are measured, and the values are in one table
- [ ] A sketch on paper shows the overall size

### While you draw

- [ ] Every sketch is fully constrained
- [ ] Sizes come from names
- [ ] Features have names, and fillets come last

### Before you export

- [ ] The change test passes
- [ ] Parts that move or fit have clearance
- [ ] The inside corners suit the tool

### After you export

- [ ] One known length is right in another program
- [ ] The native file and the export are both saved
- [ ] One joint is tested before the full job
