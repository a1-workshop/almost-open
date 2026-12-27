---
title: Week 1 — Principles and a project model
shortTitle: Principles & CAD
week: 1
time: "~6–10 h"
goal: Describe a possible final project and model it three ways; get a working notebook repo.
---

This week is the sketch the rest of the course grows from. Decide what the object does, who it is for, and which pieces you will make: a shape, a circuit, a program, a package. You may change your mind later. You need something concrete to change your mind about.

## What you need

- A computer with [Git, Inkscape, FreeCAD, GIMP and Blender](../tools/index.md) installed
- Paper and a pencil
- No machines
- Handbooks: [documentation](../handbooks/documentation.md), [CAD](../handbooks/cad.md)

## Concepts

### Digital fabrication

A file describes the object, and a machine follows the file. That has two consequences you will use every week. The file can be changed and made again, so the first version does not have to be right. And the file can be shared, so someone far away can make the same thing if you wrote down enough.

A lab runs on three responsibilities: work safely, help keep the lab running, and document what you learn for the next person.

### Three descriptions of one object

| | Stores | Good for | Weak at |
| --- | --- | --- | --- |
| **Raster** (GIMP) | A grid of pixels | Photos, textures, scans | Cutting: scaling makes edges soft |
| **Vector** (Inkscape) | Curves | Logos, vinyl, laser paths | Photos, anything with depth |
| **Solid** (FreeCAD) | A volume with dimensions | Parts that must fit | Free, sculpted shapes |

A **mesh** (STL) is a fourth kind: only the surface, broken into triangles. Printers want one. It has already lost your dimensions, so keep the native file and export the mesh from it.

### Parametric design

In a parametric model, sizes are named values instead of fixed numbers. Change `thickness` once and every slot, tab and hole that depends on it follows. The press-fit kit in [week 2](02-cutting-docs.md) needs this, so learn one parametric program now.

A sketch is held by **constraints**. Geometric ones say how lines relate (horizontal, equal, touching). Dimensional ones give sizes. A fully constrained sketch cannot move by accident.

### Will it hold?

Before you reach for a simulation, treat the part as a simple beam or column and use an online calculator. Bending stiffness grows with the cube of thickness, so twice as thick is eight times as stiff.

## Steps

### 1. Start the notebook

1. Create a working folder, for example `almost-open-work/`. Keep your designs and site there, not inside this curriculum repo.
2. Start Git:

   ```bash
   cd almost-open-work
   git init
   git config user.name "Your Name"
   git config user.email "you@example.com"
   ```

   The name and email appear in every commit you publish. If you want the address private, most Git hosts offer a no-reply one.
3. Add a `README.md` with one sentence about what you might make. Commit it:

   ```bash
   git add README.md
   git commit -m "Start the notebook"
   ```

### 2. Choose and sketch

1. Look at finished projects by other people before you draw anything.
2. Read the [final project brief](../final-project.md) and write one sentence saying what yours does.
3. Sketch it on paper: the outside, then a second drawing of the inside showing the board, the battery and the wires.
4. Write one paragraph: what it does, who it is for, and which pieces you will have to make.

### 3. Model it three ways

1. **Vector.** In Inkscape, set the page to millimetres. Draw the front view, and write the overall width and height beside it. Save as SVG. This is the drawing you can explain in ten seconds.
2. **Solid.** In FreeCAD, add a spreadsheet and give one cell the alias `thickness`. In Part Design, create a body and a sketch, constrain it, and pad it to `Spreadsheet.thickness`. Change the value and watch the part follow. Save the FreeCAD file and export a STEP copy, which other CAD programs can open.
3. **Render.** Export an STL, import it into Blender, add one light and a camera, and render a still. A three-second turntable is optional.

You do not have to model the whole project. One part, done properly, is enough.

### 4. Shrink the media

```bash
magick render.png -strip -quality 85 render.jpg
magick photo.png -resize '1600x1600>' photo-web.png
ffmpeg -i turntable.mov -c:v libx264 -crf 28 -pix_fmt yuv420p -an turntable.mp4
```

`-strip` also removes the location your phone may have stored in the photo. A higher `-crf` gives a smaller, softer video; 23 to 28 is the useful range. `-an` drops the sound.

### 5. Write it down

Commit the design files and the small images. In `week-01-notes.md`, name each program you used and one thing that did not work.

## When it goes wrong

| Symptom | Likely cause |
| --- | --- |
| Sketch jumps when you change a number | Not fully constrained; add geometric constraints first, then sizes |
| Part breaks after an early edit | Later features were attached to a face; attach them to a base plane instead |
| STL opens at the wrong size | STL stores no units; choose millimetres on import |
| Text missing on another computer | Font not installed there; use `Path → Object to Path` on a copy |

## Done when

- [ ] The working folder is a Git repo with at least two commits
- [ ] A sketch and a paragraph say what the project does, for whom, and what you will make
- [ ] An SVG, a FreeCAD file and one render or photo are saved
- [ ] Changing `thickness` changes the solid
- [ ] Images are compressed, and the programs are named in your notes

## Go further

- Describe the same part in code with OpenSCAD or CadQuery. Which one would you rather change in a month?
- Animate one motion of the project.
- Estimate one load on the part and check it with a beam calculator.
